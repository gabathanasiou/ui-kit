"use client";
const X = "position:absolute;left:0;top:0;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;";
function M(t, e) {
  return Math.abs(t - e) <= 1;
}
function q(t) {
  const { vv: e, innerWidth: r, innerHeight: n, fixedOrigin: i, fixedInsetSize: l } = t;
  if (!e)
    return { x: 0, y: 0, width: r, height: n };
  const o = e.offsetLeft !== 0 || e.offsetTop !== 0;
  return o && M(i.x, -e.offsetLeft) && M(i.y, -e.offsetTop) ? { x: 0, y: 0, width: e.width, height: e.height } : (e.scale > 1 || o) && M(l.width, e.width) && M(l.height, e.height) ? { x: 0, y: 0, width: e.width, height: e.height } : { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height };
}
function N(t) {
  return Number.isFinite(t) && t > 0 ? t : 1;
}
function L(t, e, r) {
  const n = "left" in t ? t.left : t.x, i = "top" in t ? t.top : t.y, l = N(r.x), o = N(r.y);
  return {
    x: (n - e.x) / l,
    y: (i - e.y) / o,
    width: t.width / l,
    height: t.height / o
  };
}
function _(t, e, r, n) {
  const i = t.createElement("div");
  return i.setAttribute("aria-hidden", "true"), i.setAttribute("data-floating-probe", n), i.style.cssText = `${X}${r}`, e.appendChild(i), i;
}
function A(t) {
  return t.getBoundingClientRect();
}
function Q(t) {
  const e = t == null ? void 0 : t.visualViewport;
  return e ? {
    offsetLeft: e.offsetLeft,
    offsetTop: e.offsetTop,
    width: e.width,
    height: e.height,
    scale: e.scale
  } : null;
}
function R(t) {
  const e = t.ownerDocument, r = (e == null ? void 0 : e.defaultView) ?? null, n = {
    x: 0,
    y: 0,
    width: (r == null ? void 0 : r.innerWidth) ?? 0,
    height: (r == null ? void 0 : r.innerHeight) ?? 0
  }, i = (e == null ? void 0 : e.body) ?? (e == null ? void 0 : e.documentElement) ?? null;
  if (!e || !i)
    return { layer: t, origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, viewport: n };
  const l = [];
  try {
    const o = _(
      e,
      i,
      "position:fixed;left:0;top:0;width:0;height:0;",
      "fixed-origin"
    );
    l.push(o);
    const s = _(
      e,
      i,
      "position:fixed;left:0;top:0;right:0;bottom:0;width:auto;height:auto;",
      "fixed-inset"
    );
    l.push(s);
    let a = { x: 0, y: 0 }, c = { x: 1, y: 1 };
    if (t.isConnected) {
      const m = _(
        e,
        t,
        "position:absolute;left:0;top:0;width:100px;height:100px;",
        "layer-scale"
      );
      l.push(m);
      const f = A(m);
      a = { x: f.left, y: f.top }, c = {
        x: N(f.width / 100),
        y: N(f.height / 100)
      };
    }
    const d = A(o), g = A(s), p = q({
      vv: Q(r),
      innerWidth: (r == null ? void 0 : r.innerWidth) ?? 0,
      innerHeight: (r == null ? void 0 : r.innerHeight) ?? 0,
      fixedOrigin: { x: d.left, y: d.top },
      fixedInsetSize: { width: g.width, height: g.height }
    }), b = L(
      { left: p.x, top: p.y, width: p.width, height: p.height },
      a,
      c
    );
    return { layer: t, origin: a, scale: c, viewport: b };
  } catch {
    return { layer: t, origin: { x: 0, y: 0 }, scale: { x: 1, y: 1 }, viewport: n };
  } finally {
    for (const o of l)
      o.parentNode && o.parentNode.removeChild(o);
  }
}
const C = 120, Y = [120, 350, 650];
function de(t, e, r) {
  const n = t.document, i = t.MutationObserver ?? (typeof MutationObserver < "u" ? MutationObserver : void 0);
  let l = null, o = [], s = !1;
  if (i)
    try {
      l = new i(() => {
        s || r();
      });
    } catch {
      l = null;
    }
  const a = () => {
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
      if (a(), o = g, !g.length) return !0;
      if (l)
        for (const p of g)
          l.observe(p, {
            attributes: !0,
            attributeFilter: ["style", "class", "hidden", "inert"]
          });
      return !0;
    },
    stop() {
      s = !0, a(), o = [], l = null;
    }
  };
}
const F = /* @__PURE__ */ new WeakMap(), I = (t) => t.hidden === !0 || t.visibilityState === "hidden";
function B(t, e) {
  for (const r of e.timers)
    r.subscribers.delete(e), r.subscribers.size === 0 && (t.win.clearTimeout(r.timerId), t.timers.get(r.key) === r && t.timers.delete(r.key));
  e.timers.clear();
}
function j(t, e, r) {
  B(t, e), !(e.stopped || I(t.doc)) && e.settleDelays.forEach((n, i) => {
    const o = `${r + n}:${i}`;
    let s = t.timers.get(o);
    if (!s) {
      s = { key: o, timerId: 0, subscribers: /* @__PURE__ */ new Set() };
      const a = s;
      a.timerId = t.win.setTimeout(() => {
        t.timers.get(a.key) === a && t.timers.delete(a.key);
        const c = Array.from(a.subscribers);
        a.subscribers.clear();
        for (const d of c) d.timers.delete(a);
        for (const d of c)
          !d.stopped && !I(t.doc) && d.onChange();
      }, n), t.timers.set(o, s);
    }
    s.subscribers.add(e), e.timers.add(s);
  });
}
function G(t, e, r) {
  if (!e.stopped) {
    if (I(t.doc)) {
      B(t, e);
      return;
    }
    !e.stopped && !I(t.doc) && e.onChange(), j(t, e, r);
  }
}
function J(t, e, r) {
  const n = F.get(t);
  !n || n.get(e) !== r || (n.delete(e), n.size === 0 && F.delete(t));
}
function ee(t, e) {
  const r = t.visualViewport ?? null, n = {
    win: t,
    doc: e,
    subscribers: /* @__PURE__ */ new Set(),
    timers: /* @__PURE__ */ new Map(),
    teardown: () => {
    }
  }, i = () => {
    if (n.subscribers.size === 0) return;
    const o = Date.now();
    for (const s of Array.from(n.subscribers)) G(n, s, o);
  }, l = (o) => {
    var a;
    if (n.subscribers.size === 0) return;
    const s = Date.now();
    for (const c of Array.from(n.subscribers))
      (a = c.ignoreScrollTarget) != null && a.call(c, o.target) || G(n, c, s);
  };
  return r == null || r.addEventListener("resize", i, { passive: !0 }), r == null || r.addEventListener("scroll", i, { passive: !0 }), t.addEventListener("resize", i, { passive: !0 }), t.addEventListener("orientationchange", i, { passive: !0 }), t.addEventListener("pageshow", i, { passive: !0 }), e.addEventListener("scroll", l, { capture: !0, passive: !0 }), e.addEventListener("focusin", i, { capture: !0, passive: !0 }), e.addEventListener("focusout", i, { capture: !0, passive: !0 }), e.addEventListener("compositionstart", i, { capture: !0, passive: !0 }), e.addEventListener("compositionend", i, { capture: !0, passive: !0 }), e.addEventListener("visibilitychange", i), n.teardown = () => {
    for (const o of n.timers.values()) t.clearTimeout(o.timerId);
    n.timers.clear();
    for (const o of n.subscribers)
      o.stopped = !0, o.timers.clear();
    n.subscribers.clear(), r == null || r.removeEventListener("resize", i), r == null || r.removeEventListener("scroll", i), t.removeEventListener("resize", i), t.removeEventListener("orientationchange", i), t.removeEventListener("pageshow", i), e.removeEventListener("scroll", l, !0), e.removeEventListener("focusin", i, !0), e.removeEventListener("focusout", i, !0), e.removeEventListener("compositionstart", i, !0), e.removeEventListener("compositionend", i, !0), e.removeEventListener("visibilitychange", i);
  }, n;
}
function te(t, e) {
  let r = F.get(t);
  r || (r = /* @__PURE__ */ new Map(), F.set(t, r));
  let n = r.get(e);
  return n || (n = ee(t, e), r.set(e, n)), n;
}
function re(t, e, r) {
  const { onChange: n, ignoreScrollTarget: i, settleMs: l = C } = r, o = l === C ? Y : [l, ...Y.slice(1)], s = {
    onChange: n,
    ignoreScrollTarget: i,
    settleDelays: o,
    stopped: !1,
    timers: /* @__PURE__ */ new Set()
  }, a = te(t, e);
  a.subscribers.add(s);
  let c = !1;
  return () => {
    c || (c = !0, s.stopped = !0, B(a, s), a.subscribers.delete(s), a.subscribers.size === 0 && (a.teardown(), J(t, e, a)));
  };
}
const H = 12;
function ne(t, e = H) {
  const r = t.y + e, n = t.y + t.height - e;
  return !Number.isFinite(r) || !Number.isFinite(n) || n <= r ? null : { top: r, bottom: n };
}
function ie(t, e) {
  const r = t.y + t.height - e.bottom;
  return r > 0 ? r : 0;
}
function oe(t, e, r = 1) {
  if (!Number.isFinite(t) || !Number.isFinite(e)) return 0;
  const n = Number.isFinite(r) && r > 1 ? r : 1;
  return Math.max(0, t / n - e);
}
function se(t, e = 1) {
  if (!Number.isFinite(t) || t <= 0) return 0;
  const r = Number.isFinite(e) && e > 0 ? e : 1;
  return t * r;
}
function le(t) {
  const { baselineScroll: e, anchor: r, viewport: n, maxScroll: i } = t, l = Number.isFinite(e) ? Math.max(0, e) : 0, o = Number.isFinite(i) ? Math.max(0, i) : 0, s = ne(
    { y: 0, width: n.width, height: n.height },
    t.margin ?? H
  ), a = s ? ie(r, s) : 0, c = l + se(a, t.scaleY ?? 1);
  return Math.min(o, Math.max(0, c));
}
const V = '[role="dialog"], [aria-modal="true"], [data-modal-stack], dialog[open]', $ = "[data-keyboard-viewport-page]", ce = 120;
function W(t) {
  if (!t) return null;
  const { x: e, y: r, width: n, height: i } = t;
  return ![e, r, n, i].every(Number.isFinite) || n <= 0 || i <= 0 ? null : { x: e, y: r, width: n, height: i };
}
function ae(t, e) {
  const r = e.getComputedStyle(t).overflowY;
  return (r === "auto" || r === "scroll") && t.scrollHeight > t.clientHeight + 1;
}
function ue(t, e) {
  const r = Math.max(0, t.scrollHeight - t.clientHeight), n = Number.isFinite(t.scrollTop) ? t.scrollTop : 0, i = Math.min(r, Math.max(0, n + e));
  return Math.abs(i - n) < 0.5 ? !1 : (t.scrollTop = i, !0);
}
function k(t) {
  var s, a, c;
  const e = t.ownerDocument, r = (e == null ? void 0 : e.defaultView) ?? null;
  if (!e || !r) return null;
  let n = t.parentElement, i = null, l = null, o = !1;
  for (; n && n !== e.body && n !== e.documentElement; ) {
    const d = typeof n.matches == "function" ? (g) => n.matches(g) : () => !1;
    if (l === null && d($) && (l = n), i === null && ae(n, r) && (i = n), d(V)) {
      o = !0;
      break;
    }
    n = n.parentElement;
  }
  return i !== null ? i : l !== null ? l : o || typeof t.closest == "function" && t.closest(V) || (a = (s = e.body) == null ? void 0 : s.hasAttribute) != null && a.call(s, "data-scroll-locked") || (c = e.querySelector) != null && c.call(e, V) ? null : e.scrollingElement ?? e.documentElement ?? e.body;
}
function Z(t) {
  return Math.max(0, t.scrollHeight - t.clientHeight);
}
function pe(t, e) {
  if (!Number.isFinite(e) || e < 0.5) return !1;
  const r = k(t);
  return !r || Z(r) <= 0.5 ? !1 : ue(r, e);
}
function me(t, e) {
  const r = t.ownerDocument, n = (r == null ? void 0 : r.defaultView) ?? null;
  let i = !0, l = !1, o = 0, s = 0;
  const a = 1;
  let c = null;
  const d = (n == null ? void 0 : n.innerHeight) ?? 0, g = (b) => {
    var T, S;
    if (!n) return 0;
    const m = ((T = n.visualViewport) == null ? void 0 : T.scale) ?? 1, f = b.viewport.height * b.scale.y, h = n.innerHeight, E = (c == null ? void 0 : c.layoutHeight) ?? d;
    let y = h;
    if (E > h + 0.5) {
      const v = typeof n.matchMedia == "function" && n.matchMedia("(pointer: coarse)").matches, u = Math.abs(((S = n.visualViewport) == null ? void 0 : S.offsetTop) ?? 0) > 0.5;
      (v || u) && (y = E);
    }
    return oe(y, f, m);
  }, p = () => n ? g(R(t)) : 0;
  return {
    gap: H,
    observe(b) {
      if (!r || !n) return () => {
      };
      o = p(), i = !0, l = o > a;
      const f = re(n, r, {
        onChange: () => {
          if (!n) return;
          const E = p(), y = E - o;
          if (y > a) {
            o = E, i = !1, s && n.clearTimeout(s), s = n.setTimeout(() => {
              s = 0, i = !0, l = !0, b();
            }, ce), b();
            return;
          }
          if (y < -a) {
            o = E, i = !0, l = !1, s && (n.clearTimeout(s), s = 0), b();
            return;
          }
          o = E, b();
        },
        ignoreScrollTarget: () => !0
      }), h = () => {
        s || b();
      };
      return r.addEventListener("scroll", h, !0), () => {
        s && n.clearTimeout(s), s = 0, i = !0, l = !1, r.removeEventListener("scroll", h, !0), f();
      };
    },
    coordinate(b) {
      if (!n) return null;
      let m = W(b());
      if (!m) return null;
      let f = R(t), h = f.viewport, E = g(f) > a;
      if (!i)
        return {
          client: m,
          local: L(m, f.origin, f.scale),
          viewport: h
        };
      if (!E && !l) {
        const v = (e == null ? void 0 : e.current) ?? null, u = v ? k(v) : null, w = r.scrollingElement ?? r.documentElement ?? r.body;
        c = {
          local: L(m, f.origin, f.scale),
          scroll: u && Number.isFinite(u.scrollTop) ? u.scrollTop : 0,
          rootScroll: w && Number.isFinite(w.scrollTop) ? w.scrollTop : 0,
          container: u,
          layoutHeight: n.innerHeight
        };
      }
      if (l && (l = !1, E)) {
        const v = (e == null ? void 0 : e.current) ?? null, u = v ? k(v) : null, w = L(m, f.origin, f.scale), D = (c == null ? void 0 : c.local) ?? w, K = c && c.container === u ? c.scroll : u && Number.isFinite(u.scrollTop) ? u.scrollTop : 0, x = r.scrollingElement ?? r.documentElement ?? r.body;
        let P = !1;
        if (u) {
          if (u !== x && typeof u.matches == "function" && u.matches($) && x) {
            const O = (c == null ? void 0 : c.rootScroll) ?? 0;
            Math.abs((Number.isFinite(x.scrollTop) ? x.scrollTop : 0) - O) >= 0.5 && (x.scrollTop = O, typeof n.scrollTo == "function" && Math.abs(n.scrollY - O) >= 0.5 && n.scrollTo(0, O), P = !0);
          }
          const z = le({
            baselineScroll: K,
            anchor: { y: D.y, height: D.height },
            viewport: { width: h.width, height: h.height },
            maxScroll: Z(u),
            scaleY: f.scale.y
          }), U = Number.isFinite(u.scrollTop) ? u.scrollTop : 0;
          Math.abs(z - U) >= 0.5 && (u.scrollTop = z, P = !0), P && (m = W(b()) ?? m, f = R(t), h = f.viewport, E = g(f) > a);
        }
        c = {
          local: L(m, f.origin, f.scale),
          scroll: u && Number.isFinite(u.scrollTop) ? u.scrollTop : 0,
          rootScroll: x && Number.isFinite(x.scrollTop) ? x.scrollTop : 0,
          container: u,
          layoutHeight: (c == null ? void 0 : c.layoutHeight) ?? d
        };
      }
      const y = L(m, f.origin, f.scale);
      let T = y.x, S = y.y;
      if (E) {
        const v = H;
        if (y.width <= Math.max(0, h.width - v * 2)) {
          const u = h.x + v, w = h.x + h.width - y.width - v;
          T = Math.min(Math.max(T, u), w);
        }
        if (y.height <= Math.max(0, h.height - v * 2)) {
          const u = h.y + h.height - y.height - v;
          S = Math.min(S, u);
        }
      }
      return { client: m, local: { x: T, y: S, width: y.width, height: y.height }, viewport: h };
    }
  };
}
export {
  H as G,
  ie as a,
  de as b,
  me as c,
  L as d,
  ne as g,
  oe as k,
  R as m,
  re as o,
  pe as s,
  q as v
};
