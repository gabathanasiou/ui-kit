"use client";
const $ = "position:absolute;left:0;top:0;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;";
function T(t, e) {
  return Math.abs(t - e) <= 1;
}
function Z(t) {
  const { vv: e, innerWidth: i, innerHeight: n, fixedOrigin: r, fixedInsetSize: l } = t;
  if (!e)
    return { x: 0, y: 0, width: i, height: n };
  const o = e.offsetLeft !== 0 || e.offsetTop !== 0;
  return o && T(r.x, -e.offsetLeft) && T(r.y, -e.offsetTop) ? { x: 0, y: 0, width: e.width, height: e.height } : (e.scale > 1 || o) && T(l.width, e.width) && T(l.height, e.height) ? { x: 0, y: 0, width: e.width, height: e.height } : { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height };
}
function S(t) {
  return Number.isFinite(t) && t > 0 ? t : 1;
}
function L(t, e, i) {
  const n = "left" in t ? t.left : t.x, r = "top" in t ? t.top : t.y, l = S(i.x), o = S(i.y);
  return {
    x: (n - e.x) / l,
    y: (r - e.y) / o,
    width: t.width / l,
    height: t.height / o
  };
}
function H(t, e, i, n) {
  const r = t.createElement("div");
  return r.setAttribute("aria-hidden", "true"), r.setAttribute("data-floating-probe", n), r.style.cssText = `${$}${i}`, e.appendChild(r), r;
}
function F(t) {
  return t.getBoundingClientRect();
}
function K(t) {
  const e = t == null ? void 0 : t.visualViewport;
  return e ? {
    offsetLeft: e.offsetLeft,
    offsetTop: e.offsetTop,
    width: e.width,
    height: e.height,
    scale: e.scale
  } : null;
}
function P(t) {
  const e = t.ownerDocument, i = (e == null ? void 0 : e.defaultView) ?? null, n = {
    x: 0,
    y: 0,
    width: (i == null ? void 0 : i.innerWidth) ?? 0,
    height: (i == null ? void 0 : i.innerHeight) ?? 0
  }, r = (e == null ? void 0 : e.body) ?? (e == null ? void 0 : e.documentElement) ?? null;
  if (!e || !r)
    return { layer: t, origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, viewport: n };
  const l = [];
  try {
    const o = H(
      e,
      r,
      "position:fixed;left:0;top:0;width:0;height:0;",
      "fixed-origin"
    );
    l.push(o);
    const s = H(
      e,
      r,
      "position:fixed;left:0;top:0;right:0;bottom:0;width:auto;height:auto;",
      "fixed-inset"
    );
    l.push(s);
    let c = { x: 0, y: 0 }, a = { x: 1, y: 1 };
    if (t.isConnected) {
      const m = H(
        e,
        t,
        "position:absolute;left:0;top:0;width:100px;height:100px;",
        "layer-scale"
      );
      l.push(m);
      const u = F(m);
      c = { x: u.left, y: u.top }, a = {
        x: S(u.width / 100),
        y: S(u.height / 100)
      };
    }
    const d = F(o), g = F(s), p = Z({
      vv: K(i),
      innerWidth: (i == null ? void 0 : i.innerWidth) ?? 0,
      innerHeight: (i == null ? void 0 : i.innerHeight) ?? 0,
      fixedOrigin: { x: d.left, y: d.top },
      fixedInsetSize: { width: g.width, height: g.height }
    }), b = L(
      { left: p.x, top: p.y, width: p.width, height: p.height },
      c,
      a
    );
    return { layer: t, origin: c, scale: a, viewport: b };
  } catch {
    return { layer: t, origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, viewport: n };
  } finally {
    for (const o of l)
      o.parentNode && o.parentNode.removeChild(o);
  }
}
const B = 120, D = [120, 350, 650];
function ae(t, e, i) {
  const n = t.document, r = t.MutationObserver ?? (typeof MutationObserver < "u" ? MutationObserver : void 0);
  let l = null, o = [], s = !1;
  if (r)
    try {
      l = new r(() => {
        s || i();
      });
    } catch {
      l = null;
    }
  const c = () => {
    l == null || l.disconnect();
  };
  return {
    sync: () => {
      if (s) return !1;
      const d = e(), g = [];
      if (d && d.isConnected) {
        let p = d;
        for (; p && (g.push(p), p !== n.documentElement); )
          p = p.parentElement;
      }
      if (g.length === o.length && g.every((p, b) => p === o[b]))
        return !1;
      if (c(), o = g, !g.length) return !0;
      if (l)
        for (const p of g)
          l.observe(p, {
            attributes: !0,
            attributeFilter: ["style", "class", "hidden", "inert"]
          });
      return !0;
    },
    stop() {
      s = !0, c(), o = [], l = null;
    }
  };
}
const O = /* @__PURE__ */ new WeakMap(), M = (t) => t.hidden === !0 || t.visibilityState === "hidden";
function R(t, e) {
  for (const i of e.timers)
    i.subscribers.delete(e), i.subscribers.size === 0 && (t.win.clearTimeout(i.timerId), t.timers.get(i.key) === i && t.timers.delete(i.key));
  e.timers.clear();
}
function U(t, e, i) {
  R(t, e), !(e.stopped || M(t.doc)) && e.settleDelays.forEach((n, r) => {
    const o = `${i + n}:${r}`;
    let s = t.timers.get(o);
    if (!s) {
      s = { key: o, timerId: 0, subscribers: /* @__PURE__ */ new Set() };
      const c = s;
      c.timerId = t.win.setTimeout(() => {
        t.timers.get(c.key) === c && t.timers.delete(c.key);
        const a = Array.from(c.subscribers);
        c.subscribers.clear();
        for (const d of a) d.timers.delete(c);
        for (const d of a)
          !d.stopped && !M(t.doc) && d.onChange();
      }, n), t.timers.set(o, s);
    }
    s.subscribers.add(e), e.timers.add(s);
  });
}
function z(t, e, i) {
  if (!e.stopped) {
    if (M(t.doc)) {
      R(t, e);
      return;
    }
    !e.stopped && !M(t.doc) && e.onChange(), U(t, e, i);
  }
}
function X(t, e, i) {
  const n = O.get(t);
  !n || n.get(e) !== i || (n.delete(e), n.size === 0 && O.delete(t));
}
function q(t, e) {
  const i = t.visualViewport ?? null, n = {
    win: t,
    doc: e,
    subscribers: /* @__PURE__ */ new Set(),
    timers: /* @__PURE__ */ new Map(),
    teardown: () => {
    }
  }, r = () => {
    if (n.subscribers.size === 0) return;
    const o = Date.now();
    for (const s of Array.from(n.subscribers)) z(n, s, o);
  }, l = (o) => {
    var c;
    if (n.subscribers.size === 0) return;
    const s = Date.now();
    for (const a of Array.from(n.subscribers))
      (c = a.ignoreScrollTarget) != null && c.call(a, o.target) || z(n, a, s);
  };
  return i == null || i.addEventListener("resize", r, { passive: !0 }), i == null || i.addEventListener("scroll", r, { passive: !0 }), t.addEventListener("resize", r, { passive: !0 }), t.addEventListener("orientationchange", r, { passive: !0 }), t.addEventListener("pageshow", r, { passive: !0 }), e.addEventListener("scroll", l, { capture: !0, passive: !0 }), e.addEventListener("focusin", r, { capture: !0, passive: !0 }), e.addEventListener("focusout", r, { capture: !0, passive: !0 }), e.addEventListener("compositionstart", r, { capture: !0, passive: !0 }), e.addEventListener("compositionend", r, { capture: !0, passive: !0 }), e.addEventListener("visibilitychange", r), n.teardown = () => {
    for (const o of n.timers.values()) t.clearTimeout(o.timerId);
    n.timers.clear();
    for (const o of n.subscribers)
      o.stopped = !0, o.timers.clear();
    n.subscribers.clear(), i == null || i.removeEventListener("resize", r), i == null || i.removeEventListener("scroll", r), t.removeEventListener("resize", r), t.removeEventListener("orientationchange", r), t.removeEventListener("pageshow", r), e.removeEventListener("scroll", l, !0), e.removeEventListener("focusin", r, !0), e.removeEventListener("focusout", r, !0), e.removeEventListener("compositionstart", r, !0), e.removeEventListener("compositionend", r, !0), e.removeEventListener("visibilitychange", r);
  }, n;
}
function Q(t, e) {
  let i = O.get(t);
  i || (i = /* @__PURE__ */ new Map(), O.set(t, i));
  let n = i.get(e);
  return n || (n = q(t, e), i.set(e, n)), n;
}
function j(t, e, i) {
  const { onChange: n, ignoreScrollTarget: r, settleMs: l = B } = i, o = l === B ? D : [l, ...D.slice(1)], s = {
    onChange: n,
    ignoreScrollTarget: r,
    settleDelays: o,
    stopped: !1,
    timers: /* @__PURE__ */ new Set()
  }, c = Q(t, e);
  c.subscribers.add(s);
  let a = !1;
  return () => {
    a || (a = !0, s.stopped = !0, R(c, s), c.subscribers.delete(s), c.subscribers.size === 0 && (c.teardown(), X(t, e, c)));
  };
}
const N = 12;
function J(t, e = N) {
  const i = t.y + e, n = t.y + t.height - e;
  return !Number.isFinite(i) || !Number.isFinite(n) || n <= i ? null : { top: i, bottom: n };
}
function ee(t, e) {
  const i = t.y + t.height - e.bottom;
  return i > 0 ? i : 0;
}
function te(t, e, i = 1) {
  if (!Number.isFinite(t) || !Number.isFinite(e)) return 0;
  const n = Number.isFinite(i) && i > 1 ? i : 1;
  return Math.max(0, t / n - e);
}
function ie(t, e = 1) {
  if (!Number.isFinite(t) || t <= 0) return 0;
  const i = Number.isFinite(e) && e > 0 ? e : 1;
  return t * i;
}
function ne(t) {
  const { baselineScroll: e, anchor: i, viewport: n, maxScroll: r } = t, l = Number.isFinite(e) ? Math.max(0, e) : 0, o = Number.isFinite(r) ? Math.max(0, r) : 0, s = J(
    { y: 0, width: n.width, height: n.height },
    t.margin ?? N
  ), c = s ? ee(i, s) : 0, a = l + ie(c, t.scaleY ?? 1);
  return Math.min(o, Math.max(0, a));
}
const _ = '[role="dialog"], [aria-modal="true"], [data-modal-stack], dialog[open]', re = "[data-keyboard-viewport-page]", oe = 120;
function C(t) {
  if (!t) return null;
  const { x: e, y: i, width: n, height: r } = t;
  return ![e, i, n, r].every(Number.isFinite) || n <= 0 || r <= 0 ? null : { x: e, y: i, width: n, height: r };
}
function se(t, e) {
  const i = e.getComputedStyle(t).overflowY;
  return (i === "auto" || i === "scroll") && t.scrollHeight > t.clientHeight + 1;
}
function le(t, e) {
  const i = Math.max(0, t.scrollHeight - t.clientHeight), n = Number.isFinite(t.scrollTop) ? t.scrollTop : 0, r = Math.min(i, Math.max(0, n + e));
  return Math.abs(r - n) < 0.5 ? !1 : (t.scrollTop = r, !0);
}
function A(t) {
  var s, c, a;
  const e = t.ownerDocument, i = (e == null ? void 0 : e.defaultView) ?? null;
  if (!e || !i) return null;
  let n = t.parentElement, r = null, l = null, o = !1;
  for (; n && n !== e.body && n !== e.documentElement; ) {
    const d = typeof n.matches == "function" ? (g) => n.matches(g) : () => !1;
    if (l === null && d(re) && (l = n), r === null && se(n, i) && (r = n), d(_)) {
      o = !0;
      break;
    }
    n = n.parentElement;
  }
  return r !== null ? r : l !== null ? l : o || typeof t.closest == "function" && t.closest(_) || (c = (s = e.body) == null ? void 0 : s.hasAttribute) != null && c.call(s, "data-scroll-locked") || (a = e.querySelector) != null && a.call(e, _) ? null : e.scrollingElement ?? e.documentElement ?? e.body;
}
function Y(t) {
  return Math.max(0, t.scrollHeight - t.clientHeight);
}
function ue(t, e) {
  if (!Number.isFinite(e) || e < 0.5) return !1;
  const i = A(t);
  return !i || Y(i) <= 0.5 ? !1 : le(i, e);
}
function fe(t, e) {
  const i = t.ownerDocument, n = (i == null ? void 0 : i.defaultView) ?? null;
  let r = !0, l = !1, o = 0, s = 0;
  const c = 1;
  let a = null;
  const d = (n == null ? void 0 : n.innerHeight) ?? 0, g = (b) => {
    var x, w;
    if (!n) return 0;
    const m = ((x = n.visualViewport) == null ? void 0 : x.scale) ?? 1, u = b.viewport.height * b.scale.y, h = n.innerHeight, E = (a == null ? void 0 : a.layoutHeight) ?? d;
    let v = h;
    if (E > h + 0.5) {
      const y = typeof n.matchMedia == "function" && n.matchMedia("(pointer: coarse)").matches, f = Math.abs(((w = n.visualViewport) == null ? void 0 : w.offsetTop) ?? 0) > 0.5;
      (y || f) && (v = E);
    }
    return te(v, u, m);
  }, p = () => n ? g(P(t)) : 0;
  return {
    gap: N,
    observe(b) {
      if (!i || !n) return () => {
      };
      o = p(), r = !0, l = o > c;
      const u = j(n, i, {
        onChange: () => {
          if (!n) return;
          const E = p(), v = E - o;
          if (v > c) {
            o = E, r = !1, s && n.clearTimeout(s), s = n.setTimeout(() => {
              s = 0, r = !0, l = !0, b();
            }, oe), b();
            return;
          }
          if (v < -c) {
            o = E, r = !0, l = !1, s && (n.clearTimeout(s), s = 0), b();
            return;
          }
          o = E, b();
        },
        ignoreScrollTarget: () => !0
      }), h = () => {
        s || b();
      };
      return i.addEventListener("scroll", h, !0), () => {
        s && n.clearTimeout(s), s = 0, r = !0, l = !1, i.removeEventListener("scroll", h, !0), u();
      };
    },
    coordinate(b) {
      if (!n) return null;
      let m = C(b());
      if (!m) return null;
      let u = P(t), h = u.viewport, E = g(u) > c;
      if (!r)
        return {
          client: m,
          local: L(m, u.origin, u.scale),
          viewport: h
        };
      if (!E && !l) {
        const y = (e == null ? void 0 : e.current) ?? null, f = y ? A(y) : null;
        a = {
          local: L(m, u.origin, u.scale),
          scroll: f && Number.isFinite(f.scrollTop) ? f.scrollTop : 0,
          container: f,
          layoutHeight: n.innerHeight
        };
      }
      if (l && (l = !1, E)) {
        const y = (e == null ? void 0 : e.current) ?? null, f = y ? A(y) : null, I = L(m, u.origin, u.scale), V = (a == null ? void 0 : a.local) ?? I, G = a && a.container === f ? a.scroll : f && Number.isFinite(f.scrollTop) ? f.scrollTop : 0;
        if (f) {
          const k = ne({
            baselineScroll: G,
            anchor: { y: V.y, height: V.height },
            viewport: { width: h.width, height: h.height },
            maxScroll: Y(f),
            scaleY: u.scale.y
          }), W = Number.isFinite(f.scrollTop) ? f.scrollTop : 0;
          Math.abs(k - W) >= 0.5 && (f.scrollTop = k, m = C(b()) ?? m, u = P(t), h = u.viewport, E = g(u) > c);
        }
        a = {
          local: L(m, u.origin, u.scale),
          scroll: f && Number.isFinite(f.scrollTop) ? f.scrollTop : 0,
          container: f,
          layoutHeight: (a == null ? void 0 : a.layoutHeight) ?? d
        };
      }
      const v = L(m, u.origin, u.scale);
      let x = v.x, w = v.y;
      if (E) {
        const y = N;
        if (v.width <= Math.max(0, h.width - y * 2)) {
          const f = h.x + y, I = h.x + h.width - v.width - y;
          x = Math.min(Math.max(x, f), I);
        }
        if (v.height <= Math.max(0, h.height - y * 2)) {
          const f = h.y + h.height - v.height - y;
          w = Math.min(w, f);
        }
      }
      return { client: m, local: { x, y: w, width: v.width, height: v.height }, viewport: h };
    }
  };
}
export {
  N as G,
  ee as a,
  ae as b,
  fe as c,
  L as d,
  J as g,
  te as k,
  P as m,
  j as o,
  ue as s,
  Z as v
};
