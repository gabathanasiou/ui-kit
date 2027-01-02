"use client";
const te = "position:absolute;left:0;top:0;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;";
function P(t, e) {
  return Math.abs(t - e) <= 1;
}
function ne(t) {
  const { vv: e, innerWidth: n, innerHeight: r, fixedOrigin: o, fixedInsetSize: c } = t;
  if (!e)
    return { x: 0, y: 0, width: n, height: r };
  const s = e.offsetLeft !== 0 || e.offsetTop !== 0;
  return s && P(o.x, -e.offsetLeft) && P(o.y, -e.offsetTop) ? { x: 0, y: 0, width: e.width, height: e.height } : (e.scale > 1 || s) && P(c.width, e.width) && P(c.height, e.height) ? { x: 0, y: 0, width: e.width, height: e.height } : { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height };
}
function V(t) {
  return Number.isFinite(t) && t > 0 ? t : 1;
}
function M(t, e, n) {
  const r = "left" in t ? t.left : t.x, o = "top" in t ? t.top : t.y, c = V(n.x), s = V(n.y);
  return {
    x: (r - e.x) / c,
    y: (o - e.y) / s,
    width: t.width / c,
    height: t.height / s
  };
}
function C(t, e, n, r) {
  const o = t.createElement("div");
  return o.setAttribute("aria-hidden", "true"), o.setAttribute("data-floating-probe", r), o.style.cssText = `${te}${n}`, e.appendChild(o), o;
}
function z(t) {
  return t.getBoundingClientRect();
}
function re(t) {
  const e = t == null ? void 0 : t.visualViewport;
  return e ? {
    offsetLeft: e.offsetLeft,
    offsetTop: e.offsetTop,
    width: e.width,
    height: e.height,
    scale: e.scale
  } : null;
}
function _(t) {
  const e = t.ownerDocument, n = (e == null ? void 0 : e.defaultView) ?? null, r = {
    x: 0,
    y: 0,
    width: (n == null ? void 0 : n.innerWidth) ?? 0,
    height: (n == null ? void 0 : n.innerHeight) ?? 0
  }, o = (e == null ? void 0 : e.body) ?? (e == null ? void 0 : e.documentElement) ?? null;
  if (!e || !o)
    return { layer: t, origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, viewport: r };
  const c = [];
  try {
    const s = C(
      e,
      o,
      "position:fixed;left:0;top:0;width:0;height:0;",
      "fixed-origin"
    );
    c.push(s);
    const i = C(
      e,
      o,
      "position:fixed;left:0;top:0;right:0;bottom:0;width:auto;height:auto;",
      "fixed-inset"
    );
    c.push(i);
    let l = { x: 0, y: 0 }, f = { x: 1, y: 1 };
    if (t.isConnected) {
      const N = C(
        e,
        t,
        "position:absolute;left:0;top:0;width:100px;height:100px;",
        "layer-scale"
      );
      c.push(N);
      const S = z(N);
      l = { x: S.left, y: S.top }, f = {
        x: V(S.width / 100),
        y: V(S.height / 100)
      };
    }
    const d = z(s), g = z(i), a = ne({
      vv: re(n),
      innerWidth: (n == null ? void 0 : n.innerWidth) ?? 0,
      innerHeight: (n == null ? void 0 : n.innerHeight) ?? 0,
      fixedOrigin: { x: d.left, y: d.top },
      fixedInsetSize: { width: g.width, height: g.height }
    }), O = M(
      { left: a.x, top: a.y, width: a.width, height: a.height },
      l,
      f
    );
    return { layer: t, origin: l, scale: f, viewport: O };
  } catch {
    return { layer: t, origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, viewport: r };
  } finally {
    for (const s of c)
      s.parentNode && s.parentNode.removeChild(s);
  }
}
const K = 120, U = [120, 350, 650];
function ye(t, e, n) {
  const r = t.document, o = t.MutationObserver ?? (typeof MutationObserver < "u" ? MutationObserver : void 0);
  let c = null, s = [], i = !1;
  if (o)
    try {
      c = new o(() => {
        i || n();
      });
    } catch {
      c = null;
    }
  const l = () => {
    c == null || c.disconnect();
  };
  return {
    sync: () => {
      if (i) return !1;
      const d = e(), g = [];
      if (d && d.isConnected) {
        let a = d;
        for (; a && (g.push(a), a !== r.documentElement); )
          a = a.parentElement;
      }
      if (g.length === s.length && g.every((a, O) => a === s[O]))
        return !1;
      if (l(), s = g, !g.length) return !0;
      if (c)
        for (const a of g)
          c.observe(a, {
            attributes: !0,
            attributeFilter: ["style", "class", "hidden", "inert"]
          });
      return !0;
    },
    stop() {
      i = !0, l(), s = [], c = null;
    }
  };
}
const A = /* @__PURE__ */ new WeakMap(), k = (t) => t.hidden === !0 || t.visibilityState === "hidden";
function W(t, e) {
  for (const n of e.timers)
    n.subscribers.delete(e), n.subscribers.size === 0 && (t.win.clearTimeout(n.timerId), t.timers.get(n.key) === n && t.timers.delete(n.key));
  e.timers.clear();
}
function oe(t, e, n) {
  W(t, e), !(e.stopped || k(t.doc)) && e.settleDelays.forEach((r, o) => {
    const s = `${n + r}:${o}`;
    let i = t.timers.get(s);
    if (!i) {
      i = { key: s, timerId: 0, subscribers: /* @__PURE__ */ new Set() };
      const l = i;
      l.timerId = t.win.setTimeout(() => {
        t.timers.get(l.key) === l && t.timers.delete(l.key);
        const f = Array.from(l.subscribers);
        l.subscribers.clear();
        for (const d of f) d.timers.delete(l);
        for (const d of f)
          !d.stopped && !k(t.doc) && d.onChange();
      }, r), t.timers.set(s, i);
    }
    i.subscribers.add(e), e.timers.add(i);
  });
}
function X(t, e, n) {
  if (!e.stopped) {
    if (k(t.doc)) {
      W(t, e);
      return;
    }
    !e.stopped && !k(t.doc) && e.onChange(), oe(t, e, n);
  }
}
function ie(t, e, n) {
  const r = A.get(t);
  !r || r.get(e) !== n || (r.delete(e), r.size === 0 && A.delete(t));
}
function se(t, e) {
  const n = t.visualViewport ?? null, r = {
    win: t,
    doc: e,
    subscribers: /* @__PURE__ */ new Set(),
    timers: /* @__PURE__ */ new Map(),
    teardown: () => {
    }
  }, o = () => {
    if (r.subscribers.size === 0) return;
    const s = Date.now();
    for (const i of Array.from(r.subscribers)) X(r, i, s);
  }, c = (s) => {
    var l;
    if (r.subscribers.size === 0) return;
    const i = Date.now();
    for (const f of Array.from(r.subscribers))
      (l = f.ignoreScrollTarget) != null && l.call(f, s.target) || X(r, f, i);
  };
  return n == null || n.addEventListener("resize", o, { passive: !0 }), n == null || n.addEventListener("scroll", o, { passive: !0 }), t.addEventListener("resize", o, { passive: !0 }), t.addEventListener("orientationchange", o, { passive: !0 }), t.addEventListener("pageshow", o, { passive: !0 }), e.addEventListener("scroll", c, { capture: !0, passive: !0 }), e.addEventListener("focusin", o, { capture: !0, passive: !0 }), e.addEventListener("focusout", o, { capture: !0, passive: !0 }), e.addEventListener("compositionstart", o, { capture: !0, passive: !0 }), e.addEventListener("compositionend", o, { capture: !0, passive: !0 }), e.addEventListener("visibilitychange", o), r.teardown = () => {
    for (const s of r.timers.values()) t.clearTimeout(s.timerId);
    r.timers.clear();
    for (const s of r.subscribers)
      s.stopped = !0, s.timers.clear();
    r.subscribers.clear(), n == null || n.removeEventListener("resize", o), n == null || n.removeEventListener("scroll", o), t.removeEventListener("resize", o), t.removeEventListener("orientationchange", o), t.removeEventListener("pageshow", o), e.removeEventListener("scroll", c, !0), e.removeEventListener("focusin", o, !0), e.removeEventListener("focusout", o, !0), e.removeEventListener("compositionstart", o, !0), e.removeEventListener("compositionend", o, !0), e.removeEventListener("visibilitychange", o);
  }, r;
}
function le(t, e) {
  let n = A.get(t);
  n || (n = /* @__PURE__ */ new Map(), A.set(t, n));
  let r = n.get(e);
  return r || (r = se(t, e), n.set(e, r)), r;
}
function ce(t, e, n) {
  const { onChange: r, ignoreScrollTarget: o, settleMs: c = K } = n, s = c === K ? U : [c, ...U.slice(1)], i = {
    onChange: r,
    ignoreScrollTarget: o,
    settleDelays: s,
    stopped: !1,
    timers: /* @__PURE__ */ new Set()
  }, l = le(t, e);
  l.subscribers.add(i);
  let f = !1;
  return () => {
    f || (f = !0, i.stopped = !0, W(l, i), l.subscribers.delete(i), l.subscribers.size === 0 && (l.teardown(), ie(t, e, l)));
  };
}
function q(t) {
  var e;
  return !!((e = t == null ? void 0 : t.matchMedia) != null && e.call(t, "(pointer: coarse)").matches);
}
function Ee(t) {
  return q(t.ownerDocument.defaultView) && !t.closest('[data-modal-stack], [role="dialog"], dialog[open]');
}
const D = 12;
function ae(t, e = D) {
  const n = t.y + e, r = t.y + t.height - e;
  return !Number.isFinite(n) || !Number.isFinite(r) || r <= n ? null : { top: n, bottom: r };
}
function ue(t, e) {
  const n = t.y + t.height - e.bottom;
  return n > 0 ? n : 0;
}
function fe(t, e, n = 1) {
  if (!Number.isFinite(t) || !Number.isFinite(e)) return 0;
  const r = Number.isFinite(n) && n > 1 ? n : 1;
  return Math.max(0, t / r - e);
}
function de(t, e = 1) {
  if (!Number.isFinite(t) || t <= 0) return 0;
  const n = Number.isFinite(e) && e > 0 ? e : 1;
  return t * n;
}
function he(t) {
  const { baselineScroll: e, anchor: n, viewport: r, maxScroll: o } = t, c = Number.isFinite(e) ? Math.max(0, e) : 0, s = Number.isFinite(o) ? Math.max(0, o) : 0, i = ae(
    r,
    t.margin ?? D
  ), l = i ? ue(n, i) : 0, f = c + de(l, t.scaleY ?? 1);
  return Math.min(s, Math.max(0, f));
}
const R = '[role="dialog"], [aria-modal="true"], [data-modal-stack], dialog[open]', Q = "[data-keyboard-viewport-page]", pe = 120;
function Y(t) {
  if (!t) return null;
  const { x: e, y: n, width: r, height: o } = t;
  return ![e, n, r, o].every(Number.isFinite) || r <= 0 || o <= 0 ? null : { x: e, y: n, width: r, height: o };
}
function me(t, e) {
  const n = e.getComputedStyle(t).overflowY;
  return (n === "auto" || n === "scroll") && t.scrollHeight > t.clientHeight + 1;
}
function ge(t, e) {
  const n = Math.max(0, t.scrollHeight - t.clientHeight), r = Number.isFinite(t.scrollTop) ? t.scrollTop : 0, o = Math.min(n, Math.max(0, r + e));
  return Math.abs(o - r) < 0.5 ? !1 : (t.scrollTop = o, !0);
}
function G(t) {
  var i, l, f;
  const e = t.ownerDocument, n = (e == null ? void 0 : e.defaultView) ?? null;
  if (!e || !n) return null;
  let r = t.parentElement, o = null, c = null, s = !1;
  for (; r && r !== e.body && r !== e.documentElement; ) {
    const d = typeof r.matches == "function" ? (g) => r.matches(g) : () => !1;
    if (c === null && d(Q) && (c = r), o === null && me(r, n) && (o = r), d(R)) {
      s = !0;
      break;
    }
    r = r.parentElement;
  }
  return o !== null ? o : c !== null ? c : s || typeof t.closest == "function" && t.closest(R) || (l = (i = e.body) == null ? void 0 : i.hasAttribute) != null && l.call(i, "data-scroll-locked") || (f = e.querySelector) != null && f.call(e, R) ? null : e.scrollingElement ?? e.documentElement ?? e.body;
}
function j(t) {
  return Math.max(0, t.scrollHeight - t.clientHeight);
}
function xe(t, e) {
  if (!Number.isFinite(e) || e < 0.5) return !1;
  const n = G(t);
  return !n || j(n) <= 0.5 ? !1 : ge(n, e);
}
function we(t) {
  const e = t.ownerDocument.createElement("div");
  return e.setAttribute("data-glide-overlay-layer", ""), e.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;z-index:2", t.appendChild(e), e;
}
function Te(t, e) {
  var $;
  const n = t.ownerDocument, r = (n == null ? void 0 : n.defaultView) ?? null;
  let o = !0;
  const c = q(r), s = c && !(($ = t.closest) != null && $.call(t, "[data-modal-stack]"));
  let i, l = !1, f = 0, d = 0;
  const g = 1;
  let a = null;
  const O = (r == null ? void 0 : r.innerHeight) ?? 0, N = (E) => {
    var w, F;
    if (!r || c) return 0;
    const y = ((w = r.visualViewport) == null ? void 0 : w.scale) ?? 1, h = E.viewport.height * E.scale.y, b = r.innerHeight, v = (a == null ? void 0 : a.layoutHeight) ?? O;
    let p = b;
    if (v > b + 0.5) {
      const I = typeof r.matchMedia == "function" && r.matchMedia("(pointer: coarse)").matches, m = Math.abs(((F = r.visualViewport) == null ? void 0 : F.offsetTop) ?? 0) > 0.5;
      (I || m) && (p = v);
    }
    return fe(p, h, y);
  }, S = () => r ? N(_(t)) : 0;
  return {
    gap: D,
    observe(E) {
      if (!n || !r) return () => {
      };
      f = S(), o = !0, l = f > g;
      const h = ce(r, n, {
        onChange: () => {
          if (!r) return;
          const v = S(), p = v - f;
          if (p > g) {
            f = v, o = !1, d && r.clearTimeout(d), d = r.setTimeout(() => {
              d = 0, o = !0, l = !0, E();
            }, pe), E();
            return;
          }
          if (p < -g) {
            f = v, o = !0, l = !1, d && (r.clearTimeout(d), d = 0), E();
            return;
          }
          f = v, E();
        },
        ignoreScrollTarget: () => !0
      }), b = (v) => {
        var p, w;
        i && v.target !== n && ((w = (p = v.target) == null ? void 0 : p.contains) != null && w.call(p, (e == null ? void 0 : e.current) ?? null)) && (i = void 0), !d && E();
      };
      return n.addEventListener("scroll", b, !0), () => {
        i = void 0, d && r.clearTimeout(d), d = 0, o = !0, l = !1, n.removeEventListener("scroll", b, !0), h();
      };
    },
    coordinate(E) {
      var I;
      if (!r) return null;
      if (s) {
        const m = n.documentElement.getBoundingClientRect();
        if (!i) {
          const L = Y(E());
          if (!L) return null;
          i = { ...L, x: L.x - m.left, y: L.y - m.top };
        }
        const u = { ...i, x: i.x + m.left, y: i.y + m.top }, x = _(t);
        return { client: u, local: M(u, x.origin, x.scale), viewport: x.viewport };
      }
      let y = Y(E());
      if (!y) return null;
      let h = _(t), b = h.viewport, v = N(h) > g;
      if (!o)
        return {
          client: y,
          local: M(y, h.origin, h.scale),
          viewport: b
        };
      if (!v && !l) {
        const m = (e == null ? void 0 : e.current) ?? null, u = m ? G(m) : null, x = n.scrollingElement ?? n.documentElement ?? n.body;
        a = {
          local: M(y, h.origin, h.scale),
          scroll: u && Number.isFinite(u.scrollTop) ? u.scrollTop : 0,
          rootScroll: x && Number.isFinite(x.scrollTop) ? x.scrollTop : 0,
          container: u,
          layoutHeight: r.innerHeight
        };
      }
      if (l && (l = !1, v && (((I = r.visualViewport) == null ? void 0 : I.scale) ?? 1) <= 1)) {
        const m = (e == null ? void 0 : e.current) ?? null, u = m ? G(m) : null, x = M(y, h.origin, h.scale), L = (a == null ? void 0 : a.local) ?? x, J = a && a.container === u ? a.scroll : u && Number.isFinite(u.scrollTop) ? u.scrollTop : 0, T = n.scrollingElement ?? n.documentElement ?? n.body;
        let B = !1;
        if (u) {
          if (u !== T && typeof u.matches == "function" && u.matches(Q) && T) {
            const H = (a == null ? void 0 : a.rootScroll) ?? 0;
            Math.abs((Number.isFinite(T.scrollTop) ? T.scrollTop : 0) - H) >= 0.5 && (T.scrollTop = H, typeof r.scrollTo == "function" && Math.abs(r.scrollY - H) >= 0.5 && r.scrollTo(r.scrollX, H), B = !0);
          }
          const Z = he({
            baselineScroll: J,
            anchor: { y: L.y, height: L.height },
            viewport: { ...b, y: 0 },
            maxScroll: j(u),
            scaleY: h.scale.y
          }), ee = Number.isFinite(u.scrollTop) ? u.scrollTop : 0;
          Math.abs(Z - ee) >= 0.5 && (u.scrollTop = Z, B = !0), B && (y = Y(E()) ?? y, h = _(t), b = h.viewport, v = N(h) > g);
        }
        a = {
          local: M(y, h.origin, h.scale),
          scroll: u && Number.isFinite(u.scrollTop) ? u.scrollTop : 0,
          rootScroll: T && Number.isFinite(T.scrollTop) ? T.scrollTop : 0,
          container: u,
          layoutHeight: (a == null ? void 0 : a.layoutHeight) ?? O
        };
      }
      const p = M(y, h.origin, h.scale);
      let w = p.x, F = p.y;
      if (v) {
        const m = D;
        if (p.width <= Math.max(0, b.width - m * 2)) {
          const u = b.x + m, x = b.x + b.width - p.width - m;
          w = Math.min(Math.max(w, u), x);
        }
        if (p.height <= Math.max(0, b.height - m * 2)) {
          const u = b.y + b.height - p.height - m;
          F = Math.min(F, u);
        }
      }
      return { client: y, local: { x: w, y: F, width: p.width, height: p.height }, viewport: b };
    }
  };
}
export {
  D as G,
  ue as a,
  ye as b,
  Te as c,
  M as d,
  we as e,
  ae as g,
  fe as k,
  _ as m,
  Ee as n,
  ce as o,
  xe as s,
  q as t,
  ne as v
};
