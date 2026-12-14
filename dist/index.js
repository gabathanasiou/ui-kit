"use client";
import { jsx as p, jsxs as I, Fragment as ct } from "react/jsx-runtime";
import Xe, { createContext as rn, useContext as on, useState as re, useEffect as de, useRef as w, useCallback as ie, useLayoutEffect as Qe, useMemo as st, useId as Pi, useImperativeHandle as ts } from "react";
import * as We from "@radix-ui/react-dropdown-menu";
import { Minus as sa, Check as fr, Search as Dr, X as In, Pencil as la, CopyPlus as ns, Trash2 as Si, RotateCcw as rs, Plus as Yr, ChevronRight as Lr, ChevronLeft as is, ArrowUp as aa, ArrowDown as ca, ChevronDown as xn, Underline as ua, Strikethrough as da, RemoveFormatting as fa, Link as ha, ChevronUp as pa, Anchor as ma } from "lucide-react";
import { computePosition as ga, offset as ss, flip as ls, shift as as, size as ya, useFloating as xa, autoUpdate as ba } from "@floating-ui/react-dom";
import * as pn from "@radix-ui/react-dialog";
import { createPortal as Ur } from "react-dom";
import { mergeAttributes as va, ReactNodeViewRenderer as wa, NodeViewWrapper as ka, useEditor as Sa, EditorContent as Na } from "@tiptap/react";
import { PluginKey as Zt, Plugin as un, Selection as Wn, TextSelection as Jt, NodeSelection as Yn, AllSelection as Ta } from "@tiptap/pm/state";
import { DecorationSet as yr, Decoration as Ca } from "@tiptap/pm/view";
import Ea from "@tiptap/starter-kit";
import Ma from "@tiptap/extension-placeholder";
import { TextStyle as Aa, FontFamily as Ia, FontSize as Ra } from "@tiptap/extension-text-style";
import $a from "@tiptap/extension-color";
import Da from "@tiptap/extension-link";
import La from "@tiptap/extension-underline";
import Pa from "@tiptap/suggestion";
import { Mention as Oa } from "@tiptap/extension-mention";
import { createRoot as za } from "react-dom/client";
const Fa = rn(null);
function Oi() {
  return on(Fa);
}
function Qn() {
  const n = Oi();
  return n ? n.document.body : null;
}
function zi() {
  const n = Oi();
  return n ? n.document : typeof document < "u" ? document : null;
}
function hr() {
  return Oi() ?? (typeof window < "u" ? window : null);
}
const Zn = typeof window < "u", _e = Zn && window.matchMedia("(pointer: coarse)").matches, Ba = Zn && (window.matchMedia("(any-pointer: coarse)").matches || navigator.maxTouchPoints > 0);
function jh() {
  return Zn && window.matchMedia("(max-width: 600px)").matches;
}
let Gr = 0.5;
const sr = /* @__PURE__ */ new Set();
function Wh(n) {
  Gr = Math.max(0, Math.min(1, n)), sr.forEach((e) => e());
}
function cs() {
  return Gr;
}
function qh() {
  const [, n] = re(0);
  return de(() => {
    const e = () => n((t) => t + 1);
    return sr.add(e), () => {
      sr.delete(e);
    };
  }, []), _e && Gr > 0;
}
function qe() {
  const [, n] = re(0);
  return de(() => {
    const e = () => n((t) => t + 1);
    return sr.add(e), () => {
      sr.delete(e);
    };
  }, []), Gr;
}
function _(n, e, t) {
  return _e ? Math.round(n + (e - n) * t) : n;
}
function bn(n, e) {
  const t = qe();
  return _e && t > 0 ? {
    padding: `${_(n.py, e.py, t)}px ${_(n.px, e.px, t)}px`,
    fontSize: `${_(n.fs, e.fs, t)}px`
  } : { padding: `${n.py}px ${n.px}px`, fontSize: `${n.fs}px` };
}
function us() {
  const n = qe(), e = _e && n > 0;
  return {
    box: e ? _(28, 36, n) : 20,
    icon: e ? _(16, 20, n) : 14
  };
}
function Ni(n) {
  return n === "touch" || n === "pen";
}
let _n = null;
const Ti = /* @__PURE__ */ new Set();
Zn && window.addEventListener("pointerdown", (n) => {
  _n = n.pointerType, Ti.forEach((e) => e());
}, !0);
function Kh() {
  return _n;
}
function Ha() {
  const [, n] = re(0), e = w(_n);
  return de(() => {
    const t = () => {
      e.current !== _n && (e.current = _n, n((r) => r + 1));
    };
    return Ti.add(t), () => {
      Ti.delete(t);
    };
  }, []), _n;
}
const ds = ["(any-hover: hover)", "(any-pointer: fine)"];
function fs() {
  return Zn ? ds.some((n) => window.matchMedia(n).matches) : !1;
}
let Pr = fs();
const Ci = /* @__PURE__ */ new Set();
function xo(n) {
  Pr !== n && (Pr = n, Ci.forEach((e) => e()));
}
var es;
if (Zn) {
  const n = () => xo(fs());
  for (const s of ds) {
    const l = window.matchMedia(s);
    (es = l.addEventListener) == null || es.call(l, "change", n);
  }
  window.addEventListener("focus", n), document.addEventListener("visibilitychange", n);
  const e = window.setInterval(() => {
    document.visibilityState === "visible" && n();
  }, 2e3);
  window.addEventListener("pagehide", () => window.clearInterval(e)), window.addEventListener("keydown", (s) => {
    s.isComposing || s.keyCode !== 229 && (s.key === "Enter" || s.key === "Backspace" || s.key === "Process" || s.key === "Unidentified" || xo(!0));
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
function Jh() {
  return Pr;
}
function Vh() {
  const [, n] = re(0);
  return de(() => {
    const e = () => n((t) => t + 1);
    return Ci.add(e), () => {
      Ci.delete(e);
    };
  }, []), Pr;
}
const Tt = 220, wn = "cubic-bezier(0.32, 0.72, 0, 1)", Fi = 170, Bi = 0.94;
function hs(n, e) {
  return `translate(${e.left - n.left}px, ${e.top - n.top}px) scale(${e.width / n.width}, ${e.height / n.height})`;
}
function qn(n) {
  return n === !1 || typeof window > "u" ? !1 : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Or(n, e, t, r) {
  const i = ++n.current, o = e.getBoundingClientRect();
  e.style.transition = "none", e.style.transform = hs(o, t), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === i && (e.style.transition = `transform ${Tt}ms ${wn}, opacity 180ms ease`, e.style.transform = "none", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", r == null || r());
      }, Tt + 80));
    });
  });
}
function ps(n, e) {
  const t = e.left + e.width / 2, r = e.top + e.height / 2;
  return {
    x: t < n.left ? 0 : t > n.left + n.width ? 1 : 0.5,
    y: r < n.top ? 0 : r > n.top + n.height ? 1 : 0.5
  };
}
function ms(n, e) {
  const t = (e == null ? void 0 : e()) ?? null;
  if (!t) return { x: 0.5, y: 0.5 };
  const r = n.getBoundingClientRect();
  return ps({ left: r.left, top: r.top, width: r.width, height: r.height }, t);
}
function _a(n, e, t, r) {
  const i = ++n.current;
  e.style.visibility = "", e.style.pointerEvents = "", e.style.transition = "none", e.style.transformOrigin = "50% 50%", e.style.transform = `scale(${Bi})`, e.style.opacity = "0", e.getBoundingClientRect(), requestAnimationFrame(() => {
    n.current === i && requestAnimationFrame(() => {
      if (n.current !== i) return;
      const o = ms(e, t);
      e.style.transformOrigin = `${o.x * 100}% ${o.y * 100}%`, e.style.transition = `transform ${Tt}ms ${wn}, opacity ${Fi}ms ease`, e.style.transform = "none", e.style.opacity = "", window.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", r == null || r());
      }, Tt + 60);
    });
  });
}
function ja(n, e, t, r) {
  const i = ++n.current, o = { transition: e.style.transition, transform: e.style.transform, transformOrigin: e.style.transformOrigin, opacity: e.style.opacity, pointerEvents: e.style.pointerEvents, visibility: e.style.visibility }, s = ms(e, t);
  e.style.transition = `transform ${Tt}ms ${wn}, opacity ${Fi}ms ease`, e.style.transformOrigin = `${s.x * 100}% ${s.y * 100}%`, e.style.transform = `scale(${Bi})`, e.style.opacity = "0", e.style.pointerEvents = "none", window.setTimeout(() => {
    n.current === i && (e.style.visibility = "hidden", r == null || r(), requestAnimationFrame(() => {
      n.current !== i || e.isConnected || (e.style.transition = o.transition, e.style.transform = o.transform, e.style.transformOrigin = o.transformOrigin, e.style.opacity = o.opacity, e.style.pointerEvents = o.pointerEvents, e.style.visibility = o.visibility);
    }));
  }, Tt + 60);
}
function Wa(n, e, t) {
  const r = n.cloneNode(!0), i = n.getBoundingClientRect(), o = i.width > 0 || i.height > 0 ? i : t ?? i;
  r.setAttribute("data-morph-clone", ""), r.setAttribute("aria-hidden", "true"), r.style.pointerEvents = "none", r.style.position = "fixed", r.style.left = `${o.left}px`, r.style.top = `${o.top}px`, r.style.margin = "0", r.style.visibility = "visible", r.style.transition = "none";
  const s = (e == null ? void 0 : e()) ?? null, l = s ? ps({ left: o.left, top: o.top, width: o.width, height: o.height }, s) : { x: 0.5, y: 0.5 };
  r.style.transformOrigin = `${l.x * 100}% ${l.y * 100}%`, n.ownerDocument.body.appendChild(r), r.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      r.isConnected && (r.style.transition = `transform ${Tt}ms ${wn}, opacity ${Fi}ms ease`, r.style.transform = `scale(${Bi})`, r.style.opacity = "0", window.setTimeout(() => {
        r.isConnected && r.remove();
      }, Tt + 60));
    });
  });
}
function Xr(n) {
  const e = w(null), [t, r] = re(!1), i = w(null), o = w(0), s = ie((m) => {
    if (n.ref && (n.ref.current = m), m) {
      o.current = 0, e.current = m;
      const b = m.getBoundingClientRect();
      (b.width > 0 || b.height > 0) && (i.current = { left: b.left, top: b.top, width: b.width, height: b.height }), r(!0);
      return;
    }
    const y = e.current, x = ++o.current;
    queueMicrotask(() => {
      x === o.current && e.current === y && (e.current = null, r(!1), !(!y || !n.cloneOnUnmount || !a.current) && y.style.visibility !== "hidden" && qn(f.current) && Wa(y, c.current, i.current));
    });
  }, []), l = ie(() => {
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
  return Qe(() => {
    if (!t || !a.current || !qn(f.current)) return;
    const m = e.current;
    m && _a(h, m, c.current);
  }, [t, n.visible]), de(() => {
    if (!t || !a.current) return;
    let m = 0;
    const y = () => {
      m = 0, l(), m = requestAnimationFrame(y);
    };
    return m = requestAnimationFrame(y), () => {
      m && cancelAnimationFrame(m);
    };
  }, [t, l]), Qe(() => {
    var x;
    const m = u.current;
    if (u.current = n.visible, n.visible || !m) return;
    const y = e.current;
    if (!y || !qn(f.current)) {
      (x = d.current) == null || x.call(d);
      return;
    }
    ja(h, y, c.current, () => {
      var b;
      return (b = d.current) == null ? void 0 : b.call(d);
    });
  }, [n.visible]), de(() => {
    if (!t || !a.current) return;
    const m = (y) => {
      const x = e.current;
      x && x.contains(y.target) && y.stopImmediatePropagation();
    };
    return document.addEventListener("wheel", m, { capture: !0 }), () => document.removeEventListener("wheel", m, { capture: !0 });
  }, [t]), de(() => {
    if (!t || !a.current) return;
    const m = (y) => {
      const x = e.current;
      x && x.contains(y.target) && y.stopImmediatePropagation();
    };
    return document.addEventListener("touchmove", m, { capture: !0 }), () => document.removeEventListener("touchmove", m, { capture: !0 });
  }, [t]), s;
}
function gs(n) {
  const e = n.visualViewport;
  return e ? { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height } : { x: 0, y: 0, width: n.innerWidth, height: n.innerHeight };
}
function xr(n, e) {
  const t = getComputedStyle(n.documentElement).getPropertyValue(e).trim(), r = Number.parseFloat(t);
  return Number.isFinite(r) ? r : 0;
}
function ys(n) {
  return n ? {
    left: xr(n, "--ui-safe-area-left"),
    right: xr(n, "--ui-safe-area-right"),
    top: xr(n, "--ui-safe-area-top"),
    bottom: xr(n, "--ui-safe-area-bottom")
  } : { left: 0, right: 0, top: 0, bottom: 0 };
}
const xs = 384, qa = gs;
function bs({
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
  const c = hr(), d = w(c);
  d.current = c;
  const f = w(u);
  f.current = u, Qe(() => {
    if (!t) return;
    let h = 0, m = !1;
    const y = () => {
      h || (h = requestAnimationFrame(x));
    }, x = () => {
      if (h = 0, m) return;
      const F = d.current, q = n.current, T = e.current;
      if (!F || !q || !T || !T.isConnected) return;
      const W = (r == null ? void 0 : r.current) ?? T, H = qa(F), J = ys(F.document), X = {
        x: H.x + J.left,
        y: H.y + J.top,
        width: Math.max(0, H.width - J.left - J.right),
        height: Math.max(0, H.height - J.top - J.bottom)
      }, Z = l ?? xs, oe = Math.min(a, Z), pe = Math.max(0, T.offsetHeight - W.offsetHeight), ae = Math.max(oe, Math.ceil(W.scrollHeight + pe)), $ = Math.min(ae, Z);
      T.style.maxHeight = `${$}px`;
      let D = $;
      const P = i == null ? void 0 : i.current;
      ga(P ? {
        getBoundingClientRect: () => ({
          left: P.left,
          top: P.top,
          width: P.width,
          height: P.height,
          right: P.left + P.width,
          bottom: P.top + P.height,
          x: P.left,
          y: P.top,
          toJSON: () => {
          }
        })
      } : q, T, {
        strategy: "fixed",
        placement: "bottom-start",
        middleware: [
          ss(o),
          ls({ boundary: X, padding: s, fallbackStrategy: "bestFit" }),
          as({ boundary: X, padding: s, mainAxis: !1 }),
          ya({
            boundary: X,
            padding: s,
            apply({ availableHeight: k }) {
              D = Math.max(oe, Math.floor(Math.min(Z, k))), T.style.maxHeight = `${D}px`;
            }
          })
        ]
      }).then(({ x: k, y: V, placement: me }) => {
        m || !Number.isFinite(k) || !Number.isFinite(V) || f.current({
          top: Math.round(V),
          left: Math.round(k),
          maxH: D,
          side: me.startsWith("top") ? "top" : "bottom",
          ready: !0
        });
      });
    };
    x();
    const b = d.current, N = (b == null ? void 0 : b.document) ?? null, E = (b == null ? void 0 : b.visualViewport) ?? null, v = () => y(), M = (F) => {
      var T, W;
      const q = F.target;
      q && ((T = e.current) != null && T.contains(q) || (W = r == null ? void 0 : r.current) != null && W.contains(q)) || y();
    };
    E == null || E.addEventListener("resize", v), E == null || E.addEventListener("scroll", v), b == null || b.addEventListener("resize", v), N == null || N.addEventListener("scroll", M, { capture: !0, passive: !0 });
    let S = null;
    return typeof ResizeObserver < "u" && (S = new ResizeObserver(v), n.current && S.observe(n.current), e.current && S.observe(e.current), r != null && r.current && S.observe(r.current)), () => {
      m = !0, h && cancelAnimationFrame(h), E == null || E.removeEventListener("resize", v), E == null || E.removeEventListener("scroll", v), b == null || b.removeEventListener("resize", v), N == null || N.removeEventListener("scroll", M, { capture: !0 }), S == null || S.disconnect();
    };
  }, [t, n, e, r, i, o, s, l, a]);
}
const Ka = 14, Ja = 900, vs = 1e3;
let Fn = { at: 0, target: null, x: 0, y: 0 };
typeof document < "u" && document.addEventListener("pointerdown", (n) => {
  Fn = { at: Date.now(), target: n.target, x: n.clientX, y: n.clientY };
}, !0);
const Va = 12;
function ws(n, e) {
  const t = Date.now() - Fn.at < vs, r = Math.hypot(e.clientX - Fn.x, e.clientY - Fn.y) <= Va, i = !!Fn.target && n.contains(Fn.target);
  return _e && t && r && !i;
}
function ks() {
  const n = w(!1);
  return { onClick: (r) => {
    const i = r.currentTarget;
    n.current = !!i && ws(i, r);
  }, takeGhost: () => {
    const r = n.current;
    return n.current = !1, r;
  } };
}
function Hi(n, e = !1) {
  const t = ks(), r = w(null), i = w(0), o = (c, d, f) => {
    let h = 0;
    const m = () => {
      c.removeEventListener("click", y, !0), c.removeEventListener("pointerdown", x, !0), h && window.clearTimeout(h);
    }, y = (b) => {
      if (Math.hypot(b.clientX - d, b.clientY - f) > 14) {
        m();
        return;
      }
      b.preventDefault(), b.stopImmediatePropagation(), m();
    }, x = () => m();
    c.addEventListener("click", y, !0), c.addEventListener("pointerdown", x, !0), h = window.setTimeout(m, 600);
  }, s = (c) => {
    !_e || e || c.pointerType !== "touch" || (r.current = { x: c.clientX, y: c.clientY, t: Date.now(), doc: c.currentTarget.ownerDocument });
  }, l = (c) => {
    if (!_e || e || c.pointerType !== "touch") return;
    const d = r.current;
    if (r.current = null, !d) return;
    if (Math.hypot(c.clientX - d.x, c.clientY - d.y) > Ka) {
      o(d.doc, c.clientX, c.clientY);
      return;
    }
    if (Date.now() - d.t > Ja) return;
    i.current = Date.now();
    const f = c.currentTarget;
    n(), f.click(), o(d.doc, c.clientX, c.clientY);
  }, a = () => {
    r.current = null;
  }, u = () => Date.now() - i.current < vs;
  return {
    onPointerDown: s,
    onPointerUp: l,
    onPointerCancel: a,
    onClick: t.onClick,
    takeGhost: t.takeGhost,
    suppressSelect: u
  };
}
let Pn = null;
function Ss(n) {
  return Pn == null || Pn(), Pn = n, () => {
    Pn === n && (Pn = null);
  };
}
const Ns = rn(null);
function _i(n, e) {
  const t = n.mode ?? (e == null ? void 0 : e.mode) ?? "dark", r = n.surface ?? (e == null ? void 0 : e.surface) ?? "neutral", i = n.context ?? (e == null ? void 0 : e.context) ?? "surface", o = n.accent ?? (e == null ? void 0 : e.identityAccent) ?? "zinc", s = n.accent !== void 0 && n.surface === void 0 && n.context === void 0;
  return { mode: t, accent: i === "chrome" || r === "accent" || s ? o : "zinc", identityAccent: o, surface: r, context: i };
}
function ji({ theme: n, children: e }) {
  return /* @__PURE__ */ p(Ns.Provider, { value: n, children: e });
}
function Yh({ mode: n, accent: e, surface: t, context: r, children: i }) {
  const o = Bt();
  return /* @__PURE__ */ p(ji, { theme: _i({ mode: n, accent: e, surface: t, context: r }, o), children: i });
}
function Uh({ mode: n, accent: e, surface: t, context: r, children: i, className: o, style: s }) {
  const l = Bt(), a = _i({ mode: n, accent: e, surface: t, context: r }, l);
  return /* @__PURE__ */ p(ji, { theme: a, children: /* @__PURE__ */ p(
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
function Bt() {
  return on(Ns);
}
function Qr(n, e = "dark") {
  return n ? n.context === "surface" ? n.mode : n.mode === "light" ? "light" : n.accent === "emerald" ? "emerald" : n.accent === "blue" ? "blue" : "dark" : e;
}
function Ts(n, e) {
  if (n)
    return (n === "light" || n === "dark") && e ? {
      theme: n,
      attrs: { "data-theme": n, "data-mode": n, "data-accent": e.accent }
    } : { theme: n, attrs: { "data-theme": n } };
  if (!e) return { theme: "dark", attrs: { "data-theme": "dark" } };
  if (e.context === "chrome") {
    const t = Qr(e);
    return { theme: t, attrs: { "data-theme": t } };
  }
  return { theme: e.mode, attrs: { "data-mode": e.mode, "data-accent": e.accent } };
}
function Ya(n, e = "light") {
  return (n == null ? void 0 : n.mode) ?? e;
}
function Ua(n) {
  return !n || n.context !== "chrome" && n.surface !== "accent" ? !1 : n.accent === "emerald" ? "emerald" : n.accent === "blue";
}
function Ga(n) {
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
function cn(n, e = "nearest", t) {
  if (!n) return;
  const r = t ?? Ga(n);
  if (!r || !r.contains(n)) return;
  const i = n.getBoundingClientRect(), o = r.getBoundingClientRect();
  if (e === "center") {
    r.scrollTop += i.top + i.height / 2 - (o.top + o.height / 2);
    return;
  }
  const s = getComputedStyle(n), l = parseFloat(s.scrollMarginBlockStart || s.scrollMarginTop || "0") || 0, a = parseFloat(s.scrollMarginBlockEnd || s.scrollMarginBottom || "0") || 0;
  i.top - l < o.top ? r.scrollTop -= o.top - (i.top - l) : i.bottom + a > o.bottom && (r.scrollTop += i.bottom + a - o.bottom);
}
function Cs({
  open: n,
  row: e,
  block: t = "nearest",
  scroller: r,
  ready: i
}) {
  const o = w(!1), s = w(!1), l = w(!1), a = w({ row: e, scroller: r, block: t });
  a.current = { row: e, scroller: r, block: t };
  const u = ie(() => {
    o.current = !0;
  }, []);
  return Qe(() => {
    if (!n) {
      s.current = !1, l.current = !1, o.current = !1;
      return;
    }
    if (s.current) return;
    s.current = !0;
    const { row: c, scroller: d, block: f } = a.current, h = c();
    h && (cn(h, f, (d == null ? void 0 : d()) ?? null), l.current = !0);
  }, [n]), de(() => {
    if (!n || i !== !0 || !l.current) return;
    const c = requestAnimationFrame(() => {
      if (!l.current || (l.current = !1, o.current)) return;
      const { row: d, scroller: f } = a.current;
      cn(d(), "nearest", (f == null ? void 0 : f()) ?? null);
    });
    return () => cancelAnimationFrame(c);
  }, [n, i]), { engagedRef: o, engage: u };
}
const Xa = [];
function Kt(n, e) {
  const t = /* @__PURE__ */ new Map();
  e.forEach((s, l) => t.set(s, l));
  const r = [], i = [], o = /* @__PURE__ */ new Set();
  for (const s of n)
    o.has(s) || (o.add(s), t.has(s) ? r.push(s) : i.push(s));
  return r.sort((s, l) => t.get(s) - t.get(l)), [...r, ...i];
}
function Cn(n, e) {
  if (n.length !== e.length) return !1;
  const t = new Set(n);
  return e.every((r) => t.has(r));
}
function Qa(n, e, t, r = {}) {
  var o;
  const i = Kt(n, t);
  return (o = r.disabledIds) != null && o.includes(e) ? i : i.includes(e) ? i.filter((s) => s !== e) : r.max !== void 0 && i.length >= r.max ? i : Kt([...i, e], t);
}
function bo(n, e, t, r, i = {}) {
  const o = Kt(n, r), s = new Set(e);
  if (!t) return o.filter((d) => !s.has(d));
  const l = new Set(r), a = new Set(i.disabledIds ?? []), u = i.max === void 0 ? 1 / 0 : Math.max(0, i.max - o.length), c = Kt([...s], r).filter((d) => l.has(d) && !o.includes(d) && !a.has(d)).slice(0, u);
  return c.length === 0 ? o : Kt([...o, ...c], r);
}
function vo(n, e) {
  if (e.length === 0) return "none";
  const t = new Set(n), r = e.reduce((i, o) => i + (t.has(o) ? 1 : 0), 0);
  return r === 0 ? "none" : r === e.length ? "all" : "some";
}
function Za(n, e, t) {
  if (!t) return 0;
  const r = new Set(e), i = new Set(t);
  return n.reduce((o, s) => o + (r.has(s) && !i.has(s) ? 1 : 0), 0);
}
function Es(n) {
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
  } = n, [f, h] = re(() => Kt(t, r)), m = st(() => new Set(s ?? []), [s]), y = st(() => new Set(f), [f]), x = o !== void 0 && f.length >= o, b = !Cn(f, t), N = ie((W) => {
    if (m.has(W)) return;
    const H = y.has(W), J = Qa(f, W, r, { max: o, disabledIds: s });
    Cn(J, f) || (h(J), d == null || d(J), c == null || c(W, !H));
  }, [f, y, m, r, o, s, c, d]), E = ie((W) => {
    const H = W.filter((Z) => !m.has(Z)), J = vo(f, H), X = bo(f, H, J !== "all", r, { max: o, disabledIds: s });
    Cn(X, f) || (h(X), d == null || d(X));
  }, [f, m, r, o, s, d]), v = ie((W, H = i ?? r) => {
    const J = bo(f, H, W, r, { max: o, disabledIds: s });
    Cn(J, f) || (h(J), d == null || d(J));
  }, [f, i, r, o, s, d]), M = ie(() => {
    f.length !== 0 && (h([]), d == null || d([]));
  }, [f, d]), S = ie((W) => {
    h(Kt(W ?? t, r));
  }, [t, r]), F = ie(() => !u || Cn(f, t) ? !1 : (u(Kt(f, r)), !0), [u, f, t, r]), q = ie(() => !a || Cn(f, t) ? !1 : (a(Kt(f, r)), !0), [a, f, t, r]), T = ie((W) => vo(f, W), [f]);
  return {
    mode: e,
    indicator: l,
    draft: f,
    count: f.length,
    max: o,
    atMax: x,
    dirty: b,
    hiddenCount: Za(f, r, i),
    isSelected: (W) => y.has(W),
    isDisabled: (W) => m.has(W),
    canToggle: (W) => !m.has(W) && (y.has(W) || !x),
    toggle: N,
    toggleGroup: E,
    setAll: v,
    clear: M,
    reset: S,
    commit: F,
    flush: q,
    cancel: S,
    groupState: T
  };
}
const Ms = rn(null), ec = () => on(Ms), As = Xa;
function Wi({ checked: n, size: e, tone: t = "accent", indeterminate: r = !1 }) {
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
function tc({ checked: n, onChange: e, disabled: t = !1, label: r, id: i, className: o = "", labelClassName: s = "", theme: l, variant: a = "pill", tone: u = "accent", block: c = !1 }) {
  const d = a !== "plain", f = qe(), h = _(16, 20, f), m = _(12, 14, f), y = _(12, 14, f), x = _(12, 16, f), b = _(10, 12, f), N = _(8, 10, f);
  return /* @__PURE__ */ I(
    "label",
    {
      className: `ui-press ui-checkbox ${d ? "ui-checkbox-pill rounded-lg" : ""} ${u === "danger" ? "ui-checkbox-tone-danger" : ""} ${t ? "ui-disabled" : ""} ${o}`,
      style: { display: c ? "flex" : "inline-flex", alignItems: "center", gap: N, padding: d ? `${b}px ${x}px` : void 0 },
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
        d ? /* @__PURE__ */ p(Wi, { checked: n, size: h, tone: u }) : /* @__PURE__ */ p("span", { className: "ui-checkbox-box", style: { width: h, height: h }, "aria-hidden": !0, children: n && /* @__PURE__ */ p("svg", { viewBox: "0 0 12 12", fill: "none", style: { width: m, height: m }, "aria-hidden": !0, children: /* @__PURE__ */ p("path", { d: "M2 6.5 L5 9.5 L10 3", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
        r != null && /* @__PURE__ */ p("span", { className: `ui-checkbox-label ${s}`, style: { fontSize: y }, children: r })
      ]
    }
  );
}
const wo = "transition-[grid-template-columns] ease-out duration-150 motion-reduce:transition-none", nc = "group-focus-visible:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr] fine:group-hover:grid-cols-[1fr] fine:group-active:grid-cols-[1fr]", rc = "group-focus-visible:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr] fine:group-hover:grid-cols-[0fr] fine:group-active:grid-cols-[0fr]", ic = "group-focus-visible:opacity-100 group-data-[state=open]:opacity-100 fine:group-hover:opacity-100 fine:group-active:opacity-100", oc = "group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] group-active:grid-cols-[1fr] group-data-[state=open]:grid-cols-[1fr]", sc = "group-hover:grid-cols-[0fr] group-focus-visible:grid-cols-[0fr] group-active:grid-cols-[0fr] group-data-[state=open]:grid-cols-[0fr]", lc = "group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 group-data-[state=open]:opacity-100";
function ac(n) {
  if (!Xe.isValidElement(n)) return String(n ?? "");
  const e = n.type, t = typeof e == "string" ? e : e.displayName || e.name || "icon", r = n.props;
  return `${t}|${r.className ?? ""}|${r.size ?? ""}`;
}
function Is({ icon: n, collapse: e = !1, iconWithLabel: t = !0, active: r = !1, gap: i = 6, reserve: o, roll: s = "up", coarseReveal: l = !1, children: a }) {
  const u = !!n, c = l && _e, d = c ? " delay-200" : "", f = c ? oc : nc, h = c ? sc : rc, m = c ? lc : ic, y = u && !t, x = !!e, b = r || !x, N = !y || x && !r, E = ac(n), [v, M] = re({ sig: E, node: n }), [S, F] = re(null);
  E !== v.sig && (M({ sig: E, node: n }), F(v.node)), de(() => {
    if (S == null) return;
    const T = window.setTimeout(() => F(null), 200);
    return () => window.clearTimeout(T);
  }, [S]);
  const q = S == null ? n : /* @__PURE__ */ I("span", { className: "relative inline-flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ p("span", { "aria-hidden": !0, className: `ui-icon-roll-out${s === "down" ? "-down" : ""} absolute inset-0 inline-flex items-center justify-center`, children: S }, `out:${v.sig}`),
    /* @__PURE__ */ p("span", { className: `ui-icon-roll-in${s === "down" ? "-down" : ""} inline-flex items-center justify-center`, children: n }, `in:${E}`)
  ] });
  return u ? /* @__PURE__ */ I(ct, { children: [
    y ? /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: `grid min-w-0 ${wo}${d} ${N ? `grid-cols-[1fr] ${h}` : "grid-cols-[0fr]"}`, children: /* @__PURE__ */ p("span", { className: "inline-flex min-w-0 items-center overflow-hidden", children: q }) }) : /* @__PURE__ */ p("span", { "data-kit-icon": !0, className: "shrink-0 inline-flex items-center justify-center", children: q }),
    /* @__PURE__ */ p("span", { "data-kit-label": !0, className: `grid min-w-0 ${wo}${d} ${b ? "grid-cols-[1fr]" : `grid-cols-[0fr] ${f}`}`, children: /* @__PURE__ */ p("span", { className: "min-w-0 overflow-hidden", children: /* @__PURE__ */ p(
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
  ] }) : /* @__PURE__ */ p(ct, { children: a });
}
const Gh = {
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
  revealOnHover: l = !1,
  keepLabelOnActive: a = !1,
  reserveLabel: u,
  iconRoll: c = "up",
  icon: d,
  collapse: f = !1,
  iconWithLabel: h = !0,
  touchReveal: m = !0,
  className: y = "",
  type: x = "button",
  children: b,
  onClick: N,
  onPointerDown: E,
  onPointerUp: v,
  onPointerCancel: M,
  disabled: S,
  ...F
}) {
  const q = Bt(), T = e ?? (q == null ? void 0 : q.mode) ?? "light", W = t ?? Ua(q), H = bn({ px: 10, py: 6, fs: 12 }, { px: 14, py: 9, fs: 14 }), J = bn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 9, fs: 14 }), X = bn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), Z = "", oe = "", pe = `${l ? "ui-reveal " : ""}ui-press inline-flex items-center font-semibold transition-colors cursor-pointer select-none whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed`, ae = "rounded", $ = "rounded-[var(--ui-radius-btn)]", D = {
    light: {
      active: "text-white",
      inactive: "text-zinc-500 hover:text-zinc-900"
    },
    dark: {
      active: "text-zinc-900",
      inactive: "text-zinc-400 hover:text-zinc-200"
    }
  }, P = {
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
  }, se = {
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
  }, V = { base: `${oe} bg-[var(--ui-btn-solid-bg)] hover:bg-[var(--ui-btn-solid-hover-bg)] border border-[color:var(--ui-btn-solid-border)] hover:border-[color:var(--ui-btn-solid-hover-border)] text-[color:var(--ui-btn-solid-text)]`, open: "bg-[var(--ui-btn-solid-hover-bg)]!" }, me = {
    light: {
      subtle: { base: `${Z} text-zinc-600 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900" },
      /* The primary fill is the identity header step, mode-independent (the
         app header is always dark chrome). Read from the `data-identity-accent`
         block the button carries, so a neutral modal keeps its project CTA. */
      primary: { base: `${oe} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: V,
      /* The outline is painted as an INSET SHADOW, not a border: the button
         keeps `subtle`'s exact box (same padding + height), so the two can sit
         side by side in a toolbar without a 2px step. */
      outline: {
        base: `${Z} text-zinc-700 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-900`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-900"
      },
      "danger-ghost": { base: `${Z} text-rose-600 hover:bg-rose-50`, open: "bg-rose-50!" }
    },
    dark: {
      subtle: { base: `${Z} text-zinc-400 hover:text-zinc-200 hover:bg-[var(--ui-btn-hover-bg)]`, open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-200" },
      primary: { base: `${oe} bg-[var(--ui-btn-primary-bg)] hover:bg-[var(--ui-btn-primary-hover-bg)] text-white`, open: "bg-[var(--ui-btn-primary-hover-bg)]!" },
      solid: V,
      outline: {
        base: `${Z} text-zinc-300 shadow-[inset_0_0_0_1px_var(--ui-border-strong)] hover:bg-[var(--ui-btn-hover-bg)] hover:text-zinc-100`,
        open: "bg-[var(--ui-btn-hover-bg)]! text-zinc-100"
      },
      "danger-ghost": { base: `${Z} text-red-400 hover:bg-rose-950/40`, open: "bg-rose-950/40!" }
    }
  }, Ce = F["data-state"] === "open", Y = me[T][n], be = n === "primary" || n === "solid" ? J : n.startsWith("tab") ? X : H, U = _e ? { padding: "8px 12px", fontSize: "14px", lineHeight: "20px", border: "1px solid transparent" } : { padding: "6px 8px", fontSize: "12px", lineHeight: "16px", border: "1px solid transparent" }, B = _(6, 8, qe()), A = _(28, 40, qe()), ye = W === "emerald" ? "emerald" : W ? "blue" : null, le = t === "emerald" ? "emerald" : t ? "blue" : (q == null ? void 0 : q.identityAccent) ?? "zinc", ke = "bg-[var(--ui-btn-active-bg)]! text-[color:var(--ui-btn-active-text)]!", Oe = {
    info: "bg-blue-600! hover:bg-blue-500! text-white!",
    success: "bg-emerald-600! hover:bg-emerald-500! text-white!",
    warning: "bg-amber-500! hover:bg-amber-400! text-zinc-950!",
    danger: "bg-rose-600! hover:bg-rose-500! text-white!"
  };
  let Ie;
  if (n === "tab") {
    const L = D[T];
    Ie = `${ae} ${r ? ye ? P[ye].active : L.active : ye ? P[ye][T === "light" ? "inactiveLight" : "inactiveDark"] : L.inactive}`;
  } else if (n === "tab-header") {
    const L = ye ? r ? k[ye].active : k[ye].inactive : r ? se.active : se.inactive;
    Ie = `${ae} ${L} ${Ce ? ye ? k[ye].open : se.open : ""}`;
  } else
    Ie = `${$} ${Y.base} ${Ce ? Y.open : ""}`, r && (Ie = `${Ie} ${i === "neutral" ? ke : Oe[i]}`);
  const fe = !!d && !o, we = o ? { width: A, height: A, padding: 0, gap: 0 } : s === "minimal" ? { ...U, gap: fe ? 0 : B } : { ...be, gap: fe ? 0 : B }, O = Hi(() => {
  }, S);
  return /* @__PURE__ */ p(
    "button",
    {
      type: x,
      "data-mode": T,
      "data-accent": q == null ? void 0 : q.accent,
      "data-surface": q == null ? void 0 : q.surface,
      "data-identity-accent": le,
      className: `${pe} ${o ? "justify-center" : ""} ${fe ? "group" : ""} ${Ie} ${y}`,
      "aria-pressed": r && !n.startsWith("tab") ? !0 : void 0,
      "data-active": r || void 0,
      style: we,
      disabled: S,
      onPointerDown: (L) => {
        O.onPointerDown(L), E == null || E(L);
      },
      onPointerUp: (L) => {
        O.onPointerUp(L), v == null || v(L);
      },
      onPointerCancel: (L) => {
        O.onPointerCancel(), M == null || M(L);
      },
      onClick: (L) => N == null ? void 0 : N(L),
      ...F,
      children: o ? b : /* @__PURE__ */ p(
        Is,
        {
          icon: d,
          collapse: f,
          iconWithLabel: h,
          coarseReveal: m,
          active: r && (n.startsWith("tab") || a),
          gap: B,
          reserve: u,
          roll: c,
          children: b
        }
      )
    }
  );
}
function zr({
  checked: n,
  indeterminate: e = !1,
  disabled: t = !1,
  indicator: r = "box",
  size: i,
  className: o = ""
}) {
  const s = qe(), l = i ?? _(14, 18, s);
  return r === "check" ? /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "check",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      style: { width: l, height: l },
      "aria-hidden": !0,
      children: e ? /* @__PURE__ */ p(sa, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : n ? /* @__PURE__ */ p(fr, { size: l, strokeWidth: 2.5, className: "text-[color:var(--ui-check-accent)]" }) : null
    }
  ) : /* @__PURE__ */ p(
    "span",
    {
      "data-selection-check": "box",
      className: `inline-flex shrink-0 items-center justify-center ${t ? "opacity-40" : ""} ${o}`,
      "aria-hidden": !0,
      children: /* @__PURE__ */ p(Wi, { checked: n, indeterminate: e, size: l })
    }
  );
}
function Rs({
  count: n,
  max: e,
  hiddenCount: t = 0,
  onClear: r,
  hero: i,
  clear: o = !0,
  theme: s,
  className: l = ""
}) {
  const a = qe(), u = _(10, 14, a), c = _(6, 9, a), d = _(11, 13, a), f = s === "light" ? "light" : "dark", h = s === "emerald" ? "emerald" : s === "blue" ? !0 : void 0, m = e !== void 0 ? `${n} of ${e} selected` : `${n} selected`;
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
          zt,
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
          zt,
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
function Qt(n) {
  return !!n.isComposing || n.keyCode === 229;
}
const qi = rn("dark"), $s = () => on(qi), Ki = rn({ "data-theme": "dark" }), cc = () => on(Ki);
function Ji() {
  const n = qe();
  return {
    padding: `${_(8, 12, n)}px ${_(12, 16, n)}px`,
    fontSize: `${_(12, 14, n)}px`,
    lineHeight: `${_(18, 22, n)}px`
  };
}
function uc() {
  const n = qe();
  return {
    paddingLeft: `${_(12, 16, n) + _(10, 14, n)}px`
  };
}
function Ds() {
  const n = qe();
  return {
    padding: `${_(6, 9, n)}px ${_(12, 16, n)}px ${_(2, 3, n)}px`,
    fontSize: `${_(10, 11, n)}px`,
    lineHeight: `${_(14, 16, n)}px`
  };
}
const dc = (n) => n ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs", ko = (n) => n ? "px-3 pt-3 pb-2" : "px-3 pt-2 pb-1", fc = (n) => n ? "text-xs" : "text-[10px]";
function Zr(n) {
  const e = _e && cs() > 0;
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
    headerPad: ko(e),
    headerText: `${ko(e)} font-semibold uppercase tracking-wider ${fc(e)} ui-label`,
    // Item padding
    itemPad: dc(e),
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
function Ls(n) {
  const e = [];
  return Xe.Children.forEach(n, (t) => {
    if (typeof t == "string" || typeof t == "number")
      e.push(String(t));
    else if (Xe.isValidElement(t)) {
      const r = t.props.children;
      (typeof r == "string" || typeof r == "number") && e.push(String(r));
    }
  }), e.join(" ").trim();
}
const Vi = rn({ chain: [], setChain: () => {
}, morph: !0, keyboardOpened: null, setKeyboardOpened: () => {
} }), pr = rn(null), Yi = () => on(pr), Ps = rn({ query: "", setQuery: () => {
} }), hc = () => on(Ps), Os = rn(null), pc = () => on(Os), mc = () => !0;
function ei(n) {
  const e = w([]), [t, r] = re(-1), [i, o] = re(!1), [s, l] = re(0), a = ie((f) => (e.current = [...e.current, f], l((h) => h + 1), () => {
    e.current = e.current.filter((h) => h !== f), l((h) => h + 1);
  }), []), u = ie((f, h) => {
    r(f), o(h === "pointer");
  }, []), c = ie(() => {
    o((f) => f && (r(-1), !1));
  }, []);
  return st(() => ({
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
function zs(n) {
  const e = Yi(), t = w(e);
  t.current = e;
  const r = w(null);
  de(() => {
    var a, u;
    const l = { label: n.label(), activate: n.activate, group: ((a = n.group) == null ? void 0 : a.trim()) || void 0, itemId: n.itemId };
    return r.current = l, (u = t.current) == null ? void 0 : u.register(l);
  }, []);
  const i = e && r.current ? e.items.indexOf(r.current) : -1, o = !!e && !n.disabled && i >= 0 && i === e.highlightedIndex;
  return { api: e, myIndex: i, highlighted: o, setPointer: (l) => {
    !n.disabled && e && l >= 0 && e.setHighlighted(l, "pointer");
  } };
}
function Ui(n, e, t, r) {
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
    var y, x, b, N, E, v;
    if (!s.current) return;
    const d = (y = l.current) == null ? void 0 : y.onSelectAll;
    if (d && (c.metaKey || c.ctrlKey) && c.key.toLowerCase() === "a") {
      c.preventDefault(), c.stopImmediatePropagation(), d();
      return;
    }
    const f = c.target;
    if (!!f && !!f.closest("input, textarea, [contenteditable]") && (c.key.length === 1 || c.key === "Enter" || c.key === "Escape")) {
      const M = (b = (x = l.current) == null ? void 0 : x.onFieldKey) == null ? void 0 : b.call(x, c);
      (!!((N = l.current) != null && N.onFieldKey) || o.current.items.length > 0) && (c.stopImmediatePropagation(), M && c.preventDefault());
      return;
    }
    const m = o.current.items;
    if (m.length !== 0) {
      if (c.key === "ArrowDown" || c.key === "ArrowUp") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = c.key === "ArrowDown" ? 1 : -1, S = (i.current + M + m.length) % m.length;
        o.current.setHighlighted(S, "keyboard");
      } else if (c.key === "ArrowRight") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = i.current;
        M >= 0 && M < m.length && m[M].submenu && m[M].activate();
      } else if (c.key === "ArrowLeft")
        c.preventDefault(), c.stopImmediatePropagation(), (v = (E = l.current) == null ? void 0 : E.onCloseSub) == null || v.call(E);
      else if (c.key === "Enter" || c.key === " ") {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = i.current;
        M >= 0 && M < m.length && m[M].activate();
      } else if (c.key.length === 1 && !c.ctrlKey && !c.metaKey && !c.altKey) {
        c.preventDefault(), c.stopImmediatePropagation();
        const M = Date.now(), S = (M - a.current.time > 500 ? "" : a.current.text) + c.key.toLowerCase();
        if (a.current = { text: S, time: M }, !S) return;
        const F = i.current + 1;
        for (let q = 0; q < m.length; q++) {
          const T = (F + q) % m.length;
          if (m[T].label.toLowerCase().startsWith(S)) {
            o.current.setHighlighted(T, "keyboard");
            return;
          }
        }
      }
    }
  });
}
function Gi(n, e, t, r, i, o, s) {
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
      const x = h.target;
      if (x && x.closest("input, textarea, [contenteditable]")) return;
    }
    l.current.items.length === 0 || !(h.key === "ArrowDown" || h.key === "ArrowUp" || h.key === "ArrowLeft" || h.key === "ArrowRight" || h.key === "Enter" || h.key === " " || h.key.length === 1 && !h.ctrlKey && !h.metaKey && !h.altKey) || (h.preventDefault(), h.stopImmediatePropagation(), t.current(h));
  });
}
function Xi(n, e) {
  const t = w(n);
  t.current = n;
  const r = w(!1);
  r.current || (r.current = !0, e.current = (i) => {
    if (!t.current) return;
    const o = i.currentTarget, s = o.querySelector("[data-menu-items]") ?? o;
    s.scrollHeight > s.clientHeight && (i.preventDefault(), s.scrollTop += i.deltaY);
  });
}
function ti({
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
  searchValue: x,
  onSearchValueChange: b,
  multiple: N
}) {
  const E = Bt(), v = Ts(s, E), M = v.theme, [S, F] = re([]), [q, T] = re(null), W = Qn(), H = zi(), J = w(null), X = w(null), Z = w(n);
  Z.current = n;
  const [oe, pe] = re(n), [ae, $] = re(""), D = f && x !== void 0, P = D ? x : ae, se = D ? b ?? (() => {
  }) : $, k = w(x ?? "");
  de(() => {
    n || (k.current = x ?? "");
  }, [n, x]);
  const V = D && P === k.current ? "" : P, me = Pi(), Ce = w(null), Y = qe(), be = {
    padding: `${_(8, 12, Y)}px ${_(12, 16, Y)}px`,
    fontSize: `${_(12, 14, Y)}px`
  }, [U, B] = re(0), A = f && !D;
  de(() => {
    var De;
    if (!A || !n) return;
    const R = (De = X.current) == null ? void 0 : De.querySelector("[data-menu-items]");
    if (!R) return;
    const G = () => B(R.offsetWidth - R.clientWidth);
    G();
    const ve = new ResizeObserver(G);
    return ve.observe(R), () => ve.disconnect();
  }, [n, A, P]);
  const ye = st(() => {
    if (!f) return;
    const R = V.trim().toLowerCase();
    return R ? (G) => {
      var ve;
      return y ? y(R, G.label, G.group) : G.label.toLowerCase().includes(R) || (((ve = G.group) == null ? void 0 : ve.toLowerCase().includes(R)) ?? !1);
    } : mc;
  }, [V, f, y]), le = ei(ye), ke = f && V.trim() !== "" && le.items.length === 0, Oe = !!N, Ie = le.allItems.map((R) => R.itemId).filter((R) => !!R), fe = le.items.map((R) => R.itemId).filter((R) => !!R), we = Es({
    mode: "draft",
    selectedIds: (N == null ? void 0 : N.selectedIds) ?? As,
    itemIds: Ie,
    visibleIds: fe,
    max: N == null ? void 0 : N.max,
    disabledIds: N == null ? void 0 : N.disabledIds,
    indicator: N == null ? void 0 : N.indicator,
    onCommit: N == null ? void 0 : N.onCommit
  }), O = w(we.reset);
  O.current = we.reset;
  const L = typeof (N == null ? void 0 : N.commitLabel) == "function" ? N.commitLabel(we.count) : (N == null ? void 0 : N.commitLabel) ?? `Select ${we.count}`;
  de(() => {
    if (n)
      return pe(!0), D || $(""), le.setHighlighted(d ?? -1, "keyboard"), O.current(), Ss(() => {
        t == null || t(!1), e == null || e();
      });
    F([]);
  }, [n, d, t, e]), de(() => {
    if (!n || !H) return;
    const R = (G) => {
      if (G.pointerType !== "touch") return;
      const ve = G.target;
      ve && (X.current && X.current.contains(ve) || J.current && J.current.contains(ve) || ve instanceof Element && ve.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]') || (t == null || t(!1), e == null || e()));
    };
    return H.addEventListener("pointerdown", R, { capture: !0 }), () => H.removeEventListener("pointerdown", R, { capture: !0 });
  }, [n, H, t, e]);
  const xe = ie(() => {
    const R = J.current;
    if (!R) return null;
    const G = R.getBoundingClientRect();
    return { left: G.left, top: G.top, width: G.width, height: G.height };
  }, []), ne = Xr({
    visible: n,
    morph: a,
    anchor: xe,
    onClosed: () => pe(!1)
  }), Ee = w(() => {
  }), $e = w(() => {
  }), Me = w(() => {
  }), pt = ie((R) => {
    if (R.key === "Enter") {
      if (Qt(R)) return !0;
      const G = le.highlightedIndex, ve = le.items[G >= 0 ? G : 0];
      return ve == null || ve.activate(), !0;
    }
    return R.key === "Escape" ? (t == null || t(!1), e == null || e(), !0) : !1;
  }, [le, t, e]);
  Ui(n && S.length === 0, le, Ee, {
    onFieldKey: pt,
    onSelectAll: Oe ? () => we.setAll(!0) : void 0
  }), Xi(n, $e), Gi(n, le, Ee, X, S.length > 0, Me, {
    ignoreFields: D,
    selectAll: Oe
  });
  const Ke = w(null), je = ie((R) => {
    var G;
    if (R) {
      R.addEventListener("keydown", Ee.current, { capture: !0 }), R.addEventListener("wheel", $e.current, { passive: !1 });
      const ve = R.ownerDocument;
      Ke.current = ve, ve.addEventListener("keydown", Me.current, { capture: !0 }), ut(!0);
    } else
      (G = Ke.current) == null || G.removeEventListener("keydown", Me.current, { capture: !0 }), Ke.current = null, ut(!1);
    X.current = R, ne(R);
  }, [ne]), [mt, jt] = re({ top: 0, left: 0, maxH: xs, side: "bottom", ready: !1 }), [en, Ye] = re(0), [Lt, ut] = re(!1);
  de(() => {
    n && J.current && Ye(J.current.getBoundingClientRect().width);
  }, [n]), bs({
    anchorRef: J,
    panelRef: X,
    open: n && Lt,
    maxHeight: c,
    onPosition: jt
  }), de(() => {
    var R;
    if (mt.ready && n) {
      if (f) {
        (R = Ce.current ?? J.current) == null || R.focus();
        return;
      }
      const G = X.current;
      G && G.ownerDocument.activeElement !== G && !G.contains(G.ownerDocument.activeElement) && G.focus();
    }
  }, [mt.ready, n, f]), de(() => {
    if (!n || !f) return;
    if (le.items.length === 0) {
      le.highlightedIndex !== -1 && le.setHighlighted(-1, "keyboard");
      return;
    }
    const R = le.highlightedIndex;
    (R < 0 || R >= le.items.length) && le.setHighlighted(0, "keyboard");
  }, [n, P, f, le.items.length]), Qe(() => {
    var G;
    if (!n || le.highlightedIndex < 0 || le.pointerDriven) return;
    const R = (G = X.current) == null ? void 0 : G.querySelector(`[data-ei="${le.highlightedIndex}"]`);
    cn(R, "nearest");
  }, [n, le.highlightedIndex, le.pointerDriven]);
  const Ct = ie((R) => {
    if (!(!R && !Z.current)) {
      if (!R && Le.current) {
        if (D) return;
        tt.current = !0;
      }
      t ? t(R) : R || e == null || e();
    }
  }, [t, e]), Rt = w(oe);
  Rt.current = oe;
  const Le = w(!1), tt = w(!1), xt = ie(() => {
    if (!Z.current && Rt.current) {
      if (tt.current) {
        tt.current = !1, Le.current = !1;
        return;
      }
      t == null || t(!0);
    }
  }, [t]), Je = Xe.isValidElement(r) ? r : null, rt = w(!1), Ht = ie(() => {
    const R = J.current;
    R && (rt.current = !0, R.focus(), setTimeout(() => {
      rt.current = !1;
    }, 0));
  }, []), Pt = Je ? Xe.cloneElement(Je, {
    ref: (R) => {
      J.current = R;
      const G = Je.props.ref;
      typeof G == "function" ? G(R) : G && (G.current = R);
    },
    /* Radix's trigger primitive merges `type="button"` onto the child; a
       text field trigger-as-search must stay a text field. */
    ...D ? { type: Je.props.type ?? "text" } : {},
    ...D ? {
      /* A text field that opens a list IS a combobox, and the highlighted
         row must be announced — the field is outside the popup, so the
         only link screen readers get is `aria-activedescendant`. */
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-controls": n ? `${me}-content` : void 0,
      "aria-activedescendant": n && le.highlightedIndex >= 0 ? `${me}-opt-${le.highlightedIndex}` : void 0
    } : {},
    onPointerDownCapture: (R) => {
      var G, ve;
      (ve = (G = Je.props).onPointerDownCapture) == null || ve.call(G, R), Le.current = !0, tt.current = !1, setTimeout(() => {
        Le.current = !1;
      }, 0);
    },
    onPointerDown: (R) => {
      var G, ve;
      if ((ve = (G = Je.props).onPointerDown) == null || ve.call(G, R), D) {
        R.preventDefault();
        const De = Z.current;
        De || t == null || t(!0);
        const Ue = J.current;
        Ue == null || Ue.focus(), !De && Ue instanceof HTMLInputElement && Ue.select();
      } else !Z.current && Rt.current && !tt.current && (t == null || t(!0));
    },
    /* Space is a printable search character, but Radix treats it as the
       trigger's open/close key. Keep it in the field. */
    onKeyDownCapture: (R) => {
      var G, ve;
      (ve = (G = Je.props).onKeyDownCapture) == null || ve.call(G, R), D && R.key === " " && R.stopPropagation();
    },
    onClick: (R) => {
      var G, ve;
      (ve = (G = Je.props).onClick) == null || ve.call(G, R), xt();
    },
    /* A kit-driven focus restore is not a user focus (see above). */
    onFocus: (R) => {
      var G, ve;
      if (rt.current) {
        rt.current = !1;
        return;
      }
      (ve = (G = Je.props).onFocus) == null || ve.call(G, R);
    },
    /* Focus leaving the field ends the search session: Tab (or any focus
       move that does not land in the panel) must close the list, not leave
       an orphan panel floating with the keyboard elsewhere. The panel's
       own focused row is legitimate — keep it open for the pending click. */
    onBlur: (R) => {
      var ve, De, Ue, vt;
      if ((De = (ve = Je.props).onBlur) == null || De.call(ve, R), !D || !Z.current) return;
      const G = R.relatedTarget;
      G && ((Ue = X.current) != null && Ue.contains(G) || (vt = J.current) != null && vt.contains(G)) || setTimeout(() => {
        var ce;
        const C = J.current;
        if (!C || !Z.current) return;
        const ee = C.ownerDocument.activeElement;
        ee && (C.contains(ee) || (ce = X.current) != null && ce.contains(ee)) || (t == null || t(!1), e == null || e());
      }, 0);
    },
    /* Combobox mode (externalSearch): the trigger field IS the search box,
       so it also drives the menu's keyboard — arrows move the single
       highlight and Enter activates the highlighted (or first visible)
       row. Filtering itself follows the VALUE (see filterQuery), so no
       input method is special-cased here. */
    onKeyDown: (R) => {
      var G, ve;
      if ((ve = (G = Je.props).onKeyDown) == null || ve.call(G, R), !(!D || !Z.current)) {
        if (R.key === "ArrowDown" || R.key === "ArrowUp") {
          R.preventDefault();
          const De = le.items;
          if (De.length === 0) return;
          const Ue = R.key === "ArrowDown" ? 1 : -1, vt = (le.highlightedIndex + Ue + De.length) % De.length;
          le.setHighlighted(vt, "keyboard");
        } else if (R.key === "Enter") {
          if (R.preventDefault(), Qt(R)) return;
          const De = le.highlightedIndex, Ue = le.items[De >= 0 ? De : 0];
          Ue == null || Ue.activate();
        }
      }
    }
  }) : r, Et = /* @__PURE__ */ I("div", { "data-menu-search-empty": !0, className: "px-3 py-3 text-center", children: [
    /* @__PURE__ */ I("div", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: [
      "No matches for “",
      V.trim(),
      "”"
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-[color:var(--ui-text-faint)]", children: "Try a different search." })
  ] }), $t = A || Oe, dt = `ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] min-w-0 ${$t ? "overflow-hidden" : "overflow-y-auto scrollbar-custom"}`;
  return /* @__PURE__ */ I(We.Root, { open: n || oe, onOpenChange: Ct, modal: !1, children: [
    /* @__PURE__ */ p(We.Trigger, { asChild: !0, children: Pt }),
    /* @__PURE__ */ p(We.Portal, { container: W ?? void 0, children: /* @__PURE__ */ p(qi.Provider, { value: M, children: /* @__PURE__ */ p(Ki.Provider, { value: v.attrs, children: /* @__PURE__ */ p(Vi.Provider, { value: { chain: S, setChain: F, morph: a, keyboardOpened: q, setKeyboardOpened: T }, children: /* @__PURE__ */ p(pr.Provider, { value: le, children: /* @__PURE__ */ p(Ps.Provider, { value: { query: P, setQuery: se }, children: /* @__PURE__ */ p(Ms.Provider, { value: Oe ? we : null, children: /* @__PURE__ */ p(Os.Provider, { value: me, children: /* @__PURE__ */ I(
      We.Content,
      {
        id: `${me}-content`,
        ref: je,
        tabIndex: D ? void 0 : -1,
        ...v.attrs,
        "data-ui-fixed": !0,
        className: `${dt} ${o || ""} ${u || ""}`,
        style: {
          touchAction: "manipulation",
          position: "fixed",
          left: mt.left,
          top: mt.top,
          /* No width class: the menu sizes to its CONTENT (text must
             never clip) but never narrower than the trigger — the
             min-width floor keeps the trigger-matched look. */
          minWidth: o ? void 0 : en || void 0,
          maxHeight: mt.maxH,
          visibility: mt.ready ? "visible" : "hidden"
        },
        onPointerLeave: le.pointerLeave,
        onPointerDownOutside: (R) => {
          const G = R.target;
          G != null && G.closest('[role="menu"], [data-radix-menu-content]') && R.preventDefault(), G && J.current && J.current.contains(G) && R.preventDefault();
        },
        onInteractOutside: (R) => {
          R.type === "dismissableLayer.focusOutside" && S.length > 0 && R.preventDefault();
        },
        onFocusCapture: D ? (R) => {
          R.target === R.currentTarget && (R.stopPropagation(), Ht());
        } : void 0,
        onFocusOutside: D ? (R) => {
          var ve;
          const G = R.target;
          G && (G === J.current || (ve = J.current) != null && ve.contains(G)) && R.preventDefault();
        } : void 0,
        onCloseAutoFocus: D ? (R) => {
          R.preventDefault(), Ht();
        } : void 0,
        children: [
          A && /* @__PURE__ */ p("div", { className: "shrink-0 px-0 pt-1 pb-1", style: { paddingRight: U }, children: /* @__PURE__ */ I("div", { "data-menu-search": !0, className: "ui-item ui-item-highlighted flex items-center gap-2 rounded", style: be, children: [
            m !== null && /* @__PURE__ */ p("span", { "data-menu-search-icon": !0, className: "ui-icon w-3.5 h-3.5 shrink-0 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full", children: m === void 0 ? /* @__PURE__ */ p(Dr, {}) : m }),
            /* @__PURE__ */ p(
              "input",
              {
                ref: Ce,
                value: P,
                onChange: (R) => se(R.target.value),
                placeholder: h ?? "Search…",
                className: "flex-1 min-w-0 bg-transparent outline-none text-current placeholder:text-current placeholder:opacity-50 cursor-text"
              }
            ),
            P ? /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Clear search",
                className: "shrink-0 ui-icon-btn rounded flex items-center justify-center p-1 -m-1",
                onPointerDown: (R) => R.stopPropagation(),
                onClick: () => {
                  var R;
                  se(""), (R = Ce.current) == null || R.focus();
                },
                children: /* @__PURE__ */ p(In, { className: "w-3.5 h-3.5" })
              }
            ) : /* @__PURE__ */ p("span", { className: "w-3.5 h-3.5 shrink-0" })
          ] }) }),
          $t ? /* @__PURE__ */ I("div", { "data-menu-items": !0, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: [
            l,
            ke && Et
          ] }) : /* @__PURE__ */ I(ct, { children: [
            l,
            ke && Et
          ] }),
          Oe && (N == null ? void 0 : N.footer) !== !1 && /* @__PURE__ */ p(
            Rs,
            {
              count: we.count,
              max: N == null ? void 0 : N.max,
              hiddenCount: (N == null ? void 0 : N.hiddenNote) === !1 ? 0 : we.hiddenCount,
              clear: (N == null ? void 0 : N.clear) !== !1,
              theme: M,
              onClear: we.clear,
              hero: {
                label: L,
                onClick: () => {
                  we.commit(), Ct(!1);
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
function gc({
  item: n,
  isActive: e,
  itemSize: t,
  itemRender: r,
  closeOnSelect: i,
  onSelect: o,
  d: s
}) {
  const l = Hi(() => o(n.id));
  return /* @__PURE__ */ p(
    We.Item,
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
function Xh({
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
  align: x,
  label: b,
  header: N,
  itemLabel: E,
  trigger: v,
  minItems: M = 1,
  itemRender: S,
  morph: F = !0,
  contentClassName: q
}) {
  const T = Zr(), W = Ji(), [H, J] = re(null), [X, Z] = re(""), oe = w(X);
  oe.current = X;
  const pe = w(null), ae = w(null), [$, D] = re(null), P = ie((Y) => {
    ae.current = Y, D(Y);
  }, []), se = Cs({
    open: n,
    scroller: () => ae.current,
    row: () => {
      var Y;
      return ((Y = ae.current) == null ? void 0 : Y.querySelector('[data-active="1"]')) ?? null;
    }
  });
  de(() => {
    if (!n) return;
    const Y = (U) => {
      var Ie, fe;
      const B = U.target;
      if (B && B.closest("input, textarea, [contenteditable]")) {
        if (H && B === pe.current)
          if (U.key === "Enter") {
            if (U.preventDefault(), U.stopImmediatePropagation(), Qt(U)) return;
            V();
          } else U.key === "Escape" && (U.preventDefault(), U.stopImmediatePropagation(), me());
        return;
      }
      const A = (Ie = ae.current) == null ? void 0 : Ie.closest(".ui-menu");
      if (!A || !A.contains(U.target)) return;
      const ye = A.ownerDocument, le = [...A.querySelectorAll('[data-im-row] > [role="menuitem"]:first-child')], ke = [...A.querySelectorAll(':scope > div:last-child > [role="menuitem"]')], Oe = [...le, ...ke];
      if (U.key === "ArrowDown" || U.key === "ArrowUp") {
        U.preventDefault(), U.stopImmediatePropagation();
        const we = ye.activeElement;
        let O = we ? Oe.indexOf(we) : -1;
        if (O < 0 && we) {
          const Ee = we.closest("[data-im-row]"), $e = Ee == null ? void 0 : Ee.querySelector('[role="menuitem"]:first-child');
          $e && (O = le.indexOf($e));
        }
        const L = U.key === "ArrowDown" ? 1 : -1, xe = O < 0 ? L === 1 ? 0 : Oe.length - 1 : (O + L + Oe.length) % Oe.length, ne = Oe[xe];
        ne == null || ne.focus({ preventScroll: !0 }), cn((ne == null ? void 0 : ne.closest("[data-im-row]")) ?? ne, "nearest", ae.current);
        return;
      }
      if (U.key === "ArrowLeft" || U.key === "ArrowRight") {
        const we = ye.activeElement, O = we == null ? void 0 : we.closest("[data-im-row]");
        if (!O) return;
        U.preventDefault(), U.stopImmediatePropagation();
        const L = [...O.querySelectorAll('[role="menuitem"]')].slice(1);
        if (L.length === 0) return;
        const xe = we && O.contains(we) ? L.indexOf(we) : -1, ne = U.key === "ArrowRight" ? 1 : -1, Ee = xe < 0 ? 0 : (xe + ne + L.length) % L.length;
        (fe = L[Ee]) == null || fe.focus({ preventScroll: !0 });
        return;
      }
    }, be = ($ == null ? void 0 : $.ownerDocument) ?? null;
    return be == null || be.addEventListener("keydown", Y, { capture: !0 }), () => be == null ? void 0 : be.removeEventListener("keydown", Y, { capture: !0 });
  }, [n, H, $]), de(() => {
    if (!H) return;
    const Y = t.find((A) => A.id === H);
    Y && !X && Z(Y.name);
    const be = requestAnimationFrame(() => {
      const A = pe.current;
      A && (A.focus(), A.select());
    });
    let U = 0;
    const B = window.setInterval(() => {
      const A = pe.current;
      if (U++, !A || U > 12) {
        clearInterval(B);
        return;
      }
      A.ownerDocument.activeElement !== A && (A.focus(), A.select());
    }, 50);
    return () => {
      cancelAnimationFrame(be), clearInterval(B);
    };
  }, [H]), de(() => {
    if (H) {
      const Y = t.find((be) => be.id === H);
      Y && !X && Z(Y.name);
    }
  }, [H, t]);
  const k = (Y, be) => {
    J(Y), Z(be);
  }, V = () => {
    H && oe.current.trim() && o(H, oe.current.trim()), J(null);
  }, me = () => {
    J(null);
  }, Ce = E || N.replace(/S$/, "").replace(/s$/, "");
  return /* @__PURE__ */ I(ti, { open: n, onOpenChange: (Y) => {
    Y ? (J(null), Z("")) : (H && X.trim() && o(H, X.trim()), J(null), Z("")), (!Y || !m) && e(Y);
  }, width: "w-80", theme: y, align: x, trigger: v, morph: F, contentClassName: q, children: [
    /* @__PURE__ */ p("div", { className: `shrink-0 ${T.headerText}`, children: N }),
    /* @__PURE__ */ p("div", { ref: P, "data-im-list": !0, onPointerEnter: se.engage, onPointerDown: se.engage, className: "flex-1 min-h-0 overflow-y-auto scrollbar-custom flex flex-col", children: t.map((Y) => {
      const be = Y.id === r, U = H === Y.id;
      return /* @__PURE__ */ p("div", { "data-im-row": Y.id, "data-active": be ? "1" : void 0, className: `scroll-my-4 flex items-center gap-1 rounded ${be || U ? T.rowActiveBg : T.rowHoverBg} ${H && !U ? "opacity-40 pointer-events-none" : ""}`, children: U ? /* @__PURE__ */ I(ct, { children: [
        /* @__PURE__ */ p("div", { className: "flex-1 min-w-0 flex items-center", children: /* @__PURE__ */ p(
          "input",
          {
            ref: pe,
            autoFocus: !0,
            value: X,
            onChange: (B) => Z(B.target.value),
            onKeyDown: (B) => {
              if (B.key === "Enter") {
                if (B.preventDefault(), B.stopPropagation(), Qt(B)) return;
                V();
              }
              B.key === "Escape" && (B.preventDefault(), B.stopPropagation(), me());
            },
            className: "w-full outline-none bg-transparent placeholder:text-current placeholder:opacity-50",
            style: W
          }
        ) }),
        /* @__PURE__ */ p(
          We.Item,
          {
            className: `shrink-0 ${T.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${T.editConfirm}`,
            onSelect: (B) => {
              B.preventDefault(), V();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ p(fr, { className: T.btnIcon })
          }
        ),
        /* @__PURE__ */ p(
          We.Item,
          {
            className: `shrink-0 ${T.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${T.editCancel}`,
            onSelect: (B) => {
              B.preventDefault(), me();
            },
            onTouchStart: () => {
            },
            children: /* @__PURE__ */ p(In, { className: T.btnIcon })
          }
        )
      ] }) : /* @__PURE__ */ I(ct, { children: [
        /* @__PURE__ */ p(
          gc,
          {
            item: Y,
            isActive: be,
            itemSize: W,
            itemRender: S,
            closeOnSelect: h,
            onSelect: i,
            d: T
          }
        ),
        /* @__PURE__ */ p(
          We.Item,
          {
            className: `shrink-0 ${T.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${be ? T.btnActive : T.btnBase}`,
            onSelect: (B) => {
              B.preventDefault(), k(Y.id, Y.name);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ p(la, { className: T.btnIcon })
          }
        ),
        /* @__PURE__ */ p(
          We.Item,
          {
            className: `shrink-0 ${T.btnSize} rounded flex items-center justify-center outline-none cursor-pointer ${be ? T.btnActive : T.btnBase}`,
            onSelect: (B) => {
              B.preventDefault();
              const A = s(Y.id);
              A && k(A, `${Y.name} Copy`);
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: /* @__PURE__ */ p(ns, { className: T.btnIcon })
          }
        ),
        /* @__PURE__ */ p(
          We.Item,
          {
            className: `shrink-0 ${T.btnSize} rounded flex items-center justify-center outline-none cursor-pointer mr-1 ${t.length <= M ? T.btnDisabled : be ? T.btnDangerActive : T.btnDanger}`,
            onSelect: (B) => {
              B.preventDefault(), l(Y.id);
            },
            onTouchStart: () => {
            },
            disabled: m || t.length <= M,
            children: /* @__PURE__ */ p(Si, { className: T.btnIcon })
          }
        )
      ] }) }, Y.id);
    }) }),
    /* @__PURE__ */ I("div", { className: `shrink-0 ${H ? "opacity-40 pointer-events-none" : ""}`, children: [
      d && /* @__PURE__ */ I(ct, { children: [
        /* @__PURE__ */ p(We.Separator, { className: T.separator }),
        /* @__PURE__ */ I(
          We.Item,
          {
            className: `w-full text-left ${T.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${T.itemDefault} ui-row`,
            onSelect: (Y) => {
              Y.preventDefault(), d();
            },
            onTouchStart: () => {
            },
            disabled: m,
            children: [
              /* @__PURE__ */ p(rs, { className: `${T.btnIcon} ${T.icon}` }),
              "Reset to Default"
            ]
          }
        )
      ] }),
      (a || u || c || f) && /* @__PURE__ */ p(We.Separator, { className: T.separator }),
      a && /* @__PURE__ */ I(
        We.Item,
        {
          className: `w-full text-left ${T.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${T.itemDefault} ui-row`,
          onSelect: (Y) => {
            Y.preventDefault();
            const be = a();
            be && k(be, "");
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Yr, { className: `${T.btnIcon} ${T.icon}` }),
            "New ",
            Ce
          ]
        }
      ),
      u && /* @__PURE__ */ I(
        We.Item,
        {
          className: `w-full text-left ${T.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${T.itemDefault} ui-row`,
          onSelect: (Y) => {
            Y.preventDefault(), u();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ I("svg", { className: `${T.btnIcon} ${T.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "7 10 12 15 17 10" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
            ] }),
            "Import"
          ]
        }
      ),
      c && /* @__PURE__ */ I(
        We.Item,
        {
          className: `w-full text-left ${T.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${T.itemDefault} ui-row`,
          onSelect: (Y) => {
            Y.preventDefault(), c();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ I("svg", { className: `${T.btnIcon} ${T.icon}`, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
              /* @__PURE__ */ p("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
              /* @__PURE__ */ p("polyline", { points: "17 8 12 3 7 8" }),
              /* @__PURE__ */ p("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
            ] }),
            "Export"
          ]
        }
      ),
      f && /* @__PURE__ */ I(
        We.Item,
        {
          className: `w-full text-left ${T.itemPad} rounded flex items-center gap-2 transition-colors outline-none cursor-pointer select-none ${T.itemDefault} ui-row`,
          onSelect: (Y) => {
            Y.preventDefault(), f();
          },
          onTouchStart: () => {
          },
          disabled: m,
          children: [
            /* @__PURE__ */ p(Si, { className: `${T.btnIcon} ${T.icon}` }),
            "Trash"
          ]
        }
      )
    ] })
  ] });
}
function Fs({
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
  $s();
  const f = Zr(), h = Ji(), m = Ds(), y = w(!1), x = w(null), b = ec(), N = !!b && d !== void 0, E = b && d !== void 0 ? b.isSelected(d) : l, v = t || (b && d !== void 0 ? !b.canToggle(d) : !1), M = () => {
    v || (b && d !== void 0 ? b.toggle(d) : n());
  }, S = Hi(M, v), { myIndex: F, highlighted: q, setPointer: T, api: W } = zs({
    label: () => Ls(o),
    activate: M,
    disabled: v,
    group: c,
    itemId: d
  }), { query: H } = hc(), J = H.trim() !== "" && F < 0, X = pc(), Z = c == null ? void 0 : c.trim(), oe = !!Z && F >= 0 && (F === 0 || ((D = W == null ? void 0 : W.items[F - 1]) == null ? void 0 : D.group) !== Z), pe = Z && b ? ((W == null ? void 0 : W.items) ?? []).filter((P) => P.group === Z && P.itemId).map((P) => P.itemId).filter((P) => !b.isDisabled(P)) : [], ae = b && pe.length > 0 ? b.groupState(pe) : "none", $ = r === "danger" ? f.itemDanger : f.itemDefault;
  return /* @__PURE__ */ I(ct, { children: [
    oe && /* @__PURE__ */ p(
      "div",
      {
        "data-menu-group": Z,
        role: "presentation",
        className: `ui-label shrink-0 select-none font-semibold uppercase tracking-wider ${b && pe.length > 0 ? "" : "pointer-events-none"}`,
        style: m,
        children: b && pe.length > 0 ? /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `Select all ${Z}`,
              onMouseDown: (P) => P.preventDefault(),
              onClick: () => b.toggleGroup(pe),
              className: "flex shrink-0 cursor-pointer items-center justify-center rounded pointer-events-auto",
              children: /* @__PURE__ */ p(
                zr,
                {
                  checked: ae === "all",
                  indeterminate: ae === "some",
                  indicator: b.indicator
                }
              )
            }
          ),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Z })
        ] }) : Z
      }
    ),
    /* @__PURE__ */ I(
      We.Item,
      {
        ref: x,
        id: X && F >= 0 ? `${X}-opt-${F}` : void 0,
        "data-ei": F >= 0 ? F : void 0,
        ...N ? { role: "menuitemcheckbox", "aria-checked": E } : {},
        style: { ...h, display: J ? "none" : void 0 },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${$} ${N ? "" : l ? "ui-item-selected" : ""} ${q ? "ui-item-highlighted" : ""} ${v ? "opacity-30 pointer-events-none" : ""} ${i}`,
        onSelect: (P) => {
          if (y.current) {
            y.current = !1;
            return;
          }
          if (S.takeGhost()) {
            P.preventDefault();
            return;
          }
          if (S.suppressSelect()) {
            (s || N) && P.preventDefault();
            return;
          }
          if (N) {
            P.preventDefault(), b && d !== void 0 && b.toggle(d);
            return;
          }
          s && P.preventDefault(), n();
        },
        onClick: S.onClick,
        onPointerDown: S.onPointerDown,
        onPointerUp: S.onPointerUp,
        onPointerCancel: S.onPointerCancel,
        onPointerEnter: () => {
          T(F);
        },
        onTouchStart: () => {
        },
        disabled: v,
        children: [
          N && /* @__PURE__ */ p(zr, { checked: E, disabled: v, indicator: b.indicator }),
          e && /* @__PURE__ */ p("span", { className: `${f.icon} shrink-0`, children: e }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: o }),
          u && /* @__PURE__ */ p("span", { className: "shrink-0 ml-1 flex items-center", children: u }),
          a && /* @__PURE__ */ p(
            "span",
            {
              className: `shrink-0 ml-1 p-0.5 rounded ${f.rightAction}`,
              title: a.title,
              onPointerDown: (P) => {
                P.stopPropagation(), P.preventDefault(), y.current = !0, a.onClick();
              },
              onPointerUp: (P) => P.stopPropagation(),
              onClick: (P) => {
                P.stopPropagation(), P.preventDefault();
              },
              children: a.icon
            }
          )
        ]
      }
    )
  ] });
}
function yc({ id: n, label: e, icon: t, width: r, side: i = "right", children: o, contentClassName: s, touchPresentation: l }) {
  const { chain: a, setChain: u, morph: c, keyboardOpened: d, setKeyboardOpened: f } = on(Vi), h = a.includes(n), m = l ?? "replace", y = _e && m === "accordion", x = _e && m === "replace", b = a[a.length - 1] === n;
  $s();
  const N = cc(), E = Qn(), v = w(null), M = w(null), S = w(null), F = w(0), q = w(0), T = w(null), [W, H] = re(h), [J, X] = re(!1), Z = !h && W;
  de(() => {
    h && H(!0);
  }, [h]);
  const oe = () => u((O) => {
    const L = O.indexOf(n);
    return L >= 0 ? O.slice(0, L) : O;
  }), pe = (O, L) => {
    var pt;
    const xe = (pt = v.current) == null ? void 0 : pt.ownerDocument;
    if (!xe) return;
    let ne = 0;
    const Ee = () => {
      xe.removeEventListener("click", $e, !0), xe.removeEventListener("pointerdown", Me, !0), ne && window.clearTimeout(ne);
    }, $e = (Ke) => {
      if (Math.hypot(Ke.clientX - O, Ke.clientY - L) > 14) {
        Ee();
        return;
      }
      const je = Ke.target;
      if (je != null && je.closest('[role="menuitem"]')) {
        Ee();
        return;
      }
      Ke.preventDefault(), Ke.stopImmediatePropagation(), Ee();
    }, Me = () => Ee();
    xe.addEventListener("click", $e, !0), xe.addEventListener("pointerdown", Me, !0), ne = window.setTimeout(Ee, 600);
  }, ae = () => {
    if (x && qn(c)) {
      const O = M.current, L = S.current;
      if (O && L && O.isConnected && L.isConnected) {
        const xe = O.getBoundingClientRect();
        delete L.dataset.submenuOpen, delete L.dataset.submenuInert, O.style.visibility = "hidden", Or(q, L, xe);
      }
    }
    oe();
  }, $ = ei(), D = Yi(), P = w(D);
  P.current = D;
  const se = w(null);
  de(() => {
    var L;
    const O = {
      label: e,
      activate: () => {
        f(n), u((xe) => xe.includes(n) ? xe : [...xe, n]);
      },
      submenu: !0
    };
    return se.current = O, (L = P.current) == null ? void 0 : L.register(O);
  }, []);
  const k = D && se.current ? D.items.indexOf(se.current) : -1, V = k >= 0 && k === D.highlightedIndex, me = ie(() => {
    const O = v.current;
    if (!O) return null;
    const L = O.getBoundingClientRect();
    return { left: L.left, top: L.top, width: L.width, height: L.height };
  }, []), Ce = Xr({
    visible: h,
    /* Replace owns the transition (FLIP via playRectMorph on both edges);
       the generic scale/fade would fight it. Desktop side flyouts keep it. */
    morph: c && !x,
    anchor: me,
    onClosed: () => H(!1)
  }), Y = w(() => {
  }), be = w(() => {
  }), U = w(() => {
  });
  Ui(h && b, $, Y, {
    onCloseSub: () => {
      ae(), D && k >= 0 && D.setHighlighted(k, "keyboard");
    }
  });
  const B = w(d);
  B.current = d, de(() => {
    h && (B.current === n ? ($.setHighlighted(0, "keyboard"), requestAnimationFrame(() => {
      var O;
      return (O = M.current) == null ? void 0 : O.focus();
    }), f(null)) : $.setHighlighted(-1, "keyboard"));
  }, [h]), Xi(h, be), Gi(h, $, Y, M, !b, U), de(() => {
    if (!y || !h) return;
    const O = v.current, L = (O == null ? void 0 : O.closest("[data-submenu-panel]")) ?? (O == null ? void 0 : O.closest('[role="menu"]'));
    if (L)
      return L.dataset.submenuOpen = "accordion", () => {
        delete L.dataset.submenuOpen;
      };
  }, [y, h]);
  const [A, ye] = re(null);
  Qe(() => {
    if (!h || !_e || y) {
      ye(null);
      return;
    }
    const O = v.current, L = O == null ? void 0 : O.closest('[role="menu"]');
    if (!O || !L) return;
    S.current = L;
    const xe = O.getBoundingClientRect(), ne = L.getBoundingClientRect(), Ee = parseInt(getComputedStyle(L).zIndex, 10) || 0;
    ye({
      presentation: "replace",
      sideOffset: ne.left - xe.right,
      alignOffset: ne.top - xe.top,
      width: ne.width,
      childZ: Ee + 2
    }), L.dataset.submenuOpen = "replace", M.current && qn(c) && (M.current.style.visibility = "hidden");
    const $e = window.setTimeout(() => {
      L.isConnected && (L.dataset.submenuInert = "replace");
    }, 320);
    return () => {
      window.clearTimeout($e), delete L.dataset.submenuOpen, delete L.dataset.submenuInert, S.current === L && (S.current = null);
    };
  }, [h, m]), Qe(() => {
    if (!h || !x || !A || !J || !qn(c)) return;
    const O = M.current, L = S.current;
    if (!O || !L) return;
    O.style.visibility = "hidden";
    let xe = 0, ne = 0;
    return xe = requestAnimationFrame(() => {
      ne = requestAnimationFrame(() => {
        if (!O.isConnected || !L.isConnected) return;
        const Ee = L.getBoundingClientRect();
        !Ee.width || !Ee.height || (O.style.visibility = "visible", Or(F, O, Ee));
      });
    }), () => {
      cancelAnimationFrame(xe), cancelAnimationFrame(ne);
    };
  }, [h, x, A, J]), Xe.useLayoutEffect(() => {
    var L;
    if (!h || $.highlightedIndex < 0 || $.pointerDriven) return;
    const O = (L = M.current) == null ? void 0 : L.querySelector(`[data-ei="${$.highlightedIndex}"]`);
    cn(O, "nearest", M.current);
  }, [h, $.highlightedIndex, $.pointerDriven]);
  const le = w(null), ke = ie((O) => {
    var L;
    if (O) {
      O.addEventListener("keydown", Y.current, { capture: !0 }), O.addEventListener("wheel", be.current, { passive: !1 });
      const xe = O.ownerDocument;
      le.current = xe, xe.addEventListener("keydown", U.current, { capture: !0 });
    } else
      (L = le.current) == null || L.removeEventListener("keydown", U.current, { capture: !0 }), le.current = null;
    M.current = O, X(!!O), Ce(O);
  }, [Ce]), Oe = qe(), Ie = { padding: `${_(8, 12, Oe)}px ${_(12, 16, Oe)}px`, fontSize: _(12, 14, Oe) }, fe = `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none justify-between ui-item${V ? " ui-item-highlighted" : ""}${Z ? " ui-sub-closing" : ""}`, we = `ui-menu rounded-lg shadow-xl z-[210] p-1 flex flex-col select-none max-h-[min(60vh,24rem)] overflow-y-auto min-w-0 scrollbar-custom ${r || "w-48"} ${s || ""}`;
  return /* @__PURE__ */ I(We.Sub, { open: h || W, onOpenChange: (O) => u((L) => {
    if (!O) {
      const xe = L.indexOf(n);
      return xe >= 0 ? L.slice(0, xe) : L;
    }
    return L.includes(n) ? L : [...L, n];
  }), children: [
    /* @__PURE__ */ I(
      We.SubTrigger,
      {
        ref: v,
        "data-ei": k >= 0 ? k : void 0,
        "data-submenu-header": _e ? "true" : void 0,
        style: Ie,
        className: fe,
        onTouchStart: () => {
        },
        onPointerEnter: () => {
          D && k >= 0 && D.setHighlighted(k, "pointer");
        },
        onPointerDown: (O) => {
          O.pointerType === "pen" ? (O.preventDefault(), u((L) => h ? L.slice(0, L.indexOf(n)) : [...L, n])) : x && O.pointerType === "touch" && (T.current = { x: O.clientX, y: O.clientY });
        },
        onPointerUp: (O) => {
          if (!x || O.pointerType !== "touch") return;
          const L = T.current;
          T.current = null, !(!L || h) && (Math.hypot(O.clientX - L.x, O.clientY - L.y) > 8 || (f(null), pe(O.clientX, O.clientY), u((xe) => xe.includes(n) ? xe : [...xe, n])));
        },
        onPointerCancel: () => {
          T.current = null;
        },
        onClick: (O) => {
          if (ws(O.currentTarget, O)) {
            O.preventDefault();
            return;
          }
          !y || !h || (O.preventDefault(), O.stopPropagation(), ae());
        },
        children: [
          i === "left" && /* @__PURE__ */ p(Lr, { className: "w-3 h-3 ui-icon rotate-180 order-first" }),
          /* @__PURE__ */ I("span", { className: "flex items-center gap-2", children: [
            t && /* @__PURE__ */ p("span", { className: "ui-icon shrink-0", children: t }),
            e
          ] }),
          i === "right" && /* @__PURE__ */ p(Lr, { className: "w-3 h-3 ui-icon" })
        ]
      }
    ),
    y && h && /* The accordion body: rendered INLINE in the parent card, below the
    reordered header row. No portal, no positioning — the card simply
    grows and the panel fades/slides in. */
    /* @__PURE__ */ p("div", { "data-submenu-panel": !0, className: "ui-submenu-panel", children: o }),
    !y && /* @__PURE__ */ p(We.Portal, { container: E ?? void 0, children: /* @__PURE__ */ p(
      We.SubContent,
      {
        ref: ke,
        ...N,
        "data-submenu-presentation": A == null ? void 0 : A.presentation,
        className: we,
        align: A ? "start" : void 0,
        sideOffset: A ? A.sideOffset : 8,
        alignOffset: A ? A.alignOffset : -4,
        collisionPadding: 8,
        style: A ? { width: A.width, zIndex: A.childZ } : void 0,
        onPointerLeave: $.pointerLeave,
        onFocusOutside: (O) => {
          const L = O.target, xe = M.current;
          if (!L || !xe) return;
          const ne = L.closest('[role="menu"], [data-radix-menu-content], [data-radix-popper-content-wrapper]');
          if (!ne) return;
          if (xe.contains(L) || xe.contains(ne)) {
            O.preventDefault();
            return;
          }
          const Ee = ne.getAttribute("aria-labelledby"), $e = Ee ? L.ownerDocument.getElementById(Ee) : null;
          $e && xe.contains($e) && O.preventDefault();
        },
        children: /* @__PURE__ */ I(pr.Provider, { value: $, children: [
          A && /* Back is a NORMAL menu item (same row height/padding as every
          other row), pinned above the scrolling list with the standard
          divider beneath it. It names the immediate parent. */
          /* @__PURE__ */ p(
            "div",
            {
              "data-submenu-back": !0,
              className: "sticky -top-1 z-10 -mx-1 -mt-1 mb-1 shrink-0 border-b border-[color:var(--ui-sep)] bg-[var(--ui-menu-bg)]",
              children: /* @__PURE__ */ p(
                Fs,
                {
                  keepOpen: !0,
                  onClick: ae,
                  icon: /* @__PURE__ */ p(is, { className: "h-3.5 w-3.5 shrink-0" }),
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
const On = 8, Qh = ({ open: n, x: e, y: t, onClose: r, children: i, containerRef: o, label: s = "Context menu", theme: l, morph: a = !0 }) => {
  const u = Bt(), c = l ? { theme: l, attrs: { "data-theme": l } } : u ? Ts(void 0, u) : { theme: "light", attrs: { "data-theme": "light" } }, { theme: d } = c, f = qe(), h = _(12, 14, f), m = w(null), y = hr(), [x, b] = re(!1), [N, E] = re([]), [v, M] = re(null), S = ei();
  de(() => {
    if (n)
      return S.setHighlighted(-1, "keyboard"), Ss(r);
  }, [n, r]);
  const F = w({ left: e, top: t });
  n && (F.current = { left: e, top: t });
  const q = ie(() => ({ left: F.current.left, top: F.current.top, width: 0, height: 0 }), []), T = Xr({
    visible: !0,
    morph: a,
    anchor: q,
    cloneOnUnmount: !0
  }), W = w(() => {
  }), H = w(() => {
  }), J = w(() => {
  });
  Ui(n, S, W), Qe(() => {
    if (!n || S.highlightedIndex < 0 || S.pointerDriven) return;
    const ae = m.current;
    cn(
      ae == null ? void 0 : ae.querySelector(`[data-ei="${S.highlightedIndex}"]`),
      "nearest",
      ae
    );
  }, [n, S.highlightedIndex, S.pointerDriven]), Xi(n, H), Gi(n, S, W, m, N.length > 0, J);
  const X = w(null), Z = ie((ae) => {
    var $;
    if (ae) {
      ae.addEventListener("keydown", W.current, { capture: !0 }), ae.addEventListener("wheel", H.current, { passive: !1 });
      const D = ae.ownerDocument;
      X.current = D, D.addEventListener("keydown", J.current, { capture: !0 });
    } else
      ($ = X.current) == null || $.removeEventListener("keydown", J.current, { capture: !0 }), X.current = null;
    m.current = ae, b(!!ae), T(ae);
  }, [T]), [oe, pe] = re(null);
  return Qe(() => {
    var A;
    if (!n || !x || !m.current) return;
    const ae = m.current, $ = ae.offsetWidth, D = ae.offsetHeight, P = y ?? null, se = P ? gs(P) : { x: 0, y: 0, width: 0, height: 0 }, k = P ? ys(P.document) : { left: 0, right: 0, top: 0, bottom: 0 }, V = (A = o == null ? void 0 : o.current) == null ? void 0 : A.getBoundingClientRect(), me = (V ? V.right : se.x + se.width) - k.right, Ce = (V ? V.bottom : se.y + se.height) - k.bottom, Y = (V ? V.left : se.x) + k.left, be = (V ? V.top : se.y) + k.top;
    let U = Math.max(be + On, F.current.top), B = Math.max(Y + On, F.current.left);
    B + $ > me && (B = Math.max(Y + On, me - $ - On)), U + D > Ce && (U = Math.max(be + On, Ce - D - On)), pe({ left: B, top: U });
  }, [n, x, e, t, o]), n ? /* @__PURE__ */ I(We.Root, { open: n, onOpenChange: (ae) => {
    ae || r();
  }, modal: !1, children: [
    /* @__PURE__ */ p(We.Trigger, { asChild: !0, children: /* @__PURE__ */ p("span", { style: { position: "fixed", inset: 0 }, "aria-hidden": "true" }) }),
    /* @__PURE__ */ p(We.Portal, { children: /* @__PURE__ */ p(qi.Provider, { value: d, children: /* @__PURE__ */ p(Ki.Provider, { value: c.attrs, children: /* @__PURE__ */ p(Vi.Provider, { value: { chain: N, setChain: E, morph: a, keyboardOpened: v, setKeyboardOpened: M }, children: /* @__PURE__ */ p(pr.Provider, { value: S, children: /* @__PURE__ */ p(
      We.Content,
      {
        ref: Z,
        ...c.attrs,
        "aria-label": s,
        "aria-labelledby": void 0,
        "data-ui-fixed": !0,
        className: "fixed ui-menu rounded-lg shadow-xl p-1 z-[9999] min-w-[180px] max-h-[85vh] overflow-y-auto scrollbar-custom",
        style: {
          fontSize: h,
          left: (oe == null ? void 0 : oe.left) ?? F.current.left,
          top: (oe == null ? void 0 : oe.top) ?? F.current.top,
          touchAction: "manipulation"
        },
        onPointerLeave: S.pointerLeave,
        children: i
      }
    ) }) }) }) }) })
  ] }) : null;
}, Zh = ({ onClick: n, variant: e = "default", icon: t, disabled: r = !1, selected: i = !1, trailing: o, children: s }) => {
  const l = qe(), a = { padding: `${_(8, 12, l)}px ${_(12, 16, l)}px`, fontSize: _(12, 14, l) }, u = Yi(), c = w(u);
  c.current = u;
  const d = w(null), f = ks();
  de(() => {
    var x;
    const y = { label: Ls(s), activate: () => {
      r || n();
    } };
    return d.current = y, (x = c.current) == null ? void 0 : x.register(y);
  }, []);
  const h = u && d.current ? u.items.indexOf(d.current) : -1, m = !r && h >= 0 && h === u.highlightedIndex;
  return /* @__PURE__ */ I(
    We.Item,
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
}, ep = () => /* @__PURE__ */ p(We.Separator, { className: "ui-sep my-1" }), tp = (n) => /* @__PURE__ */ p(yc, { ...n, width: n.width || "min-w-[180px]!", contentClassName: "z-[10000]" }), He = 8, Bs = "[data-modal-stack]", Ar = 0.94;
function zn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function mn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function xc(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${Ar})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Tt}ms ${wn}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Tt + 60));
    });
  });
}
function So(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - Ar, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * Ar, height: i.height * Ar };
  e.style.transition = `transform ${Tt}ms ${wn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = hs(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Tt + 60);
}
function fi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => t instanceof HTMLElement && t !== n && t.matches(Bs) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function br(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => t instanceof HTMLElement && t !== n && t.matches(Bs) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function bc({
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
  const y = Bt(), x = _i(
    { mode: f, accent: m, surface: h, context: "surface" },
    y
  ), b = x.mode, N = x.surface, E = x.accent, v = w(null), M = w(null), S = w(null), F = qe(), q = _(20, 24, F), T = _(10, 12, F), W = _(12, 14, F), H = _(14, 16, F), J = _(20, 24, F), X = _(20, 24, F), Z = _(20, 24, F), oe = _(14, 16, F), pe = _(16, 20, F), ae = _(10, 12, F), $ = _(12, 14, F), D = _(8, 10, F), P = _(4, 6, F), se = { padding: `${T}px ${q}px` }, k = { fontSize: W }, V = { padding: `${X}px ${J}px 16px ${J}px` }, me = { fontSize: H }, Ce = { padding: `0 ${J}px 16px` }, Y = { padding: `${Z}px ${J}px` }, be = { fontSize: ae, padding: `${P}px ${D}px` }, [U, B] = re(!1), A = ie((C) => {
    v.current = C, B(C !== null);
  }, []), ye = Qn(), le = hr(), ke = w(le);
  ke.current = le;
  const [Oe, Ie] = re(null), fe = w(null), we = w(!1), O = w(!1), L = w(0), xe = w({ w: 0, h: 0 }), ne = w(!1), [Ee, $e] = re(!1), [Me, pt] = re(!1), Ke = w(0), je = w(!1), [mt, jt] = re(!1), en = w(a);
  en.current = a;
  const Ye = w(!1), Lt = w(!1), ut = () => {
    Lt.current = !0, $e(!0);
  }, Ct = () => {
    Lt.current = !1, $e(!1);
  };
  de(() => {
    n || (Ie(null), ne.current = !1, we.current = !1, pt(!1));
  }, [n]), Qe(() => {
    if (!n || ne.current || !U || !v.current) return;
    ne.current = !0;
    const C = v.current.getBoundingClientRect(), ee = ke.current ?? null, ce = (ee == null ? void 0 : ee.innerWidth) ?? 0, Se = mn(ee);
    Ie({
      left: Math.max(He, Math.min((ce - C.width) / 2, ce - C.width - He)),
      top: Math.max(Se.top + He, Math.min(Se.top + (Se.height - C.height) / 2, Se.bottom - C.height - He))
    });
  }, [n, U]), Qe(() => {
    if (!n || !U || !a || zn() || !v.current) return;
    const C = v.current, ee = fi(C), ce = ee[ee.length - 1];
    ut(), ce ? Or(Ke, C, ce.getBoundingClientRect(), Ct) : xc(Ke, C, Ct);
  }, [n, U]);
  const Rt = ie(() => {
    if (!c || je.current) return;
    const C = v.current, ee = !!C && fi(C).length > 0;
    if (!C || !a || zn() || ee) {
      e();
      return;
    }
    je.current = !0, jt(!0), Ye.current = !0, ut(), So(Ke, C, () => {
      je.current = !1, jt(!1), Ct(), e();
    });
  }, [a, e, c]), Le = ie(() => {
    const C = v.current;
    if (!C || Ye.current || !en.current || zn() || fi(C).length > 0) return;
    const ee = C.ownerDocument, ce = C.cloneNode(!0);
    ce.removeAttribute("data-modal-stack"), ce.removeAttribute("data-state"), ce.removeAttribute("role"), ce.removeAttribute("data-aria-hidden"), ce.removeAttribute("tabindex"), ce.setAttribute("aria-hidden", "true"), ce.style.pointerEvents = "none", ee.body.appendChild(ce), So({ current: 0 }, ce, () => {
      ce.isConnected && ce.remove();
    });
  }, []);
  Qe(() => () => Le(), [Le]);
  const tt = w(n);
  Qe(() => {
    const C = tt.current;
    tt.current = n, C && !n && Le();
  }, [n, U, Le]), de(() => {
    if (!n || !U || !a || !v.current) return;
    const C = v.current, ee = C.parentNode;
    if (!ee) return;
    let ce = 0, Se = null, Re = !1;
    const ze = () => {
      ce = 0;
      const Fe = br(C);
      if (Fe.length > 0)
        C.style.opacity = "", C.style.pointerEvents = "", Se = Fe[Fe.length - 1].getBoundingClientRect(), Re = !0, ce = requestAnimationFrame(ze);
      else if (Re) {
        Re = !1, Se && !zn() && (ut(), Or(Ke, C, Se, Ct)), Se = null;
        const Ne = ke.current ?? null;
        Ne == null || Ne.setTimeout(() => {
          !C || !C.isConnected || getComputedStyle(C).opacity !== "1" && (C.style.opacity = "1", C.style.pointerEvents = "");
        }, 240);
      }
    }, Ve = new MutationObserver(() => {
      !ce && br(C).length > 0 && (ce = requestAnimationFrame(ze));
    });
    return Ve.observe(ee, { childList: !0 }), () => {
      Ve.disconnect(), ce && cancelAnimationFrame(ce);
    };
  }, [n, U]), de(() => {
    if (!U || !a || zn() || !v.current) return;
    const C = v.current;
    let ee = Math.round(C.getBoundingClientRect().height), ce = !1;
    const Se = new ResizeObserver(() => {
      if (!C.isConnected) return;
      const Re = Math.round(C.getBoundingClientRect().height);
      if (!ce) {
        ce = !0, ee = Re;
        return;
      }
      if (Math.abs(Re - ee) < 1) return;
      if (fe.current || je.current || br(C).length > 0) {
        ee = Re;
        return;
      }
      if (Lt.current) return;
      const ze = ee;
      ee = Re, ut();
      const Ve = C.getBoundingClientRect(), Fe = mn(ke.current ?? null), Ne = !we.current && !O.current, Ot = Ne ? Fe.top + (Fe.height - ze) / 2 : Ve.top, at = Ne ? Fe.top + (Fe.height - Re) / 2 : Ve.top;
      C.style.transition = "none", C.style.height = `${ze}px`, Ne && (C.style.top = `${Ot}px`), M.current && (M.current.style.overflow = "hidden"), C.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          C.style.height === `${ze}px` && (C.style.transition = `height ${Tt}ms ${wn}${Ne ? `, top ${Tt}ms ${wn}` : ""}`, C.style.height = `${Re}px`, Ne && (C.style.top = `${at}px`), window.setTimeout(() => {
            C.style.height === `${Re}px` && (C.style.transition = "", C.style.height = "", M.current && (M.current.style.overflow = ""), Ne && Ie({ left: Ve.left, top: at }), Ct());
          }, Tt + 60));
        });
      });
    });
    return Se.observe(C), () => Se.disconnect();
  }, [U]), de(() => {
    if (!U || !v.current || a && !zn()) return;
    const C = v.current, ee = new ResizeObserver(() => {
      if (!C.isConnected || fe.current || je.current || O.current || br(C).length > 0) return;
      const ce = ke.current ?? null, Se = mn(ce), Re = (ce == null ? void 0 : ce.innerWidth) ?? 0, ze = C.getBoundingClientRect(), Ve = Math.max(Se.top + He, Math.min(ze.top, Se.bottom - ze.height - He)), Fe = Math.max(He, Math.min(ze.left, Re - ze.width - He));
      (Math.abs(Ve - ze.top) > 0.5 || Math.abs(Fe - ze.left) > 0.5) && Ie({ left: Fe, top: Ve });
    });
    return ee.observe(C), () => ee.disconnect();
  }, [U, a]);
  const xt = ie(() => {
    const C = v.current;
    if (!C) return null;
    const ee = C.getBoundingClientRect();
    return { left: ee.left, top: ee.top, width: ee.width, height: ee.height };
  }, []), Je = ie((C, ee) => {
    const ce = ke.current ?? null, Se = (ce == null ? void 0 : ce.innerWidth) ?? 0, Re = mn(ce), ze = xt(), Ve = ze ? ze.width : Math.min(Se - He * 2, 576), Fe = ze ? ze.height : Math.min(Re.height - He * 2, 400);
    return {
      left: Math.max(He, Math.min(C, Se - Ve - He)),
      top: Math.max(Re.top + He, Math.min(ee, Re.bottom - Fe - He))
    };
  }, [xt]);
  de(() => {
    if (!n) return;
    const C = ke.current ?? null, ee = (C == null ? void 0 : C.visualViewport) ?? null;
    if (!C || !ee) return;
    const ce = 120;
    O.current = !1, xe.current = { w: C.innerWidth, h: C.innerHeight };
    let Se = 0;
    const Re = () => {
      if (je.current || fe.current) return;
      const Ve = (C == null ? void 0 : C.innerHeight) ?? 0, Fe = (C == null ? void 0 : C.innerWidth) ?? 0, Ot = mn(C).height < Ve - ce, at = Ve < xe.current.h - ce && Fe === xe.current.w;
      Ot || at ? (O.current = !0, L.current && (clearTimeout(L.current), L.current = 0)) : L.current || (L.current = (C == null ? void 0 : C.setTimeout(() => {
        O.current = !1, L.current = 0, pt(!1);
      }, 600)) ?? 0), pt(O.current), !Se && (Se = requestAnimationFrame(() => {
        var it;
        Se = 0;
        const Ln = v.current;
        if (!Ln) return;
        const gt = mn(ke.current ?? null), Be = Ln.getBoundingClientRect(), wt = ((it = ke.current) == null ? void 0 : it.innerWidth) ?? 0, Yt = (C == null ? void 0 : C.innerHeight) ?? 0, Dt = gt.height < Yt - ce || Yt < xe.current.h - ce && (C == null ? void 0 : C.innerWidth) === xe.current.w;
        xe.current = { w: (C == null ? void 0 : C.innerWidth) ?? 0, h: Yt };
        const tn = Be.top >= gt.top + He && Be.bottom <= gt.bottom - He, Sn = () => {
          Ie({
            left: Math.max(He, Math.min((wt - Be.width) / 2, wt - Be.width - He)),
            top: Math.max(gt.top + He, Math.min(gt.top + (gt.height - Be.height) / 2, gt.bottom - Be.height - He))
          });
        };
        if (Dt && !_e) {
          if (we.current) {
            tn || Ie(Je(Be.left, Be.top));
            return;
          }
          if (tn) return;
          Sn();
          return;
        }
        if (!O.current) {
          if (we.current) {
            tn || Ie(Je(Be.left, Be.top));
            return;
          }
          tn || Sn();
        }
      }));
    };
    ee.addEventListener("resize", Re), ee.addEventListener("scroll", Re);
    const ze = () => {
      je.current || fe.current || Se || (Se = requestAnimationFrame(() => {
        Se = 0;
        const Ve = v.current;
        if (!Ve) return;
        const Fe = ke.current ?? null, Ne = mn(Fe), Ot = (Fe == null ? void 0 : Fe.innerWidth) ?? 0, at = Ve.getBoundingClientRect();
        if (we.current) {
          Ie(Je(at.left, at.top));
          return;
        }
        Ie({
          left: Math.max(He, Math.min((Ot - at.width) / 2, Ot - at.width - He)),
          top: Math.max(Ne.top + He, Math.min(Ne.top + (Ne.height - at.height) / 2, Ne.bottom - at.height - He))
        });
      }));
    };
    return C.addEventListener("orientationchange", ze), () => {
      ee.removeEventListener("resize", Re), ee.removeEventListener("scroll", Re), C.removeEventListener("orientationchange", ze), Se && cancelAnimationFrame(Se), L.current && clearTimeout(L.current);
    };
  }, [n, Je]);
  const rt = ie((C) => {
    if (C.target.closest("button")) return;
    we.current = !0;
    const ee = xt();
    ee && (Ie(Je(ee.left, ee.top)), fe.current = { startX: C.clientX, startY: C.clientY, posX: ee.left, posY: ee.top }, C.target.setPointerCapture(C.pointerId));
  }, [xt, Je]), Ht = ie((C) => {
    const ee = fe.current;
    ee && (C.preventDefault(), Ie(Je(ee.posX + C.clientX - ee.startX, ee.posY + C.clientY - ee.startY)));
  }, [Je]), Pt = ie(() => {
    fe.current = null;
  }, []), Et = fe.current !== null, $t = ie(() => {
    we.current = !1;
    const C = ke.current ?? null, ee = mn(C), ce = (C == null ? void 0 : C.innerWidth) ?? 0, Se = v.current, Re = Se ? Se.getBoundingClientRect() : { width: 0, height: 0 };
    Ie({
      left: Math.max(He, Math.min((ce - Re.width) / 2, ce - Re.width - He)),
      top: Math.max(ee.top + He, Math.min(ee.top + (ee.height - Re.height) / 2, ee.bottom - Re.height - He))
    });
  }, []), dt = w(0), R = ie(() => {
    const C = Date.now();
    C - dt.current < 300 ? (dt.current = 0, $t()) : dt.current = C;
  }, [$t]), G = Oe !== null, ve = G ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", De = `${i ? `${i} w-full` : "max-w-xl w-full"}`, Ue = {
    ...G ? { left: Oe.left, top: Oe.top } : {},
    width: `min(100%, calc(100dvw - ${He * 2}px))`,
    /* Keyboard up: drop the max-height clamp entirely so the modal can exit
       the visible viewport at its natural size instead of being compressed. */
    ...Me ? {} : { maxHeight: `calc(100dvh - ${He * 2}px)` }
  }, vt = ie((C) => {
    if (C.key !== "Enter" || C.shiftKey || C.metaKey || C.ctrlKey || C.altKey) return;
    const ee = C.target, ce = S.current;
    if (!(!!ee.closest("[data-modal-close]") || !!ce && ce.contains(ee) && !!ee.closest('button, a, [role="button"]')) && ee.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !ce) return;
    const Re = Array.from(ce.querySelectorAll("button[data-modal-confirm]")), ze = Re.length > 0 ? Re : Array.from(ce.querySelectorAll("button")), Ve = ze[ze.length - 1];
    !Ve || Ve.disabled || (C.preventDefault(), Ve.click());
  }, []);
  return /* @__PURE__ */ p(ji, { theme: x, children: /* @__PURE__ */ p(pn.Root, { open: n, onOpenChange: (C) => {
    C || Rt();
  }, children: /* @__PURE__ */ I(pn.Portal, { container: ye ?? void 0, children: [
    /* @__PURE__ */ p(
      pn.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${mt ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (C) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (C.preventDefault(), d && Rt());
        }
      }
    ),
    /* @__PURE__ */ I(
      pn.Content,
      {
        ref: A,
        onKeyDown: vt,
        onInteractOutside: (C) => {
          d || C.preventDefault();
        },
        "data-modal-stack": !0,
        "data-mode": b,
        "data-accent": E,
        "data-surface": N,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${ve} ${De}`,
        style: { touchAction: "manipulation", colorScheme: b, ...Object.keys(Ue).length > 0 ? Ue : {} },
        children: [
          u ? /* @__PURE__ */ I(
            "div",
            {
              style: V,
              className: `flex items-center justify-between ${Et ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (C) => {
                Ee || rt(C);
              },
              onPointerMove: Ht,
              onPointerUp: Pt,
              onClick: R,
              children: [
                /* @__PURE__ */ p(pn.Title, { style: me, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                c && /* @__PURE__ */ p(pn.Close, { "data-modal-close": !0, className: "cursor-pointer text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors shrink-0", children: /* @__PURE__ */ p(In, { style: { width: pe, height: pe } }) })
              ]
            }
          ) : /* @__PURE__ */ I(
            "div",
            {
              style: se,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Et ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (C) => {
                Ee || rt(C);
              },
              onPointerMove: Ht,
              onPointerUp: Pt,
              onClick: R,
              children: [
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ p("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ p(pn.Title, { style: k, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
                  l && /* @__PURE__ */ I("button", { onClick: l, style: be, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ p(rs, { style: { width: $, height: $ } }),
                    "Reset"
                  ] }),
                  c && /* @__PURE__ */ p(pn.Close, { "data-modal-close": !0, className: "cursor-pointer text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors shrink-0", children: /* @__PURE__ */ p(In, { style: { width: oe, height: oe } }) })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ p("div", { ref: M, "data-testid": "modal-body", style: u ? Ce : void 0, className: "overflow-y-auto flex-1 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ p("div", { ref: S, style: u ? Y : void 0, className: u ? "" : "shrink-0", children: u ? /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function np({ children: n }) {
  const e = qe(), t = _(20, 24, e), r = _(8, 12, e);
  return /* @__PURE__ */ p("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const vc = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", wc = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, kc = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function vr({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...i
}) {
  const o = bn({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ p(
    "button",
    {
      type: r,
      style: o,
      className: `${vc} ${n === "hero" ? wc[e] : kc[n]} ${t}`,
      ...i
    }
  );
}
function Fr(n = "md") {
  const e = _e && cs() > 0;
  return n === "sm" ? `${e ? "px-3 py-2 text-sm" : "px-2 py-1.5 text-xs"} ui-input` : `${e ? "px-4 py-3 text-sm" : "px-3 py-1.5 text-xs"} ui-input`;
}
function Hs(n = "md") {
  return n === "sm" ? bn({ px: 8, py: 6, fs: 12 }, { px: 12, py: 8, fs: 14 }) : bn({ px: 10, py: 5, fs: 12 }, { px: 14, py: 9, fs: 14 });
}
const _s = rn(null);
function rp() {
  const n = on(_s);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function ip({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = re(null), [s, l] = re(!1), a = w(null), u = qe(), c = _(16, 20, u), d = _(12, 14, u), f = Hs(), h = w(i);
  h.current = i;
  const m = ie(() => {
    const M = h.current;
    M && (M.kind === "confirm" ? M.resolve(!1) : M.kind === "prompt" ? M.resolve(null) : M.resolve());
  }, []), y = ie((M) => {
    if (M.suppressKey) {
      const S = localStorage.getItem(M.suppressKey);
      if (S && Date.now() < parseInt(S, 10))
        return Promise.resolve(!0);
    }
    return new Promise((S) => {
      m(), l(!1), o({ kind: "confirm", options: M, resolve: S });
    });
  }, [m]), x = ie((M) => new Promise((S) => {
    m(), o({ kind: "prompt", options: M, resolve: S });
  }), [m]), b = ie((M) => new Promise((S) => {
    m(), o({ kind: "alert", options: M, resolve: S });
  }), [m]);
  de(() => {
    if (i) {
      const M = setTimeout(() => {
        var S;
        return (S = a.current) == null ? void 0 : S.focus();
      }, 50);
      return () => clearTimeout(M);
    }
  }, [i]);
  const N = ie(() => {
    var M, S;
    if (i) {
      if (i.kind === "confirm") {
        const F = i.options;
        F.suppressKey && s && localStorage.setItem(F.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((S = (M = a.current) == null ? void 0 : M.value) == null ? void 0 : S.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), E = i !== null;
  de(() => {
    if (!E) return;
    const M = (S) => {
      S.key !== "Enter" || S.shiftKey || S.metaKey || S.ctrlKey || S.altKey || (S.preventDefault(), S.stopImmediatePropagation(), !Qt(S) && N());
    };
    return document.addEventListener("keydown", M, !0), () => document.removeEventListener("keydown", M, !0);
  }, [E, N]);
  const v = ie(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ I(_s.Provider, { value: { confirm: y, prompt: x, alert: b }, children: [
    n,
    E && /* @__PURE__ */ p(
      bc,
      {
        open: !0,
        onClose: v,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ I(ct, { children: [
          i.kind !== "alert" && /* @__PURE__ */ p(vr, { variant: "ghost", onClick: v, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ p(vr, { onClick: N, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ p(
            vr,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: N,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ p(vr, { "data-modal-confirm": !0, onClick: N, children: "Save" })
        ] }),
        children: /* @__PURE__ */ I("div", { className: "flex flex-col", style: { gap: c }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ p("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ p(
            tc,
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
const Sc = 500, Nc = 250, Tc = 5, qt = 88, No = 4;
function Cc(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const l = s - i, a = Math.min(l / e, 1);
    t.style.strokeDashoffset = String(r * (1 - a)), a < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function Ec({ x: n, y: e, ms: t }) {
  const r = w(null), i = Qn();
  return de(() => {
    r.current && Cc(r.current, t);
  }, [t]), Ur(
    /* @__PURE__ */ p(
      "div",
      {
        style: {
          position: "fixed",
          left: n - qt / 2,
          top: e - qt / 2,
          width: qt,
          height: qt,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ I("svg", { ref: r, width: qt, height: qt, viewBox: `0 0 ${qt} ${qt}`, children: [
          /* @__PURE__ */ p(
            "circle",
            {
              cx: qt / 2,
              cy: qt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: No + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ p(
            "circle",
            {
              cx: qt / 2,
              cy: qt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: No,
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
function op() {
  return { "data-no-longpress": "true" };
}
function Mc(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function sp({
  children: n,
  showRing: e = !0,
  longPressMs: t = Sc,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, l] = re(null), a = zi(), u = w(null), c = w(null), d = w({ x: 0, y: 0, target: null }), f = w(!1), h = Math.min(Nc, t * 0.5), m = w(i);
  m.current = i;
  const y = w(o);
  return y.current = o, de(() => {
    if (!_e || !a) return;
    const x = (v) => {
      if (!Ni(v.pointerType) || v.button !== 0) return;
      const M = v.target;
      if (!M.closest(r) || (m.current ? !m.current(M) : Mc(M))) return;
      const S = v.clientX, F = v.clientY;
      d.current = { x: S, y: F, target: v.target }, f.current = !0, e && (c.current = setTimeout(() => l({ x: S, y: F }), h)), u.current = setTimeout(() => {
        if (!f.current) return;
        c.current && (clearTimeout(c.current), c.current = null), l(null);
        const q = d.current.target;
        if (!q) return;
        const T = y.current;
        if (T) {
          T(q, S, F);
          return;
        }
        const W = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: S,
          clientY: F,
          button: 2,
          view: window
        });
        q.dispatchEvent(W);
      }, t);
    }, b = (v) => {
      if (!f.current || u.current === null) return;
      const M = v.clientX - d.current.x, S = v.clientY - d.current.y;
      Math.sqrt(M * M + S * S) > Tc && (clearTimeout(u.current), u.current = null, c.current && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    }, N = () => {
      u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null);
    }, E = (v) => {
      Ni(v.pointerType) && (u.current !== null && (clearTimeout(u.current), u.current = null), c.current !== null && (clearTimeout(c.current), c.current = null), f.current = !1, l(null));
    };
    return a == null || a.addEventListener("pointerdown", x), a.addEventListener("pointermove", b), a.addEventListener("pointerup", N), a.addEventListener("pointercancel", N), a.addEventListener("pointerleave", E), () => {
      a.removeEventListener("pointerdown", x), a.removeEventListener("pointermove", b), a.removeEventListener("pointerup", N), a == null || a.removeEventListener("pointercancel", N), a == null || a.removeEventListener("pointerleave", E), u.current !== null && clearTimeout(u.current), c.current !== null && clearTimeout(c.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ I(ct, { children: [
    n,
    e && s && /* @__PURE__ */ p(Ec, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function lp() {
  const n = Ha();
  return Ba ? n === null || Ni(n) : !1;
}
const Ac = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Ic = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Rc = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function ap({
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
        ...e ? Rc : n ? Ic : Ac,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const $c = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Dc = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], hi = 1900, pi = 2100;
function Lc(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Pc(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function cp({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Bt(), l = t ?? (s == null ? void 0 : s.mode) ?? "light", a = /* @__PURE__ */ new Date(), u = (() => {
    if (!o) return a;
    const A = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(A.getTime()) ? a : A;
  })(), [c, d] = re(u.getFullYear()), [f, h] = re(u.getMonth()), [m, y] = re("days"), [x, b] = re(null), N = st(() => new Set(n), [n]), E = (A) => {
    N.has(A) ? e(n.filter((ye) => ye !== A)) : e([...n, A]);
  }, v = st(() => {
    const A = Lc(c, f), ye = new Date(c, f, 1).getDay(), le = [];
    for (let ke = 0; ke < ye; ke++) le.push({ key: `pad-${ke}`, day: 0, empty: !0 });
    for (let ke = 1; ke <= A; ke++) le.push({ key: Pc(c, f, ke), day: ke, empty: !1 });
    return le;
  }, [c, f]), M = (A) => d((ye) => Math.max(hi, Math.min(pi, ye + A))), S = (A) => {
    f + A < 0 ? (d((ye) => Math.max(hi, ye - 1)), h(11)) : f + A > 11 ? (d((ye) => Math.min(pi, ye + 1)), h(0)) : h((ye) => ye + A);
  }, F = () => {
    if (x === null) return;
    const A = parseInt(x, 10);
    !isNaN(A) && A >= hi && A <= pi && d(A), b(null);
  }, q = (A) => n.some((ye) => ye.startsWith(`${c}-${String(A + 1).padStart(2, "0")}`)), T = qe(), W = _(4, 8, T), H = _(16, 20, T), J = _(10, 11, T), X = _(6, 8, T), Z = _(12, 14, T), oe = _(6, 10, T), pe = _(12, 14, T), ae = _(8, 12, T), $ = _(10, 12, T), D = _(6, 10, T), P = _(2, 6, T), se = _(64, 80, T), k = { padding: W }, V = { width: H, height: H }, me = { fontSize: J, paddingTop: X, paddingBottom: X }, Ce = { fontSize: Z, paddingTop: oe, paddingBottom: oe }, Y = { fontSize: pe, paddingTop: ae, paddingBottom: ae }, be = { fontSize: $, padding: `${P}px ${D}px` }, U = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", B = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ I("div", { "data-mode": l, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ I("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => m === "months" ? M(-1) : S(-1),
          style: k,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": m === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ p(is, { style: V })
        }
      ),
      m === "days" ? /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => y("months"),
          "aria-label": "Select year and month",
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: new Date(c, f).toLocaleString("default", { month: "long", year: "numeric" })
        }
      ) : /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: x ?? String(c),
          onChange: (A) => b(A.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (A) => A.target.select(),
          onBlur: F,
          onKeyDown: (A) => {
            A.key === "Enter" && (A.preventDefault(), F()), A.key === "Escape" && b(null);
          },
          style: { width: se },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)]"
        }
      ),
      /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => m === "months" ? M(1) : S(1),
          style: k,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": m === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ p(Lr, { style: V })
        }
      )
    ] }),
    m === "months" ? /* @__PURE__ */ I("div", { children: [
      /* @__PURE__ */ p("div", { className: "grid grid-cols-3 text-center", children: Dc.map((A, ye) => /* @__PURE__ */ I(
        "button",
        {
          type: "button",
          onClick: () => {
            h(ye), y("days");
          },
          style: Y,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${ye === f ? U : B}`,
          children: [
            A,
            q(ye) && /* @__PURE__ */ p("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${ye === f ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        A
      )) }),
      /* @__PURE__ */ p("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => {
            d(a.getFullYear()), h(a.getMonth()), y("days");
          },
          style: { paddingTop: oe, paddingBottom: oe, fontSize: Z },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ I("div", { className: "grid grid-cols-7 text-center", children: [
      $c.map((A) => /* @__PURE__ */ p("div", { style: me, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: A }, A)),
      v.map((A) => A.empty ? /* @__PURE__ */ p("div", {}, A.key) : /* @__PURE__ */ p(
        "button",
        {
          type: "button",
          onClick: () => E(A.key),
          style: Ce,
          className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${N.has(A.key) ? U : B}`,
          children: A.day
        },
        A.key
      ))
    ] }),
    r && n.length > 0 && /* @__PURE__ */ I("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ I("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-1", children: n.map((A) => {
        const ye = /* @__PURE__ */ new Date(A + "T00:00:00"), le = ye.getFullYear() === a.getFullYear() ? ye.toLocaleString("default", { month: "short", day: "numeric" }) : ye.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ I(
          "button",
          {
            type: "button",
            onClick: () => E(A),
            "aria-label": `Remove ${le}`,
            style: be,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              le,
              /* @__PURE__ */ p("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          A
        );
      }) })
    ] })
  ] });
}
function up({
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
  const h = (v) => e instanceof Set ? e.has(v) : e.includes(v), m = qe(), y = _(12, 16, m), x = _(8, 12, m), b = _(12, 14, m), N = _(16, 20, m), E = r != null || i != null;
  return /* @__PURE__ */ I("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    E && /* @__PURE__ */ I("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ p("button", { type: "button", disabled: u, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ I(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${u ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((v) => {
            const M = h(v.id), S = /* @__PURE__ */ p(Wi, { checked: M, size: N });
            return /* @__PURE__ */ I(
              "button",
              {
                type: "button",
                disabled: u,
                onClick: () => t(v.id),
                "aria-pressed": M,
                className: `ui-checklist-item ${M ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${x}px ${y}px`, fontSize: b },
                ...v.dataProps,
                children: [
                  c === "leading" && S,
                  v.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: v.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: v.label }),
                  v.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: v.secondary }),
                  c === "trailing" && /* @__PURE__ */ p("span", { className: "ml-auto flex shrink-0", children: S })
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
function dp({
  items: n,
  value: e,
  onChange: t,
  title: r,
  emptyHint: i = "Nothing here",
  maxHeight: o,
  compact: s = !1,
  disabled: l = !1,
  theme: a,
  className: u = ""
}) {
  const c = qe(), d = s ? 10 : _(12, 16, c), f = s ? 6 : _(8, 12, c), h = s ? 12 : _(12, 14, c), m = s ? 14 : _(16, 20, c);
  return /* @__PURE__ */ I("div", { className: u, ...a ? { "data-theme": a } : {}, children: [
    r != null && /* @__PURE__ */ p("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ p("span", { className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ I(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${l ? "ui-checklist-disabled" : ""}`,
        style: o ? { maxHeight: o, overflowY: "auto" } : void 0,
        children: [
          n.map((y) => {
            const x = e === y.id;
            return /* @__PURE__ */ I(
              "button",
              {
                type: "button",
                disabled: l,
                onClick: () => t(y.id),
                className: `ui-checklist-item ${x ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${f}px ${d}px`, fontSize: h },
                children: [
                  /* @__PURE__ */ p("span", { className: "ui-radio-circle", style: { width: m, height: m }, "aria-hidden": !0, children: x && /* @__PURE__ */ p("span", { className: "ui-radio-dot" }) }),
                  y.leading != null && /* @__PURE__ */ p("span", { className: "ui-checklist-leading", children: y.leading }),
                  /* @__PURE__ */ p("span", { className: "ui-checklist-label", children: y.label }),
                  y.secondary != null && /* @__PURE__ */ p("span", { className: "ui-checklist-secondary", children: y.secondary })
                ]
              },
              y.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ p("div", { className: "ui-checklist-empty", children: i })
        ]
      }
    )
  ] });
}
const fp = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = hr(), { refs: l, floatingStyles: a } = xa({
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
          var N;
          if (i !== "visible") return {};
          const c = (N = u.elements.floating.ownerDocument) == null ? void 0 : N.defaultView;
          if (!c) return {};
          const d = u.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), m = Math.min(d.x + d.width, c.innerWidth), y = Math.min(d.y + d.height, c.innerHeight);
          if (m <= f || y <= h) return {};
          const x = r === "left" ? m - (d.x + d.width) : r === "right" ? f - d.x : 0, b = r === "top" ? h - d.y : r === "bottom" ? y - (d.y + d.height) : 0;
          return { x: u.x + x, y: u.y + b };
        }
      },
      ss(o),
      ls({ padding: 8 }),
      as({ padding: 8 }),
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
    whileElementsMounted: ba
  });
  return Qe(() => {
    t && l.setReference(t);
  }, [t, l]), /* @__PURE__ */ I(ct, { children: [
    !t && /* @__PURE__ */ p("div", { ref: l.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Ur(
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
}, Oc = 100;
let jn = null;
function zc(n) {
  jn && jn !== n && jn(), jn = n;
}
function To(n) {
  jn === n && (jn = null);
}
function Fc(n, e) {
  if (!e || !Xe.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const o = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return o ? { "aria-label": o } : {};
}
const Bn = ({ content: n, children: e }) => {
  const t = Bt(), r = qe(), i = _(10, 12, r), o = _(6, 6, r), s = _(10, 12, r), l = { padding: `${o}px ${i}px`, fontSize: s }, a = Qn(), u = hr(), c = Pi(), [d, f] = re(!1), [h, m] = re({ x: 0, y: 0 }), [y, x] = re(!1), b = w(null), N = w(null), E = w(null), v = w(!1), M = w(!1);
  de(() => {
    x(!0);
  }, []);
  const S = () => {
    if (!b.current) return;
    const pe = b.current.getBoundingClientRect();
    m({ x: pe.left + pe.width / 2, y: pe.top });
  }, F = () => {
    E.current && (clearTimeout(E.current), E.current = null);
  }, q = w(null);
  q.current || (q.current = () => {
    F(), v.current = !1, M.current = !1, f(!1), To(q.current);
  });
  const T = q.current, W = () => {
    F(), S(), f(!0), zc(T);
  }, H = () => {
    F(), E.current = setTimeout(() => {
      E.current = null, !v.current && !M.current && T();
    }, Oc);
  };
  de(() => () => {
    E.current && clearTimeout(E.current), To(T);
  }, [T]), de(() => (d && u && (S(), u.addEventListener("scroll", S, !0)), () => u == null ? void 0 : u.removeEventListener("scroll", S, !0)), [d]), de(() => {
    var $;
    if (!d) return;
    const pe = (($ = b.current) == null ? void 0 : $.ownerDocument) ?? document, ae = (D) => {
      var se, k;
      const P = D.target;
      P && ((se = b.current) != null && se.contains(P) || (k = N.current) != null && k.contains(P) || T());
    };
    return pe.addEventListener("pointerdown", ae, !0), () => pe.removeEventListener("pointerdown", ae, !0);
  }, [d, T]);
  const J = Fc(e, n), X = Xe.isValidElement(e) ? e.props : null, Z = n && Object.keys(J).length === 0 && !(X != null && X["aria-describedby"]) ? { "aria-describedby": c } : {}, oe = Xe.isValidElement(e) ? Xe.cloneElement(e, { ...J, ...Z }) : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ref: b,
      className: "inline-flex",
      onMouseEnter: () => {
        v.current = !0, W();
      },
      onMouseLeave: () => {
        v.current = !1, M.current = !1, H();
      },
      onFocusCapture: (pe) => {
        pe.target !== pe.currentTarget && (M.current = !0, W());
      },
      onBlurCapture: (pe) => {
        pe.relatedTarget && pe.currentTarget.contains(pe.relatedTarget) || (M.current = !1, H());
      },
      onKeyDown: (pe) => {
        pe.key !== "Escape" || pe.defaultPrevented || T();
      },
      children: [
        oe,
        y && Ur(
          /* @__PURE__ */ I(
            "div",
            {
              ref: N,
              id: c,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...l, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((pe, ae) => /* @__PURE__ */ p("div", { className: ae > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: pe }, ae)),
                /* @__PURE__ */ p("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          a ?? document.body
        )
      ]
    }
  );
}, Bc = 250;
function Hc(n, e, t) {
  const [r, i] = Xe.useState(null), [o, s] = Xe.useState(!1), l = Xe.useRef(null), a = Xe.useRef(t);
  a.current = t;
  const u = Xe.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[a.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  Xe.useLayoutEffect(() => {
    u();
  }, [t, u]), Xe.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), l.current && clearTimeout(l.current), l.current = setTimeout(() => s(!1), Bc), u();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const m of e.current ?? []) m && h.observe(m);
    return () => {
      h.disconnect(), l.current && (clearTimeout(l.current), l.current = null);
    };
  }, [n, e, u]);
  const c = Xe.useMemo(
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
function ni() {
  const n = qe(), e = _e, t = e ? _(28, 40, n) : 28, r = e ? _(28, 40, n) : 28, i = e ? _(10, 14, n) : 10, o = e ? _(10, 14, n) : 10, s = e ? _(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: o }
  };
}
const hp = _e ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", _c = _e ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", wr = _e ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", jc = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", pp = _e ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", mp = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", gp = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Wc = _e ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", yp = _e ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", js = _e ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", qc = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Kc = _e ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", kr = ({ onClick: n, disabled: e, title: t, className: r = _c, children: i }) => {
  const o = ni();
  return /* @__PURE__ */ p(Bn, { content: t, children: /* @__PURE__ */ p("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, Sr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, xp = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: l = "chrome", theme: a, tablist: u, iconCollapse: c = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = Bt(), m = a ?? Ya(h), y = a === "blue" || a === "emerald" ? a : (h == null ? void 0 : h.accent) ?? "zinc", x = { "data-mode": m === "dark" ? "dark" : "light", "data-accent": y }, b = ni(), N = qe(), E = s && !_e ? 24 : b.control.height, v = bn({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), M = _e ? v : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, S = (H) => i ? i(H) : n === H, F = Xe.useRef(null), q = Xe.useRef([]), T = Math.max(0, e.findIndex((H) => S(H.v))), W = Hc(F, q, T);
  return l === "track" ? /* @__PURE__ */ I(
    "div",
    {
      ref: F,
      role: u ? "tablist" : "group",
      "aria-label": f,
      ...x,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${_e ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${Sr.wrap}`,
      children: [
        W.style && /* @__PURE__ */ p(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Sr.pill} ${W.motionClass}`,
            style: { ...W.style, top: 2, bottom: 2 }
          }
        ),
        e.map((H, J) => {
          const X = S(H.v), Z = c && !!H.icon;
          return /* @__PURE__ */ p(
            "button",
            {
              ref: (oe) => {
                q.current[J] = oe;
              },
              ...H.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(H.v),
              title: H.title,
              role: u ? "tab" : void 0,
              "aria-selected": u ? X : void 0,
              "aria-pressed": u ? void 0 : X,
              "aria-label": H.ariaLabel ?? (H.l ? void 0 : H.title),
              style: M,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${Z ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${X ? Sr.active : Sr.idle}`,
              children: /* @__PURE__ */ p(
                Is,
                {
                  icon: H.icon,
                  collapse: Z,
                  iconWithLabel: d,
                  active: X,
                  gap: _(6, 8, N),
                  children: H.l
                }
              )
            },
            H.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ I("div", { ref: F, ...x, className: `relative ${qc} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      W.style && /* @__PURE__ */ p(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${W.motionClass}`,
          style: { ...W.style, top: 0, bottom: 0 }
        }
      ),
      e.map((H, J) => {
        const X = S(H.v);
        return /* @__PURE__ */ I(
          "button",
          {
            ref: (Z) => {
              q.current[J] = Z;
            },
            ...H.dataProps,
            disabled: r,
            onClick: () => t(H.v),
            title: H.title,
            style: { ...b.control, height: E },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${X ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${H.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              H.icon,
              H.l
            ]
          },
          H.v
        );
      })
    ] })
  );
}, bp = ({ children: n }) => /* @__PURE__ */ I("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ p("span", { className: _e ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ p("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Jc = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", Vc = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", vp = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ I("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ p("span", { className: t ? Jc : Vc, children: n }),
  e
] }), wp = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ p("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), kp = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ I("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ p(kr, { onClick: () => r(-1), disabled: n, title: "Move up", className: wr, children: /* @__PURE__ */ p(aa, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(kr, { onClick: () => r(1), disabled: n, title: "Move down", className: wr, children: /* @__PURE__ */ p(ca, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p(kr, { onClick: e, disabled: n, title: "Duplicate", className: wr, children: /* @__PURE__ */ p(ns, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ p("div", { className: js }),
    /* @__PURE__ */ p(kr, { onClick: t, disabled: n, title: "Delete", className: `${wr} ${jc}`, children: /* @__PURE__ */ p(Si, { className: "w-2.5 h-2.5" }) })
  ] })
);
var Co = Object.defineProperty, Yc = (n, e) => {
  let t = {};
  for (var r in n) Co(t, r, {
    get: n[r],
    enumerable: !0
  });
  return Co(t, Symbol.toStringTag, { value: "Module" }), t;
};
function Nt(n) {
  this.content = n;
}
Nt.prototype = {
  constructor: Nt,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new Nt(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Nt(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Nt([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Nt(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new Nt(i);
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
    return n = Nt.from(n), n.size ? new Nt(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Nt.from(n), n.size ? new Nt(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Nt.from(n);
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
Nt.from = function(n) {
  if (n instanceof Nt) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Nt(e);
};
function Ws(n, e, t) {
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
      return a && a < s.length && a < l.length && Js(s.charCodeAt(a - 1)) && Ks(s.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = Ws(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function qs(n, e, t, r) {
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
      return d && f && d < u.length && Js(u.charCodeAt(d - 1)) && Ks(u.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || l.content.size) {
      let u = qs(s.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function Ks(n) {
  return n >= 56320 && n < 57344;
}
function Js(n) {
  return n >= 55296 && n < 56320;
}
class K {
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
    return new K(i, this.size + e.size);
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
    return new K(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? K.empty : e == 0 && t == this.content.length ? this : new K(this.content.slice(e, t));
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
    return i[e] = t, new K(i, o);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new K([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new K(this.content.concat(e), this.size + e.nodeSize);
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
    return Ws(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return qs(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Nr(0, e);
    if (e == this.size)
      return Nr(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Nr(t + 1, o) : Nr(t, r);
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
      return K.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return K.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return K.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
    }
    return new K(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return K.empty;
    if (e instanceof K)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new K([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
K.empty = new K([], 0);
const mi = { index: 0, offset: 0 };
function Nr(n, e) {
  return mi.index = n, mi.offset = e, mi;
}
function Br(n, e) {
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
      if (!Br(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !Br(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let Ze = class Ei {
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
    return this == e || this.type == e.type && Br(this.attrs, e.attrs);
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
      return Ei.none;
    if (e instanceof Ei)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
Ze.none = [];
class lr extends Error {
}
class he {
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
    let r = Ys(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new he(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new he(Vs(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return he.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new he(K.fromJSON(e, t.content), r, i);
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
    return new he(e, r, i);
  }
}
he.empty = new he(K.empty, 0, 0);
function Vs(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: l } = n.findIndex(t);
  if (i == e || o.isText) {
    if (l != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy(Vs(o.content, e - i - 1, t - i - 1)));
}
function Ys(n, e, t, r, i, o) {
  let { index: s, offset: l } = n.findIndex(e), a = n.maybeChild(s);
  if (l == e || a.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = Ys(a.content, e - l - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, a);
  return u && n.replaceChild(s, a.copy(u));
}
function Uc(n, e, t) {
  if (t.openStart > n.depth)
    throw new lr("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new lr("Inconsistent open depths");
  return Us(n, e, t, 0);
}
function Us(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = Us(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, l = s.content;
      return An(s, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: s, end: l } = Gc(t, n);
      return An(o, Xs(n, s, l, e, r));
    }
  else return An(o, Hr(n, e, r));
}
function Gs(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new lr("Cannot join " + e.type.name + " onto " + n.type.name);
}
function Mi(n, e, t) {
  let r = n.node(t);
  return Gs(r, e.node(t)), r;
}
function Mn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function ir(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (Mn(n.nodeAfter, r), o++));
  for (let l = o; l < s; l++)
    Mn(i.child(l), r);
  e && e.depth == t && e.textOffset && Mn(e.nodeBefore, r);
}
function An(n, e) {
  if (!n.type.validContent(e))
    throw new lr("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Xs(n, e, t, r, i) {
  let o = n.depth > i && Mi(n, e, i + 1), s = r.depth > i && Mi(t, r, i + 1), l = [];
  return ir(null, n, i, l), o && s && e.index(i) == t.index(i) ? (Gs(o, s), Mn(An(o, Xs(n, e, t, r, i + 1)), l)) : (o && Mn(An(o, Hr(n, e, i + 1)), l), ir(e, t, i, l), s && Mn(An(s, Hr(t, r, i + 1)), l)), ir(r, null, i, l), new K(l);
}
function Hr(n, e, t) {
  let r = [];
  if (ir(null, n, t, r), n.depth > t) {
    let i = Mi(n, e, t + 1);
    Mn(An(i, Hr(n, e, t + 1)), r);
  }
  return ir(e, null, t, r), new K(r);
}
function Gc(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(K.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class ar {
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
      return Ze.none;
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
        return new _r(this, e, r);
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
    return new ar(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = Eo.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      Eo.set(e, r = new Xc());
    let i = r.elts[r.i] = ar.resolve(e, t);
    return r.i = (r.i + 1) % Qc, i;
  }
}
class Xc {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Qc = 12, Eo = /* @__PURE__ */ new WeakMap();
class _r {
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
const Zc = /* @__PURE__ */ Object.create(null);
let Kn = class Ai {
  /**
  @internal
  */
  constructor(e, t, r, i = Ze.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || K.empty;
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
    return this.type == e && Br(this.attrs, t || e.defaultAttrs || Zc) && Ze.sameSet(this.marks, r || Ze.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Ai(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Ai(this.type, this.attrs, this.content, e);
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
      return he.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), l = i.start(s), u = i.node(s).content.cut(i.pos - l, o.pos - l);
    return new he(u, i.depth - s, o.depth - s);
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
    return Uc(this.resolve(e), this.resolve(t), r);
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
    return ar.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return ar.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Qs(this.marks, e);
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
  canReplace(e, t, r = K.empty, i = 0, o = r.childCount) {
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
    this.type.checkContent(this.content), Mo(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Ze.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      Mo(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!Ze.sameSet(e, this.marks))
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
    let i = K.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
Kn.prototype.text = void 0;
class jr extends Kn {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Qs(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new jr(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new jr(this.type, this.attrs, e, this.marks);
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
function Qs(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function Mo(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class Rn {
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
    let r = new eu(e, t);
    if (r.next == null)
      return Rn.empty;
    let i = Zs(r);
    r.next && r.err("Unexpected trailing text");
    let o = lu(su(i));
    return au(o, r), o;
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
        return K.from(l.map((u) => u.createAndFill()));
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
Rn.empty = new Rn(!0);
class eu {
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
function Zs(n) {
  let e = [];
  do
    e.push(tu(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function tu(n) {
  let e = [];
  do
    e.push(nu(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function nu(n) {
  let e = ou(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = ru(n, e);
    else
      break;
  return e;
}
function Ao(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function ru(n, e) {
  let t = Ao(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = Ao(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function iu(n, e) {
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
function ou(n) {
  if (n.eat("(")) {
    let e = Zs(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = iu(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function su(n) {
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
function el(n, e) {
  return e - n;
}
function Io(n, e) {
  let t = [];
  return r(e), t.sort(el);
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
function lu(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Io(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        Io(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let o = e[r.join(",")] = new Rn(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let l = i[s][1].sort(el);
      o.next.push({ type: i[s][0], next: e[l.join(",")] || t(l) });
    }
    return o;
  }
}
function au(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: a, next: u } = i.next[l];
      s.push(a.name), o && !(a.isText || a.hasRequiredAttrs()) && (o = !1), r.indexOf(u) == -1 && r.push(u);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function tl(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function nl(n, e) {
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
function rl(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new uu(n, r, e[r]);
  return t;
}
class Wr {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = rl(e, r.attrs), this.defaultAttrs = tl(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == Rn.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : nl(this.attrs, e);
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
    return new Kn(this, this.computeAttrs(e), K.from(t), Ze.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = K.from(t), this.checkContent(t), new Kn(this, this.computeAttrs(e), t, Ze.setFrom(r));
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
    if (e = this.computeAttrs(e), t = K.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(K.empty, !0);
    return o ? new Kn(this, e, t.append(o), Ze.setFrom(r)) : null;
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
    return t ? t.length ? t : Ze.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((o, s) => r[o] = new Wr(o, t, s));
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
function cu(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class uu {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? cu(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class ri {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = rl(e, i.attrs), this.excluded = null;
    let o = tl(this.attrs);
    this.instance = o ? new Ze(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Ze(this, nl(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new ri(o, i++, t, s)), r;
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
class du {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = Nt.from(e.nodes), t.marks = Nt.from(e.marks || {}), this.nodes = Wr.compile(this.spec.nodes, this), this.marks = ri.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", l = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = Rn.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = l == "_" ? null : l ? Ro(this, l.split(" ")) : l == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : Ro(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => Kn.fromJSON(this, i), this.markFromJSON = (i) => Ze.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof Wr) {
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
    return new jr(r, r.defaultAttrs, e, Ze.setFrom(t));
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
function Ro(n, e) {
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
function fu(n) {
  return n.tag != null;
}
function hu(n) {
  return n.style != null;
}
class Jn {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (fu(i))
        this.tags.push(i);
      else if (hu(i)) {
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
    let r = new Do(this, t, !1);
    return r.addAll(e, Ze.none, t.from, t.to), r.finish();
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
    let r = new Do(this, t, !0);
    return r.addAll(e, Ze.none, t.from, t.to), he.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (gu(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
        r(s = Lo(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = Lo(s)), s.node || s.ignore || s.mark || (s.node = i);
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
    return e.cached.domParser || (e.cached.domParser = new Jn(e, Jn.schemaRules(e)));
  }
}
const il = {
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
}, pu = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, ol = { ol: !0, ul: !0 }, cr = 1, Ii = 2, or = 4;
function $o(n, e, t) {
  return e != null ? (e ? cr : 0) | (e === "full" ? Ii : 0) : n && n.whitespace == "pre" ? cr | Ii : t & ~or;
}
class Tr {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = Ze.none, this.match = o || (s & or ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(K.from(e));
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
    if (!(this.options & cr)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let t = K.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(K.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !il.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Do {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = $o(null, t.preserveWhitespace, 0) | (r ? or : 0);
    i ? o = new Tr(i.type, i.attrs, Ze.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new Tr(null, null, Ze.none, !0, null, s) : o = new Tr(e.schema.topNodeType, null, Ze.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & Ii ? "full" : this.localPreserveWS || (i.options & cr) > 0, { schema: s } = this.parser;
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
    ol.hasOwnProperty(s) && this.parser.normalizeLists && mu(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : pu.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let u, c = this.needsBlock;
      if (il.hasOwnProperty(s))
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
      let s = Ze.none;
      for (let l of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(l.type) : Po(l.type, e.type)) && (s = l.addToSet(s));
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
    let l = $o(e, o, s.options);
    s.options & or && s.content.length == 0 && (l |= or);
    let a = Ze.none;
    return r = r.filter((u) => (s.type ? s.type.allowsMarkType(u.type) : Po(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new Tr(e, t, a, i, null, l)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= cr);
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
function mu(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && ol.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function gu(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function Lo(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Po(n, e) {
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
const sl = 65535, ll = Math.pow(2, 16);
function yu(n, e) {
  return n + e * ll;
}
function Oo(n) {
  return n & sl;
}
function xu(n) {
  return (n - (n & sl)) / ll;
}
const al = 1, cl = 2, Ir = 4, ul = 8;
class Ri {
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
    return (this.delInfo & ul) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (al | Ir)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (cl | Ir)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Ir) > 0;
  }
}
class _t {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && _t.empty)
      return _t.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = Oo(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + xu(e);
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
        let m = e == (t < 0 ? a : d) ? null : yu(l / 3, e - a), y = e == a ? cl : e == d ? al : Ir;
        return (t < 0 ? e != a : e != d) && (y |= ul), new Ri(h, y, m);
      }
      i += c - u;
    }
    return r ? e + i : new Ri(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = Oo(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    return new _t(this.ranges, !this.inverted);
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
    return e == 0 ? _t.empty : new _t(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
_t.empty = new _t([]);
class qr {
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
    return new qr(this._maps, this.mirror, e, t);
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
    let e = new qr();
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
    return r ? e : new Ri(e, i, null);
  }
}
const gi = /* @__PURE__ */ Object.create(null);
class It {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return _t.empty;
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
    let r = gi[t.stepType];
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
    if (e in gi)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return gi[e] = t, t.prototype.jsonID = e, t;
  }
}
class ht {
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
    return new ht(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new ht(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return ht.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof lr)
        return ht.fail(o.message);
      throw o;
    }
  }
}
function Qi(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Qi(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
  }
  return K.fromArray(r);
}
class gn extends It {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new he(Qi(t.content, (s, l) => !s.isAtom || !l.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return ht.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new Gt(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new gn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof gn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new gn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new gn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
It.jsonID("addMark", gn);
class Gt extends It {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new he(Qi(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return ht.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new gn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Gt(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Gt && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Gt(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Gt(t.from, t.to, e.markFromJSON(t.mark));
  }
}
It.jsonID("removeMark", Gt);
class yn extends It {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return ht.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return ht.fromReplace(e, this.pos, this.pos + 1, new he(K.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new yn(this.pos, t.marks[i]);
        return new yn(this.pos, this.mark);
      }
    }
    return new $n(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new yn(t.pos, this.mark);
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
    return new yn(t.pos, e.markFromJSON(t.mark));
  }
}
It.jsonID("addNodeMark", yn);
class $n extends It {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return ht.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return ht.fromReplace(e, this.pos, this.pos + 1, new he(K.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new yn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new $n(t.pos, this.mark);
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
    return new $n(t.pos, e.markFromJSON(t.mark));
  }
}
It.jsonID("removeNodeMark", $n);
class ft extends It {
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
    return this.structure && $i(e, this.from, this.to) ? ht.fail("Structure replace would overwrite content") : ht.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new _t([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new ft(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && ft.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new ft(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof ft) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? he.empty : new he(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new ft(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? he.empty : new he(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new ft(e.from, this.to, t, this.structure);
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
    return new ft(t.from, t.to, he.fromJSON(e, t.slice), !!t.structure);
  }
}
ft.MAP_BIAS = 1;
It.jsonID("replace", ft);
class bt extends It {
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
    if (this.structure && ($i(e, this.from, this.gapFrom) || $i(e, this.gapTo, this.to)))
      return ht.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return ht.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? ht.fromReplace(e, this.from, this.to, r) : ht.fail("Content does not fit in gap");
  }
  getMap() {
    return new _t([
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
    return new bt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new bt(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new bt(t.from, t.to, t.gapFrom, t.gapTo, he.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
It.jsonID("replaceAround", bt);
function $i(n, e, t) {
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
function bu(n, e, t, r) {
  let i = [], o = [], s, l;
  n.doc.nodesBetween(e, t, (a, u, c) => {
    if (!a.isInline)
      return;
    let d = a.marks;
    if (!r.isInSet(d) && c.type.allowsMarkType(r.type)) {
      let f = Math.max(u, e), h = Math.min(u + a.nodeSize, t), m = r.addToSet(d);
      for (let y = 0; y < d.length; y++)
        d[y].isInSet(m) || (s && s.to == f && s.mark.eq(d[y]) ? s.to = h : i.push(s = new Gt(f, h, d[y])));
      l && l.to == f ? l.to = h : o.push(l = new gn(f, h, r));
    }
  }), i.forEach((a) => n.step(a)), o.forEach((a) => n.step(a));
}
function vu(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, l) => {
    if (!s.isInline)
      return;
    o++;
    let a = null;
    if (r instanceof ri) {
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
  }), i.forEach((s) => n.step(new Gt(s.from, s.to, s.style)));
}
function Zi(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], l = e + 1;
  for (let a = 0; a < o.childCount; a++) {
    let u = o.child(a), c = l + u.nodeSize, d = r.matchType(u.type);
    if (!d)
      s.push(new ft(l, c, he.empty));
    else {
      r = d;
      for (let f = 0; f < u.marks.length; f++)
        t.allowsMarkType(u.marks[f].type) || n.step(new Gt(l, c, u.marks[f]));
      if (i && u.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, m;
        for (; f = h.exec(u.text); )
          m || (m = new he(K.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), s.push(new ft(l + f.index, l + f.index + f[0].length, m));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(K.empty, !0);
    n.replace(l, l, new he(a, 0, 0));
  }
  for (let a = s.length - 1; a >= 0; a--)
    n.step(s[a]);
}
function wu(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function er(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(l, a, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !wu(s, l, a))
      break;
    l && (i = 1), a < s.childCount && (o = 1);
  }
  return null;
}
function ku(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), l = i.after(o + 1), a = s, u = l, c = K.empty, d = 0;
  for (let m = o, y = !1; m > t; m--)
    y || r.index(m) > 0 ? (y = !0, c = K.from(r.node(m).copy(c)), d++) : a--;
  let f = K.empty, h = 0;
  for (let m = o, y = !1; m > t; m--)
    y || i.after(m + 1) < i.end(m) ? (y = !0, f = K.from(i.node(m).copy(f)), h++) : u++;
  n.step(new bt(a, u, s, l, new he(c.append(f), d, h), c.size - d, !0));
}
function dl(n, e, t = null, r = n) {
  let i = Su(n, e), o = i && Nu(r, e);
  return o ? i.map(zo).concat({ type: e, attrs: t }).concat(o.map(zo)) : null;
}
function zo(n) {
  return { type: n, attrs: null };
}
function Su(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function Nu(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let a = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : s;
}
function Tu(n, e, t) {
  let r = K.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let l = t[s].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = K.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new bt(i, o, i, o, new he(r, 0, 0), t.length, !0));
}
function Cu(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, l) => {
    let a = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, a) && Eu(n.doc, n.mapping.slice(o).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", m = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !m ? u = !1 : !h && m && (u = !0);
      }
      u === !1 && hl(n, s, l, o), Zi(n, n.mapping.slice(o).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(o), d = c.map(l, 1), f = c.map(l + s.nodeSize, 1);
      return n.step(new bt(d, f, d + 1, f - 1, new he(K.from(r.create(a, null, s.marks)), 0, 0), 1, !0)), u === !0 && fl(n, s, l, o), !1;
    }
  });
}
function fl(n, e, t, r) {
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
function hl(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Eu(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function Mu(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new bt(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new he(K.from(s), 0, 0), 1, !0));
}
function an(n, e, t = 1, r) {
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
function Au(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = K.empty, s = K.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    o = K.from(i.node(l).copy(o));
    let c = r && r[u];
    s = K.from(c ? c.type.create(c.attrs, s) : i.node(l).copy(s));
  }
  n.step(new ft(e, e, new he(o.append(s), t, t), !0));
}
function Dn(n, e) {
  let t = n.resolve(e), r = t.index();
  return pl(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Iu(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function pl(n, e) {
  return !!(n && e && !n.isLeaf && Iu(n, e));
}
function ii(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, l = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), l++, s = r.node(i).maybeChild(l)) : (o = r.node(i).maybeChild(l - 1), s = r.node(i + 1)), o && !o.isTextblock && pl(o, s) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function Ru(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let c = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    c && !d ? r = !1 : !c && d && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let c = n.doc.resolve(e + t);
    hl(n, c.node(), c.before(), l);
  }
  s.inlineContent && Zi(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new ft(u, a.map(e + t, -1), he.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    fl(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function $u(n, e, t) {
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
function oi(n, e, t = e, r = he.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return ml(i, o, r) ? new ft(e, t, r) : new Du(i, o, r).fit();
}
function ml(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Du {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = K.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = K.from(e.node(i).copy(this.placed));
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
    let a = new he(o, s, l);
    return e > -1 ? new bt(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new ft(r.pos, i.pos, a) : null;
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
        r ? (o = yi(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: a, match: u } = this.frontier[l], c, d = null;
          if (t == 1 && (s ? u.matchType(s.type) || (d = u.fillBefore(K.from(s), !1)) : o && a.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, inject: d };
          if (t == 2 && s && (c = u.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: l, parent: o, wrap: c };
          if (o && u.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = yi(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new he(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = yi(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new he(nr(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new he(nr(e, t, 1), t, r);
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
      let y = l.child(u), x = d.matchType(y.type);
      if (!x)
        break;
      u++, (u > 1 || a == 0 || y.content.size) && (d = x, c.push(gl(y.mark(f.allowedMarks(y.marks)), u == 1 ? a : 0, u == l.childCount ? h : -1)));
    }
    let m = u == l.childCount;
    m || (h = -1), this.placed = rr(this.placed, t, K.from(c)), this.frontier[t].match = d, m && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let y = 0, x = l; y < h; y++) {
      let b = x.lastChild;
      this.frontier.push({ type: b.type, match: b.contentMatchAt(b.childCount) }), x = b.content;
    }
    this.unplaced = m ? e == 0 ? he.empty : new he(nr(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new he(nr(s.content, e, u), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !xi(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = xi(e, t, i, r, o);
      if (s) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: u } = this.frontier[l], c = xi(e, l, u, a, !0);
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
    t.fit.childCount && (this.placed = rr(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = rr(this.placed, this.depth, K.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(K.empty, !0);
    t.childCount && (this.placed = rr(this.placed, this.frontier.length, t));
  }
}
function nr(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(nr(n.firstChild.content, e - 1, t)));
}
function rr(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(rr(n.lastChild.content, e - 1, t)));
}
function yi(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function gl(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, gl(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(K.empty, !0)))), n.copy(r);
}
function xi(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let l = r.fillBefore(o.content, !0, s);
  return l && !Lu(t, o.content, s) ? l : null;
}
function Lu(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Pu(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Ou(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (ml(i, o, r))
    return n.step(new ft(e, t, r));
  let s = xl(i, o);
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
    let h = u[f], m = Pu(h.type);
    if (m && !h.sameMarkup(i.node(Math.abs(l) - 1)))
      c = f;
    else if (m || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + c + 1) % (r.openStart + 1), m = u[h];
    if (m)
      for (let y = 0; y < s.length; y++) {
        let x = s[(y + a) % s.length], b = !0;
        x < 0 && (b = !1, x = -x);
        let N = i.node(x - 1), E = i.index(x - 1);
        if (N.canReplaceWith(E, E, m.type, m.marks))
          return n.replace(i.before(x), b ? o.after(x) : t, new he(yl(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = i.before(h), t = o.after(h));
  }
}
function yl(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(yl(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(K.empty, !0));
  }
  return n;
}
function zu(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = $u(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new he(K.from(r), 0, 0));
}
function Fu(n, e, t) {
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
  let o = xl(r, i);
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
function xl(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class Vn extends It {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return ht.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return ht.fromReplace(e, this.pos, this.pos + 1, new he(K.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return _t.empty;
  }
  invert(e) {
    return new Vn(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Vn(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Vn(t.pos, t.attr, t.value);
  }
}
It.jsonID("attr", Vn);
class ur extends It {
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
    return ht.ok(r);
  }
  getMap() {
    return _t.empty;
  }
  invert(e) {
    return new ur(this.attr, e.attrs[this.attr]);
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
    return new ur(t.attr, t.value);
  }
}
It.jsonID("docAttr", ur);
let Un = class extends Error {
};
Un = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
Un.prototype = Object.create(Error.prototype);
Un.prototype.constructor = Un;
Un.prototype.name = "TransformError";
class Bu {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new qr();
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
      throw new Un(t.failed);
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
  replace(e, t = e, r = he.empty) {
    let i = oi(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new he(K.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, he.empty);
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
    return Ou(this, e, t, r), this;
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
    return zu(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Fu(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return ku(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Ru(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Tu(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return Cu(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return Mu(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new Vn(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new ur(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new yn(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof Ze)
      t.isInSet(r.marks) && this.step(new $n(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new $n(e, o)), i = o.removeFromSet(i);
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
    return Au(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return bu(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return vu(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return Zi(this, e, t, r), this;
  }
}
const bi = /* @__PURE__ */ Object.create(null);
class lt {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Hu(e.min(t), e.max(t))];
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
  replace(e, t = he.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let l = 0; l < s.length; l++) {
      let { $from: a, $to: u } = s[l], c = e.mapping.slice(o);
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? he.empty : t), l == 0 && Ho(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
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
      o ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), Ho(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new Ft(e) : Hn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? Hn(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : Hn(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new Xt(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Hn(e, e, 0, 0, 1) || new Xt(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Hn(e, e, e.content.size, e.childCount, -1) || new Xt(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = bi[t.type];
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
    if (e in bi)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return bi[e] = t, t.prototype.jsonID = e, t;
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
    return Ft.between(this.$anchor, this.$head).getBookmark();
  }
}
lt.prototype.visible = !0;
class Hu {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Fo = !1;
function Bo(n) {
  !Fo && !n.parent.inlineContent && (Fo = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class Ft extends lt {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Bo(e), Bo(t), super(e, t);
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
      return lt.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new Ft(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = he.empty) {
    if (super.replace(e, t), t == he.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof Ft && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new si(this.anchor, this.head);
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
    return new Ft(e.resolve(t.anchor), e.resolve(t.head));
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
      let o = lt.findFrom(t, r, !0) || lt.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return lt.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (lt.findFrom(e, -r, !0) || lt.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new Ft(e, t);
  }
}
lt.jsonID("text", Ft);
class si {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new si(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return Ft.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class et extends lt {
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
    return r ? lt.near(o) : new et(o);
  }
  content() {
    return new he(K.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof et && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new eo(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new et(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new et(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
et.prototype.visible = !1;
lt.jsonID("node", et);
class eo {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new si(r, r) : new eo(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && et.isSelectable(r) ? new et(t) : lt.near(t);
  }
}
class Xt extends lt {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = he.empty) {
    if (t == he.empty) {
      e.delete(0, e.doc.content.size);
      let r = lt.atStart(e.doc);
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
    return new Xt(e);
  }
  map(e) {
    return new Xt(e);
  }
  eq(e) {
    return e instanceof Xt;
  }
  getBookmark() {
    return _u;
  }
}
lt.jsonID("all", Xt);
const _u = {
  map() {
    return this;
  },
  resolve(n) {
    return new Xt(n);
  }
};
function Hn(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return Ft.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let l = e.child(s);
    if (l.isAtom) {
      if (!o && et.isSelectable(l))
        return et.create(n, t - (i < 0 ? l.nodeSize : 0));
    } else {
      let a = Hn(n, l, t + i, i < 0 ? l.childCount : 0, i, o);
      if (a)
        return a;
    }
    t += l.nodeSize * i;
  }
  return null;
}
function Ho(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof ft || i instanceof bt))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((l, a, u, c) => {
    s == null && (s = c);
  }), n.setSelection(lt.near(n.doc.resolve(s), t));
}
function _o(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Cr {
  constructor(e, t, r) {
    this.name = e, this.init = _o(t.init, r), this.apply = _o(t.apply, r);
  }
}
new Cr("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Cr("selection", {
  init(n, e) {
    return n.selection || lt.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Cr("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Cr("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const bl = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function vl(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const wl = (n, e, t) => {
  let r = vl(n, t);
  if (!r)
    return !1;
  let i = to(r);
  if (!i) {
    let s = r.blockRange(), l = s && er(s);
    return l == null ? !1 : (e && e(n.tr.lift(s, l).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (Il(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (Gn(o, "end") || et.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let l = oi(n.doc, r.before(s), r.after(s), he.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = n.tr.step(l);
          a.setSelection(Gn(o, "end") ? lt.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : et.create(a.doc, i.pos - o.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, ju = (n, e, t) => {
  let r = vl(n, t);
  if (!r)
    return !1;
  let i = to(r);
  return i ? kl(n, i, e) : !1;
}, Wu = (n, e, t) => {
  let r = Nl(n, t);
  if (!r)
    return !1;
  let i = no(r);
  return i ? kl(n, i, e) : !1;
};
function kl(n, e, t) {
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
  let u = oi(n.doc, o, a, he.empty);
  if (!u || u.from != o || u instanceof ft && u.slice.size >= a - o)
    return !1;
  if (t) {
    let c = n.tr.step(u);
    c.setSelection(Ft.create(c.doc, o)), t(c.scrollIntoView());
  }
  return !0;
}
function Gn(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const Sl = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = to(r);
  }
  let s = o && o.nodeBefore;
  return !s || !et.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(et.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function to(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Nl(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const Tl = (n, e, t) => {
  let r = Nl(n, t);
  if (!r)
    return !1;
  let i = no(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (Il(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (Gn(o, "start") || et.isSelectable(o))) {
    let s = oi(n.doc, r.before(), r.after(), he.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let l = n.tr.step(s);
        l.setSelection(Gn(o, "start") ? lt.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : et.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, Cl = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = no(r);
  }
  let s = o && o.nodeAfter;
  return !s || !et.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(et.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function no(n) {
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
const qu = (n, e) => {
  let t = n.selection, r = t instanceof et, i;
  if (r) {
    if (t.node.isTextblock || !Dn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = ii(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(et.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, Ku = (n, e) => {
  let t = n.selection, r;
  if (t instanceof et) {
    if (t.node.isTextblock || !Dn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = ii(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, Ju = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && er(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, El = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function ro(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const Vu = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = ro(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, s.createAndFill());
    a.setSelection(lt.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, Ml = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof Xt || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = ro(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(s, o.createAndFill());
    l.setSelection(Ft.create(l.doc, s + 1)), e(l.scrollIntoView());
  }
  return !0;
}, Al = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (an(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && er(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function Yu(n) {
  return (e, t) => {
    if (e.selection instanceof et && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !an(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof Ft || e.selection instanceof Xt) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], l, a, u = !1, c = !1;
    for (let h = i.depth; ; h--)
      if (i.node(h).isBlock) {
        u = i.end(h) == i.pos + (i.depth - h), c = i.start(h) == i.pos - (i.depth - h), a = ro(i.node(h - 1).contentMatchAt(i.indexAfter(h - 1))), s.unshift(u && a ? { type: a } : null), l = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, f = an(r.doc, d, s.length, s);
    if (f || (s[0] = a ? { type: a } : null, f = an(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !u && c && i.node(l).type != a) {
      let h = r.mapping.slice(o), m = h.map(i.before(l)), y = r.doc.resolve(m);
      a && i.node(l - 1).canReplaceWith(y.index(), y.index() + 1, a) && r.setNodeMarkup(h.map(i.before(l)), a);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Uu = Yu(), Gu = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(et.create(n.doc, i))), !0);
};
function Xu(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || Dn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Il(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, l, a = i.type.spec.isolating || o.type.spec.isolating;
  if (!a && Xu(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (s = (l = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && l.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let h = e.pos + o.nodeSize, m = K.empty;
      for (let b = s.length - 1; b >= 0; b--)
        m = K.from(s[b].create(null, m));
      m = K.from(i.copy(m));
      let y = n.tr.step(new bt(e.pos - 1, h, e.pos, h, new he(m, 1, 0), s.length, !0)), x = y.doc.resolve(h + 2 * s.length);
      x.nodeAfter && x.nodeAfter.type == i.type && Dn(y.doc, x.pos) && y.join(x.pos), t(y.scrollIntoView());
    }
    return !0;
  }
  let c = o.type.spec.isolating || r > 0 && a ? null : lt.findFrom(e, 1), d = c && c.$from.blockRange(c.$to), f = d && er(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (u && Gn(o, "start", !0) && Gn(i, "end")) {
    let h = i, m = [];
    for (; m.push(h), !h.isTextblock; )
      h = h.lastChild;
    let y = o, x = 1;
    for (; !y.isTextblock; y = y.firstChild)
      x++;
    if (h.canReplace(h.childCount, h.childCount, y.content)) {
      if (t) {
        let b = K.empty;
        for (let E = m.length - 1; E >= 0; E--)
          b = K.from(m[E].copy(b));
        let N = n.tr.step(new bt(e.pos - m.length, e.pos + o.nodeSize, e.pos + x, e.pos + o.nodeSize - x, new he(b, m.length, 0), 0, !0));
        t(N.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Rl(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(Ft.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const Qu = Rl(-1), Zu = Rl(1);
function ed(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), l = s && dl(s, n, e);
    return l ? (r && r(t.tr.wrap(s, l).scrollIntoView()), !0) : !1;
  };
}
function jo(n, e = null) {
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
function io(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
io(bl, wl, Sl);
io(bl, Tl, Cl);
io(El, Ml, Al, Uu);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function td(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let l = r ? t.tr : null;
    return nd(l, s, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function nd(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = s.resolve(e.start - 2);
    o = new _r(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new _r(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = dl(o, t, r, e);
  return l ? (n && rd(n, e, l, i, t), !0) : !1;
}
function rd(n, e, t, r, i) {
  let o = K.empty;
  for (let c = t.length - 1; c >= 0; c--)
    o = K.from(t[c].type.create(t[c].attrs, o));
  n.step(new bt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new he(o, 0, 0), t.length, !0));
  let s = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (s = c + 1);
  let l = t.length - s, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, f = !0; c < d; c++, f = !1)
    !f && an(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function id(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? od(e, t, n, o) : sd(e, t, o) : !0 : !1;
  };
}
function od(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new bt(o - 1, s, o, s, new he(K.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new _r(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const l = er(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return Dn(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function sd(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let h = t.end, m = t.endIndex - 1, y = t.startIndex; m > y; m--)
    h -= i.child(m).nodeSize, r.delete(h - 1, h + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, u = o.node(-1), c = o.index(-1);
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, s.content.append(a ? K.empty : K.from(i))))
    return !1;
  let d = o.pos, f = d + s.nodeSize;
  return r.step(new bt(d - (l ? 1 : 0), f + (a ? 1 : 0), d + 1, f - 1, new he((l ? K.empty : K.from(i.copy(K.empty))).append(a ? K.empty : K.from(i.copy(K.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function ld(n) {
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
      let u = a.lastChild && a.lastChild.type == l.type, c = K.from(u ? n.create() : null), d = new he(K.from(n.create(null, K.from(l.type.create(null, c)))), u ? 3 : 1, 0), f = o.start, h = o.end;
      t(e.tr.step(new bt(f - (u ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function $l(n) {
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
var ad = class Dl {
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
        const x = this.buildProps(u, t), b = h(...y)(x);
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
    const e = Dl.createFakeChain();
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
      state: $l({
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
const cd = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), ud = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), dd = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (l, a) => {
      if (l.type.isText) return;
      const { doc: u, mapping: c } = e, d = u.resolve(c.map(a)), f = u.resolve(c.map(a + l.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const m = er(h);
      if (l.type.isTextblock) {
        const { defaultType: y } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, y);
      }
      (m || m === 0) && e.lift(h, m);
    });
  }), !0;
}, fd = (n) => (e) => n(e), hd = () => ({ state: n, dispatch: e }) => Ml(n, e), pd = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Jt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, md = () => ({ tr: n, dispatch: e }) => {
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
function At(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const gd = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = At(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const l = o.before(s), a = o.after(s);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, yd = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, xd = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Wo = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return xd(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, bd = (n, e, t) => ({
  from: Wo(n, t, "left"),
  to: Wo(e, t, "right")
}), vd = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), l = t.doc.resolve(s.map(o.$from.pos)), a = t.doc.resolve(s.map(o.$to.pos)), { from: u, to: c } = bd(l, a, n.schema);
      t.deleteRange(u, c);
    }), t.selection.empty || t.setSelection(Jt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, wd = () => ({ commands: n }) => n.keyboardShortcut("Enter"), kd = () => ({ state: n, dispatch: e }) => Vu(n, e);
function Sd(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Kr(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : Sd(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Ll(n, e, t = {}) {
  return n.find((r) => r.type === e && Kr(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function qo(n, e, t = {}) {
  return !!Ll(n, e, t);
}
function Pl(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((a) => a.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((a) => a.type === e)) return;
  if (!t) {
    const a = r.node.marks.find((u) => u.type === e);
    a && (t = a.attrs);
  }
  if (!Ll([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, l = o + r.node.nodeSize;
  for (; i > 0 && qo([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && qo([...n.parent.child(s).marks], e, t); )
    l += n.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: l
  };
}
function kn(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Nd = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = kn(n, r.schema), { doc: s, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const d = Pl(a, o, e);
    if (d && d.from <= u && d.to >= c) {
      const f = Jt.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Td = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Ol(n) {
  return n instanceof Jt;
}
function En(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Cd(n, e = null) {
  if (!e) return null;
  const t = Wn.atStart(n), r = Wn.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? Jt.create(n, En(0, i, o), En(n.content.size, i, o)) : Jt.create(n, En(e, i, o), En(e, i, o));
}
function Ko() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Jr() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Ed() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Md = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Jr() || Ko()) && r.dom.focus(), Ed() && !Jr() && !Ko() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !Ol(t.state.selection))
    return s(), !0;
  const l = Cd(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return o && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, Ad = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), Id = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), zl = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && zl(r);
  }
  return n;
};
function Er(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return zl(t);
}
function Fl(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Xn(n, e, t) {
  if (Fl(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return K.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), Xn("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, l = "";
      const a = new du({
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
      if (t.slice ? Jn.fromSchema(a).parseSlice(Er(n), t.parseOptions) : Jn.fromSchema(a).parse(Er(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const o = Jn.fromSchema(e);
    return t.slice ? o.parseSlice(Er(n), t.parseOptions).content : o.parse(Er(n), t.parseOptions);
  }
  return Xn("", e, t);
}
function Bl(n) {
  return !("type" in n);
}
function Hl(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof ft || i instanceof bt)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((l, a, u, c) => {
    s === 0 && (s = c);
  }), n.setSelection(Wn.near(n.doc.resolve(s), t));
}
const Rd = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    t = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let l;
    const a = (x) => {
      o.emit("contentError", {
        editor: o,
        error: x,
        disableCollaboration: () => {
          "collaboration" in o.storage && typeof o.storage.collaboration == "object" && o.storage.collaboration && (o.storage.collaboration.isDisabled = !0);
        }
      });
    }, u = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !o.options.enableContentCheck && o.options.emitContentError) try {
      Xn(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: !0
      });
    } catch (x) {
      a(x);
    }
    try {
      var s;
      l = Xn(e, o.schema, {
        parseOptions: u,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
      });
    } catch (x) {
      return a(x), !1;
    }
    let { from: c, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, f = !0, h = !0;
    const m = Bl(l) ? l.content : [l];
    if (m.forEach((x) => {
      x.check(), f = f ? x.isText && x.marks.length === 0 : !1, h = h ? x.isBlock : !1;
    }), c === d && h) {
      const { parent: x } = r.doc.resolve(c);
      x.isTextblock && !x.type.spec.code && !x.childCount && (c -= 1, d += 1);
    }
    let y;
    if (f)
      Array.isArray(e) ? y = e.map((x) => x.text || "").join("") : Fl(e) ? y = m.map((x) => {
        var b;
        return (b = x.text) !== null && b !== void 0 ? b : "";
      }).join("") : typeof e == "object" && e && e.text ? y = e.text : y = e, r.insertText(y, c, d);
    else {
      y = K.from(m);
      const x = r.doc.resolve(c), b = x.node(), N = x.parentOffset === 0, E = b.isText || b.isTextblock, v = b.content.size > 0;
      N && E && v && h && (c = Math.max(0, c - 1)), r.replaceWith(c, d, m);
    }
    t.updateSelection && Hl(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: c,
      text: y
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: c,
      text: y
    });
  }
  return !0;
};
function _l(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const $d = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = _l(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([h]) => c.includes(h))) : {};
  let f;
  if (s) {
    const h = Xn(s, r.schema);
    f = u.createAndFill(d, h);
  } else f = u.createAndFill(d);
  return f ? (t && (e.insert(a.pos, f), l && Hl(e, e.steps.length - 1, -1)), !0) : !1;
}, Dd = () => ({ state: n, dispatch: e }) => qu(n, e), Ld = () => ({ state: n, dispatch: e }) => Ku(n, e), Pd = () => ({ state: n, dispatch: e }) => wl(n, e), Od = () => ({ state: n, dispatch: e }) => Tl(n, e), zd = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = ii(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Fd = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = ii(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Bd = () => ({ state: n, dispatch: e }) => ju(n, e), Hd = () => ({ state: n, dispatch: e }) => Wu(n, e);
function jl() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function _d(n) {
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
      Jr() || jl() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const jd = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = _d(n).split(/-(?!$)/), s = o.find((u) => ![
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
function oo(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? At(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, d) => {
    if (c.isText) return;
    const f = Math.max(r, d), h = Math.min(i, d + c.nodeSize);
    l.push({
      node: c,
      from: f,
      to: h
    });
  });
  const a = i - r, u = l.filter((c) => s ? s.name === c.node.type.name : !0).filter((c) => Kr(c.node.attrs, t, { strict: !1 }));
  return o ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= a;
}
const Wd = (n, e = {}) => ({ state: t, dispatch: r }) => oo(t, At(n, t.schema), e) ? Ju(t, r) : !1, qd = () => ({ state: n, dispatch: e }) => Al(n, e), Kd = (n) => ({ state: e, dispatch: t }) => {
  const r = At(n, e.schema);
  return id(r)(e, t);
}, Jd = () => ({ state: n, dispatch: e }) => El(n, e);
function Wl(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Jo(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const Vd = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Wl(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = At(n, r.schema)), l === "mark" && (s = kn(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
      o && o === c.type && (a = !0, i && t.setNodeMarkup(d, void 0, Jo(c.attrs, e))), s && c.marks.length && c.marks.forEach((f) => {
        s === f.type && (a = !0, i && t.addMark(d, d + c.nodeSize, s.create(Jo(f.attrs, e))));
      });
    });
  }), a;
}, Yd = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Ud = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Ta(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Gd = () => ({ state: n, dispatch: e }) => Sl(n, e), Xd = () => ({ state: n, dispatch: e }) => Cl(n, e), Qd = () => ({ state: n, dispatch: e }) => Gu(n, e), Zd = () => ({ state: n, dispatch: e }) => Zu(n, e), ef = () => ({ state: n, dispatch: e }) => Qu(n, e);
function tf(n, e, t = {}, r = {}) {
  return Xn(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const nf = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: l }) => {
  const { doc: a } = o;
  if (r.preserveWhitespace !== "full") {
    const u = tf(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const c = Bl(u) ? u.content : [u];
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
function rf(n, e) {
  const t = kn(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    s.push(...a.marks);
  });
  const l = s.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function of(n, e) {
  const t = new Bu(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function sf(n, e) {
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
function so(n) {
  return (e) => sf(e.$from, n);
}
function dr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? dr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? dr(n.parent, e, t) : null
  }) : n.config[e];
}
function lf(n) {
  return typeof n == "function";
}
function Di(n, e = void 0, ...t) {
  return lf(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function ql(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function af(n, e, t) {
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
function cf(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function uf(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function df(n) {
  const e = uf(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function ff(n) {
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
  }), df(r);
}
function Rr(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function hf(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? kn(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => o ? o.name === c.type.name : !0).find((c) => Kr(c.attrs, t, { strict: !1 }));
  let s = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: d }) => {
    const f = c.pos, h = d.pos;
    n.doc.nodesBetween(f, h, (m, y) => {
      if (o && m.inlineContent && !m.type.allowsMarkType(o)) return !1;
      if (!m.isText && !m.marks.length) return;
      const x = Math.max(f, y), b = Math.min(h, y + m.nodeSize), N = b - x;
      s += N, l.push(...m.marks.map((E) => ({
        mark: E,
        from: x,
        to: b
      })));
    });
  }), s === 0) return !1;
  const a = l.filter((c) => o ? o.name === c.mark.type.name : !0).filter((c) => Kr(c.mark.attrs, t, { strict: !1 })).reduce((c, d) => c + d.to - d.from, 0), u = l.filter((c) => o ? c.mark.type !== o && c.mark.type.excludes(o) : !0).reduce((c, d) => c + d.to - d.from, 0);
  return (a > 0 ? a + u : a) >= s;
}
function vi(n, e) {
  const { nodeExtensions: t } = ql(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = Di(dr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function Kl(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (Kl(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function pf(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (Ol(r) && (i = r.$cursor), i) {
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
const mf = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: l } = o, a = kn(n, r.schema);
  if (i)
    if (s) {
      const u = rf(r, a);
      t.addStoredMark(a.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const c = u.$from.pos, d = u.$to.pos;
      r.doc.nodesBetween(c, d, (f, h) => {
        const m = Math.max(h, c), y = Math.min(h + f.nodeSize, d);
        f.marks.find((x) => x.type === a) ? f.marks.forEach((x) => {
          a === x.type && t.addMark(m, y, a.create({
            ...x.attrs,
            ...e
          }));
        }) : t.addMark(m, y, a.create(e));
      });
    });
  return pf(r, t, a);
}, gf = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), yf = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = At(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: l }) => jo(o, {
    ...s,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => jo(o, {
    ...s,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, xf = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = En(n, 0, r.content.size), o = Yn.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, bf = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, l;
  return typeof e == "number" ? (s = e, l = e) : e && "from" in e && "to" in e ? (s = e.from, l = e.to) : (s = o.from, l = o.to), i && t.doc.nodesBetween(s, l, (a, u) => {
    a.isText || t.setNodeMarkup(u, void 0, {
      ...a.attrs,
      dir: n
    });
  }), !0;
}, vf = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Jt.atStart(r).from, l = Jt.atEnd(r).to, a = En(i, s, l), u = En(o, s, l), c = Jt.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, wf = (n) => ({ state: e, dispatch: t }) => {
  const r = At(n, e.schema);
  return ld(r)(e, t);
};
function Vo(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const kf = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: l, $to: a } = o, u = i.extensionManager.attributes, c = Rr(u, l.node().type.name, l.node().attrs);
  if (o instanceof Yn && o.node.isBlock)
    return !l.parentOffset || !an(s, l.pos) ? !1 : (r && (n && Vo(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const d = a.parentOffset === a.parent.content.size, f = l.depth === 0 ? void 0 : _l(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: c
  }] : void 0, m = an(e.doc, e.mapping.map(l.pos), 1, h);
  if (!h && !m && an(e.doc, e.mapping.map(l.pos), 1, f ? [{ type: f }] : void 0) && (m = !0, h = f ? [{
    type: f,
    attrs: c
  }] : void 0), r) {
    if (m && (o instanceof Jt && e.deleteSelection(), e.split(e.mapping.map(l.pos), 1, h), f && !d && !l.parentOffset && l.parent.type !== f)) {
      const y = e.mapping.map(l.before()), x = e.doc.resolve(y);
      l.node(-1).canReplaceWith(x.index(), x.index() + 1, f) && e.setNodeMarkup(e.mapping.map(l.before()), f);
    }
    n && Vo(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return m;
}, Sf = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = At(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== s || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var f;
      let b = K.empty;
      const N = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let q = l.depth - N; q >= l.depth - 3; q -= 1) b = K.from(l.node(q).copy(b));
      const E = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, v = {
        ...Rr(d, l.node().type.name, l.node().attrs),
        ...e
      }, M = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(v)) || void 0;
      b = b.append(K.from(s.createAndFill(null, M) || void 0));
      const S = l.before(l.depth - (N - 1));
      t.replace(S, l.after(-E), new he(b, 4 - N, 0));
      let F = -1;
      t.doc.nodesBetween(S, t.doc.content.size, (q, T) => {
        if (F > -1) return !1;
        q.isTextblock && q.content.size === 0 && (F = T + 1);
      }), F > -1 && t.setSelection(Jt.near(t.doc.resolve(F))), t.scrollIntoView();
    }
    return !0;
  }
  const h = a.pos === l.end() ? c.contentMatchAt(0).defaultType : null, m = {
    ...Rr(d, c.type.name, c.attrs),
    ...e
  }, y = {
    ...Rr(d, l.node().type.name, l.node().attrs),
    ...e
  };
  t.delete(l.pos, a.pos);
  const x = h ? [{
    type: s,
    attrs: m
  }, {
    type: h,
    attrs: y
  }] : [{
    type: s,
    attrs: m
  }];
  if (!an(t.doc, l.pos, 2)) return !1;
  if (i) {
    const { selection: b, storedMarks: N } = r, { splittableMarks: E } = o.extensionManager, v = N || b.$to.parentOffset && b.$from.marks();
    if (t.split(l.pos, 2, x).scrollIntoView(), !v || !i) return !0;
    const M = v.filter((S) => E.includes(S.type.name));
    t.ensureMarks(M);
  }
  return !0;
};
function Yo(n) {
  return !n || n === "1" ? null : n;
}
function Jl(n, e) {
  return Yo(n) === Yo(e);
}
const wi = (n, e) => {
  const t = so((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Dn(n.doc, t.pos)) || !Jl(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, ki = (n, e) => {
  const t = so((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && Dn(n.doc, r)) || !Jl(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function Nf(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Jt.between(r, i);
}
const Tf = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: d, splittableMarks: f } = i.extensionManager, h = At(n, s.schema), m = At(e, s.schema), { selection: y, storedMarks: x } = s, { $from: b, $to: N } = y, E = b.blockRange(N), v = x || y.$to.parentOffset && y.$from.marks();
  if (!E) return !1;
  const M = so((X) => vi(X.type.name, d))(y), S = y.from === 0 && y.to === s.doc.content.size, F = s.doc.content.content, q = F.length === 1 ? F[0] : null, T = S && q && vi(q.type.name, d) ? {
    node: q,
    pos: 0
  } : null, W = M ?? T, H = !!M && E.depth >= 1 && E.depth - M.depth <= 1, J = !!T;
  if ((H || J) && W) {
    if (W.node.type === h)
      return S && J ? a().command(({ tr: X, dispatch: Z }) => {
        const oe = Nf(X);
        return oe ? (X.setSelection(oe), Z && Z(X), !0) : !1;
      }).liftListItem(m).run() : u.liftListItem(m);
    if (vi(W.node.type.name, d) && h.validContent(W.node.content)) return a().command(() => (o.setNodeMarkup(W.pos, h), !0)).command(() => wi(o, h)).command(() => ki(o, h)).run();
  }
  return !t || !v || !l ? a().command(() => c().wrapInList(h, r) ? !0 : u.clearNodes()).wrapInList(h, r).command(() => wi(o, h)).command(() => ki(o, h)).run() : a().command(() => {
    const X = c().wrapInList(h, r), Z = v.filter((oe) => f.includes(oe.type.name));
    return o.ensureMarks(Z), X ? !0 : u.clearNodes();
  }).wrapInList(h, r).command(() => wi(o, h)).command(() => ki(o, h)).run();
}, Cf = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = kn(n, r.schema);
  return hf(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, Ef = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = At(n, r.schema), s = At(e, r.schema), l = oo(r, o, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(s, a) : i.setNode(o, {
    ...a,
    ...t
  });
}, Mf = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = At(n, t.schema);
  return oo(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Af = () => ({ state: n, dispatch: e }) => {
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
}, If = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, Rf = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, l = kn(n, r.schema), { $from: a, empty: u, ranges: c } = s;
  if (!i) return !0;
  if (u && o) {
    var d;
    let { from: f, to: h } = s;
    const m = Pl(a, l, (d = a.marks().find((y) => y.type === l)) === null || d === void 0 ? void 0 : d.attrs);
    m && (f = m.from, h = m.to), t.removeMark(f, h, l);
  } else c.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, $f = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, Df = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const l = Wl(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (o = At(n, r.schema)), l === "mark" && (s = kn(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    const c = u.$from.pos, d = u.$to.pos;
    let f, h, m, y;
    t.selection.empty ? r.doc.nodesBetween(c, d, (x, b) => {
      o && o === x.type && (a = !0, m = Math.max(b, c), y = Math.min(b + x.nodeSize, d), f = b, h = x);
    }) : r.doc.nodesBetween(c, d, (x, b) => {
      b < c && o && o === x.type && (a = !0, m = Math.max(b, c), y = Math.min(b + x.nodeSize, d), f = b, h = x), b >= c && b <= d && (o && o === x.type && (a = !0, i && t.setNodeMarkup(b, void 0, {
        ...x.attrs,
        ...e
      })), s && x.marks.length && x.marks.forEach((N) => {
        if (s === N.type && (a = !0, i)) {
          const E = Math.max(b, c), v = Math.min(b + x.nodeSize, d);
          t.addMark(E, v, s.create({
            ...N.attrs,
            ...e
          }));
        }
      }));
    }), h && (f !== void 0 && i && t.setNodeMarkup(f, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((x) => {
      s === x.type && i && t.addMark(m, y, s.create({
        ...x.attrs,
        ...e
      }));
    }));
  }), a;
}, Lf = new Zt("__tiptap_decorations__"), Pf = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Lf, {
  type: "force",
  name: n
}), !0), Of = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = At(n, t.schema);
  return ed(i, e)(t, r);
}, zf = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = At(n, t.schema);
  return td(i, e)(t, r);
};
var Ff = /* @__PURE__ */ Yc({
  blur: () => cd,
  clearContent: () => ud,
  clearNodes: () => dd,
  command: () => fd,
  createParagraphNear: () => hd,
  cut: () => pd,
  deleteCurrentNode: () => md,
  deleteNode: () => gd,
  deleteRange: () => yd,
  deleteSelection: () => vd,
  enter: () => wd,
  exitCode: () => kd,
  extendMarkRange: () => Nd,
  first: () => Td,
  focus: () => Md,
  forEach: () => Ad,
  insertContent: () => Id,
  insertContentAt: () => Rd,
  insertDefaultBlock: () => $d,
  joinBackward: () => Pd,
  joinDown: () => Ld,
  joinForward: () => Od,
  joinItemBackward: () => zd,
  joinItemForward: () => Fd,
  joinTextblockBackward: () => Bd,
  joinTextblockForward: () => Hd,
  joinUp: () => Dd,
  keyboardShortcut: () => jd,
  lift: () => Wd,
  liftEmptyBlock: () => qd,
  liftListItem: () => Kd,
  newlineInCode: () => Jd,
  resetAttributes: () => Vd,
  scrollIntoView: () => Yd,
  selectAll: () => Ud,
  selectNodeBackward: () => Gd,
  selectNodeForward: () => Xd,
  selectParentNode: () => Qd,
  selectTextblockEnd: () => Zd,
  selectTextblockStart: () => ef,
  setContent: () => nf,
  setMark: () => mf,
  setMeta: () => gf,
  setNode: () => yf,
  setNodeSelection: () => xf,
  setTextDirection: () => bf,
  setTextSelection: () => vf,
  sinkListItem: () => wf,
  splitBlock: () => kf,
  splitListItem: () => Sf,
  toggleList: () => Tf,
  toggleMark: () => Cf,
  toggleNode: () => Ef,
  toggleWrap: () => Mf,
  undoInputRule: () => Af,
  unsetAllMarks: () => If,
  unsetMark: () => Rf,
  unsetTextDirection: () => $f,
  updateAttributes: () => Df,
  updateDecorations: () => Pf,
  wrapIn: () => Of,
  wrapInList: () => zf
});
typeof process < "u" && process.env.NODE_ENV;
function Bf(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Mr(n) {
  return Bf(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Vl(n, e) {
  const t = { ...n };
  return Mr(n) && Mr(e) && Object.keys(e).forEach((r) => {
    Mr(e[r]) && Mr(n[r]) ? t[r] = Vl(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Yl = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Di(dr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Di(dr(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Vl(this.options, n)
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
}, Hf = class Ul extends Yl {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Ul(t);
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
}, Vt = class Gl extends Yl {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Gl(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
Vt.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new un({
      key: new Zt("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = cf(t), { blockSeparator: s } = this.options, l = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => af(r, {
          from: a.pos,
          to: u.pos
        }, l)).join(s ?? `

`);
      } }
    })];
  }
});
Vt.create({
  name: "commands",
  addCommands() {
    return { ...Ff };
  }
});
Vt.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, l;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (l = s.filterTransaction) === null || l === void 0 ? void 0 : l.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const a = of(n.before, [n, ...e]);
      ff(a).forEach((c) => {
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
        if (c instanceof Gt) {
          var f, h;
          const m = u.slice(d).map(c.from, -1), y = u.slice(d).map(c.to), x = u.invert().map(m, -1), b = u.invert().map(y), N = m > 0 ? (f = a.doc.nodeAt(m - 1)) === null || f === void 0 ? void 0 : f.marks.some((v) => v.eq(c.mark)) : !1, E = (h = a.doc.nodeAt(y)) === null || h === void 0 ? void 0 : h.marks.some((v) => v.eq(c.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: c.mark,
            from: c.from,
            to: c.to,
            deletedRange: {
              from: x,
              to: b
            },
            newRange: {
              from: m,
              to: y
            },
            partial: !!(E || N),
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
Vt.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new un({
      key: new Zt("tiptapDrop"),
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
Vt.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new un({
      key: new Zt("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const _f = new Zt("focusEvents");
Vt.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new un({
      key: _f,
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
Vt.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: l }) => {
        const { selection: a, doc: u } = l, { empty: c, $anchor: d } = a, { pos: f, parent: h } = d, m = d.parent.isTextblock && f > 0 ? l.doc.resolve(f - 1) : d, y = m.parent.type.spec.isolating, x = d.pos - d.parentOffset, b = y && m.parent.childCount === 1 ? x === d.pos : Wn.atStart(u).from === f;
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
    return Jr() || jl() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new un({
      key: new Zt("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), i = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: l } = e.selection, a = Wn.atStart(e.doc).from, u = Wn.atEnd(e.doc).to;
        if (o || !(s === a && l === u) || !Kl(t.doc)) return;
        const c = t.tr, d = $l({
          state: t,
          transaction: c
        }), { commands: f } = new ad({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!c.steps.length)
          return c;
      }
    })];
  }
});
Vt.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new un({
      key: new Zt("tiptapPaste"),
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
Vt.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new un({
      key: new Zt("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
Vt.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = ql(this.extensions);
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
    return [new un({
      key: new Zt("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const jf = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Wf = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), qf = /^(https?:\/\/|mailto:)/i;
function Kf(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    Wf.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Li(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const l = document.createDocumentFragment();
    for (const a of Array.from(e.childNodes)) l.appendChild(Li(a));
    return l;
  };
  if (!jf.has(t)) return r();
  if (t === "a") {
    const l = e.getAttribute("href") || "";
    if (!qf.test(l)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = Kf(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const l = e.getAttribute("data-text-style");
    l && i.setAttribute("data-text-style", l);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const l = e.getAttribute("target"), a = e.getAttribute("rel");
    l && i.setAttribute("target", l), a && i.setAttribute("rel", a);
  }
  for (const l of Array.from(e.childNodes)) i.appendChild(Li(l));
  return i;
}
function Xl(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Jf(n) {
  const e = Xl(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(Li(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Sp(n) {
  const e = Xl(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Np(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Vf(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Uo(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const Yf = { text: "#52525b" }, Uf = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var f;
  const s = n.attrs.field ?? "", l = t.options, a = ((f = l.resolve) == null ? void 0 : f.call(l, s)) ?? null, u = (a == null ? void 0 : a.color) ?? Yf, c = (a == null ? void 0 : a.label) ?? `{{${s}}}`, d = a == null ? void 0 : a.nested;
  return /* @__PURE__ */ p(
    ka,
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
        const y = i.state.doc.resolve(m), x = y.nodeAfter;
        x && Yn.isSelectable(x) && i.dispatch(i.state.tr.setSelection(new Yn(y))), (b = l.onTokenClick) == null || b.call(l, s, h.currentTarget.getBoundingClientRect(), m);
      },
      children: d ? /* @__PURE__ */ p("span", { className: "rt-token-nested", children: c }) : c
    }
  );
}, Gf = Oa.extend({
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
    return wa(Uf);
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
    return ["span", va({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
}), Xf = 240, Qf = 280, Zf = ({ props: n, onApi: e }) => {
  const t = ei(), r = w(e);
  r.current = e, de(() => {
    r.current(t);
  }, [t]);
  const i = w(null);
  de(() => {
    var s;
    t.pointerDriven || cn((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), de(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = Zr();
  return /* @__PURE__ */ p(pr.Provider, { value: t, children: /* @__PURE__ */ p(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Qf, maxHeight: Xf },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ p("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ p(
        eh,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, eh = ({ item: n, d: e, command: t }) => {
  const { myIndex: r, highlighted: i, setPointer: o } = zs({
    label: () => n.label,
    activate: t
  }), s = qe(), l = { padding: `${_(8, 12, s)}px ${_(12, 16, s)}px`, fontSize: _(12, 14, s) };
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
}, Go = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ p(Zf, { props: r, onApi: (i) => {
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
      const o = za(i);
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
        if (l === "Enter" && Qt(r)) return !1;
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
}, th = Hf.create({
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
}), $r = new Zt("retainedSelectionHighlight"), nh = Vt.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new un({
        key: $r,
        state: {
          init: () => ({ held: !1, decorations: yr.empty }),
          apply(n, e) {
            const t = n.getMeta($r), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: yr.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? yr.empty : yr.create(n.doc, [Ca.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = $r.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Tp = {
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
function Ql(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function rh(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Ql(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const ih = Xe.forwardRef(({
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
  const m = Bt(), y = (m == null ? void 0 : m.mode) ?? "dark", x = (m == null ? void 0 : m.accent) ?? "zinc", b = w(a);
  b.current = a;
  const N = w(u);
  N.current = u;
  const E = w(c);
  E.current = c;
  const v = w(d);
  v.current = d;
  const M = w(f);
  M.current = f;
  const S = w(null), F = w(null), q = w(e);
  q.current = e;
  const T = w(r);
  T.current = r;
  const W = w(l);
  W.current = l;
  const H = w(null), J = (D) => {
    var A;
    const P = D.getAttributes("textStyle"), se = D.getAttributes("reportTextStyle"), { from: k, to: V, empty: me } = D.state.selection;
    let Ce = !1, Y = !1, be = !1;
    if (!me) {
      const ye = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set();
      D.state.doc.nodesBetween(k, V, (Oe) => {
        if (!Oe.isText) return;
        const Ie = Oe.marks.find((we) => we.type.name === "textStyle");
        ye.add((Ie == null ? void 0 : Ie.attrs.fontFamily) || ""), le.add((Ie == null ? void 0 : Ie.attrs.fontSize) || "");
        const fe = Oe.marks.find((we) => we.type.name === "reportTextStyle");
        ke.add((fe == null ? void 0 : fe.attrs.styleId) || "");
      }), Ce = ye.size > 1, Y = le.size > 1, be = ke.size > 1;
    }
    const U = {
      bold: D.isActive("bold"),
      italic: D.isActive("italic"),
      underline: D.isActive("underline"),
      strike: D.isActive("strike"),
      link: D.isActive("link"),
      color: P.color || "",
      fontFamily: P.fontFamily || "",
      fontSize: P.fontSize || "",
      textStyle: se.styleId || "",
      hasSelection: !me,
      fontFamilyMixed: Ce,
      fontSizeMixed: Y,
      textStyleMixed: be
    }, B = H.current;
    B && B.bold === U.bold && B.italic === U.italic && B.underline === U.underline && B.strike === U.strike && B.link === U.link && B.color === U.color && B.fontFamily === U.fontFamily && B.fontSize === U.fontSize && B.textStyle === U.textStyle && B.hasSelection === U.hasSelection && B.fontFamilyMixed === U.fontFamilyMixed && B.fontSizeMixed === U.fontSizeMixed && B.textStyleMixed === U.textStyleMixed || (H.current = U, (A = W.current) == null || A.call(W, U));
  }, X = (D) => {
    var me;
    const P = D.state.selection;
    let se = null;
    P instanceof Yn && P.node.type.name === "token" ? (se = { key: P.node.attrs.field ?? "", pos: P.from }, S.current = P.from) : S.current != null && (S.current = D.state.tr.mapping.map(S.current));
    const k = F.current, V = k && se && k.key === se.key && k.pos === se.pos;
    !k && !se || V || (F.current = se, (me = M.current) == null || me.call(M, se));
  }, Z = (D) => {
    const P = Jf(Vf(D));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(P) ? "" : P;
  }, oe = Xe.useMemo(() => {
    const D = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: k }) => {
        var V;
        return ((V = N.current) == null ? void 0 : V.call(N, k)) ?? [];
      },
      command: ({ editor: k, range: V, props: me }) => {
        k.chain().focus().insertContentAt(V, { type: "token", attrs: { field: me.field } }).run();
      },
      render: Go
    }, P = Gf.configure({
      resolve: b.current ?? null,
      suggestion: D,
      onTokenClick: (k, V, me) => {
        var Ce;
        S.current = me, (Ce = v.current) == null || Ce.call(v, k, V, me);
      }
    }), se = Vt.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Pa({
            pluginKey: new Zt("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: k, range: V }) => Ql(k, V.from) != null,
            items: ({ editor: k, query: V }) => {
              var Ce;
              const me = rh(k);
              return me ? ((Ce = E.current) == null ? void 0 : Ce.call(E, me.chipKey, V)) ?? [] : [];
            },
            command: ({ editor: k, range: V, props: me }) => {
              k.chain().focus().insertContentAt(V, { type: "token", attrs: { field: me.field } }).run();
            },
            render: Go
          })
        ];
      }
    });
    return [P, se];
  }, []), pe = Xe.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), ae = Xe.useMemo(
    () => pe ? { attributes: pe } : void 0,
    [pe]
  ), $ = Sa({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...ae ? { editorProps: ae } : {},
    extensions: [
      Ea,
      Ma.configure({ placeholder: t }),
      Aa,
      Ia,
      Ra,
      th,
      nh,
      $a,
      La,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Da.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...oe
    ],
    content: Uo(n || ""),
    editable: !r,
    onUpdate: ({ editor: D }) => {
      q.current(Z(D.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: D }) => {
      J(D), X(D);
    }
  });
  return de(() => {
    if (!$ || $.isFocused) return;
    Z($.getHTML()) !== n && (H.current = null, $.commands.setContent(Uo(n || ""), { emitUpdate: !1 }), J($));
  }, [n, $]), de(() => {
    $ && $.setEditable(!r);
  }, [r, $]), de(() => {
    $ && (H.current = null, J($), X($));
  }, [$]), ts(h, () => ({
    exec: (D, P, se) => {
      if (!$ || T.current) return;
      const k = $.chain(), V = (se == null ? void 0 : se.focus) === !1 ? k : k.focus();
      switch (D) {
        case "bold":
          V.toggleBold().run();
          break;
        case "italic":
          V.toggleItalic().run();
          break;
        case "underline":
          V.toggleUnderline().run();
          break;
        case "strikeThrough":
          V.toggleStrike().run();
          break;
        case "foreColor":
          P && V.setColor(P).run();
          break;
        case "unsetColor":
          V.unsetColor().run();
          break;
        case "fontFamily":
          P && V.setFontFamily(P).run();
          break;
        case "unsetFontFamily":
          V.unsetFontFamily().run();
          break;
        case "fontSize":
          P && V.setFontSize(P).run();
          break;
        case "unsetFontSize":
          V.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          P && V.setMark("reportTextStyle", { styleId: P }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          V.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          V.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          P && V.extendMarkRange("link").setLink({ href: P }).run();
          break;
        case "unlink":
          V.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (D) => $ == null ? void 0 : $.commands.focus(D),
    insertToken: (D) => {
      !$ || T.current || $.chain().focus().insertContent({ type: "token", attrs: { field: D } }).run();
    },
    replaceToken: (D) => {
      if (!$ || T.current) return;
      const P = S.current;
      P != null && $.commands.command(({ tr: se }) => {
        const k = se.doc.nodeAt(P);
        if (!k || k.type.name !== "token") return !1;
        se.setNodeMarkup(P, void 0, { field: D });
        const V = se.doc.resolve(P);
        return V.nodeAfter && V.nodeAfter.type.name === "token" && se.setSelection(new Yn(V)), !0;
      });
    },
    holdSelectionHighlight: (D) => {
      !$ || $.isDestroyed || $.view.dispatch($.state.tr.setMeta($r, { held: D }));
    }
  }), [$]), /* @__PURE__ */ p("div", { "data-mode": y, "data-accent": x, className: "contents", children: /* @__PURE__ */ p(Na, { editor: $, className: `richtext-editor ${i || ""}` }) });
});
ih.displayName = "RichTextEditor";
const oh = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], sh = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Xo = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ p("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ p("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), lh = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = re(!1), s = Bt();
  s == null || s.mode;
  const l = Qr(s);
  return /* @__PURE__ */ p(
    ti,
    {
      open: i,
      onOpenChange: o,
      theme: l,
      width: "w-44",
      trigger: /* @__PURE__ */ I("button", { type: "button", disabled: e, className: `${Kc} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ p("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ p("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ p(xn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: oh.map((a) => /* @__PURE__ */ p(Fs, { onClick: () => {
        t(a), o(!1);
      }, icon: !r && a === n ? /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ p("span", { style: { fontFamily: a }, children: a }) }, a))
    }
  );
}, ah = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = re(!1), o = ni(), s = Bt(), l = (s == null ? void 0 : s.mode) ?? "dark", a = Qr(s), [u, c] = re(""), d = () => {
    var h;
    const f = u.trim();
    f && ((h = n.current) == null || h.exec("link", f), i(!1));
  };
  return /* @__PURE__ */ p(
    ti,
    {
      open: r,
      onOpenChange: i,
      theme: a,
      width: "w-64",
      trigger: /* @__PURE__ */ p(
        zt,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ p(ha, { className: "w-3 h-3" })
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
                if (f.preventDefault(), Qt(f)) return;
                d();
              }
            },
            style: o.input,
            className: Wc + " w-full"
          }
        ),
        /* @__PURE__ */ I("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ p(zt, { theme: l, onClick: d, style: o.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ p(
            zt,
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
}, Cp = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: l, dividers: a = !0 }) => {
  const [u, c] = re(!1), d = (E, v) => {
    var M;
    return (M = n.current) == null ? void 0 : M.exec(E, v);
  }, f = ni(), h = Bt(), m = (h == null ? void 0 : h.mode) ?? "dark", y = Qr(h), x = (E) => !!(r != null && r[E]), b = "flex items-center gap-1 shrink-0", N = a ? /* @__PURE__ */ p("div", { className: js }) : null;
  return /* @__PURE__ */ I("div", { className: `flex flex-wrap items-center ${a ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ I("div", { className: b, children: [
      /* @__PURE__ */ p(Bn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || x("bold"), disabled: e || x("bold"), onMouseDown: (E) => E.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ p(Bn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || x("italic"), disabled: e || x("italic"), onMouseDown: (E) => E.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ p(Bn, { content: "Underline", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (E) => E.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(ua, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ p(Bn, { content: "Strikethrough", children: /* @__PURE__ */ p(zt, { theme: m, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (E) => E.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ p(da, { className: "w-3 h-3" }) }) })
    ] }),
    N,
    /* @__PURE__ */ p("div", { className: b, children: /* @__PURE__ */ p(ah, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    N,
    /* @__PURE__ */ p("div", { className: b, children: /* @__PURE__ */ p(
      ti,
      {
        open: u,
        onOpenChange: c,
        theme: y,
        width: "w-36",
        trigger: /* @__PURE__ */ I(zt, { theme: m, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ p("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ p(Xo, {}),
          /* @__PURE__ */ p(xn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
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
              children: /* @__PURE__ */ p(Xo, { className: "w-3.5 h-3.5" })
            }
          ),
          sh.map((E) => /* @__PURE__ */ p(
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
    (o || s || l) && /* @__PURE__ */ I(ct, { children: [
      N,
      /* @__PURE__ */ I("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ p(lh, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ I("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          l && /* @__PURE__ */ p(Bn, { content: "Clear formatting", children: /* @__PURE__ */ p(
            zt,
            {
              theme: m,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (E) => E.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ p(fa, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ I(ct, { children: [
      N,
      /* @__PURE__ */ p("div", { className: b, children: i })
    ] })
  ] });
};
function lo(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function ch(n, e, t, r, i) {
  return lo(n + e * i, t, r);
}
const uh = 2;
function dh(n, e, t, r, i) {
  return lo(n + Math.trunc(e / uh) * i, t, r);
}
const fh = 3;
function Ep({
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
  const [h, m] = re(null), [y, x] = re(!1), b = w(!1), N = w(null), E = w(null), v = w(null), M = qe(), S = Hs(), F = u === void 0;
  de(() => () => {
    var $;
    return ($ = N.current) == null ? void 0 : $.call(N);
  }, []), Qe(() => {
    const $ = v.current, D = E.current;
    !F && $ && D && (D.style.color = getComputedStyle($).color);
  }, [F, u]), de(() => {
    b.current || m(null);
  }, [n]);
  const q = n ?? r, T = h !== null ? h : n != null ? String(n) : d ? "" : String(r), W = ($) => lo($, e, t), H = ($) => {
    const D = ch(q, $, e, t, o);
    D !== q && (b.current && m(String(D)), i(D));
  }, J = ($) => {
    if (l || s || $.pointerType !== "mouse" || $.button !== 0) return;
    const D = $.currentTarget, P = $.clientY, se = q;
    let k = se, V = !1;
    const me = (Y) => {
      const be = P - Y.clientY;
      if (!V) {
        if (Math.abs(be) < fh) return;
        V = !0, D.blur(), D.style.userSelect = "none";
      }
      const U = dh(se, be, e, t, o);
      U !== k && (k = U, i(U));
    }, Ce = () => {
      N.current = null, window.removeEventListener("pointermove", me), window.removeEventListener("pointerup", Ce), window.removeEventListener("pointercancel", Ce), D.style.userSelect = "", V && D.blur();
    };
    N.current = Ce, window.addEventListener("pointermove", me), window.addEventListener("pointerup", Ce), window.addEventListener("pointercancel", Ce);
  }, X = ($) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": $ === 1 ? "Increase" : "Decrease",
    disabled: !!l || !!s || ($ === 1 ? q >= t : q <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (D) => D.preventDefault(),
    onClick: () => H($)
  }), Z = F ? _(22, 30, M) : _(16, 22, M), oe = F ? _(14, 18, M) : _(11, 15, M), pe = Math.max(0, Math.ceil((24 - (Z - 2)) / 2)), ae = Math.round(_(11, 5, M));
  return /* @__PURE__ */ I(
    "span",
    {
      ref: E,
      className: `ui-number ${F ? "ui-number-box" : ""}`,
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
            value: T,
            readOnly: s,
            disabled: l,
            className: u ?? "ui-input w-20",
            style: {
              ...F ? { ...S, minHeight: _(28, 36, M) } : {},
              paddingRight: Z + 2,
              cursor: l || s ? void 0 : y ? "text" : "ns-resize"
            },
            onFocus: () => {
              b.current = !0, x(!0);
            },
            onChange: ($) => {
              const D = $.target.value;
              m(D);
              const P = parseInt(D, 10);
              D !== "" && !Number.isNaN(P) && i(W(P));
            },
            onBlur: () => {
              if (b.current = !1, x(!1), h === null) return;
              const $ = parseInt(h, 10);
              Number.isNaN($) || i(W($)), m(null);
            },
            onKeyDown: ($) => {
              if ($.key === "Enter") {
                if (Qt($)) return;
                $.target.blur();
              }
              $.key === "Escape" && (m(null), $.target.blur()), !s && !l && ($.key === "ArrowUp" || $.key === "ArrowDown") && ($.preventDefault(), H($.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: J
          }
        ),
        /* @__PURE__ */ I(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: Z,
              "--ui-number-step-hit-x": `${pe}px`,
              "--ui-number-step-overhang": `${ae}px`
            },
            children: [
              /* @__PURE__ */ p("button", { ...X(1), className: "ui-number-step", children: /* @__PURE__ */ p(pa, { style: { width: oe, height: oe } }) }),
              /* @__PURE__ */ p("button", { ...X(-1), className: "ui-number-step", children: /* @__PURE__ */ p(xn, { style: { width: oe, height: oe } }) })
            ]
          }
        )
      ]
    }
  );
}
function Mp({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: l, className: a = "", dataProps: u, children: c }) {
  const d = qe(), f = bn({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = _(14, 16, d), m = { width: h, height: h }, y = _(10, 12, d);
  return /* @__PURE__ */ I("div", { ...u, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${a}`, children: [
    /* @__PURE__ */ I("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ I(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ p(Lr, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }) : /* @__PURE__ */ p(xn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: m }),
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
function ao({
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
  const d = w(null), f = w(null), [h, m] = re(null), y = (S) => {
    d.current = S, typeof o == "function" ? o(S) : o && (o.current = S);
  };
  Qe(() => {
    if (n) return;
    const S = d.current;
    if (!S || (f.current = S.getBoundingClientRect().width, typeof ResizeObserver > "u")) return;
    const F = new ResizeObserver(() => {
      f.current = S.getBoundingClientRect().width;
    });
    return F.observe(S), () => F.disconnect();
  }, [n]), Qe(() => {
    if (!n || e !== "auto") {
      m(null);
      return;
    }
    m(f.current);
    const S = requestAnimationFrame(() => m(null));
    return () => cancelAnimationFrame(S);
  }, [n, e]);
  const [x, b] = re(!1), [N, E] = re(null), v = w(!1);
  Qe(() => {
    if (n) {
      v.current = !0, b(!1), E(null);
      return;
    }
    if (!v.current || e !== "auto") return;
    v.current = !1, b(!0);
    let S = 0, F = 0;
    return (() => {
      var H;
      const T = (H = d.current) == null ? void 0 : H.firstElementChild, W = (T == null ? void 0 : T.getBoundingClientRect().width) ?? 0;
      W > 0 ? (S = requestAnimationFrame(() => E(W)), F = window.setTimeout(() => {
        b(!1), E(null);
      }, Tt + 30)) : b(!1);
    })(), () => {
      cancelAnimationFrame(S), window.clearTimeout(F);
    };
  }, [n, e]);
  const M = n ? h ?? t : x ? N ?? t : e === "auto" ? "auto" : e;
  return /* @__PURE__ */ I(
    "div",
    {
      ...c,
      ref: y,
      className: `relative ${l ? "flex" : "inline-flex"} ${s ? "shrink-0" : ""} ${a}`,
      style: {
        ...u,
        width: l ? "100%" : M,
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
            children: i
          }
        )
      ]
    }
  );
}
function hh({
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
  actions: x,
  leadingIcon: b,
  showClear: N = !0,
  onSubmit: E,
  onCancel: v,
  cancelOnEscape: M = !1,
  cancelOnOutside: S = !1,
  className: F = "",
  "aria-label": q
}) {
  const [T, W] = re(h), H = w(T);
  H.current = T;
  const J = w(null), X = w(null), Z = w(null), oe = us(), pe = qe(), ae = _(9, 13, pe), $ = ie((B) => {
    H.current !== B && (H.current = B, W(B), m == null || m(B));
  }, [m]), D = ie((B = !1) => {
    var A;
    $(!1), (A = X.current) == null || A.blur(), B && requestAnimationFrame(() => {
      var ye;
      return (ye = Z.current) == null ? void 0 : ye.focus();
    });
  }, [$]), P = ie(() => {
    $(!0);
    const B = X.current;
    if (B) {
      B.focus({ preventScroll: !0 });
      const A = B.value.length;
      B.setSelectionRange(A, A);
    }
  }, [$]);
  de(() => {
    h && P();
  }, [h, P]), de(() => {
    var ye;
    if (!T) return;
    const B = ((ye = J.current) == null ? void 0 : ye.ownerDocument) ?? document, A = (le) => {
      var Oe;
      const ke = le.target;
      ke && ((Oe = J.current) != null && Oe.contains(ke) || (S && (v == null || v()), D()));
    };
    return B.addEventListener("pointerdown", A, !0), () => B.removeEventListener("pointerdown", A, !0);
  }, [T, D, S, v]);
  const se = ie((B) => {
    var ye;
    if (!T) return;
    const A = B.relatedTarget;
    A && ((ye = J.current) != null && ye.contains(A)) || (S && (v == null || v()), D());
  }, [T, D, S, v]), k = ie((B) => {
    if (B.key === "Enter") {
      if (B.preventDefault(), Qt(B)) return;
      E == null || E(n), D(!0);
      return;
    }
    B.key === "Escape" && (B.preventDefault(), B.stopPropagation(), M ? v == null || v() : e(""), D(!0));
  }, [e, D, M, v, E, n]), V = r === void 0 ? /* @__PURE__ */ p(Dr, { className: "w-3.5 h-3.5" }) : r, me = b === void 0 ? V : b, be = 8 + (((x == null ? void 0 : x.length) || 0) + (N && n ? 1 : 0)) * (oe.box + 2), U = (B) => /* @__PURE__ */ p(
    "span",
    {
      style: { width: oe.icon, height: oe.icon },
      className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      children: B
    }
  );
  return /* @__PURE__ */ p(
    ao,
    {
      expanded: T,
      collapsedWidth: o,
      expandedWidth: s,
      rootRef: J,
      shrink: !0,
      stretch: y,
      "data-morph-search": !0,
      "data-theme": d,
      "data-expanded": T ? "true" : "false",
      className: F,
      onBlur: se,
      trigger: /* @__PURE__ */ p(
        zt,
        {
          ref: Z,
          type: "button",
          variant: l,
          size: "minimal",
          theme: d,
          icon: V,
          collapse: a,
          iconWithLabel: u,
          revealOnHover: c,
          active: f,
          keepLabelOnActive: !0,
          onClick: P,
          className: `${a ? "w-auto" : "w-full"} ${y ? "justify-center" : "justify-start"} ${T ? "pointer-events-none" : ""}`,
          tabIndex: T ? -1 : 0,
          "aria-expanded": T,
          "aria-label": q || t,
          "data-morph-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: `min-w-0 ${a ? "" : "truncate"}`, children: t })
        }
      ),
      field: /* @__PURE__ */ I(ct, { children: [
        me && /* @__PURE__ */ p(
          "span",
          {
            className: "ui-icon absolute top-1/2 -translate-y-1/2 pointer-events-none",
            style: { left: ae, width: oe.icon, height: oe.icon },
            children: U(me)
          }
        ),
        /* @__PURE__ */ p(
          "input",
          {
            ref: X,
            value: n,
            onChange: (B) => e(B.target.value),
            onKeyDown: k,
            placeholder: i,
            "aria-label": q || i,
            tabIndex: T ? 0 : -1,
            "data-morph-search-input": !0,
            style: { paddingLeft: me ? ae + oe.icon + 6 : 10, paddingRight: be },
            className: `${Fr("sm")} w-full`
          }
        ),
        /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
          x == null ? void 0 : x.map((B) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": B.label,
              title: B.label,
              tabIndex: T ? 0 : -1,
              onMouseDown: (A) => A.preventDefault(),
              onClick: () => {
                B.onClick(n, { close: () => D(!0) }), B.keepOpen || D(!0);
              },
              style: { width: oe.box, height: oe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-action": B.key,
              children: U(B.icon)
            },
            B.key
          )),
          N && n && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              "aria-label": "Clear",
              tabIndex: T ? 0 : -1,
              onClick: () => {
                var B;
                e(""), (B = X.current) == null || B.focus({ preventScroll: !0 });
              },
              style: { width: oe.box, height: oe.box },
              className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
              "data-morph-search-clear": !0,
              children: /* @__PURE__ */ p(In, { size: oe.icon })
            }
          )
        ] })
      ] })
    }
  );
}
function Ap({
  triggerLabel: n,
  triggerIcon: e = /* @__PURE__ */ p(Yr, { className: "w-3.5 h-3.5" }),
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
  }, x = [
    ...r,
    ...i ? [{
      key: "submit",
      label: "Submit",
      icon: /* @__PURE__ */ p(fr, { className: "w-3.5 h-3.5" }),
      onClick: m
    }] : [],
    ...o ? [{
      key: "cancel",
      label: "Cancel",
      icon: /* @__PURE__ */ p(In, { className: "w-3.5 h-3.5" }),
      onClick: y
    }] : []
  ];
  return /* @__PURE__ */ p(
    hh,
    {
      ...h,
      value: u,
      onChange: a,
      triggerLabel: n,
      triggerIcon: e,
      triggerCollapse: d,
      iconWithLabel: f,
      leadingIcon: t,
      actions: x,
      showClear: !1,
      variant: c,
      onSubmit: i ? m : void 0,
      onCancel: o ? y : void 0,
      cancelOnEscape: !!o,
      cancelOnOutside: !!o
    }
  );
}
function ph(n) {
  return n.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}
function mh(n, e, t) {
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
function Zl(n, e, t) {
  const r = ph(t), i = r.length > 0, o = new Map(e.map((u) => [u.key, u])), s = [];
  for (const u of n) {
    const { matched: c, detail: d } = mh(u, u.group ? o.get(u.group) : void 0, r);
    c && s.push({ item: u, detail: d });
  }
  const l = new Set(s.map((u) => u.item.group).filter(Boolean)), a = i ? e.filter((u) => l.has(u.key) || u.label.toLowerCase().includes(t.trim().toLowerCase())) : e;
  return { hits: s, visibleGroups: a, hasQuery: i };
}
function gh(n) {
  var c;
  const { hits: e, visibleGroups: t, hasQuery: r } = Zl(n.items, n.groups, n.query), i = [];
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
function yh({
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
  expandableGroups: x = !1,
  browseExpanded: b = !1,
  groupExpandMode: N = "multiple",
  browseAll: E = !1,
  selectedId: v,
  autoFocus: M = !0,
  collapsedWidth: S = 128,
  expandedWidth: F = 288,
  panelWidth: q,
  panelMinWidth: T,
  keepAllRows: W = !1,
  maxMenuHeight: H = 420,
  theme: J = "light",
  morph: X = !0,
  emptyTitle: Z,
  emptyHint: oe,
  renderEmpty: pe,
  emptyActions: ae,
  leadingActions: $,
  hideLeadingOnEmpty: D = !1,
  footerActions: P,
  fieldActions: se,
  multiple: k,
  open: V,
  onOpenChange: me,
  hideTrigger: Ce = !1,
  anchorRef: Y,
  portalTarget: be,
  renderTrigger: U,
  renderItem: B,
  highlightOnOpen: A = !0,
  ref: ye
}) {
  const le = u !== void 0, ke = Pi(), [Oe, Ie] = re(""), fe = le ? u : Oe, we = ie((g) => {
    le || Ie(g), c == null || c(g);
  }, [le, c]), O = V !== void 0, [L, xe] = re(!1), ne = O ? V : L, Ee = ie((g) => {
    O || xe(g), me == null || me(g);
  }, [O, me]), [$e, Me] = re(t === "inline"), pt = st(() => e.map((g) => g.key).join("\0"), [e]), Ke = st(() => new Set(pt ? pt.split("\0") : []), [pt]), [je, mt] = re(() => b ? Ke : /* @__PURE__ */ new Set()), [jt, en] = re(!1), [Ye, Lt] = re(0), ut = w(!1), Ct = w(null), Rt = w(null), Le = ie((g, z = "keyboard") => {
    ut.current = z === "pointer", Lt(g);
  }, []), tt = w(null), xt = w(null), Je = w(null), rt = w(null), Ht = w(null), Pt = w(0), Et = zi(), $t = Qn(), dt = Zr(), R = Ji(), G = uc(), ve = Ds(), De = us(), vt = 8 + (((se == null ? void 0 : se.length) || 0) + (fe ? 1 : 0)) * (De.box + 2), [C, ee] = re({ top: 0, left: 0, maxH: 288, ready: !1 }), [ce, Se] = re(0);
  bs({
    anchorRef: Y ?? tt,
    panelRef: rt,
    open: ne,
    maxHeight: H,
    anchorRectRef: Ht,
    onPosition: (g) => ee({ top: g.top, left: g.left, maxH: g.maxH, ready: g.ready })
  }), de(() => {
    const g = (Y == null ? void 0 : Y.current) ?? tt.current;
    !ne || !g || Se(g.getBoundingClientRect().width);
  }, [ne, $e, Y]);
  const [Re, ze] = re(!1);
  de(() => {
    ne && ze(!0);
  }, [ne]);
  const Ve = Xr({
    visible: ne,
    morph: X,
    anchor: () => {
      var g;
      return ((g = (Y == null ? void 0 : Y.current) ?? tt.current) == null ? void 0 : g.getBoundingClientRect()) ?? null;
    },
    ref: rt,
    cloneOnUnmount: !0,
    onClosed: () => ze(!1)
  }), Fe = (ae || []).map(
    (g) => typeof g.label == "function" ? g.label(fe) : g.label
  ), Ne = st(
    () => gh({
      items: n,
      groups: e,
      /* show-all mode: the query only moves the highlight, every option stays
         in the list (the old I/E + D/N autocomplete contract). */
      query: W ? "" : fe,
      browseGroups: y || b || x,
      browseAll: E,
      expandedGroups: je,
      emptyActionLabels: Fe
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [n, e, fe, W, y, b, x, E, je, Fe.join("\0")]
  ), Ot = st(
    () => ($ || []).map((g, z) => ({
      kind: "action",
      label: typeof g.label == "function" ? g.label(fe) : g.label,
      actionIndex: z,
      source: "leading"
    })),
    [$, fe]
  ), at = st(
    () => (P || []).map((g, z) => ({
      kind: "action",
      label: typeof g.label == "function" ? g.label(fe) : g.label,
      actionIndex: z,
      source: "footer"
    })),
    [P, fe]
  ), Ln = Ne.some((g) => g.kind === "empty"), gt = Ot.length > 0 && !(D && Ln), Be = gt ? Ot.length : 0, wt = st(
    () => [...gt ? Ot : [], ...Ne, ...at],
    [gt, Ot, Ne, at]
  ), Yt = !!f || x && !fe.trim(), Dt = st(
    () => wt.map((g, z) => ({ row: g, index: z })).filter((g) => !(g.row.kind === "empty" || g.row.kind === "item" && g.row.hidden || g.row.kind === "group" && !Yt)),
    [wt, Yt]
  ), tn = (x || b) && !fe.trim(), Sn = ne && Ye >= 0 && Dt.some((g) => g.index === Ye) ? `${ke}-opt-${Ye}` : void 0, it = !!k, tr = st(
    () => n.filter((g) => g.checkable !== !1).map((g) => g.id),
    [n]
  ), Nn = st(() => fe.trim() ? Zl(n, e, fe).hits.filter((g) => g.item.checkable !== !1).map((g) => g.item.id) : tr, [n, e, fe, tr]), kt = st(() => new Set(Nn), [Nn]), Pe = Es({
    mode: (k == null ? void 0 : k.mode) ?? "draft",
    selectedIds: (k == null ? void 0 : k.selectedIds) ?? As,
    itemIds: tr,
    visibleIds: Nn,
    max: k == null ? void 0 : k.max,
    disabledIds: k == null ? void 0 : k.disabledIds,
    indicator: k == null ? void 0 : k.indicator,
    onCommit: k == null ? void 0 : k.onCommit,
    onDraftChange: k == null ? void 0 : k.onDraftChange,
    onToggle: k == null ? void 0 : k.onToggle
  }), Tn = w(Pe.reset);
  Tn.current = Pe.reset;
  const mr = typeof (k == null ? void 0 : k.commitLabel) == "function" ? k.commitLabel(Pe.count) : (k == null ? void 0 : k.commitLabel) ?? `Select ${Pe.count}`, Mt = ie(() => {
    var g;
    Ee(!1), t === "expandable" && ((g = xt.current) == null || g.blur(), Me(!1), requestAnimationFrame(() => {
      var z;
      return (z = Je.current) == null ? void 0 : z.focus();
    })), O || we(""), Le(0), mt(b ? Ke : /* @__PURE__ */ new Set()), h == null || h();
  }, [t, h, we, b, Ke, O, Ee]);
  de(() => {
    if (fe.trim() || !b) {
      mt((g) => g.size ? /* @__PURE__ */ new Set() : g);
      return;
    }
    mt((g) => g.size === Ke.size && [...Ke].every((z) => g.has(z)) ? g : Ke);
  }, [fe, b, Ke]);
  const dn = w(!1), fn = w(!1);
  Qe(() => {
    if (!ne) {
      dn.current = !1, fn.current = !1, en(!1), b || mt((ue) => ue.size ? /* @__PURE__ */ new Set() : ue);
      return;
    }
    if (dn.current || !x || fe.trim()) return;
    const g = v ? [v] : [...(k == null ? void 0 : k.selectedIds) ?? []], z = new Set(g), te = z.size ? e.filter((ue) => n.some((Ae) => Ae.group === ue.key && z.has(Ae.id))).map((ue) => ue.key) : [];
    if (te.length === 0) {
      dn.current = !0;
      return;
    }
    const Q = N === "single" ? te.slice(0, 1) : te;
    if (!Q.every((ue) => je.has(ue))) {
      fn.current = !0, en(!0), mt(new Set(Q));
      return;
    }
    if (A && v) {
      const ue = wt.findIndex((Ae) => Ae.kind === "item" && Ae.hit.item.id === v);
      ue >= 0 && Le(ue);
    }
    dn.current = !0;
  }, [ne, x, fe, e, n, v, k == null ? void 0 : k.selectedIds, N, je, wt, A, Le, b]);
  const sn = ie((g) => {
    mt((z) => {
      const te = new Set(z);
      return te.has(g) ? te.delete(g) : (N === "single" && te.clear(), te.add(g)), te;
    });
  }, [N]), Wt = ie(() => {
    var z;
    if (ne) {
      (z = xt.current) == null || z.focus();
      return;
    }
    if (Tn.current(), t === "expandable" && !$e) {
      const te = tt.current;
      if (te) {
        const Q = te.style.transition, ue = te.style.width;
        te.style.transition = "none", te.style.width = `${F}px`;
        const Ae = te.getBoundingClientRect();
        Ht.current = { left: Ae.left, top: Ae.top, width: Ae.width, height: Ae.height }, te.style.width = ue, te.offsetWidth, te.style.transition = Q, window.clearTimeout(Pt.current), Pt.current = window.setTimeout(() => {
          Ht.current = null;
        }, Tt + 80);
      }
    }
    Me(!0), Ee(!0);
    const g = v ? Ne.findIndex((te) => te.kind === "item" && te.hit.item.id === v) : -1;
    Le(g >= 0 ? Be + g : A ? Be : -1);
  }, [ne, t, $e, F, Be, Ne, v, A]);
  de(() => () => {
    window.clearTimeout(Pt.current), Ht.current = null;
  }, []), de(() => {
    ne || (Ct.current = null), Rt.current = null;
  }, [ne, fe]), Qe(() => {
    var g;
    t !== "expandable" || !$e || !ne || !M || (g = xt.current) == null || g.focus({ preventScroll: !0 });
  }, [t, $e, ne, M]), de(() => {
    var te;
    if (!ne) return;
    const g = ((te = tt.current) == null ? void 0 : te.ownerDocument) ?? Et;
    if (!g) return;
    const z = (Q) => {
      var Ae, yt, St, Ut;
      const ue = ((Ae = Q.composedPath) == null ? void 0 : Ae.call(Q)[0]) ?? Q.target;
      !ue || typeof ue.nodeType != "number" || (yt = tt.current) != null && yt.contains(ue) || (St = rt.current) != null && St.contains(ue) || (Ut = Y == null ? void 0 : Y.current) != null && Ut.contains(ue) || Mt();
    };
    return g.addEventListener("pointerdown", z, !0), () => g.removeEventListener("pointerdown", z, !0);
  }, [ne, Mt, Et, Y]);
  const ln = ie((g) => {
    var z;
    if (g.kind === "item" ? Ct.current = g.hit.item.id : (g.kind === "group" || g.kind === "action") && (Ct.current = null), g.kind === "group") {
      if (it) {
        const te = (z = k == null ? void 0 : k.groupToken) == null ? void 0 : z.call(k, g.group.key);
        if (te) {
          Pe.canToggle(te) && Pe.toggle(te);
          return;
        }
        const Q = n.filter((ue) => ue.group === g.group.key && ue.checkable !== !1 && kt.has(ue.id) && !Pe.isDisabled(ue.id)).map((ue) => ue.id);
        Q.length && Pe.toggleGroup(Q);
        return;
      }
      f ? (f(g.group), m && Mt()) : Yt && sn(g.group.key);
      return;
    }
    if (g.kind === "item") {
      if (it) {
        if (Pe.canToggle(g.hit.item.id)) {
          const te = Dt.findIndex((ue) => ue.row === g), Q = (ue) => {
            const Ae = Dt[ue];
            return (Ae == null ? void 0 : Ae.row.kind) === "item" ? Ae.row.hit.item.id : null;
          };
          Rt.current = te < 0 ? null : { up: Q(te - 1), down: Q(te + 1) }, Pe.toggle(g.hit.item.id), Le(-1, "keyboard");
        }
        return;
      }
      d(g.hit.item), m && Mt();
      return;
    }
    if (g.kind === "action") {
      const te = g.source === "leading" ? $ : g.source === "footer" ? P : ae, Q = te == null ? void 0 : te[g.actionIndex];
      Q && Q.onClick(fe), m && Mt();
    }
  }, [Mt, m, ae, P, Yt, n, $, k, it, Dt, d, f, fe, Pe, Le, sn, kt]), hn = (g) => {
    if (Dt.length === 0) return;
    const z = Rt.current, te = g === 1 ? z == null ? void 0 : z.down : z == null ? void 0 : z.up;
    if (te != null) {
      const yt = Dt.find(
        (St) => St.row.kind === "item" && St.row.hit.item.id === te
      );
      if (yt) {
        Rt.current = null, Le(yt.index);
        return;
      }
    }
    let Q = Ye;
    if (Q < 0 && Ct.current) {
      const yt = Dt.find(
        (St) => St.row.kind === "item" && St.row.hit.item.id === Ct.current
      );
      yt && (Q = yt.index);
    }
    const ue = Dt.findIndex((yt) => yt.index === Q), Ae = ue < 0 ? 0 : (ue + g + Dt.length) % Dt.length;
    Le(Dt[Ae].index);
  };
  ts(ye, () => ({
    moveHighlight: hn,
    activateHighlighted: () => {
      if (ut.current) return !1;
      const g = Ye >= 0 ? wt[Ye] : void 0;
      return g ? (ln(g), Le(-1, "keyboard"), !0) : !1;
    },
    close: Mt,
    selectAll: () => {
      it && Pe.setAll(!0);
    },
    setSelection: (g) => {
      Pe.reset(g);
    }
  }), [wt, Ye, ln, Mt, it, Pe]);
  const j = (g) => {
    if (it && (g.metaKey || g.ctrlKey) && g.key.toLowerCase() === "a") {
      g.preventDefault(), g.stopPropagation(), Pe.setAll(!0);
      return;
    }
    if (g.key === "ArrowDown")
      g.preventDefault(), ne ? hn(1) : Wt();
    else if (g.key === "ArrowUp")
      g.preventDefault(), hn(-1);
    else if ((g.key === "ArrowRight" || g.key === "ArrowLeft") && x && ne && !fe.trim()) {
      const z = wt[Ye];
      if ((z == null ? void 0 : z.kind) === "group") {
        const te = je.has(z.group.key);
        (g.key === "ArrowRight" || te) && (g.preventDefault(), sn(z.group.key));
      } else if ((z == null ? void 0 : z.kind) === "item" && g.key === "ArrowLeft" && z.hit.item.group) {
        g.preventDefault();
        const te = z.hit.item.group;
        je.has(te) && sn(te);
        const Q = wt.findIndex((ue) => ue.kind === "group" && ue.group.key === te);
        Q >= 0 && Le(Q);
      }
    } else if (g.key === "Enter") {
      if (g.preventDefault(), Qt(g)) return;
      const z = wt[Ye] ?? wt[0];
      z && ln(z);
    } else g.key === "Escape" && (g.preventDefault(), Mt());
  }, ge = (g) => {
    t === "expandable" && !$e || (we(g), ne || Ee(!0));
  };
  de(() => {
    if (W) {
      const z = fe.trim().toLowerCase();
      if (!z) {
        const Q = v ? Ne.findIndex((ue) => ue.kind === "item" && ue.hit.item.id === v) : -1;
        Le(Q >= 0 ? Be + Q : -1);
        return;
      }
      const te = Ne.findIndex((Q) => Q.kind === "item" && Q.hit.item.label.toLowerCase().includes(z));
      Le(te >= 0 ? Be + te : -1);
      return;
    }
    if (O) {
      const z = fe.trim().toLowerCase();
      if (!!z && n.some((Q) => Q.id.toLowerCase() === z || Q.label.toLowerCase() === z)) {
        Le(-1);
        return;
      }
      if (!it) {
        const Q = Ne.findIndex((ue) => ue.kind === "item" && ue.hit.item.tone !== "create");
        if (Q >= 0) {
          Le(Be + Q);
          return;
        }
      }
    }
    const g = Ne.findIndex((z) => z.kind === "item");
    Le(g >= 0 ? Be + g : Be);
  }, [fe]), de(() => {
    if (!ne || fe.trim()) return;
    const g = v ? Ne.findIndex((z) => z.kind === "item" && z.hit.item.id === v) : -1;
    Le(g >= 0 ? Be + g : A ? Be : -1);
  }, [ne]), Qe(() => {
    ne && Tn.current();
  }, [ne]);
  const Te = (g) => /* @__PURE__ */ I("span", { className: "absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5", children: [
    se == null ? void 0 : se.map((z) => /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": z.label,
        title: z.label,
        tabIndex: $e ? 0 : -1,
        onMouseDown: (te) => te.preventDefault(),
        onClick: () => {
          z.onClick(fe, { close: Mt }), z.keepOpen || Mt();
        },
        style: { width: De.box, height: De.box },
        className: "flex items-center justify-center rounded text-zinc-400 hover:text-zinc-700",
        "data-search-field-action": z.key,
        children: /* @__PURE__ */ p(
          "span",
          {
            style: { width: De.icon, height: De.icon },
            className: "flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
            children: z.icon
          }
        )
      },
      z.key
    )),
    fe && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        "aria-label": "Clear search",
        tabIndex: $e ? 0 : -1,
        onMouseDown: (z) => z.preventDefault(),
        onClick: g,
        style: { width: De.box, height: De.box },
        className: "ui-icon-btn flex items-center justify-center rounded",
        children: /* @__PURE__ */ p(In, { size: De.icon })
      }
    )
  ] }), ot = i === void 0 ? /* @__PURE__ */ p(Dr, { className: "w-3.5 h-3.5" }) : i, Ge = o === void 0 ? ot : o, nn = Ge ? /* @__PURE__ */ p(
    "span",
    {
      "data-search-field-icon": !0,
      className: "ui-icon absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
      style: { width: De.icon, height: De.icon },
      children: Ge
    }
  ) : null, li = /* @__PURE__ */ I("div", { className: "relative w-full", children: [
    nn,
    /* @__PURE__ */ p(
      "input",
      {
        ref: xt,
        value: fe,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ne,
        "aria-controls": `${ke}-panel`,
        "aria-activedescendant": Sn,
        "aria-autocomplete": "list",
        onChange: (g) => ge(g.target.value),
        onFocus: () => {
          y && Wt();
        },
        onClick: () => {
          y && Wt();
        },
        onKeyDown: j,
        placeholder: a,
        style: { paddingRight: vt },
        className: `${Fr("sm")} w-full ${nn ? "pl-8" : ""}`
      }
    ),
    Te(() => {
      we(""), ne || Wt();
    })
  ] }), ta = /* @__PURE__ */ I("div", { className: "absolute inset-0", children: [
    nn,
    /* @__PURE__ */ p(
      "input",
      {
        ref: xt,
        value: fe,
        "data-search-input": !0,
        role: "combobox",
        "aria-expanded": ne,
        "aria-controls": `${ke}-panel`,
        "aria-activedescendant": Sn,
        "aria-autocomplete": "list",
        onChange: (g) => ge(g.target.value),
        onFocus: () => {
          y && $e && Wt();
        },
        onClick: () => {
          y && $e && Wt();
        },
        onKeyDown: j,
        placeholder: a,
        tabIndex: $e ? 0 : -1,
        style: { paddingRight: vt },
        className: `${Fr("sm")} h-full w-full ${nn ? "pl-8" : ""}`
      }
    ),
    Te(() => {
      we(""), !ne && $e && Wt();
    })
  ] });
  de(() => {
    if (!ne || ut.current) return;
    const g = rt.current;
    cn(
      g == null ? void 0 : g.querySelector(`[data-search-row="${Ye}"]`),
      "nearest",
      (g == null ? void 0 : g.querySelector("[data-search-scroller]")) ?? null
    );
  }, [ne, Ye]);
  const ai = w(Ne);
  ai.current = Ne;
  const co = w(v);
  co.current = v;
  const uo = w(k == null ? void 0 : k.selectedIds);
  uo.current = k == null ? void 0 : k.selectedIds, Qe(() => {
    if (!ne || !fn.current || !jt) return;
    const g = rt.current;
    if (!g) return;
    const z = v ? [v] : [...(k == null ? void 0 : k.selectedIds) ?? []];
    if (!z.length) {
      fn.current = !1;
      return;
    }
    const te = new Set(z), Q = Ne.findIndex((Ae) => Ae.kind === "item" && te.has(Ae.hit.item.id));
    if (Q < 0) {
      fn.current = !1;
      return;
    }
    const ue = g.querySelector(`[data-search-row="${Be + Q}"]`);
    ue && (cn(ue, "center", g.querySelector("[data-search-scroller]") ?? null), fn.current = !1);
  }, [ne, je, Ne, v, k == null ? void 0 : k.selectedIds, jt, Be]), Qe(() => {
    jt && en(!1);
  }, [jt]);
  const fo = Cs({
    open: ne,
    block: "center",
    ready: C.ready,
    scroller: () => {
      var g;
      return ((g = rt.current) == null ? void 0 : g.querySelector("[data-search-scroller]")) ?? null;
    },
    row: () => {
      var te;
      let g = -1;
      const z = co.current;
      if (z)
        g = ai.current.findIndex((Q) => Q.kind === "item" && Q.hit.item.id === z);
      else {
        const Q = uo.current;
        if (Q && Q.length) {
          const ue = new Set(Q);
          g = ai.current.findIndex((Ae) => Ae.kind === "item" && ue.has(Ae.hit.item.id));
        }
      }
      return g < 0 ? null : ((te = rt.current) == null ? void 0 : te.querySelector(`[data-search-row="${g}"]`)) ?? null;
    }
  }), ci = (g, z, te = !1) => {
    const Q = Ye === z, ue = !it && v !== void 0 && g.hit.item.id === v, Ae = it ? Pe.isSelected(g.hit.item.id) : ue, yt = !!g.hit.item.disabled || it && !Pe.canToggle(g.hit.item.id), St = g.hit.item.tone === "create" ? J === "light" ? { background: Q ? "#d1fae5" : "#ecfdf5", color: Q ? "#065f46" : "#047857" } : { background: Q ? "rgba(6, 95, 70, 0.7)" : "rgba(6, 78, 59, 0.4)", color: Q ? "#d1fae5" : "#6ee7b7" } : void 0;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ke}-opt-${z}`,
        "aria-selected": Ae,
        tabIndex: -1,
        "data-search-item": g.hit.item.id,
        "data-search-row": z,
        "data-search-create": g.hit.item.tone === "create" ? "" : void 0,
        onMouseDown: (Ut) => Ut.preventDefault(),
        onMouseEnter: () => Le(z, "pointer"),
        onClick: () => ln(g),
        style: { ...R, ...te ? G : null, ...g.hit.item.rowStyle, ...St },
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${dt.itemDefault} ${g.hit.item.rowClassName ?? ""} ${ue ? "ui-item-selected" : ""} ${Q ? "ui-item-highlighted" : ""} ${yt ? "opacity-30 pointer-events-none" : ""}`,
        children: [
          it && g.hit.item.checkable !== !1 && /* @__PURE__ */ p(zr, { checked: Ae, disabled: yt, indicator: k == null ? void 0 : k.indicator }),
          B ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: B(g.hit.item, { checked: Ae, disabled: yt }) }) : /* @__PURE__ */ I(ct, { children: [
            g.hit.item.icon && /* @__PURE__ */ p("span", { className: `${dt.icon} shrink-0`, children: g.hit.item.icon }),
            /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.hit.item.label }),
            (g.hit.detail || g.hit.item.detail) && /* @__PURE__ */ p("span", { className: "shrink-0 max-w-[55%] truncate text-[10px] text-zinc-400", children: g.hit.detail || g.hit.item.detail }),
            ue && /* @__PURE__ */ p(fr, { className: "ui-icon w-3.5 h-3.5 shrink-0", "aria-hidden": !0 })
          ] })
        ]
      },
      `item:${g.hit.item.id}`
    );
  }, na = (g, z) => {
    var yo;
    const te = je.has(g.group.key), Q = x && !fe.trim(), ue = Yt, Ae = ue && Ye === z, yt = it ? n.filter((nt) => nt.group === g.group.key && kt.has(nt.id) && nt.checkable !== !1) : [], St = yt.filter((nt) => !Pe.isDisabled(nt.id)).map((nt) => nt.id), Ut = it ? (yo = k == null ? void 0 : k.groupToken) == null ? void 0 : yo.call(k, g.group.key) : void 0, ho = !!Ut && Pe.isSelected(Ut), po = ho ? "all" : St.length > 0 ? Pe.groupState(St) : "none", ia = ho ? yt.length : yt.reduce((nt, oa) => nt + (Pe.isSelected(oa.id) ? 1 : 0), 0), mo = it && /* @__PURE__ */ p(
      "button",
      {
        type: "button",
        tabIndex: -1,
        "aria-label": `Select all ${g.group.label}`,
        onMouseDown: (nt) => nt.preventDefault(),
        onClick: (nt) => {
          nt.stopPropagation(), Ut ? Pe.toggle(Ut) : St.length && Pe.toggleGroup(St);
        },
        className: `shrink-0 flex items-center justify-center rounded ${Ut || St.length ? "cursor-pointer" : "cursor-not-allowed"}`,
        children: /* @__PURE__ */ p(
          zr,
          {
            checked: po === "all",
            indeterminate: po === "some",
            disabled: !Ut && St.length === 0,
            indicator: k == null ? void 0 : k.indicator
          }
        )
      }
    ), go = it ? /* @__PURE__ */ I("span", { className: `shrink-0 tabular-nums text-[10px] ${ue ? "text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: [
      ia,
      "/",
      yt.length
    ] }) : g.group.count !== void 0 && /* @__PURE__ */ p("span", { className: `shrink-0 tabular-nums ${ue ? "text-[10px] text-[color:var(--ui-text-faint)]" : "opacity-70"}`, children: g.group.count });
    return ue ? /* @__PURE__ */ I(
      "div",
      {
        role: "option",
        id: `${ke}-opt-${z}`,
        "aria-selected": !1,
        "aria-expanded": Q ? te : void 0,
        "data-search-group": g.group.key,
        onMouseDown: (nt) => nt.preventDefault(),
        onMouseEnter: () => Le(z, "pointer"),
        onClick: () => {
          Q && sn(g.group.key);
        },
        style: R,
        className: `w-full rounded flex items-center gap-1 outline-none select-none font-medium ${dt.itemDefault} ${Ae ? "ui-item-highlighted" : ""}`,
        children: [
          mo,
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              tabIndex: -1,
              onMouseDown: (nt) => nt.preventDefault(),
              onClick: (nt) => {
                nt.stopPropagation(), ln(g);
              },
              className: "flex w-auto min-w-0 max-w-full cursor-pointer items-center gap-2 text-left",
              children: [
                g.group.icon && /* @__PURE__ */ p("span", { className: `${dt.icon} shrink-0`, children: g.group.icon }),
                /* @__PURE__ */ p("span", { className: "truncate", children: g.group.label })
              ]
            }
          ),
          /* @__PURE__ */ p("span", { className: "min-w-0 flex-1" }),
          go,
          Q && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": `${te ? "Collapse" : "Expand"} ${g.group.label}`,
              "aria-expanded": te,
              onMouseDown: (nt) => nt.preventDefault(),
              onClick: (nt) => {
                nt.stopPropagation(), sn(g.group.key);
              },
              style: { width: De.box, height: De.box },
              className: "shrink-0 flex cursor-pointer items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text)]",
              children: /* @__PURE__ */ p(
                xn,
                {
                  size: De.icon,
                  className: `transition-transform duration-200 ${te ? "rotate-180" : ""}`
                }
              )
            }
          )
        ]
      },
      `group:${g.group.key}`
    ) : /* @__PURE__ */ I(
      "div",
      {
        role: "presentation",
        "data-search-group": g.group.key,
        "data-search-row": z,
        style: ve,
        className: "w-full flex items-center gap-2 select-none font-semibold uppercase tracking-wider ui-label",
        children: [
          mo,
          g.group.icon && /* @__PURE__ */ p("span", { className: `${dt.icon} shrink-0`, children: g.group.icon }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.group.label }),
          go
        ]
      },
      `group:${g.group.key}`
    );
  }, ui = (g, z) => {
    var ue;
    const te = Ye === z, Q = g.source === "leading" ? $ : g.source === "footer" ? P : ae;
    return /* @__PURE__ */ I(
      "button",
      {
        type: "button",
        role: "option",
        id: `${ke}-opt-${z}`,
        "aria-selected": !1,
        tabIndex: -1,
        "data-search-action": g.source || "empty",
        "data-search-row": z,
        onMouseDown: (Ae) => Ae.preventDefault(),
        onMouseEnter: () => Le(z, "pointer"),
        onClick: () => ln(g),
        style: R,
        className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${dt.itemDefault} ${te ? "ui-item-highlighted" : ""}`,
        children: [
          /* @__PURE__ */ p("span", { className: `${dt.icon} shrink-0`, children: ((ue = Q == null ? void 0 : Q[g.actionIndex]) == null ? void 0 : ue.icon) || /* @__PURE__ */ p(Yr, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: g.label })
        ]
      },
      `${g.source || "empty"}:${g.actionIndex}`
    );
  }, ra = () => /* @__PURE__ */ p("div", { className: "px-3 py-3 text-center", "data-search-empty": !0, children: pe ? pe({ query: fe, close: Mt }) : /* @__PURE__ */ I(ct, { children: [
    /* @__PURE__ */ p("div", { className: "mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-400", children: /* @__PURE__ */ p(Dr, { className: "w-3.5 h-3.5" }) }),
    /* @__PURE__ */ p("div", { className: "text-xs font-medium text-zinc-500", children: Z || `No matches for “${fe.trim()}”` }),
    /* @__PURE__ */ p("div", { className: "mt-0.5 text-[10px] text-zinc-400", children: oe || "Try a name, phone number, board ID or category." })
  ] }) }, "__empty"), gr = [];
  for (let g = 0; g < Ne.length; g++) {
    const z = Ne[g];
    if (z.kind === "group") {
      const te = [];
      let Q = g + 1;
      for (; Q < Ne.length && Ne[Q].kind === "item" && Ne[Q].hit.item.group === z.group.key; )
        te.push({ row: Ne[Q], index: Q }), Q++;
      gr.push({ group: z, index: g, items: te }), g = Q - 1;
    } else z.kind === "item" ? gr.push({ row: z, index: g }) : gr.push({ row: z, index: g });
  }
  const di = ne || Re ? Ur(
    /* @__PURE__ */ I(
      "div",
      {
        ref: Ve,
        id: `${ke}-panel`,
        "data-search-panel": !0,
        "data-theme": J,
        role: "listbox",
        "aria-label": a,
        "aria-multiselectable": it ? !0 : void 0,
        onPointerEnter: fo.engage,
        onPointerDown: (g) => {
          g.stopPropagation(), fo.engage();
        },
        onMouseDown: (g) => g.stopPropagation(),
        onClick: (g) => g.stopPropagation(),
        onPointerLeave: () => {
          ut.current && Le(-1, "pointer");
        },
        className: "click-outside-ignore ui-menu rounded-lg shadow-xl z-[200] p-1 flex flex-col select-none min-w-0 overflow-hidden pointer-events-auto",
        style: {
          position: "fixed",
          left: C.left,
          top: C.top,
          width: q ?? (t === "expandable" ? F : ce || void 0),
          minWidth: T,
          maxHeight: C.maxH,
          visibility: C.ready ? "visible" : "hidden"
        },
        children: [
          gt && /* @__PURE__ */ I("div", { className: "shrink-0 pb-1", children: [
            Ot.map((g, z) => ui(g, z)),
            Ne.length > 0 && /* @__PURE__ */ p("div", { className: dt.separator })
          ] }),
          /* @__PURE__ */ I("div", { "data-search-scroller": !0, className: "overflow-y-auto scrollbar-custom flex flex-col min-h-0", children: [
            Ne.length === 0 && /* @__PURE__ */ p("div", { className: "px-3 py-3 text-xs text-zinc-400", "data-search-empty": !0, children: pe ? pe({ query: fe, close: Mt }) : /* @__PURE__ */ p(ct, { children: "Type to search…" }) }),
            gr.map((g) => {
              if (g.group) {
                const Q = je.has(g.group.group.key), ue = g.items || [];
                return /* @__PURE__ */ I(Xe.Fragment, { children: [
                  na(g.group, Be + g.index),
                  tn && /* @__PURE__ */ p(
                    "div",
                    {
                      "data-search-group-items": g.group.group.key,
                      "aria-hidden": !Q,
                      className: "motion-reduce:transition-none",
                      style: {
                        display: "grid",
                        gridTemplateRows: Q ? "1fr" : "0fr",
                        opacity: Q ? 1 : 0,
                        transition: jt ? "none" : "grid-template-rows 220ms cubic-bezier(0.32, 0.72, 0, 1), opacity 150ms ease"
                      },
                      children: /* @__PURE__ */ p("div", { className: "overflow-hidden flex flex-col", children: ue.map((Ae) => ci(Ae.row, Be + Ae.index, !0)) })
                    }
                  ),
                  !tn && ue.map((Ae) => ci(Ae.row, Be + Ae.index, !0))
                ] }, `group:${g.group.group.key}`);
              }
              const z = g.row, te = Be + g.index;
              return z.kind === "empty" ? ra() : z.kind === "action" ? ui(z, te) : z.kind === "item" ? ci(z, te) : null;
            })
          ] }),
          at.length > 0 && /* @__PURE__ */ I("div", { className: "shrink-0", children: [
            /* @__PURE__ */ p("div", { className: dt.separator }),
            at.map((g, z) => ui(g, Be + Ne.length + z))
          ] }),
          it && (k == null ? void 0 : k.footer) !== !1 && /* @__PURE__ */ p(
            Rs,
            {
              count: Pe.count,
              max: k == null ? void 0 : k.max,
              hiddenCount: (k == null ? void 0 : k.hiddenNote) === !1 ? 0 : Pe.hiddenCount,
              clear: (k == null ? void 0 : k.clear) !== !1,
              theme: J,
              onClear: Pe.clear,
              hero: (k == null ? void 0 : k.mode) === "live" ? void 0 : {
                label: mr,
                onClick: () => {
                  Pe.commit(), Mt();
                },
                disabled: Pe.count === 0
              }
            }
          )
        ]
      }
    ),
    be ?? $t ?? (Et == null ? void 0 : Et.body) ?? document.body
  ) : null;
  return Ce ? /* @__PURE__ */ I(ct, { children: [
    /* @__PURE__ */ p("div", { ref: tt, "data-search-menu": !0, "data-mode": "hidden", className: "hidden", "aria-hidden": !0 }),
    di
  ] }) : t === "inline" ? /* @__PURE__ */ I("div", { ref: tt, "data-search-menu": !0, "data-mode": t, className: "relative inline-flex", style: { width: "100%" }, children: [
    li,
    di
  ] }) : /* @__PURE__ */ p(
    ao,
    {
      expanded: $e,
      collapsedWidth: S,
      expandedWidth: F,
      rootRef: tt,
      "data-search-menu": !0,
      "data-mode": t,
      trigger: U ? U({ open: ne, expanded: $e, toggle: Wt }) : /* @__PURE__ */ p(
        zt,
        {
          ref: Je,
          type: "button",
          variant: s,
          size: "minimal",
          theme: J === "dark" ? "dark" : "light",
          icon: ot,
          onClick: Wt,
          className: `w-full justify-start ${$e ? "pointer-events-none" : ""} ${l ?? ""}`,
          tabIndex: $e ? -1 : 0,
          "data-search-trigger": !0,
          children: /* @__PURE__ */ p("span", { className: "min-w-0 truncate", children: r })
        }
      ),
      field: /* @__PURE__ */ I(ct, { children: [
        ta,
        di
      ] })
    }
  );
}
function vn(n, e = "id") {
  return e === "label" ? n.label : n.id;
}
function ea(n, e, t = "id") {
  const r = e.find((i) => vn(i, t) === n);
  return (r == null ? void 0 : r.label) || n;
}
function xh(n) {
  return n.split(",").map((e) => e.trim()).filter(Boolean);
}
function bh(n) {
  const e = n.split(",");
  return (e[e.length - 1] || "").trim();
}
function Vr(n, e, t = "id") {
  const r = n.trim();
  if (!r) return "";
  const i = e.find((l) => vn(l, t) === r);
  if (i) return vn(i, t);
  const o = r.toLowerCase(), s = e.find((l) => l.label.toLowerCase() === o);
  return s ? vn(s, t) : r;
}
function Qo(n, e, t = "id") {
  const r = /* @__PURE__ */ new Set(), i = [];
  for (const o of xh(n)) {
    const s = Vr(o, e, t);
    !s || r.has(s) || (r.add(s), i.push(s));
  }
  return i;
}
function vh(n, e, t, r, i) {
  if (i) return Qo(n, e, t);
  const o = new Set(e.map((l) => vn(l, t))), s = Qo(n, e, t).filter((l) => o.has(l));
  return s.length === 0 && n.trim() !== "" ? [...r] : s;
}
function wh(n, e, t = "id") {
  const r = n.split(",").map((l) => l.trim()).filter(Boolean), i = n.trimEnd().endsWith(",") ? r : r.slice(0, -1), o = /* @__PURE__ */ new Set(), s = [];
  for (const l of i) {
    const a = Vr(l, e, t);
    !a || o.has(a) || (o.add(a), s.push(a));
  }
  return s;
}
function kh(n, e, t = "id") {
  const r = n.trim();
  if (!r) return !0;
  const i = r.toLowerCase();
  return e.some((o) => vn(o, t).toLowerCase() === i || o.label.toLowerCase() === i);
}
function Sh(n, e, t = "id") {
  const r = new Set(e.map((i) => vn(i, t)));
  return n.filter((i) => !r.has(i));
}
function Zo(n, e, t, r, i) {
  return i ? i([...n], [...e]) : r === "count" ? n.length ? `${n.length} selected` : "" : r === "chips" ? "" : n.map((o) => ea(o, e, t)).join(", ");
}
const Nh = () => {
};
function Ip({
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
  placeholder: x = "Select…",
  readOnly: b = !1,
  inputReadOnly: N = !1,
  disabled: E = !1,
  autoFocus: v = !1,
  defaultOpen: M = !1,
  selectAllOnOpen: S = !0,
  uppercase: F = !1,
  allowFreeText: q = !0,
  theme: T,
  className: W = "",
  style: H,
  panelWidth: J,
  panelMinWidth: X,
  initialQuery: Z,
  keepAllRows: oe = !1,
  maxMenuHeight: pe,
  portalTarget: ae,
  autoGrow: $ = !1,
  skipComma: D = !1,
  collapsedWidth: P = 140,
  expandedWidth: se = 280,
  createLabel: k,
  onCreateItem: V,
  onExit: me,
  onEscape: Ce,
  onTabExit: Y,
  loadItems: be,
  emptyTitle: U,
  emptyHint: B,
  sortItems: A,
  max: ye,
  disabledIds: le,
  indicator: ke,
  browse: Oe,
  groupToken: Ie
}) {
  const fe = Bt(), we = T ?? (fe == null ? void 0 : fe.mode) ?? "light", O = qe(), L = ie((j) => vn(j, i), [i]), xe = st(() => t.map(L), [t, L]), ne = st(() => new Map(t.map((j) => [L(j), j])), [t, L]), Ee = ie((j) => ea(j, t, i), [t, i]), $e = st(() => new Set([...m ?? []].map((j) => j.toLowerCase())), [m]), [Me, pt] = re(!1), [Ke, je] = re(""), [mt, jt] = re(() => {
    const j = Z ?? "";
    return F ? j.toUpperCase() : j;
  }), [en, Ye] = re(mt), [Lt, ut] = re(() => [...n]), [Ct, Rt] = re(null), [Le, tt] = re(!1), xt = w(null), Je = w(null), rt = w(null), Ht = w(null), Pt = w(null), Et = w(n.join("\0")), $t = w(!1), dt = w(/* @__PURE__ */ new Set()), R = w(!1), G = w(!1), ve = w(!1), De = w(0), Ue = w(""), vt = w([...n]), C = n.join("\0"), ee = st(
    () => Zo(n, t, i, l, a),
    [n, t, i, l, a]
  ), ce = ie((j) => {
    if (u) return u([...j], t);
    if (o === "single") return j[0] ? Ee(j[0]) : "";
    const ge = j.map(Ee).join(", ");
    return D ? ge : j.length ? `${ge}, ` : "";
  }, [u, t, o, Ee, D]);
  de(() => {
    Me || (ut([...n]), vt.current = [...n], Et.current = C);
  }, [C, Me]);
  const Se = ie(() => {
    if (Me || b || E) return;
    $t.current = !1, R.current = !0;
    const j = ce(n);
    Ue.current = j, vt.current = [...n], ut([...n]), je(j), Ye(mt), jt(""), pt(!0);
  }, [Me, b, E, n, ce, mt]);
  Qe(() => {
    if (!Me) return;
    const j = xt.current ?? Je.current;
    j && (j.focus(), (j instanceof HTMLInputElement || j instanceof HTMLTextAreaElement) && (o === "single" && S ? j.setSelectionRange(0, j.value.length) : j.setSelectionRange(j.value.length, j.value.length)));
  }, [Me]), Qe(() => {
    if (!ve.current) return;
    ve.current = !1;
    const j = xt.current;
    j && (j.focus(), j.setSelectionRange(j.value.length, j.value.length));
  }, [Ke]), de(() => {
    (M || v) && Se();
  }, []);
  const Re = o === "single" ? en : bh(Ke), ze = be ? Ct ?? [] : t, Ve = st(
    () => A ? A(ze, Lt) : ze,
    [ze, A, Lt]
  ), Fe = Re.trim(), Ne = !!V && q && !Le && !!Fe && !kh(Fe, ze, i);
  de(() => {
    if (!be || !Me) return;
    const j = Re.trim();
    if (!j) {
      Rt(null), tt(!1);
      return;
    }
    tt(!0);
    const ge = ++De.current, Te = setTimeout(() => {
      be(j).then((ot) => {
        De.current === ge && (Rt(ot), tt(!1));
      }).catch(() => {
        De.current === ge && (Rt([]), tt(!1));
      });
    }, 400);
    return () => clearTimeout(Te);
  }, [be, Me, Re]);
  const Ot = st(() => {
    const j = Ve.filter((ge) => !ge.hidden).map((ge) => ({
      id: L(ge),
      label: ge.label,
      group: ge.group,
      detail: ge.detail,
      icon: ge.icon,
      disabled: !!ge.disabled || !!(le != null && le.includes(L(ge))),
      fields: ge.fields,
      keywords: ge.keywords,
      rowClassName: ge.rowClassName,
      rowStyle: ge.rowStyle
    }));
    return Ne && j.unshift({
      id: Fe,
      label: k ? k(Fe) : `Add “${Fe}”…`,
      keywords: Fe,
      checkable: !1,
      tone: "create",
      pinned: !0
    }), j;
  }, [Ve, L, le, Ne, Fe, k]), at = ie((j) => {
    const ge = j.join("\0");
    if (ge !== Et.current) {
      if (Cn(j, n)) {
        Et.current = ge;
        return;
      }
      if (Et.current = ge, e(j), V)
        for (const Te of Sh(j, t, i))
          dt.current.has(Te) || (dt.current.add(Te), V(Te));
    }
  }, [n, e, V, t, i]), Ln = ie((j, ge) => {
    !ge || !V || !q || t.some((Te) => L(Te) === j) || dt.current.has(j) || (dt.current.add(j), V(j));
  }, [V, q, t, L]), gt = ie((j = !0) => {
    if (!R.current || (R.current = !1, b || E)) return;
    if ($t.current) {
      $t.current = !1;
      return;
    }
    const ge = Ue.current, Te = new Set(xe), ot = o === "single" ? (() => {
      const Ge = ge.trim();
      if (!Ge) return q ? [] : n;
      const nn = Vr(Ge, t, i);
      return !q && !Te.has(nn) ? n : [nn];
    })() : Kt(
      vh(ge, t, i, n, q),
      xe
    );
    vt.current = ot, ut(ot), Ye(""), pt(!1), at(ot), j && !G.current && (me == null || me());
  }, [b, E, o, t, i, xe, q, n, at, me]), Be = ie((j) => {
    pt(j), j || gt();
  }, [gt]), wt = ie(() => {
    $t.current = !0, R.current = !1;
    const j = ce(n);
    Ue.current = j, vt.current = [...n], ut([...n]), je(j), Ye(""), pt(!1), Ce == null || Ce();
  }, [n, ce, Ce]);
  de(() => {
    var ot;
    if (!Me) return;
    const ge = (((ot = rt.current) == null ? void 0 : ot.ownerDocument) ?? document).defaultView;
    if (!ge) return;
    const Te = (Ge) => {
      Ge.key === "Escape" && (Ge.preventDefault(), Ge.stopImmediatePropagation(), wt());
    };
    return ge.addEventListener("keydown", Te, !0), () => ge.removeEventListener("keydown", Te, !0);
  }, [Me, wt]);
  const Yt = ie((j) => {
    const ge = Kt(j, xe), Te = ce(ge);
    vt.current = ge, Ue.current = Te, ut(ge), ve.current = !0, je(Te);
  }, [xe, ce]), Dt = ie((j) => {
    const ge = j.id;
    R.current = !1;
    const Te = Ee(ge);
    vt.current = [ge], Ue.current = Te, ut([ge]), je(Te), Ye(""), pt(!1), at([ge]), G.current || me == null || me();
  }, [Ee, at, me]), tn = (j) => {
    var ge, Te, ot, Ge, nn;
    if (j.key === "Escape") {
      j.preventDefault(), wt();
      return;
    }
    if (j.key === "Tab") {
      if (j.preventDefault(), o === "single" && Me) {
        G.current = !0;
        const li = (ge = Pt.current) == null ? void 0 : ge.activateHighlighted();
        if (G.current = !1, li) {
          (Te = Y ?? me) == null || Te(xt.current ?? void 0);
          return;
        }
      }
      Me && gt(!1), (ot = Y ?? me) == null || ot(xt.current ?? void 0);
      return;
    }
    if (j.key === "ArrowDown" || j.key === "ArrowUp") {
      if (j.preventDefault(), !Me) {
        Se();
        return;
      }
      (Ge = Pt.current) == null || Ge.moveHighlight(j.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (j.key === "Enter") {
      if (j.preventDefault(), j.stopPropagation(), Qt(j) || Me && ((nn = Pt.current) != null && nn.activateHighlighted())) return;
      gt();
      return;
    }
  }, Sn = (j) => {
    var Te;
    const ge = F ? j.target.value.toUpperCase() : j.target.value;
    if (Ue.current = ge, je(ge), o === "single" && Ye(ge), Me || (R.current = !0, $t.current = !1, pt(!0)), o === "multiple") {
      const ot = Kt(wh(ge, t, i), xe);
      vt.current = ot, ut(ot), (Te = Pt.current) == null || Te.setSelection(ot);
    }
  }, it = () => {
    if (R.current) {
      if ($t.current) {
        $t.current = !1;
        return;
      }
      gt();
    }
  }, tr = ie((j, ge) => {
    const Te = ne.get(j.id);
    if (!Te)
      return /* @__PURE__ */ I(ct, { children: [
        /* @__PURE__ */ p(Yr, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: j.label })
      ] });
    const ot = !!m && (i === "label" ? $e.has(Te.label.toLowerCase()) : m.has(L(Te))), Ge = (f == null ? void 0 : f(Te)) ?? Te.badge ?? null;
    return /* @__PURE__ */ I(ct, { children: [
      d ? d(Te, ge.checked) : /* @__PURE__ */ I(ct, { children: [
        Te.icon && /* @__PURE__ */ p("span", { className: "shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", children: Te.icon }),
        /* @__PURE__ */ p("span", { className: "flex-1 truncate", children: Te.label }),
        Ge && /* @__PURE__ */ p("span", { className: "shrink-0 text-[10px] text-[color:var(--ui-text-faint)]", children: Ge }),
        h == null ? void 0 : h(Te)
      ] }),
      ot && /* @__PURE__ */ p("span", { className: "shrink-0 inline-flex", title: y, "aria-label": y, children: /* @__PURE__ */ p(ma, { className: "h-3.5 w-3.5 text-amber-500" }) })
    ] });
  }, [ne, m, $e, i, L, f, d, h, y]), Nn = /* @__PURE__ */ p(
    yh,
    {
      ref: Pt,
      mode: "inline",
      hideTrigger: !0,
      open: Me,
      onOpenChange: Be,
      anchorRef: s === "morph" ? Ht : rt,
      items: Ot,
      groups: r,
      query: Re,
      onSelect: Dt,
      closeOnSelect: o === "single",
      selectedId: o === "single" && Lt[0] !== void 0 ? Vr(Lt[0], t, i) : void 0,
      multiple: o === "multiple" ? {
        selectedIds: Lt,
        mode: "live",
        onDraftChange: Yt,
        onToggle: Ln,
        onCommit: Nh,
        max: ye,
        disabledIds: le,
        indicator: ke,
        groupToken: Ie
      } : void 0,
      openOnFocus: !1,
      autoFocus: !1,
      highlightOnOpen: o === "single",
      browseAll: r.length === 0,
      browseExpanded: r.length > 0 && (Oe ?? "open") === "open",
      expandableGroups: r.length > 0 && Oe === "accordion",
      groupExpandMode: "single",
      renderItem: tr,
      emptyTitle: Le ? "Searching…" : U,
      emptyHint: Le ? "Fetching matching records." : B,
      theme: we,
      panelWidth: J,
      panelMinWidth: X,
      keepAllRows: oe,
      maxMenuHeight: pe,
      portalTarget: ae
    }
  ), kt = s === "chip", Pe = s === "wrap", Tn = !kt && !Pe && $, mr = !Me && !ee, Mt = Me ? Ke : ee, dn = {
    ref: xt,
    /* Chip: the INPUT holds the committed keys (cast reads "1") while the
       overlay renders the resolved face ("1. GEORGE") — the old
       EntityDropdown's transparent-input contract. */
    value: Me ? Ke : kt ? n.join(", ") : ee,
    disabled: E,
    readOnly: N,
    placeholder: "",
    onFocus: Se,
    onClick: Se,
    onChange: Sn,
    onBlur: it,
    onKeyDown: tn,
    autoComplete: "off",
    spellCheck: !1
  }, fn = _(5, 7, O), sn = _(9, 12, O), Wt = _(12, 14, O);
  if (s === "button") {
    const j = (Ge) => tn(Ge), ge = Me ? Lt : n, Te = Zo(ge, t, i, l, a), ot = !Te;
    return /* @__PURE__ */ I(
      "div",
      {
        ref: rt,
        "data-picker-field": !0,
        className: `relative ${W}`,
        style: H,
        onMouseDown: (Ge) => Ge.stopPropagation(),
        onContextMenu: (Ge) => {
          Ge.preventDefault(), Ge.stopPropagation();
        },
        children: [
          c ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex w-full min-w-0 items-center", children: c({ values: [...ge], items: t, display: Te, open: Me, toggle: Se }) }) : /* @__PURE__ */ I(
            zt,
            {
              ref: Je,
              variant: "outline",
              theme: we === "dark" ? "dark" : "light",
              disabled: E,
              onClick: b ? void 0 : () => Me ? gt() : Se(),
              onKeyDown: j,
              "data-state": Me ? "open" : "closed",
              "aria-haspopup": "listbox",
              "aria-expanded": Me,
              className: "w-full justify-between gap-2",
              children: [
                l === "chips" && ge.length > 0 ? /* @__PURE__ */ p("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden", children: ge.map((Ge) => /* @__PURE__ */ p(
                  "span",
                  {
                    className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
                    children: Ee(Ge)
                  },
                  Ge
                )) }) : /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate text-left ${ot ? "italic text-[color:var(--ui-text-faint)]" : ""}`, children: Te || x }),
                /* @__PURE__ */ p(xn, { className: "h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          ),
          Nn
        ]
      }
    );
  }
  if (s === "morph")
    return /* @__PURE__ */ p(
      ao,
      {
        expanded: Me,
        collapsedWidth: P,
        expandedWidth: se,
        rootRef: rt,
        "data-picker-field": !0,
        className: W,
        style: H,
        trigger: c ? c({ values: [...n], items: t, display: ee, open: Me, toggle: Se }) : (
          /* The collapsed face IS the chip: one trigger recipe for both
             faces, so a morph picker matches every other value field. */
          /* @__PURE__ */ I(
            "button",
            {
              type: "button",
              disabled: E,
              onClick: Se,
              className: "ui-press flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none transition-colors hover:border-[color:var(--ui-input-focus-border)] disabled:cursor-default disabled:opacity-50",
              style: { padding: `${fn}px ${sn}px`, fontSize: Wt },
              children: [
                /* @__PURE__ */ p("span", { className: `min-w-0 flex-1 truncate ${mr ? "italic text-[color:var(--ui-text-muted)]" : ""}`, children: ee || x }),
                /* @__PURE__ */ p(xn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" })
              ]
            }
          )
        ),
        field: /* @__PURE__ */ I("div", { ref: Ht, className: "relative h-full", children: [
          /* @__PURE__ */ p(
            "input",
            {
              ...dn,
              className: `${Fr("sm")} h-full w-full`
            }
          ),
          Nn
        ] })
      }
    );
  const ln = kt ? _(5, 7, O) : 0, hn = kt ? _(9, 12, O) : 0;
  return b ? /* @__PURE__ */ p(
    "div",
    {
      ref: rt,
      "data-picker-field": !0,
      className: `relative ${kt ? "flex w-full items-center gap-1.5 rounded border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left" : Pe ? "min-h-[1lh] w-full pb-[1lh]" : "h-[1lh] w-full"} ${W}`,
      style: kt ? { padding: `${ln}px ${hn}px`, fontSize: _(12, 14, O), ...H } : H,
      children: /* @__PURE__ */ p(
        "input",
        {
          readOnly: !0,
          tabIndex: -1,
          value: ee,
          className: kt ? "w-full min-w-0 bg-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-inherit outline-none",
          style: { color: "inherit", caretColor: "transparent" }
        }
      )
    }
  ) : /* @__PURE__ */ I(
    "div",
    {
      ref: rt,
      "data-picker-field": !0,
      className: `relative ${kt ? "ui-press flex w-full items-center gap-1.5 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] text-left outline-none focus-within:border-[color:var(--ui-input-focus-border)]" : Pe ? "min-h-[1lh] w-full pb-[1lh]" : Tn ? "w-max max-w-[400px] min-w-[72px]" : "h-[1lh] w-full"} ${W}`,
      style: kt ? { padding: `${ln}px ${hn}px`, fontSize: Wt, ...H } : H,
      onMouseDown: (j) => j.stopPropagation(),
      onContextMenu: (j) => {
        j.preventDefault(), j.stopPropagation();
      },
      onAuxClick: Se,
      children: [
        kt && c ? /* @__PURE__ */ p("span", { className: "pointer-events-none flex min-w-0 flex-1 items-center", children: c({ values: [...n], items: t, display: ee, open: Me, toggle: Se }) }) : l === "chips" && !Me ? /* @__PURE__ */ I("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
          n.map((j) => /* @__PURE__ */ p(
            "span",
            {
              className: "inline-flex items-center rounded border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-0.5 text-[10px] text-[color:var(--ui-text)]",
              children: Ee(j)
            },
            j
          )),
          n.length === 0 && /* @__PURE__ */ p("span", { className: "italic text-[color:var(--ui-text-muted)]", children: x })
        ] }) : /* @__PURE__ */ p(
          "span",
          {
            className: `pointer-events-none text-left ${kt ? "min-w-0 flex-1 truncate" : Pe ? "block whitespace-pre-wrap break-words leading-relaxed" : "absolute inset-y-0 inset-x-0 flex items-center truncate whitespace-nowrap"} ${mr ? "italic text-[color:var(--ui-text-muted)]" : ""}`,
            children: Mt || x
          }
        ),
        Pe ? /* @__PURE__ */ p(
          "textarea",
          {
            ...dn,
            rows: 1,
            className: "absolute inset-0 h-full w-full resize-none overflow-hidden whitespace-pre-wrap break-words bg-transparent text-transparent outline-none",
            style: { caretColor: "#2563eb", color: "transparent" }
          }
        ) : /* @__PURE__ */ p(
          "input",
          {
            ...dn,
            className: Tn ? "block w-full bg-transparent text-transparent outline-none" : "absolute inset-0 h-full w-full bg-transparent text-transparent outline-none",
            style: Tn ? { fieldSizing: "content", width: "auto", minWidth: 72, maxWidth: 400, caretColor: "#2563eb", color: "transparent" } : kt ? { caretColor: "#2563eb", color: "transparent", paddingLeft: hn, paddingRight: hn + 16 } : { caretColor: "#2563eb", color: "transparent" }
          }
        ),
        kt && /* @__PURE__ */ p(xn, { className: "pointer-events-none h-3 w-3 shrink-0 text-[color:var(--ui-text-faint)]" }),
        Nn
      ]
    }
  );
}
export {
  zt as Button,
  Mp as CardSection,
  Wi as CheckMark,
  tc as Checkbox,
  up as Checklist,
  wp as ChromeHeader,
  vp as ContentRow,
  Qh as ContextMenu,
  ep as ContextMenuDivider,
  Zh as ContextMenuItem,
  tp as ContextMenuSub,
  xs as DROPDOWN_MAX_HEIGHT,
  cp as DatePicker,
  ip as DialogProvider,
  Fs as DropdownItem,
  ti as DropdownMenu,
  yc as DropdownSubmenu,
  qi as DropdownThemeContext,
  oh as FONTS,
  fp as FloatingChrome,
  ap as FloatingToggle,
  lh as FontMenu,
  Cp as FormatToolbar,
  _e as IS_COARSE,
  Ba as IS_TOUCH_CAPABLE,
  Xh as ItemManagerDropdown,
  sp as LongPressMenuProvider,
  wn as MORPH_EASE,
  Tt as MORPH_MS,
  Fi as MORPH_OPACITY_MS,
  pr as MenuHighlightContext,
  Ps as MenuSearchContext,
  bc as Modal,
  np as ModalFooter,
  vr as ModalFooterButton,
  Ap as MorphActionField,
  hh as MorphSearchField,
  As as NO_SELECTION_IDS,
  Ep as NumberInput,
  Ip as PickerField,
  Fa as PopoutWindowContext,
  Tp as RICH_TEXT_STATE_IDLE,
  dp as RadioList,
  ih as RichTextEditor,
  uh as SCRUB_PX_PER_STEP,
  yh as SearchMenu,
  bp as SectionHeader,
  xp as Seg,
  zr as SelectionCheck,
  Ms as SelectionContext,
  Rs as SelectionFooter,
  kp as StructureControls,
  Vi as SubmenuContext,
  Gh as TAB_PILL,
  _c as TB_BTN,
  wr as TB_BTN_ICON,
  jc as TB_DANGER,
  js as TB_DIVIDER,
  Wc as TB_INPUT,
  yp as TB_NUM,
  Kc as TB_PICKER,
  hp as TB_ROW_LABEL,
  qc as TB_SEG,
  pp as TB_TOGGLE,
  gp as TB_TOGGLE_OFF,
  mp as TB_TOGGLE_ON,
  Is as TabFace,
  Yh as ThemeProvider,
  Uh as ThemeScope,
  Gf as Token,
  Uf as TokenChipView,
  kr as ToolButton,
  Bn as Tooltip,
  Bi as ZOOM_FROM,
  gh as buildSearchMenuRows,
  Ua as buttonCloudOf,
  lo as clampNumber,
  Wa as cloneOverlayClose,
  _ as coarsePx,
  Za as countHidden,
  Np as escapeHtml,
  Zo as formatPickerValues,
  cs as getCoarseScale,
  Zr as getDropdownClasses,
  Jh as getHardwareKeyboard,
  Kh as getLastPointerType,
  vo as groupSelectionState,
  kh as hasPickerMatch,
  Fr as inputCls,
  Qt as isImeConfirm,
  Mc as isInteractiveElement,
  jh as isPhoneViewport,
  Ni as isTouchLike,
  bh as lastPickerSegment,
  mh as matchSearchItem,
  Ts as menuAttributesOf,
  Qr as menuThemeOf,
  ps as nearestOverlayOrigin,
  Xl as normalizeSpaces,
  Kt as orderByCatalogue,
  qn as overlayMorphEnabled,
  ph as parseSearchTags,
  wh as pickerCommittedKeys,
  vn as pickerItemKey,
  ea as pickerItemLabel,
  xh as pickerSegments,
  ja as playOverlayClose,
  _a as playOverlayOpen,
  Uo as preprocessTokenHtml,
  Vr as resolvePickerSegment,
  Qo as resolvePickerText,
  cn as revealRowInScroller,
  ys as safeAreaInsets,
  Cn as sameSelection,
  Jf as sanitizeRichText,
  dh as scrubbedValue,
  Zl as searchMenuContent,
  Ya as segModeOf,
  Wh as setCoarseScale,
  bo as setSelected,
  ch as steppedValue,
  Sp as stripRichText,
  Vf as stripTokenWrappers,
  Qa as toggleSelected,
  Sh as unknownPickerValues,
  qh as useCoarse,
  Hi as useCoarseItemTap,
  qe as useCoarseScale,
  bn as useCoarseSize,
  zi as useCurrentDocument,
  hr as useCurrentWindow,
  rp as useDialog,
  bs as useDropdownPosition,
  $s as useDropdownTheme,
  Vh as useHardwareKeyboard,
  Hs as useInputSize,
  Ji as useItemSize,
  Bt as useKitTheme,
  Ha as useLastPointerType,
  op as useLongPressOptOut,
  Yi as useMenuHighlight,
  hc as useMenuSearch,
  Xr as useOverlayMorph,
  Oi as usePopoutWindow,
  Qn as usePortalTarget,
  Cs as useRevealRowOnOpen,
  Es as useSelection,
  ec as useSelectionContext,
  Hc as useSlidingPill,
  lp as useTouchMode,
  gs as visualViewportBox
};
