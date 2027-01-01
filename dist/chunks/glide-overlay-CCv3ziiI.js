"use client";
const q = "position:absolute;left:0;top:0;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;";
function N(t, e) {
  return Math.abs(t - e) <= 1;
}
function Q(t) {
  const { vv: e, innerWidth: r, innerHeight: n, fixedOrigin: i, fixedInsetSize: l } = t;
  if (!e)
    return { x: 0, y: 0, width: r, height: n };
  const o = e.offsetLeft !== 0 || e.offsetTop !== 0;
  return o && N(i.x, -e.offsetLeft) && N(i.y, -e.offsetTop) ? { x: 0, y: 0, width: e.width, height: e.height } : (e.scale > 1 || o) && N(l.width, e.width) && N(l.height, e.height) ? { x: 0, y: 0, width: e.width, height: e.height } : { x: e.offsetLeft, y: e.offsetTop, width: e.width, height: e.height };
}
function F(t) {
  return Number.isFinite(t) && t > 0 ? t : 1;
}
function L(t, e, r) {
  const n = "left" in t ? t.left : t.x, i = "top" in t ? t.top : t.y, l = F(r.x), o = F(r.y);
  return {
    x: (n - e.x) / l,
    y: (i - e.y) / o,
    width: t.width / l,
    height: t.height / o
  };
}
function A(t, e, r, n) {
  const i = t.createElement("div");
  return i.setAttribute("aria-hidden", "true"), i.setAttribute("data-floating-probe", n), i.style.cssText = `${q}${r}`, e.appendChild(i), i;
}
function V(t) {
  return t.getBoundingClientRect();
}
function j(t) {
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
    const o = A(
      e,
      i,
      "position:fixed;left:0;top:0;width:0;height:0;",
      "fixed-origin"
    );
    l.push(o);
    const s = A(
      e,
      i,
      "position:fixed;left:0;top:0;right:0;bottom:0;width:auto;height:auto;",
      "fixed-inset"
    );
    l.push(s);
    let a = { x: 0, y: 0 }, c = { x: 1, y: 1 };
    if (t.isConnected) {
      const m = A(
        e,
        t,
        "position:absolute;left:0;top:0;width:100px;height:100px;",
        "layer-scale"
      );
      l.push(m);
      const u = V(m);
      a = { x: u.left, y: u.top }, c = {
        x: F(u.width / 100),
        y: F(u.height / 100)
      };
    }
    const h = V(o), g = V(s), p = Q({
      vv: j(r),
      innerWidth: (r == null ? void 0 : r.innerWidth) ?? 0,
      innerHeight: (r == null ? void 0 : r.innerHeight) ?? 0,
      fixedOrigin: { x: h.left, y: h.top },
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
const Y = 120, G = [120, 350, 650];
function pe(t, e, r) {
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
      const h = e(), g = [];
      if (h && h.isConnected) {
        let p = h;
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
const I = /* @__PURE__ */ new WeakMap(), H = (t) => t.hidden === !0 || t.visibilityState === "hidden";
function D(t, e) {
  for (const r of e.timers)
    r.subscribers.delete(e), r.subscribers.size === 0 && (t.win.clearTimeout(r.timerId), t.timers.get(r.key) === r && t.timers.delete(r.key));
  e.timers.clear();
}
function J(t, e, r) {
  D(t, e), !(e.stopped || H(t.doc)) && e.settleDelays.forEach((n, i) => {
    const o = `${r + n}:${i}`;
    let s = t.timers.get(o);
    if (!s) {
      s = { key: o, timerId: 0, subscribers: /* @__PURE__ */ new Set() };
      const a = s;
      a.timerId = t.win.setTimeout(() => {
        t.timers.get(a.key) === a && t.timers.delete(a.key);
        const c = Array.from(a.subscribers);
        a.subscribers.clear();
        for (const h of c) h.timers.delete(a);
        for (const h of c)
          !h.stopped && !H(t.doc) && h.onChange();
      }, n), t.timers.set(o, s);
    }
    s.subscribers.add(e), e.timers.add(s);
  });
}
function W(t, e, r) {
  if (!e.stopped) {
    if (H(t.doc)) {
      D(t, e);
      return;
    }
    !e.stopped && !H(t.doc) && e.onChange(), J(t, e, r);
  }
}
function ee(t, e, r) {
  const n = I.get(t);
  !n || n.get(e) !== r || (n.delete(e), n.size === 0 && I.delete(t));
}
function te(t, e) {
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
    for (const s of Array.from(n.subscribers)) W(n, s, o);
  }, l = (o) => {
    var a;
    if (n.subscribers.size === 0) return;
    const s = Date.now();
    for (const c of Array.from(n.subscribers))
      (a = c.ignoreScrollTarget) != null && a.call(c, o.target) || W(n, c, s);
  };
  return r == null || r.addEventListener("resize", i, { passive: !0 }), r == null || r.addEventListener("scroll", i, { passive: !0 }), t.addEventListener("resize", i, { passive: !0 }), t.addEventListener("orientationchange", i, { passive: !0 }), t.addEventListener("pageshow", i, { passive: !0 }), e.addEventListener("scroll", l, { capture: !0, passive: !0 }), e.addEventListener("focusin", i, { capture: !0, passive: !0 }), e.addEventListener("focusout", i, { capture: !0, passive: !0 }), e.addEventListener("compositionstart", i, { capture: !0, passive: !0 }), e.addEventListener("compositionend", i, { capture: !0, passive: !0 }), e.addEventListener("visibilitychange", i), n.teardown = () => {
    for (const o of n.timers.values()) t.clearTimeout(o.timerId);
    n.timers.clear();
    for (const o of n.subscribers)
      o.stopped = !0, o.timers.clear();
    n.subscribers.clear(), r == null || r.removeEventListener("resize", i), r == null || r.removeEventListener("scroll", i), t.removeEventListener("resize", i), t.removeEventListener("orientationchange", i), t.removeEventListener("pageshow", i), e.removeEventListener("scroll", l, !0), e.removeEventListener("focusin", i, !0), e.removeEventListener("focusout", i, !0), e.removeEventListener("compositionstart", i, !0), e.removeEventListener("compositionend", i, !0), e.removeEventListener("visibilitychange", i);
  }, n;
}
function re(t, e) {
  let r = I.get(t);
  r || (r = /* @__PURE__ */ new Map(), I.set(t, r));
  let n = r.get(e);
  return n || (n = te(t, e), r.set(e, n)), n;
}
function ne(t, e, r) {
  const { onChange: n, ignoreScrollTarget: i, settleMs: l = Y } = r, o = l === Y ? G : [l, ...G.slice(1)], s = {
    onChange: n,
    ignoreScrollTarget: i,
    settleDelays: o,
    stopped: !1,
    timers: /* @__PURE__ */ new Set()
  }, a = re(t, e);
  a.subscribers.add(s);
  let c = !1;
  return () => {
    c || (c = !0, s.stopped = !0, D(a, s), a.subscribers.delete(s), a.subscribers.size === 0 && (a.teardown(), ee(t, e, a)));
  };
}
const P = 12;
function ie(t, e = P) {
  const r = t.y + e, n = t.y + t.height - e;
  return !Number.isFinite(r) || !Number.isFinite(n) || n <= r ? null : { top: r, bottom: n };
}
function oe(t, e) {
  const r = t.y + t.height - e.bottom;
  return r > 0 ? r : 0;
}
function se(t, e, r = 1) {
  if (!Number.isFinite(t) || !Number.isFinite(e)) return 0;
  const n = Number.isFinite(r) && r > 1 ? r : 1;
  return Math.max(0, t / n - e);
}
function le(t, e = 1) {
  if (!Number.isFinite(t) || t <= 0) return 0;
  const r = Number.isFinite(e) && e > 0 ? e : 1;
  return t * r;
}
function ce(t) {
  const { baselineScroll: e, anchor: r, viewport: n, maxScroll: i } = t, l = Number.isFinite(e) ? Math.max(0, e) : 0, o = Number.isFinite(i) ? Math.max(0, i) : 0, s = ie(
    n,
    t.margin ?? P
  ), a = s ? oe(r, s) : 0, c = l + le(a, t.scaleY ?? 1);
  return Math.min(o, Math.max(0, c));
}
const k = '[role="dialog"], [aria-modal="true"], [data-modal-stack], dialog[open]', Z = "[data-keyboard-viewport-page]", ae = 120;
function $(t) {
  if (!t) return null;
  const { x: e, y: r, width: n, height: i } = t;
  return ![e, r, n, i].every(Number.isFinite) || n <= 0 || i <= 0 ? null : { x: e, y: r, width: n, height: i };
}
function ue(t, e) {
  const r = e.getComputedStyle(t).overflowY;
  return (r === "auto" || r === "scroll") && t.scrollHeight > t.clientHeight + 1;
}
function fe(t, e) {
  const r = Math.max(0, t.scrollHeight - t.clientHeight), n = Number.isFinite(t.scrollTop) ? t.scrollTop : 0, i = Math.min(r, Math.max(0, n + e));
  return Math.abs(i - n) < 0.5 ? !1 : (t.scrollTop = i, !0);
}
function B(t) {
  var s, a, c;
  const e = t.ownerDocument, r = (e == null ? void 0 : e.defaultView) ?? null;
  if (!e || !r) return null;
  let n = t.parentElement, i = null, l = null, o = !1;
  for (; n && n !== e.body && n !== e.documentElement; ) {
    const h = typeof n.matches == "function" ? (g) => n.matches(g) : () => !1;
    if (l === null && h(Z) && (l = n), i === null && ue(n, r) && (i = n), h(k)) {
      o = !0;
      break;
    }
    n = n.parentElement;
  }
  return i !== null ? i : l !== null ? l : o || typeof t.closest == "function" && t.closest(k) || (a = (s = e.body) == null ? void 0 : s.hasAttribute) != null && a.call(s, "data-scroll-locked") || (c = e.querySelector) != null && c.call(e, k) ? null : e.scrollingElement ?? e.documentElement ?? e.body;
}
function K(t) {
  return Math.max(0, t.scrollHeight - t.clientHeight);
}
function me(t, e) {
  if (!Number.isFinite(e) || e < 0.5) return !1;
  const r = B(t);
  return !r || K(r) <= 0.5 ? !1 : fe(r, e);
}
function ge(t, e) {
  const r = t.ownerDocument, n = (r == null ? void 0 : r.defaultView) ?? null;
  let i = !0, l = !1, o = 0, s = 0;
  const a = 1;
  let c = null;
  const h = (n == null ? void 0 : n.innerHeight) ?? 0, g = (b) => {
    var T, S;
    if (!n) return 0;
    const m = ((T = n.visualViewport) == null ? void 0 : T.scale) ?? 1, u = b.viewport.height * b.scale.y, d = n.innerHeight, E = (c == null ? void 0 : c.layoutHeight) ?? h;
    let y = d;
    if (E > d + 0.5) {
      const O = typeof n.matchMedia == "function" && n.matchMedia("(pointer: coarse)").matches, v = Math.abs(((S = n.visualViewport) == null ? void 0 : S.offsetTop) ?? 0) > 0.5;
      (O || v) && (y = E);
    }
    return se(y, u, m);
  }, p = () => n ? g(R(t)) : 0;
  return {
    gap: P,
    observe(b) {
      if (!r || !n) return () => {
      };
      o = p(), i = !0, l = o > a;
      const u = ne(n, r, {
        onChange: () => {
          if (!n) return;
          const E = p(), y = E - o;
          if (y > a) {
            o = E, i = !1, s && n.clearTimeout(s), s = n.setTimeout(() => {
              s = 0, i = !0, l = !0, b();
            }, ae), b();
            return;
          }
          if (y < -a) {
            o = E, i = !0, l = !1, s && (n.clearTimeout(s), s = 0), b();
            return;
          }
          o = E, b();
        },
        ignoreScrollTarget: () => !0
      }), d = () => {
        s || b();
      };
      return r.addEventListener("scroll", d, !0), () => {
        s && n.clearTimeout(s), s = 0, i = !0, l = !1, r.removeEventListener("scroll", d, !0), u();
      };
    },
    coordinate(b) {
      var O;
      if (!n) return null;
      let m = $(b());
      if (!m) return null;
      let u = R(t), d = u.viewport, E = g(u) > a;
      if (!i)
        return {
          client: m,
          local: L(m, u.origin, u.scale),
          viewport: d
        };
      if (!E && !l) {
        const v = (e == null ? void 0 : e.current) ?? null, f = v ? B(v) : null, w = r.scrollingElement ?? r.documentElement ?? r.body;
        c = {
          local: L(m, u.origin, u.scale),
          scroll: f && Number.isFinite(f.scrollTop) ? f.scrollTop : 0,
          rootScroll: w && Number.isFinite(w.scrollTop) ? w.scrollTop : 0,
          container: f,
          layoutHeight: n.innerHeight
        };
      }
      if (l && (l = !1, E)) {
        const v = (e == null ? void 0 : e.current) ?? null, f = v ? B(v) : null, w = L(m, u.origin, u.scale), z = (c == null ? void 0 : c.local) ?? w, U = c && c.container === f ? c.scroll : f && Number.isFinite(f.scrollTop) ? f.scrollTop : 0, x = r.scrollingElement ?? r.documentElement ?? r.body;
        let _ = !1;
        if (f) {
          if (f !== x && typeof f.matches == "function" && f.matches(Z) && x) {
            const M = (c == null ? void 0 : c.rootScroll) ?? 0;
            Math.abs((Number.isFinite(x.scrollTop) ? x.scrollTop : 0) - M) >= 0.5 && (x.scrollTop = M, typeof n.scrollTo == "function" && Math.abs(n.scrollY - M) >= 0.5 && n.scrollTo(n.scrollX, M), _ = !0);
          }
          const C = ce({
            baselineScroll: U,
            anchor: { y: z.y, height: z.height },
            viewport: { ...d, y: (((O = n.visualViewport) == null ? void 0 : O.scale) ?? 1) > 1 ? d.y : 0 },
            maxScroll: K(f),
            scaleY: u.scale.y
          }), X = Number.isFinite(f.scrollTop) ? f.scrollTop : 0;
          Math.abs(C - X) >= 0.5 && (f.scrollTop = C, _ = !0), _ && (m = $(b()) ?? m, u = R(t), d = u.viewport, E = g(u) > a);
        }
        c = {
          local: L(m, u.origin, u.scale),
          scroll: f && Number.isFinite(f.scrollTop) ? f.scrollTop : 0,
          rootScroll: x && Number.isFinite(x.scrollTop) ? x.scrollTop : 0,
          container: f,
          layoutHeight: (c == null ? void 0 : c.layoutHeight) ?? h
        };
      }
      const y = L(m, u.origin, u.scale);
      let T = y.x, S = y.y;
      if (E) {
        const v = P;
        if (y.width <= Math.max(0, d.width - v * 2)) {
          const f = d.x + v, w = d.x + d.width - y.width - v;
          T = Math.min(Math.max(T, f), w);
        }
        if (y.height <= Math.max(0, d.height - v * 2)) {
          const f = d.y + d.height - y.height - v;
          S = Math.min(S, f);
        }
      }
      return { client: m, local: { x: T, y: S, width: y.width, height: y.height }, viewport: d };
    }
  };
}
export {
  P as G,
  oe as a,
  pe as b,
  ge as c,
  L as d,
  ie as g,
  se as k,
  R as m,
  ne as o,
  me as s,
  Q as v
};
