"use client";
import { b as lr, N as Bn, O as is, Q as Ha, a as Je, S as ss, U as yo, u as rn, V as Yc, W as qc, X as kn, Y as vo, Z as Mn, _ as Zn, $ as _a, a0 as Gn, T as Wa, a1 as pi, a2 as Gc, a3 as bo, a4 as mi, a5 as ja, a6 as qt, a7 as Jn, a8 as Jc, a9 as as, aa as Uc, ab as Xc, ac as Os, ad as Zc, ae as Qc, af as eu, ag as ti, ah as ls, ai as tu, aj as hn, ak as Va, al as Ds, am as nu, n as ru, an as ou, ao as iu, ap as su, aq as au, ar as lu, as as cu, at as uu, au as du, av as fu, aw as hu, ax as pu, ay as mu, az as Ya, aA as gu, aB as gi, aC as Qr, aD as St, aE as yu, aF as vu, aG as bu } from "./chunks/RowDisclosure-wonjaBc_.js";
import { C as Zv, r as Qv, q as eb, aH as tb, aI as nb, aJ as rb, aK as ob, aL as ib, x as sb, y as ab, j as lb, z as cb, f as ub, e as db, G as fb, A as hb, B as pb, p as mb, o as gb, D as yb, I as vb, aM as bb, M as xb, aN as wb, d as kb, c as Sb, aO as Mb, aP as Cb, P as Nb, aQ as Eb, R as Tb, aR as Rb, aS as Ab, aT as Ib, aU as Fb, aV as Ob, aW as Db, aX as zb, aY as $b, aZ as Lb, a_ as Pb, a$ as Bb, b0 as Kb, b1 as Hb, b2 as _b, b3 as Wb, b4 as jb, b5 as Vb, b6 as Yb, b7 as qb, b8 as Gb, b9 as Jb, E as Ub, k as Xb, ba as Zb, F as Qb, bb as ex, bc as tx, bd as nx, be as rx, v as ox, H as ix, J as sx, K as ax, h as lx, w as cx, g as ux, bf as dx, bg as fx, bh as hx, bi as px, i as mx, bj as gx, bk as yx, bl as vx, bm as bx, bn as xx, bo as wx, m as kx, bp as Sx, bq as Mx, L as Cx, br as Nx, bs as Ex, bt as Tx, bu as Rx, bv as Ax, bw as Ix, bx as Fx, by as Ox, bz as Dx, bA as zx, bB as $x, bC as Lx, bD as Px, bE as Bx, bF as Kx, bG as Hx, bH as _x, bI as Wx, t as jx, bJ as Vx, bK as Yx, bL as qx, bM as Gx, bN as Jx, bO as Ux, bP as Xx, bQ as Zx, bR as Qx, bS as ew, s as tw, bT as nw, bU as rw, bV as ow, bW as iw, bX as sw, bY as aw, bZ as lw, b_ as cw, b$ as uw, c0 as dw, c1 as fw, c2 as hw, l as pw, c3 as mw, c4 as gw, c5 as yw, c6 as vw } from "./chunks/RowDisclosure-wonjaBc_.js";
import { jsx as m, jsxs as L, Fragment as Sn } from "react/jsx-runtime";
import Tt, { useRef as I, useState as he, useCallback as de, useEffect as ge, useLayoutEffect as nt, useId as Or, useMemo as Ye, useImperativeHandle as qa, useContext as xu, createContext as wu } from "react";
import * as Sr from "@radix-ui/react-dialog";
import { Check as yi, Copy as Ga, RotateCcw as lo, BookOpen as ku, X as Ja, CornerDownLeft as zs, ChevronLeft as Su, ChevronRight as Ua, ArrowUp as Mu, ArrowDown as Cu, CopyPlus as Nu, Trash2 as Eu, ChevronDown as rr, Underline as Tu, Strikethrough as Ru, RemoveFormatting as Au, Link as Iu, ChevronUp as Fu, GripVertical as Ou, Search as Du, Eye as Uo, Lock as zu, PinOff as $u, Pin as Lu, Columns3 as Xa } from "lucide-react";
import { o as cs, m as Qn, k as Pu, t as Bu, v as Ku, d as Kr } from "./chunks/glide-overlay-Dzv5-G4w.js";
import { G as xw, c as ww, g as kw, a as Sw, e as Mw, s as Cw } from "./chunks/glide-overlay-Dzv5-G4w.js";
import { createPortal as cr } from "react-dom";
import { useFloating as Hu, autoUpdate as _u, offset as Za, flip as Qa, shift as el, computePosition as Wu } from "@floating-ui/react-dom";
import { mergeAttributes as ju, ReactNodeViewRenderer as Vu, NodeViewWrapper as Yu, useEditor as qu, EditorContent as Gu } from "@tiptap/react";
import { PluginKey as Ht, Plugin as pn, Selection as Er, TextSelection as yt, NodeSelection as Rt, AllSelection as Ju } from "@tiptap/pm/state";
import { DecorationSet as eo, Decoration as tl } from "@tiptap/pm/view";
import Uu from "@tiptap/starter-kit";
import Xu from "@tiptap/extension-placeholder";
import { TextStyle as Zu, FontFamily as Qu, FontSize as ed } from "@tiptap/extension-text-style";
import td from "@tiptap/extension-color";
import nd from "@tiptap/extension-link";
import rd from "@tiptap/extension-underline";
import od, { SuggestionPluginKey as id, exitSuggestion as sd } from "@tiptap/suggestion";
import { Mention as ad } from "@tiptap/extension-mention";
import { createRoot as ld } from "react-dom/client";
import { P as Ew, y as Tw, z as Rw, g as Aw, c as Iw, l as Fw, A as Ow, B as Dw, C as zw, p as $w, r as Lw, E as Pw, u as Bw, w as Kw, q as Hw } from "./chunks/roles-CVhqGQUB.js";
import * as cd from "@radix-ui/react-dropdown-menu";
function Oy({
  open: n,
  anchor: e,
  layer: t,
  placement: r = "bottom-start",
  gap: o = 4,
  padding: i = 8,
  maxHeight: s,
  minHeight: a = 32,
  refreshKey: l,
  className: c,
  style: u,
  dataAttr: f,
  children: h
}) {
  const d = I(null), [p, g] = he(null), b = de((N) => {
    g((k) => k && k.left === N.left && k.top === N.top && k.maxH === N.maxH && k.side === N.side ? k : N);
  }, []);
  ge(() => {
    n || g(null);
  }, [n]);
  const w = lr(), x = t ?? (n && w ? Bn(w) : null);
  if (is({
    open: n,
    anchor: e,
    panelRef: d,
    layer: x,
    placement: r,
    gap: o,
    padding: i,
    maxHeight: s,
    minHeight: a,
    refreshKey: l,
    onPosition: b
  }), !n || !x) return null;
  const S = {
    position: "absolute",
    left: (p == null ? void 0 : p.left) ?? 0,
    top: (p == null ? void 0 : p.top) ?? 0,
    pointerEvents: "auto",
    visibility: p ? "visible" : "hidden",
    ...u
  };
  return cr(
    /* @__PURE__ */ m(
      "div",
      {
        ref: d,
        className: c,
        style: S,
        ...f ? { [f]: "" } : {},
        children: h
      }
    ),
    x
  );
}
const ud = typeof window < "u" ? nt : ge, dd = { x: 0, y: 0, width: 0, height: 0 };
function fd(n, e) {
  return Math.abs(n.x - e.x) < 0.01 && Math.abs(n.y - e.y) < 0.01 && Math.abs(n.width - e.width) < 0.01 && Math.abs(n.height - e.height) < 0.01;
}
function hd(n, e = 16) {
  const t = lr(), r = n ?? (t ? Bn(t) : null), [o, i] = he(dd);
  ud(() => {
    if (!r) return;
    const a = r.ownerDocument, l = a == null ? void 0 : a.defaultView;
    if (!a || !l) return;
    let c = 0, u = !1;
    const f = (b) => typeof l.requestAnimationFrame == "function" ? l.requestAnimationFrame(b) : l.setTimeout(() => b(Date.now()), 16), h = (b) => {
      typeof l.cancelAnimationFrame == "function" ? l.cancelAnimationFrame(b) : l.clearTimeout(b);
    }, d = () => {
      if (c = 0, u) return;
      const b = Qn(r).viewport;
      i((w) => fd(w, b) ? w : b);
    }, p = () => {
      u || c || (c = f(() => {
        u || d();
      }));
    };
    d();
    const g = cs(l, a, { onChange: p });
    return () => {
      u = !0, c && h(c), g();
    };
  }, [r]);
  const s = {
    position: "absolute",
    left: o.x,
    top: o.y,
    width: o.width,
    height: o.height,
    padding: e,
    boxSizing: "border-box",
    visibility: o.width > 0 ? "visible" : "hidden"
  };
  return { layer: r, style: s, viewport: o };
}
function Dy({
  layer: n,
  padding: e = 16,
  className: t,
  style: r,
  children: o,
  ...i
}) {
  const s = hd(n, e);
  if (!s.layer) return null;
  const a = {
    ...s.style,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    pointerEvents: "auto",
    ...r
  };
  return cr(
    /* @__PURE__ */ m("div", { className: t, style: a, ...i, children: o }),
    s.layer
  );
}
const $s = [
  "[data-modal-stack]",
  '[role="dialog"]',
  '[aria-modal="true"]',
  "dialog[open]"
].join(", "), pd = "[data-glide-overlay], [data-glide-overlay-layer]", md = 1;
function gd(n, e) {
  var r, o;
  const t = e.activeElement;
  return !t || t === e.body || t === e.documentElement || e.querySelector($s) || (r = t.closest) != null && r.call(t, $s) ? !1 : n.contains(t) ? !0 : ((o = t.closest) == null ? void 0 : o.call(t, pd)) != null;
}
function zy({
  children: n,
  className: e,
  style: t,
  contentClassName: r,
  contentStyle: o,
  ...i
}) {
  var T;
  const s = I(null), a = I(0), l = lr(), [c, u] = he(null);
  ge(() => {
    var H;
    const A = ((H = s.current) == null ? void 0 : H.ownerDocument) ?? l ?? null;
    u(A);
    const C = (A == null ? void 0 : A.defaultView) ?? null;
    a.current <= 0 && C && Number.isFinite(C.innerHeight) && C.innerHeight > 0 && (a.current = C.innerHeight);
  }, [l]);
  const { viewport: f, editableActive: h } = Ha({ doc: c }), d = (c == null ? void 0 : c.defaultView) ?? null, p = s.current, g = ((T = d == null ? void 0 : d.visualViewport) == null ? void 0 : T.scale) ?? 1, b = (d == null ? void 0 : d.innerHeight) ?? 0, w = (d == null ? void 0 : d.innerWidth) ?? 0;
  ge(() => {
    !d || h || Number.isFinite(b) && b > 0 && (a.current = b);
  }, [d, b, w, h]);
  const x = a.current > 0 ? a.current : b, S = c && d && h && f.height > 0 ? Pu(x, f.height, g) : 0, N = !!(c && d && p && !Bu(d) && g <= 1 && h && gd(p, c) && S > md && Number.isFinite(x) && x > 0 && f.width > 0 && f.height > 0), k = N ? {
    ...t,
    position: "fixed",
    top: 0,
    left: 0,
    right: "auto",
    bottom: "auto",
    width: w,
    height: f.height
  } : t, v = N ? { ...o, height: x, minHeight: x } : o;
  return /* @__PURE__ */ m(
    "div",
    {
      ref: s,
      className: e ? `ui-keyboard-viewport-page ${e}` : "ui-keyboard-viewport-page",
      style: k,
      "data-keyboard-viewport-page": "",
      ...N ? { "data-keyboard-viewport-active": "" } : {},
      ...i,
      children: /* @__PURE__ */ m(
        "div",
        {
          className: r ? `ui-keyboard-viewport-page-content ${r}` : "ui-keyboard-viewport-page-content",
          style: v,
          "data-keyboard-viewport-page-content": "",
          children: n
        }
      )
    }
  );
}
const yd = 0.88;
function Ls(n) {
  const e = n.replace("#", ""), t = e.length === 3 ? e.split("").map((r) => r + r).join("") : e;
  return /^[0-9a-f]{6}$/i.test(t) ? [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)] : null;
}
function vd(n, e, t) {
  const r = Ls(n), o = Ls(e);
  if (!r || !o) return e;
  const i = (s) => Math.round(r[s] * t + o[s] * (1 - t));
  return `#${[0, 1, 2].map((s) => i(s).toString(16).padStart(2, "0")).join("")}`;
}
function $y(n) {
  const e = typeof (n == null ? void 0 : n.background) == "string" ? n.background.trim() : "", t = typeof (n == null ? void 0 : n.color) == "string" ? n.color.trim() : "", r = e || "#ffffff", o = t || "#000000";
  return {
    bgCell: r,
    bgCellMedium: vd(r, o, yd),
    textDark: o
  };
}
const bd = /^[0-9\s.()+\-*/×÷−]*$/, nl = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/, xd = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)[eE][+-]?\d+$/;
function fn(n) {
  return String(n ?? "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
}
function rl(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n === "-" ? "−" : "+";
}
function xo(n) {
  return /\b(?:CELL|ME)\b/i.test(String(n ?? ""));
}
function wd(n) {
  const t = String(n === 0 ? 0 : n);
  if (!/[eE]/.test(t)) return t;
  const r = t.startsWith("-"), o = r ? t.slice(1) : t, [i, s] = o.toLowerCase().split("e"), a = Number(s), [l, c = ""] = i.split("."), u = `${l}${c}`, f = l.length + a;
  let h;
  return f <= 0 ? h = `0.${"0".repeat(-f)}${u}` : f >= u.length ? h = `${u}${"0".repeat(f - u.length)}` : h = `${u.slice(0, f)}.${u.slice(f)}`, r ? `-${h}` : h;
}
function Ps(n, e) {
  const t = String(n ?? "");
  if (!xo(t)) return { ok: !0, expression: t };
  if (typeof e != "number" || !Number.isFinite(e))
    return {
      ok: !1,
      error: { code: "missing-snapshot", message: "No current value is available for this cell." }
    };
  const r = wd(e);
  return { ok: !0, expression: t.replace(/\b(?:CELL|ME)\b/gi, `(${r})`) };
}
function Oo(n) {
  const e = n.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e) || !bd.test(e) ? !1 : /\d/.test(e) || xo(n);
}
function kd(n) {
  return nl.test(fn(n).trim());
}
function Sd(n) {
  return xo(n) || /[+\-*/()]/.test(n);
}
function Bs(n) {
  const e = n[0];
  if (!e) return null;
  const t = e === "×" ? "*" : e === "÷" ? "/" : e === "−" ? "-" : e === "+" || e === "-" || e === "*" || e === "/" ? e : null;
  return t ? { operator: t, rest: n.slice(1).trim() } : null;
}
function Ks(n, e, t) {
  const r = fn(e).trim();
  return {
    kind: "arithmetic",
    raw: n,
    expression: r,
    usesSnapshot: xo(r),
    ...t ? { explicit: !0 } : {}
  };
}
function Hs(n, e, t, r) {
  const o = fn(t).trim();
  return {
    kind: "adjustment",
    raw: n,
    operator: e,
    operand: o,
    usesSnapshot: xo(o),
    ...r ? { explicit: !0 } : {}
  };
}
function Md(n) {
  if (xd.test(fn(n))) return !1;
  const e = n.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e);
}
function Cd(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { kind: "empty", raw: t };
  if (e.explicit === "formula")
    return { kind: "formula", raw: t, expression: t.replace(/^=\s*/, "").trim(), explicit: !0 };
  if (e.explicit === void 0 && t.startsWith("="))
    return { kind: "formula", raw: t, expression: t.replace(/^=\s*/, "").trim() };
  if (e.explicit === "adjustment") {
    const o = Bs(t);
    return o ? !o.rest || Oo(o.rest) ? Hs(t, o.operator, o.rest, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 } : { kind: "formula", raw: t, expression: t, explicit: !0 };
  }
  if (e.explicit === "arithmetic")
    return Oo(t) ? Ks(t, t, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 };
  const r = Bs(t);
  if (r && r.operator !== "-")
    return e.directOperator === "literal" ? { kind: "literal", raw: t, text: t } : !r.rest || Oo(r.rest) ? Hs(t, r.operator, r.rest, !1) : { kind: "formula", raw: t, expression: fn(t) };
  if (Oo(t)) {
    const o = fn(t).trim();
    return kd(o) ? { kind: "literal", raw: t, text: o } : Sd(o) ? Ks(t, o, !1) : { kind: "literal", raw: t, text: t };
  }
  return Md(t) ? { kind: "formula", raw: t, expression: t } : { kind: "literal", raw: t, text: t };
}
function Nd(n) {
  const e = fn(String(n ?? "")).trim();
  if (!e) return { ok: !1, code: "invalid-expression", message: "Enter a number." };
  if (!nl.test(e))
    return { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
}
function ol(n) {
  if (!Number.isFinite(n)) return String(n);
  const e = Math.round(n * 1e8) / 1e8;
  return String(Object.is(e, -0) ? 0 : e);
}
const Ed = /* @__PURE__ */ new Set([
  "invalid-expression",
  "incomplete-expression",
  "division-by-zero",
  "non-finite",
  "missing-snapshot",
  "out-of-range",
  "host-rejected"
]);
function qr(n, e) {
  var o;
  const t = n.code && Ed.has(n.code) ? n.code : "host-rejected", r = ((o = n.message) == null ? void 0 : o.trim()) || e;
  return { code: t, message: r };
}
function Ti(n) {
  return n === 0 ? 0 : n;
}
function _s(n, e) {
  return n.serialize ? n.serialize(e) : ol(e);
}
function Ws(n) {
  const e = n.replace(/\s+/g, "");
  if (!e)
    return {
      status: "incomplete",
      error: { code: "incomplete-expression", message: "Enter a number or calculation." }
    };
  let t = 0;
  for (const r of e)
    if (r === "(") t++;
    else if (r === ")" && (t--, t < 0))
      return {
        status: "invalid",
        error: { code: "invalid-expression", message: "Check the parentheses." }
      };
  return t > 0 ? {
    status: "incomplete",
    error: { code: "incomplete-expression", message: "Close the parenthesis." }
  } : /[+\-*/]$/.test(e) ? {
    status: "incomplete",
    error: { code: "incomplete-expression", message: "Finish the calculation." }
  } : /^[*/]/.test(e) ? {
    status: "invalid",
    error: { code: "invalid-expression", message: "Enter a valid calculation." }
  } : null;
}
function Td(n) {
  return n === "*" ? "Type a number to multiply by." : n === "/" ? "Type a number to divide by." : n === "-" ? "Type an amount to subtract." : "Type an amount to add.";
}
function Rd(n, e, t) {
  const r = e === "+" ? n + t : e === "-" ? n - t : e === "*" ? n * t : n / t;
  return Number.isFinite(r) ? r : null;
}
function Ad(n, e, t, r) {
  const o = {
    key: t.key,
    snapshot: t.snapshot,
    raw: r,
    kind: e.kind,
    status: "empty",
    computed: !1
  };
  if (e.kind === "empty")
    return { draft: e, target: o };
  if (e.kind === "formula")
    return {
      draft: e,
      target: { ...o, status: "formula" }
    };
  if (e.kind === "literal") {
    const x = n.parseLiteral ? n.parseLiteral(e.raw) : Nd(e.raw);
    if (!x.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: qr(x, "Enter a valid number.")
        }
      };
    if (!Number.isFinite(x.value))
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: { code: "non-finite", message: "Enter a finite number." }
        }
      };
    const S = Ti(x.value);
    return {
      draft: e,
      target: {
        ...o,
        status: "valid",
        value: S,
        text: e.raw,
        display: n.format(S)
      }
    };
  }
  if (e.kind === "arithmetic") {
    const x = fn(e.expression).trim(), S = Ps(x, t.snapshot);
    if (!S.ok)
      return {
        draft: e,
        target: { ...o, status: "invalid", error: S.error, usesSnapshot: e.usesSnapshot }
      };
    const N = Ws(S.expression);
    if (N)
      return {
        draft: e,
        target: {
          ...o,
          status: N.status,
          error: N.error,
          usesSnapshot: e.usesSnapshot
        }
      };
    const k = n.evaluate(S.expression);
    if (!k.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: qr(k, "Enter a valid calculation."),
          usesSnapshot: e.usesSnapshot
        }
      };
    let v = k.value;
    if (!Number.isFinite(v))
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: { code: "non-finite", message: "Result is too large." },
          usesSnapshot: e.usesSnapshot
        }
      };
    if (n.constrain) {
      const $ = n.constrain(v, { kind: "arithmetic", targetKey: t.key });
      if (!$.ok)
        return {
          draft: e,
          target: {
            ...o,
            status: "invalid",
            error: qr($, "Enter a valid result."),
            usesSnapshot: e.usesSnapshot
          }
        };
      if (v = $.value, !Number.isFinite(v))
        return {
          draft: e,
          target: {
            ...o,
            status: "invalid",
            error: { code: "non-finite", message: "Result is too large." },
            usesSnapshot: e.usesSnapshot
          }
        };
    }
    v = Ti(v);
    const T = n.format(v), A = {
      left: x,
      right: "",
      result: T,
      text: `${x} → ${T}`
    }, C = typeof t.snapshot == "number" && Number.isFinite(t.snapshot), H = e.usesSnapshot && C ? `This cell = ${n.format(t.snapshot)}` : void 0;
    return {
      draft: e,
      target: {
        ...o,
        status: "valid",
        computed: !0,
        value: v,
        text: _s(n, v),
        display: T,
        equation: A,
        ...H ? { detail: H } : {},
        usesSnapshot: e.usesSnapshot
      }
    };
  }
  const i = e.operator, s = fn(e.operand).trim();
  if (!s)
    return {
      draft: e,
      target: {
        ...o,
        status: "incomplete",
        operator: i,
        error: { code: "incomplete-expression", message: Td(i) },
        usesSnapshot: e.usesSnapshot
      }
    };
  const a = Ps(s, t.snapshot);
  if (!a.ok)
    return {
      draft: e,
      target: { ...o, status: "invalid", operator: i, error: a.error, usesSnapshot: e.usesSnapshot }
    };
  const l = Ws(a.expression);
  if (l)
    return {
      draft: e,
      target: {
        ...o,
        status: l.status,
        operator: i,
        error: l.error,
        usesSnapshot: e.usesSnapshot
      }
    };
  if (!(typeof t.snapshot == "number" && Number.isFinite(t.snapshot)))
    return {
      draft: e,
      target: {
        ...o,
        status: "invalid",
        operator: i,
        error: { code: "missing-snapshot", message: "No current value is available for this adjustment." },
        usesSnapshot: e.usesSnapshot
      }
    };
  const u = n.evaluate(a.expression);
  if (!u.ok)
    return {
      draft: e,
      target: {
        ...o,
        status: "invalid",
        operator: i,
        error: qr(u, "Enter a valid adjustment."),
        usesSnapshot: e.usesSnapshot
      }
    };
  if (!Number.isFinite(u.value))
    return {
      draft: e,
      target: {
        ...o,
        status: "invalid",
        operator: i,
        error: { code: "non-finite", message: "Enter a finite number." },
        usesSnapshot: e.usesSnapshot
      }
    };
  if (i === "/" && u.value === 0)
    return {
      draft: e,
      target: {
        ...o,
        status: "invalid",
        operator: i,
        error: { code: "division-by-zero", message: "Cannot divide by zero." },
        usesSnapshot: e.usesSnapshot
      }
    };
  const f = Rd(t.snapshot, i, u.value);
  if (f === null)
    return {
      draft: e,
      target: {
        ...o,
        status: "invalid",
        operator: i,
        error: { code: "non-finite", message: "Result is too large." },
        usesSnapshot: e.usesSnapshot
      }
    };
  let h = f;
  if (n.constrain) {
    const x = n.constrain(h, {
      kind: "adjustment",
      operator: i,
      targetKey: t.key
    });
    if (!x.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          operator: i,
          error: qr(x, "Enter a valid result."),
          usesSnapshot: e.usesSnapshot
        }
      };
    if (h = x.value, !Number.isFinite(h))
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          operator: i,
          error: { code: "non-finite", message: "Result is too large." },
          usesSnapshot: e.usesSnapshot
        }
      };
  }
  h = Ti(h);
  const d = n.format(h), p = t.baseLabel ?? n.format(t.snapshot), g = `${rl(i)} ${s}`, b = {
    left: p,
    operator: i,
    right: g,
    result: d,
    text: `${p} ${g} → ${d}`
  }, w = e.usesSnapshot ? `This cell = ${n.format(t.snapshot)}` : void 0;
  return {
    draft: e,
    target: {
      ...o,
      status: "valid",
      computed: !0,
      value: h,
      text: _s(n, h),
      display: d,
      equation: b,
      ...w ? { detail: w } : {},
      operator: i,
      usesSnapshot: e.usesSnapshot
    }
  };
}
function Ri(n, e, t) {
  return {
    ok: !1,
    status: t,
    kind: n.kind,
    raw: e,
    ...n.kind === "formula" || n.kind === "arithmetic" ? { expression: n.expression } : {},
    targets: [],
    updates: {},
    texts: {}
  };
}
function il(n, e, t, r = {}) {
  const o = String(e ?? "").trim(), i = r.directOperator ?? n.directOperator ?? "adjustment", s = Cd(o, { ...r, directOperator: i });
  if (s.kind === "empty") return Ri(s, o, "empty");
  if (s.kind === "formula") {
    const x = Ri(s, o, "formula");
    return x.targets = t.map((S) => ({
      key: S.key,
      snapshot: S.snapshot,
      raw: o,
      kind: "formula",
      status: "formula",
      computed: !1
    })), x;
  }
  if (t.length === 0) return Ri(s, o, "empty");
  const l = t.map((x) => Ad(n, s, x, s.raw)).map((x) => x.target), c = l.find((x) => x.status === "invalid"), u = l.find((x) => x.status === "incomplete"), f = l.every((x) => x.status === "valid"), h = l[0], d = c ? "invalid" : u ? "incomplete" : f ? "valid" : "empty", p = {}, g = {};
  if (f)
    for (const x of l)
      x.value === void 0 || x.text === void 0 || (p[x.key] = x.value, g[x.key] = x.text);
  const b = c ?? u;
  return {
    ok: f,
    status: d,
    kind: s.kind,
    raw: o,
    ...s.kind === "arithmetic" || s.kind === "adjustment" ? { expression: s.kind === "arithmetic" ? s.expression : s.operand } : {},
    targets: l,
    updates: p,
    texts: g,
    ...h != null && h.display ? { display: h.display } : {},
    ...h != null && h.detail ? { detail: h.detail } : {},
    ...h != null && h.equation ? { equation: h.equation } : {},
    ...h != null && h.operator ? { operator: h.operator } : {},
    ...b != null && b.error ? { error: b.error } : {}
  };
}
function Ly(n, e, t = {}) {
  const r = t.allowClear ?? !0;
  let o = 0, i;
  const s = [], a = {}, l = {};
  for (const u of e) {
    const f = String(u.raw ?? "").trim();
    if (!f) {
      if (r)
        s.push({ key: u.key, raw: f, blank: !0, status: "empty", text: "" }), l[u.key] = "";
      else {
        const g = {
          code: "incomplete-expression",
          message: "Enter a number — use 0 for zero."
        };
        o++, i || (i = g), s.push({ key: u.key, raw: f, blank: !0, status: "invalid", error: g });
      }
      continue;
    }
    const h = il(
      n,
      f,
      [{ key: u.key, snapshot: u.snapshot, ...u.baseLabel !== void 0 ? { baseLabel: u.baseLabel } : {} }],
      t
    ), d = h.targets[0];
    if (!h.ok || !d || d.status !== "valid") {
      const g = h.error ?? (d == null ? void 0 : d.error) ?? (h.status === "formula" ? { code: "invalid-expression", message: "Formulas are not available in a plain numeric grid." } : { code: "invalid-expression", message: (d == null ? void 0 : d.status) === "incomplete" ? "Finish the calculation." : "Enter a valid number." });
      o++, i || (i = g), s.push({
        key: u.key,
        raw: f,
        blank: !1,
        status: h.status === "formula" ? "formula" : h.status === "incomplete" ? "incomplete" : "invalid",
        error: g,
        ...d != null && d.operator ? { operator: d.operator } : {}
      });
      continue;
    }
    const p = {
      key: u.key,
      raw: f,
      blank: !1,
      status: "valid",
      ...d.value !== void 0 ? { value: d.value } : {},
      ...d.text !== void 0 ? { text: d.text } : {},
      ...d.display !== void 0 ? { display: d.display } : {},
      ...d.equation ? { equation: d.equation } : {}
    };
    s.push(p), d.value !== void 0 && (a[u.key] = d.value), d.text !== void 0 && (l[u.key] = d.text);
  }
  const c = o === 0;
  return {
    ok: c,
    cells: s,
    errors: o,
    updates: c ? a : {},
    texts: c ? l : {},
    ...i ? { firstError: i } : {}
  };
}
function Py(n = {}) {
  const e = {
    evaluate: n.evaluate ?? ((t) => {
      const r = Number(fn(t));
      return Number.isFinite(r) ? { ok: !0, value: r } : { ok: !1, code: "invalid-expression", message: "Enter a valid calculation." };
    }),
    format: n.format ?? ol
  };
  return n.parseLiteral && (e.parseLiteral = n.parseLiteral), n.constrain && (e.constrain = n.constrain), n.directOperator && (e.directOperator = n.directOperator), n.serialize && (e.serialize = n.serialize), e;
}
function vi({ preview: n, errorId: e, errorIsResult: t, placement: r }) {
  const o = n.error, { formulaBrowser: i } = Je();
  return /* @__PURE__ */ L(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": o ? "true" : "false",
      style: { fontSize: i.detailFs },
      className: r === "below" ? "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 leading-snug" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 leading-snug",
      children: [
        n.equation && /* @__PURE__ */ L("span", { className: "min-w-0 break-words tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
          n.equation.left,
          " ",
          n.equation.right,
          " → ",
          n.equation.result
        ] }),
        /* @__PURE__ */ m(
          "span",
          {
            "data-formula-result": !0,
            ...t ? { id: e, role: "alert" } : {},
            className: o ? "min-w-0 break-words font-semibold text-[color:var(--ui-danger-text)]" : "min-w-0 break-words font-semibold text-[color:var(--ui-text-strong)]",
            children: n.result
          }
        ),
        o && !t && /* @__PURE__ */ m("span", { id: e, role: "alert", className: "text-[color:var(--ui-danger-text)]", children: o }),
        n.detail && /* @__PURE__ */ m("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: n.detail })
      ]
    }
  );
}
function ni({ open: n, anchorRef: e, preview: t, errorId: r, errorIsResult: o }) {
  const [i, s] = he(null), a = I(null), l = lr(), c = ss(), u = yo(), f = n && u === "next" && l ? Bn(l) : null, h = u === "next" ? f : c ?? (l == null ? void 0 : l.body) ?? null, d = rn(), { formulaBrowser: p } = Je(), g = p.previewMaxHeight;
  ge(() => {
    n || s(null);
  }, [n]), Yc({
    anchorRef: e,
    panelRef: a,
    open: n && u === "legacy",
    maxHeight: g,
    gap: 10,
    onPosition: s
  }), is({
    anchor: e,
    panelRef: a,
    layer: f,
    open: n && t !== null && u === "next",
    maxHeight: g,
    gap: 10,
    onPosition: (w) => s({
      top: w.top,
      left: w.left,
      maxH: w.maxH,
      side: w.side === "top" ? "top" : "bottom",
      ready: w.ready
    })
  });
  const b = qc({
    visible: n,
    anchor: () => {
      const w = e.current;
      if (!w || !w.isConnected) return null;
      const x = w.getBoundingClientRect();
      return { left: x.left, top: x.top, width: x.width, height: x.height };
    },
    ref: a,
    cloneOnUnmount: !1
  });
  return !n || !t || !h ? null : cr(
    /* @__PURE__ */ m(
      "div",
      {
        ref: b,
        "data-mode": t.error ? d == null ? void 0 : d.mode : "dark",
        "data-accent": t.error ? d == null ? void 0 : d.accent : "zinc",
        "data-surface": t.error ? d == null ? void 0 : d.surface : void 0,
        "data-context": d == null ? void 0 : d.context,
        style: {
          position: u === "next" ? "absolute" : "fixed",
          top: (i == null ? void 0 : i.top) ?? 0,
          left: (i == null ? void 0 : i.left) ?? 8,
          width: "max-content",
          maxWidth: "min(320px, calc(100vw - 16px))",
          maxHeight: (i == null ? void 0 : i.maxH) ?? g,
          zIndex: 10001,
          pointerEvents: "auto",
          visibility: i != null && i.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore overflow-y-auto scrollbar-custom rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] shadow-2xl",
        "data-formula-popover": !0,
        onPointerDown: (w) => w.stopPropagation(),
        onMouseDown: (w) => {
          w.preventDefault(), w.stopPropagation();
        },
        onClick: (w) => w.stopPropagation(),
        children: /* @__PURE__ */ m(vi, { preview: t, errorId: r, errorIsResult: o, placement: "popover" })
      }
    ),
    h
  );
}
function Id(n, e, t, r, o, i) {
  var l, c;
  const s = n.targets[0], a = t.trim();
  if (n.status === "valid" && s) {
    if (!s.computed && !i) return { preview: null, error: !1 };
    const u = {
      result: s.display ?? ""
    };
    return s.equation && (u.equation = {
      left: s.equation.left,
      right: s.equation.right,
      result: ""
    }), s.detail && (u.detail = s.detail), { preview: u, error: !1 };
  }
  if (n.status === "invalid") {
    if (!a) return { preview: null, error: !1 };
    const u = ((l = n.error) == null ? void 0 : l.message) ?? "Enter a valid number or calculation.";
    return { preview: { result: u, error: u }, error: !0 };
  }
  if (n.status === "incomplete") {
    if (!a) return { preview: null, error: !1 };
    const u = ((c = n.error) == null ? void 0 : c.message) ?? "Finish the calculation.", f = (s == null ? void 0 : s.operator) ?? n.operator;
    return f ? {
      preview: {
        result: `${o ?? (typeof r == "number" && Number.isFinite(r) ? e.format(r) : "")} ${rl(f)} …`,
        detail: u
      },
      error: !1
    } : {
      preview: { result: `${a} …`, detail: u },
      error: !1
    };
  }
  if (n.status === "formula") {
    if (!a) return { preview: null, error: !1 };
    const u = "Enter a number or calculation.";
    return { preview: { result: u, error: u }, error: !0 };
  }
  return { preview: null, error: !1 };
}
function By({
  value: n,
  onChange: e,
  adapter: t,
  baseValue: r,
  baseLabel: o,
  classify: i,
  onCommit: s,
  onCancel: a,
  onKeyDown: l,
  onBlur: c,
  autoFocus: u = !1,
  selectAllOnOpen: f = !1,
  readOnly: h = !1,
  disabled: d = !1,
  ariaLabel: p = "Numeric value",
  placeholder: g,
  bare: b = !1,
  className: w,
  inputClassName: x,
  inputStyle: S,
  previewPlacement: N = "popover",
  showLiteralPreview: k = !1,
  literalEnterMovement: v = "next-row",
  blockInvalidComputed: T = !0,
  commitOnBlur: A = !1,
  testId: C
}) {
  const H = Je(), $ = kn("md"), Q = I(null), B = I(!1), E = Or(), P = i == null ? void 0 : i.explicit, _ = i == null ? void 0 : i.directOperator, W = Ye(
    () => il(
      t,
      n,
      [{
        key: "field",
        snapshot: r ?? null,
        ...o !== void 0 ? { baseLabel: o } : {}
      }],
      {
        ...P !== void 0 ? { explicit: P } : {},
        ..._ !== void 0 ? { directOperator: _ } : {}
      }
    ),
    [t, n, r, o, P, _]
  ), { preview: z, error: le } = Id(
    W,
    t,
    n,
    r,
    o,
    k
  ), K = !!z && !d && !h, ue = !!(z != null && z.error) && z.error === z.result, ye = W.kind === "arithmetic" || W.kind === "adjustment", we = T && ye && (W.status === "invalid" || W.status === "incomplete");
  nt(() => {
    if (!u || d || h) return;
    const ve = Q.current;
    ve && (ve.focus(), f ? ve.select() : ve.setSelectionRange(ve.value.length, ve.value.length));
  }, []);
  const U = (ve) => {
    if (d || h || we || B.current) return;
    B.current = !0;
    const Z = W.targets[0];
    s == null || s({
      draft: n,
      kind: W.kind,
      status: W.status,
      ...(Z == null ? void 0 : Z.value) !== void 0 ? { value: Z.value } : {},
      ...(Z == null ? void 0 : Z.text) !== void 0 ? { text: Z.text } : {},
      computed: !!(Z != null && Z.computed),
      movement: ve
    });
  }, q = (ve) => {
    if (!(d || h) && (l == null ? void 0 : l(ve)) !== !0) {
      if (ve.key === "Escape") {
        ve.preventDefault(), ve.stopPropagation(), B.current = !0, a == null || a();
        return;
      }
      if (ve.key === "Enter" && !ve.shiftKey) {
        if (ve.preventDefault(), ve.stopPropagation(), Mn(ve) || we) return;
        const Z = W.kind === "literal" || W.kind === "formula" || W.kind === "empty" ? v : "stay";
        U(Z);
        return;
      }
      if (ve.key === "Tab") {
        if (ve.preventDefault(), ve.stopPropagation(), we) return;
        U(ve.shiftKey ? "prev-col" : "next-col");
      }
    }
  }, Me = b ? `ui-touch-editable w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${x ?? ""}` : `${Zn("md")} w-full min-w-0 tabular-nums disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default ${x ?? ""}`, Te = H.coarse && H.scale > 0, vt = b ? {
    display: "block",
    height: "100%",
    minHeight: 16,
    resize: "none",
    whiteSpace: "pre",
    overflow: "hidden",
    fontSize: Te ? vo : "inherit",
    lineHeight: Te ? `${Math.max(20, H.input.sm.lineHeight)}px` : "16px",
    fontFamily: "inherit",
    color: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    caretColor: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    background: "transparent",
    ...S
  } : {
    ...$,
    fontVariantNumeric: "tabular-nums",
    resize: "none",
    overflow: "hidden",
    whiteSpace: "pre",
    ...d ? { opacity: 0.55, cursor: "not-allowed" } : {},
    ...h && !d ? { cursor: "default" } : {},
    ...S
  }, Pe = /* @__PURE__ */ m(
    "textarea",
    {
      ref: Q,
      rows: 1,
      wrap: "off",
      "data-numeric-entry": "",
      "data-numeric-kind": W.kind,
      "data-numeric-status": W.status,
      "data-testid": C,
      value: n,
      readOnly: h,
      disabled: d,
      autoFocus: u && !d && !h,
      autoComplete: "off",
      autoCorrect: "off",
      spellCheck: !1,
      inputMode: "decimal",
      "aria-label": p,
      "aria-invalid": K && le ? !0 : void 0,
      "aria-describedby": K && (z != null && z.error) ? E : void 0,
      placeholder: g,
      className: Me,
      style: vt,
      onChange: (ve) => {
        B.current = !1, e(ve.target.value);
      },
      onKeyDown: q,
      onBlur: () => {
        c == null || c(), A && !we && U("stay");
      }
    }
  );
  return b ? /* @__PURE__ */ L(Sn, { children: [
    Pe,
    N === "popover" && K && z && /* @__PURE__ */ m(
      ni,
      {
        open: !0,
        anchorRef: Q,
        preview: z,
        errorId: E,
        errorIsResult: ue
      }
    )
  ] }) : /* @__PURE__ */ L("div", { className: `flex min-w-0 flex-col gap-1 ${w ?? ""}`, children: [
    Pe,
    N === "below" && K && z && /* @__PURE__ */ m(
      vi,
      {
        preview: z,
        errorId: E,
        errorIsResult: ue,
        placement: "below"
      }
    ),
    N === "popover" && K && z && /* @__PURE__ */ m(
      ni,
      {
        open: !0,
        anchorRef: Q,
        preview: z,
        errorId: E,
        errorIsResult: ue
      }
    )
  ] });
}
const Fd = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function Od(n) {
  return !!n && typeof n == "object" && typeof n.has == "function";
}
function Do(n, e) {
  const t = [];
  if (!Od(n)) {
    if (Array.isArray(n))
      for (const r of n)
        Number.isInteger(r) && r >= 0 && r < e && t.push(r);
    return t;
  }
  for (const r of n)
    Number.isInteger(r) && r >= 0 && r < e && t.push(r);
  return t;
}
function zo(n, e, t, r) {
  const o = [...new Set(n)].sort((a, l) => a - l), i = [];
  let s = 0;
  for (; s < o.length; ) {
    let a = s;
    for (; a + 1 < o.length && o[a + 1] === o[a] + 1; ) a++;
    const l = o[s], c = o[a] - o[s] + 1;
    e === "rows" ? i.push({ x: 0, y: l, width: r, height: c }) : i.push({ x: l, y: 0, width: c, height: t }), s = a + 1;
  }
  return i;
}
function Dd(n, e, t) {
  if (!n || e <= 0 || t <= 0) return [];
  const r = [];
  if ("ranges" in n) {
    for (const i of n.ranges ?? []) r.push(i);
    r.push(...zo(Do(n.rows, e), "rows", e, t)), r.push(...zo(Do(n.columns, t), "columns", e, t));
  } else {
    const i = n, s = i.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...zo(Do(i.rows, e), "rows", e, t)), r.push(...zo(Do(i.columns, t), "columns", e, t));
  }
  const o = [];
  for (const i of r) {
    const s = Math.max(0, Math.trunc(i.x)), a = Math.max(0, Math.trunc(i.y)), l = Math.min(t, Math.trunc(i.x) + Math.trunc(i.width)) - s, c = Math.min(e, Math.trunc(i.y) + Math.trunc(i.height)) - a;
    l > 0 && c > 0 && o.push({ x: s, y: a, width: l, height: c });
  }
  return o;
}
function* sl(n, e) {
  const t = e.rowKeys.length, r = e.columns.length, o = Dd(n, t, r);
  if (o.length === 0) return;
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  for (const a of e.merged ?? []) {
    const l = Math.max(0, Math.trunc(a.x)), c = Math.max(0, Math.trunc(a.y)), u = Math.trunc(a.width), f = Math.trunc(a.height);
    if (u <= 0 || f <= 0 || l >= r || c >= t) continue;
    const h = c * r + l;
    for (let d = c; d < Math.min(t, c + f); d++)
      for (let p = l; p < Math.min(r, l + u); p++) {
        if (d === c && p === l) continue;
        const g = d * r + p;
        s.has(g) || s.set(g, h);
      }
  }
  for (const a of o) {
    const l = Math.min(t, a.y + a.height), c = Math.min(r, a.x + a.width);
    for (let u = a.y; u < l; u++)
      for (let f = a.x; f < c; f++) {
        const h = u * r + f;
        i.has(h) || (i.add(h), yield { rowIndex: u, colIndex: f, mergedCovered: s.has(h) });
      }
  }
}
function zd(n, e) {
  if (!n || n.excluded) return null;
  const t = n.blank === !0 || !n.error && (n.value === null || n.value === void 0);
  return {
    key: e,
    value: n.value,
    ...n.kind !== void 0 ? { kind: n.kind } : {},
    ...n.unit !== void 0 ? { unit: n.unit } : {},
    ...n.role !== void 0 ? { role: n.role } : {},
    ...n.identity !== void 0 ? { identity: n.identity } : {},
    ...n.error !== void 0 ? { error: n.error } : {},
    blank: t
  };
}
function al(n, e) {
  const { bounds: t, revision: r, readCell: o, reducers: i } = n, s = t.hiddenRows instanceof Set ? t.hiddenRows : new Set(t.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Fd), l = i.map((b) => b.init()), c = new Array(i.length).fill(0), u = new Array(i.length).fill(0);
  let f = 0, h = 0, d = 0, p = 0, g = null;
  return {
    addCell(b) {
      f++;
      const w = t.columns[b.colIndex];
      if (s.has(b.rowIndex) || !t.includeHiddenColumns && (w == null ? void 0 : w.hidden) === !0 || b.mergedCovered)
        return h++, { ok: !0 };
      const S = {
        rowKey: t.rowKeys[b.rowIndex],
        colKey: w.key,
        rowIndex: b.rowIndex,
        colIndex: b.colIndex
      };
      let N;
      try {
        N = o(S);
      } catch (v) {
        return g = v instanceof Error ? v.message : String(v), { ok: !1, error: g };
      }
      const k = zd(N, S);
      if (!k || k.role !== void 0 && a.has(k.role))
        return h++, { ok: !0 };
      d++, k.error !== void 0 && p++;
      for (let v = 0; v < i.length; v++) {
        const T = i[v];
        let A = !1;
        try {
          A = T.accepts(k);
        } catch {
          A = !1;
        }
        if (!A) {
          u[v]++;
          continue;
        }
        c[v]++;
        try {
          l[v] = T.add(l[v], k);
        } catch {
        }
      }
      return { ok: !0 };
    },
    cancelled() {
      return {
        revision: r,
        status: "cancelled",
        cancelled: !0,
        selectedCells: 0,
        eligibleCells: 0,
        skippedCells: 0,
        errorCells: 0,
        stats: []
      };
    },
    result() {
      if (g !== null)
        return {
          revision: r,
          status: "error",
          selectedCells: f,
          eligibleCells: 0,
          skippedCells: 0,
          errorCells: 0,
          stats: [],
          error: g
        };
      const b = i.map((w, x) => {
        const S = w.id;
        try {
          const N = w.finish(l[x]), k = c[x], v = N.status ?? (N.value === null ? k === 0 ? "empty" : "error" : "ok");
          return {
            id: S,
            value: N.value,
            ...N.unit !== void 0 ? { unit: N.unit } : {},
            contributing: k,
            skipped: u[x],
            status: v,
            ...N.error !== void 0 ? { error: N.error } : {}
          };
        } catch (N) {
          return {
            id: S,
            value: null,
            contributing: c[x],
            skipped: u[x],
            status: "error",
            error: N instanceof Error ? N.message : String(N)
          };
        }
      });
      return {
        revision: r,
        status: d === 0 ? "empty" : "ready",
        selectedCells: f,
        eligibleCells: d,
        skippedCells: h,
        errorCells: p,
        stats: b
      };
    }
  };
}
function $d(n, e = {}) {
  var a, l;
  const { selection: t, bounds: r } = n, o = Math.max(1, Math.trunc(e.checkEvery ?? 512)), i = al(n, e);
  let s = 0;
  for (const c of sl(t, r)) {
    if (s++, s % o === 0 && ((a = e.shouldCancel) != null && a.call(e))) return i.cancelled();
    if (!i.addCell(c).ok) return i.result();
    if (s % o === 0 && ((l = e.shouldCancel) != null && l.call(e))) return i.cancelled();
  }
  return i.result();
}
function wo(n, e) {
  return n.error !== void 0 || n.blank === !0 || typeof n.value != "number" || !Number.isFinite(n.value) || e.kind !== void 0 && n.kind !== e.kind || e.unit !== void 0 && n.unit !== e.unit ? !1 : e.accepts ? e.accepts(n) : !0;
}
function ll() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function cl(n, e) {
  const t = e.unit ?? "";
  let r = n.mixed, o = n.unitKey, i = n.unit;
  return o === null ? (o = t, i = e.unit) : o !== t && (r = !0), {
    sum: n.sum + e.value,
    count: n.count + 1,
    unitKey: o,
    ...i !== void 0 ? { unit: i } : {},
    mixed: r
  };
}
function Ld(n = {}) {
  const e = n.accepts ?? ((t) => t.error === void 0 && t.blank !== !0 && t.value !== null && t.value !== void 0);
  return {
    id: n.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (t) => t + 1,
    finish: (t) => ({ value: t, status: t === 0 ? "empty" : "ok" })
  };
}
function Pd(n = {}) {
  return {
    id: n.id ?? "sum",
    accepts: (e) => wo(e, n),
    init: ll,
    add: cl,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function Bd(n = {}) {
  return {
    id: n.id ?? "mean",
    accepts: (e) => wo(e, n),
    init: ll,
    add: cl,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function ul(n, e) {
  return {
    id: e.id ?? n,
    accepts: (t) => wo(t, e),
    init: () => ({ value: null, count: 0, unitKey: null, mixed: !1 }),
    add(t, r) {
      const o = r.value, i = r.unit ?? "";
      let s = t.unitKey, a = t.unit, l = t.mixed;
      return s === null ? (s = i, a = r.unit) : s !== i && (l = !0), {
        value: t.value === null ? o : n === "min" ? Math.min(t.value, o) : Math.max(t.value, o),
        count: t.count + 1,
        unitKey: s,
        ...a !== void 0 ? { unit: a } : {},
        mixed: l
      };
    },
    finish(t) {
      return t.mixed ? { value: null, status: "mixed" } : t.count === 0 || t.value === null ? { value: null, status: "empty" } : { value: t.value, ...t.unit !== void 0 ? { unit: t.unit } : {} };
    }
  };
}
function Kd(n = {}) {
  return ul("min", n);
}
function Hd(n = {}) {
  return ul("max", n);
}
function _d(n = {}) {
  return {
    id: n.id ?? "range",
    accepts: (e) => wo(e, n),
    init: () => ({ min: null, max: null, count: 0, unitKey: null, mixed: !1 }),
    add(e, t) {
      const r = t.value, o = t.unit ?? "";
      let i = e.unitKey, s = e.unit, a = e.mixed;
      return i === null ? (i = o, s = t.unit) : i !== o && (a = !0), {
        min: e.min === null ? r : Math.min(e.min, r),
        max: e.max === null ? r : Math.max(e.max, r),
        count: e.count + 1,
        unitKey: i,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(e) {
      return e.mixed ? { value: null, status: "mixed" } : e.count === 0 || e.min === null || e.max === null ? { value: null, status: "empty" } : { value: e.max - e.min, ...e.unit !== void 0 ? { unit: e.unit } : {} };
    }
  };
}
function Ky(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxValues ?? 1e5));
  return {
    id: n.id ?? "median",
    accepts: (t) => wo(t, n),
    init: () => ({ values: [], count: 0, overflow: !1, limit: e, unitKey: null, mixed: !1 }),
    add(t, r) {
      const o = r.unit ?? "";
      let i = t.unitKey, s = t.unit, a = t.mixed;
      i === null ? (i = o, s = r.unit) : i !== o && (a = !0);
      const l = t.overflow || t.values.length >= e;
      return {
        ...t,
        values: l ? t.values : [...t.values, r.value],
        count: t.count + 1,
        overflow: l,
        unitKey: i,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(t) {
      if (t.mixed) return { value: null, status: "mixed" };
      if (t.overflow)
        return { value: null, status: "error", error: `Too many values for median (limit ${t.limit}).` };
      if (t.count === 0) return { value: null, status: "empty" };
      const r = [...t.values].sort((s, a) => s - a), o = Math.floor(r.length / 2);
      return { value: r.length % 2 === 1 ? r[o] : (r[o - 1] + r[o]) / 2, ...t.unit !== void 0 ? { unit: t.unit } : {} };
    }
  };
}
function js(n) {
  if (n === null) return "null";
  if (n === void 0) return "undefined";
  if (typeof n == "object")
    try {
      return `object:${JSON.stringify(n)}`;
    } catch {
      return "object:[unserializable]";
    }
  return `${typeof n}:${String(n)}`;
}
function Hy(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxDistinct ?? 5e4)), t = n.accepts ?? ((o) => o.error === void 0 && o.blank !== !0 && o.value !== null && o.value !== void 0), r = n.keyOf ?? ((o) => js(o.value));
  return {
    id: n.id ?? "unique",
    accepts: t,
    init: () => ({ keys: /* @__PURE__ */ new Set(), count: 0, overflow: !1, limit: e }),
    add(o, i) {
      if (o.overflow) return { ...o, count: o.count + 1 };
      let s;
      try {
        s = r(i);
      } catch {
        s = void 0;
      }
      const a = typeof s == "string" ? s : js(s);
      if (o.keys.has(a)) return { ...o, count: o.count + 1 };
      if (o.keys.size >= o.limit) return { ...o, count: o.count + 1, overflow: !0 };
      const l = new Set(o.keys);
      return l.add(a), { ...o, keys: l, count: o.count + 1, overflow: !1 };
    },
    finish(o) {
      return o.overflow ? { value: null, status: "error", error: `Too many distinct values (limit ${o.limit}).` } : { value: o.keys.size, status: o.count === 0 ? "empty" : "ok" };
    }
  };
}
function _y(n = {}) {
  const e = [], t = (r, o) => r ?? o;
  return t(n.count, !0) && e.push(Ld()), t(n.sum, !0) && e.push(Pd()), t(n.mean, !0) && e.push(Bd()), t(n.min, !0) && e.push(Kd()), t(n.max, !0) && e.push(Hd()), t(n.range, !0) && e.push(_d()), e;
}
function Wd(n, e = {}) {
  const t = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let o = !1;
  const i = () => {
    var l;
    return o || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = al(n, e);
  return {
    promise: new Promise((l) => {
      if (i()) {
        l(s.cancelled());
        return;
      }
      const c = sl(n.selection, n.bounds), u = () => {
        var d, p;
        if (i()) {
          l(s.cancelled());
          return;
        }
        const f = Date.now();
        let h = 0;
        for (; h < t; ) {
          const g = c.next();
          if (g.done) {
            const w = s.result();
            if (i()) {
              l(s.cancelled());
              return;
            }
            (d = e.onDone) == null || d.call(e, w), l(w);
            return;
          }
          if (h++, !s.addCell(g.value).ok) {
            const w = s.result();
            i() || (p = e.onDone) == null || p.call(e, w), l(w);
            return;
          }
          if (Date.now() - f > 12) break;
        }
        r(u);
      };
      r(u);
    }),
    cancel() {
      o = !0;
    }
  };
}
function Vs(n) {
  return n.status === "cancelled" ? { status: "idle", result: null } : {
    status: n.status === "error" ? "error" : n.status === "empty" ? "empty" : "ready",
    result: n,
    ...n.error !== void 0 ? { error: n.error } : {}
  };
}
function Wy(n, e = {}) {
  const t = e.enabled ?? !0, r = e.chunked ?? !0, o = e.chunkSize, [i, s] = he({ status: "idle", result: null });
  return ge(() => {
    if (!t || !n) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = $d(n);
      return s(Vs(c)), () => {
        a = !1;
      };
    }
    const l = Wd(n, {
      ...o !== void 0 ? { chunkSize: o } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(Vs(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [n, t, r, o]), i;
}
function jd(n) {
  if (n.status === "mixed")
    return { text: "Mixed units", copyable: !1, ariaLabel: `${n.id}: mixed units` };
  if (n.status === "error" || n.value === null) {
    const r = n.error ?? "Unavailable";
    return { text: r, copyable: !1, ariaLabel: `${n.id}: ${r}` };
  }
  let e;
  if (typeof n.value == "number") e = String(n.value);
  else if (typeof n.value == "object")
    try {
      e = JSON.stringify(n.value);
    } catch {
      e = String(n.value);
    }
  else e = String(n.value);
  return { text: n.unit ? `${e} ${n.unit}` : e };
}
const $o = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] px-2.5 py-1 text-xs text-[color:var(--ui-text)] shadow-sm";
function jy({
  state: n,
  format: e = jd,
  ariaLabel: t = "Selection summary",
  emptyLabel: r = "No values selected",
  pendingLabel: o = "Calculating…",
  errorLabel: i = "Summary unavailable",
  copyLabel: s,
  onCopy: a,
  hideCopy: l = !1,
  className: c = "",
  testId: u
}) {
  var N;
  const { icon: f, box: h } = _a(), [d, p] = he(null), g = I(null);
  if (ge(() => () => {
    g.current && clearTimeout(g.current);
  }, []), n.status === "idle") return null;
  const b = u ? { "data-testid": u } : {};
  if (n.status === "pending")
    return /* @__PURE__ */ m(
      "div",
      {
        ...b,
        role: "status",
        "aria-label": t,
        "aria-busy": "true",
        "data-stats-status": "pending",
        className: `${$o} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-text-muted)]", children: o })
      }
    );
  if (n.status === "error" || !n.result) {
    const k = n.error ?? ((N = n.result) == null ? void 0 : N.error) ?? i;
    return /* @__PURE__ */ m(
      "div",
      {
        ...b,
        role: "status",
        "aria-label": t,
        "data-stats-status": "error",
        className: `${$o} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-danger-text)]", role: "alert", children: k })
      }
    );
  }
  const w = n.result, x = n.status === "empty" ? [] : w.stats.filter((k) => k.status !== "empty" && k.contributing > 0).map((k) => {
    const v = e(k, w);
    return { stat: k, view: typeof v == "string" ? { text: v } : v };
  }).filter((k) => k.view.text.trim().length > 0);
  if (x.length === 0)
    return /* @__PURE__ */ m(
      "div",
      {
        ...b,
        role: "status",
        "aria-label": t,
        "data-stats-status": "empty",
        className: `${$o} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-text-muted)]", children: r })
      }
    );
  const S = (k, v) => {
    var A;
    const T = v.copyText ?? v.text;
    try {
      a ? a(T, k) : (A = navigator.clipboard) == null || A.writeText(T).catch(() => {
      });
    } catch {
    }
    p(k.id), g.current && clearTimeout(g.current), g.current = setTimeout(() => {
      g.current = null, p(null);
    }, 1200);
  };
  return /* @__PURE__ */ m(
    "div",
    {
      ...b,
      role: "status",
      "aria-label": t,
      "data-stats-status": "ready",
      className: `${$o} flex-wrap ${c}`,
      children: x.map(({ stat: k, view: v }) => {
        const T = !l && v.copyable !== !1 && (v.copyText ?? v.text).length > 0, A = d === k.id;
        return /* @__PURE__ */ L(
          "span",
          {
            "data-stat-id": k.id,
            "data-stat-status": k.status,
            className: "inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ m(
                "span",
                {
                  "aria-label": v.ariaLabel,
                  className: k.status === "error" ? "tabular-nums text-[color:var(--ui-danger-text)]" : k.status === "mixed" ? "tabular-nums text-[color:var(--ui-warning-text)]" : "tabular-nums text-[color:var(--ui-text)]",
                  children: v.text
                }
              ),
              T && /* @__PURE__ */ m(
                "button",
                {
                  type: "button",
                  "aria-label": A ? "Copied" : s ? s(k) : `Copy ${k.id}`,
                  title: A ? "Copied" : "Copy value",
                  "data-copy-stat": k.id,
                  onMouseDown: (C) => C.preventDefault(),
                  onClick: () => S(k, v),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)]",
                  style: { width: h, height: h },
                  children: A ? /* @__PURE__ */ m(yi, { size: f, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ m(Ga, { size: f, strokeWidth: 2, "aria-hidden": !0 })
                }
              )
            ]
          },
          k.id
        );
      })
    }
  );
}
function Vd(n) {
  var i, s;
  const e = (i = n.rawOverride) == null ? void 0 : i.trim(), t = (s = n.explanation) == null ? void 0 : s.trim(), r = n.origin, o = n.canReset ?? (r === "explicit" || r === "relative");
  return {
    value: n.value,
    origin: r,
    ...e ? { rawOverride: e } : {},
    ...t ? { explanation: t } : {},
    canReset: o,
    ...n.resetLabel ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey ? { sourceKey: n.sourceKey } : {}
  };
}
function Vy(n) {
  const e = n.origin ?? (n.relative ? "relative" : n.overridden ? "explicit" : n.inherited ? "inherited" : "computed"), t = e === "explicit" || e === "relative", r = n.canReset ?? (n.overridden !== void 0 || n.relative !== void 0 ? n.overridden === !0 || n.relative === !0 : t);
  return Vd({
    value: n.value,
    origin: e,
    ...n.rawOverride !== void 0 ? { rawOverride: n.rawOverride } : {},
    ...n.explanation !== void 0 ? { explanation: n.explanation } : {},
    canReset: r,
    ...n.resetLabel !== void 0 ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey !== void 0 ? { sourceKey: n.sourceKey } : {}
  });
}
const dl = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function Yy(n) {
  return dl[n];
}
function Yd(n) {
  var a, l;
  const e = n.origin === "computed" || n.origin === "inherited" || n.origin === "default", t = n.origin === "relative", r = dl[n.origin], o = (a = n.explanation) == null ? void 0 : a.trim(), i = (l = n.rawOverride) == null ? void 0 : l.trim();
  let s = o || r;
  if (i) {
    const c = t ? "expression" : "override";
    s.includes(i) || (s = `${s} · ${c}: ${i}`);
  }
  return {
    tone: e ? "muted" : "normal",
    showExpression: t,
    originLabel: r,
    sourceText: s
  };
}
function qd(n) {
  return n.canReset === !0;
}
function Gd(n) {
  var e;
  return ((e = n.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function Jd(n) {
  return n == null ? "" : String(n);
}
function qy({
  ghost: n,
  format: e = Jd,
  onReset: t,
  resetLabel: r,
  expressionIndicator: o = "±",
  ariaLabel: i,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = _a(), u = Yd(n), f = e(n.value), h = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", d = !!t && qd(n), p = r || Gd(n), g = /* @__PURE__ */ L(
    "span",
    {
      tabIndex: 0,
      "data-ghost-origin": n.origin,
      "data-ghost-tone": u.tone,
      "data-ghost-relative": u.showExpression ? "true" : void 0,
      ...i ? { "aria-label": i } : {},
      title: u.sourceText,
      className: `inline-flex items-center gap-1 rounded-[var(--ui-radius-btn)] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-focus)] ${h}`,
      children: [
        /* @__PURE__ */ m("span", { className: "tabular-nums", children: f }),
        u.showExpression && o !== !1 && /* @__PURE__ */ m(
          "span",
          {
            "data-ghost-indicator": !0,
            "aria-hidden": "true",
            className: "text-[0.7em] leading-none text-[color:var(--ui-text-muted)]",
            children: o
          }
        )
      ]
    }
  );
  return /* @__PURE__ */ L(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": n.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ m(Gn, { content: u.sourceText, children: g }) : g,
        d && /* @__PURE__ */ m(
          "button",
          {
            type: "button",
            "aria-label": p,
            title: p,
            "data-ghost-reset": !0,
            onMouseDown: (b) => b.preventDefault(),
            onClick: () => t == null ? void 0 : t(n),
            className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
            style: { width: c, height: c },
            children: /* @__PURE__ */ m(lo, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const Gt = 1900, Jt = 2100;
function or(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function dn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function er(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, o = Number(e[3]);
  return r < 0 || r > 11 || o < 1 || o > or(t, r) ? null : { year: t, month: r, day: o };
}
function fl(n, e, t) {
  const r = n * 12 + e + t;
  let o = Math.floor(r / 12), i = (r % 12 + 12) % 12;
  return o < Gt && (o = Gt, i = 0), o > Jt && (o = Jt, i = 11), { year: o, month: i };
}
function qn(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < Gt || r.year > Jt ? null : r;
}
function Wi(n, e) {
  const t = fl(n.year, n.month, e);
  if (t.year < Gt || t.year > Jt) return null;
  const r = Math.min(n.day, or(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Ud(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Xd(n, e, t = {}) {
  const r = er(n);
  if (!r) return n;
  let o = r;
  switch (e) {
    case "ArrowLeft":
      o = qn(r, -1);
      break;
    case "ArrowRight":
      o = qn(r, 1);
      break;
    case "ArrowUp":
      o = qn(r, -7);
      break;
    case "ArrowDown":
      o = qn(r, 7);
      break;
    case "Home":
      o = qn(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      o = qn(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      o = Wi(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      o = Wi(r, t.shiftKey ? 12 : 1);
      break;
  }
  return o ? dn(o.year, o.month, o.day) : n;
}
const Zd = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function hl(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Zd);
}
function Qd(n, e) {
  const t = er(n);
  return t ? hl(t.year, t.month, t.day, e) : n;
}
function Gr(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function ef(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function tf(n, e, t, r = {}) {
  const o = hl(n, e, t, r.locale);
  return r.today ? `${o}, ${ef(r.locale)}` : o;
}
const us = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function Le(n, e) {
  return { status: "invalid", code: n, message: e };
}
function Ys(n, e, t) {
  return n < Gt || n > Jt ? Le("out-of-range", `Date must be between ${Gt} and ${Jt}.`) : e < 0 || e > 11 || t < 1 || t > or(n, e) ? Le("invalid", "Enter a valid date.") : { status: "valid", value: dn(n, e, t) };
}
function nf(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (r) {
    const a = Number(r[1]), l = Number(r[2]) - 1, c = Number(r[3]);
    return l < 0 || l > 11 || c < 1 || c > or(a, l) ? Le("invalid", "Enter a valid date.") : Ys(a, l, c);
  }
  if (!e.order)
    return /^(?:\d{1,2}[/.]\d{1,2}[/.]\d{4}|\d{4}[/.]\d{1,2}[/.]\d{1,2})$/.test(t) ? Le("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.") : Le("invalid", "Enter a date as YYYY-MM-DD.");
  let o, i, s;
  if (e.order === "ymd") {
    const a = /^(\d{4})[/.](\d{1,2})[/.](\d{1,2})$/.exec(t);
    if (!a) return Le("invalid", "Enter a date as YYYY-MM-DD.");
    o = Number(a[1]), i = Number(a[2]) - 1, s = Number(a[3]);
  } else {
    const a = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t);
    if (!a) return Le("invalid", "Enter a date as YYYY-MM-DD.");
    const l = Number(a[1]), c = Number(a[2]);
    o = Number(a[3]), s = e.order === "dmy" ? l : c, i = e.order === "dmy" ? c - 1 : l - 1;
  }
  return i < 0 || i > 11 || s < 1 || s > or(o, i) ? Le("invalid", "Enter a valid date.") : Ys(o, i, s);
}
function Gy(n, e = "iso") {
  const t = er(n);
  if (!t) return n;
  const r = String(t.year), o = String(t.month + 1).padStart(2, "0"), i = String(t.day).padStart(2, "0");
  switch (e) {
    case "dmy":
      return `${i}/${o}/${r}`;
    case "mdy":
      return `${o}/${i}/${r}`;
    default:
      return `${r}-${o}-${i}`;
  }
}
function rf(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (/^\s*[+-]/.test(e)) return Le("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(e))
    return Le("date-time-unit", "Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.");
  const t = e.replace(/\s+and\s+/g, " ").trim(), r = /(\d+)\s*(mo|[dwy])/g;
  let o = 0, i = 0, s = 0, a = 0, l;
  for (; (l = r.exec(t)) !== null; ) {
    if (t.slice(a, l.index).trim() !== "")
      return Le("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    s++;
    const c = Number(l[1]);
    if (!Number.isSafeInteger(c)) return Le("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    switch (l[2]) {
      case "mo":
        o += c;
        break;
      case "y":
        o += c * 12;
        break;
      case "w":
        i += c * 7;
        break;
      case "d":
        i += c;
        break;
    }
    a = l.index + l[0].length;
  }
  return s === 0 || t.slice(a).trim() !== "" ? Le("invalid", "Enter a calendar offset like 1d, 2w or 1mo.") : !Number.isSafeInteger(o) || !Number.isSafeInteger(i) ? Le("invalid", "Calendar offset is too large.") : { status: "valid", value: { months: o, days: i } };
}
function pl(n, e) {
  const t = er(n);
  if (!t) return Le("invalid", "Enter a valid ISO date.");
  if (t.year < Gt || t.year > Jt)
    return Le("out-of-range", `Date must be between ${Gt} and ${Jt}.`);
  let r = t;
  if (e.months !== 0) {
    const o = Wi(r, e.months);
    if (!o) return Le("out-of-range", `Date must be between ${Gt} and ${Jt}.`);
    r = o;
  }
  if (e.days !== 0) {
    const o = qn(r, e.days);
    if (!o) return Le("out-of-range", `Date must be between ${Gt} and ${Jt}.`);
    r = o;
  }
  return { status: "valid", value: dn(r.year, r.month, r.day) };
}
const of = /^([01]\d|2[0-3]):([0-5]\d)$/;
function sf(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (e.startsWith("+") || e.startsWith("-"))
    return Le("invalid-clock", "Enter a concrete clock time like 7:30 or 19:30.");
  const t = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(e);
  if (!t) return Le("invalid-clock", "Enter a clock time like 7:30, 730 or 19:30.");
  let r = Number(t[1]);
  const o = t[2] !== void 0 ? Number(t[2]) : 0;
  if (!Number.isInteger(r) || o > 59)
    return Le("invalid-clock", "Enter a valid clock time.");
  const i = t[3];
  if (i) {
    if (r < 1 || r > 12) return Le("invalid-clock", "AM/PM clock hours run 1–12.");
    i.startsWith("p") && r !== 12 && (r += 12), i.startsWith("a") && r === 12 && (r = 0);
  } else if (r > 23)
    return Le("invalid-clock", "Enter a clock time between 00:00 and 23:59.");
  return { status: "valid", value: `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}` };
}
function ml(n) {
  const e = of.exec(String(n ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function af(n, e = "24h") {
  const t = ml(n);
  if (t === null) return String(n ?? "");
  const r = Math.floor(t / 60), o = t % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(o).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}`;
}
function lf(n, e) {
  const t = ml(n);
  if (t === null || !Number.isFinite(e)) return null;
  const r = t + e, o = Math.floor(r / 1440), i = (r % 1440 + 1440) % 1440, s = Math.floor(i / 60), a = i % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: o,
    totalMinutes: r
  };
}
function ds(n, e = {}) {
  let t = String(n ?? "").trim().toLowerCase();
  if (!t) return { status: "empty" };
  let r = 1;
  if (t.startsWith("-") || t.startsWith("+")) {
    if (!e.allowNegative) return Le("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
    if (r = t.startsWith("-") ? -1 : 1, t = t.slice(1).trim(), !t) return Le("invalid-duration", "Enter an elapsed duration.");
  }
  if (e.allowElapsedColon) {
    const a = /^(\d+):([0-5]\d)$/.exec(t);
    if (a) {
      const l = Number(a[1]) * 60 + Number(a[2]);
      return { status: "valid", value: r * l };
    }
  }
  if (/\d\s*(?:mo|[dwy])/.test(t))
    return Le("invalid-duration", "Use hours (h) and minutes (m) for elapsed durations.");
  const o = t.replace(/\s+and\s+/g, " ").trim();
  if (/^\d+$/.test(o)) {
    const a = Number(o);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : Le("invalid-duration", "Duration is too large.");
  }
  const i = /^(\d+)\s*m$/.exec(o);
  if (i) {
    const a = Number(i[1]);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : Le("invalid-duration", "Duration is too large.");
  }
  const s = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(o);
  if (s) {
    const a = Number(s[1]), l = s[2] !== void 0 ? Number(s[2]) : 0;
    if (l > 59) return Le("invalid-duration", "Enter minutes below 60 (use 1h 30m, not 1h 90m).");
    const c = a * 60 + l;
    return Number.isSafeInteger(c) ? { status: "valid", value: r * c } : Le("invalid-duration", "Duration is too large.");
  }
  return Le("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
}
function cf(n, e = {}) {
  if (!Number.isFinite(n)) return "";
  const t = n < 0, r = Math.round(Math.abs(n)), o = Math.floor(r / 60), i = r % 60, s = t ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${o}:${String(i).padStart(2, "0")}` : a === "compact" ? o > 0 && i > 0 ? `${s}${o}h${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m` : o > 0 && i > 0 ? `${s}${o}h ${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m`;
}
function uf(n) {
  return n === "×" ? "*" : n === "÷" ? "/" : n === "+" || n === "-" || n === "*" || n === "/" ? n : null;
}
function df(n) {
  const e = String(n ?? "").trimStart();
  if (!e) return { status: "empty" };
  const t = uf(e[0]);
  if (!t)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: t, operand: r } : { status: "incomplete", operator: t };
}
function io(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n;
}
function ff(n) {
  const e = String(n ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function hf(n, e, t, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const o = rf(t);
  if (o.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (o.status === "invalid")
    return o.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: o.message } : { ok: !1, code: "unsupported-operand", message: o.message };
  const i = o.value, s = e === "-" ? { months: -i.months, days: -i.days } : i, l = (r ?? pl)(n, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function pf(n, e, t) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = ds(t);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const o = e === "-" ? -r.value : r.value, i = lf(n, o);
  return i ? { ok: !0, value: i.time, dayCarry: i.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function mf(n, e, t, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = ds(t);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? n + l.value : n - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const o = ff(t);
  if (!o.ok) return o;
  if (e === "/" && o.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const i = e === "*" ? n * o.value : n / o.value;
  if (!Number.isFinite(i)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(i);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function gl(n, e, t) {
  const r = df(t);
  if (r.status === "empty") return { status: "empty" };
  if (r.status === "incomplete" || r.status === "invalid") return r;
  const { operator: o, operand: i } = r;
  if (!n.supportedOperators.includes(o)) {
    const u = n.kind === "clock" ? "Clocks cannot be multiplied or divided." : n.kind === "date" ? "Dates accept only + or - calendar offsets." : "This adjustment is not supported.";
    return { status: "invalid", operator: o, code: "unsupported-operator", message: u };
  }
  const s = n.adjust(e, o, i);
  if (!s.ok)
    return { status: "invalid", operator: o, code: s.code, message: s.message };
  const a = n.format(e), l = n.format(s.value), c = io(o);
  return {
    status: "valid",
    operator: o,
    operandRaw: i,
    value: s.value,
    ...s.dayCarry !== void 0 ? { dayCarry: s.dayCarry } : {},
    display: {
      left: a,
      operator: o,
      right: i,
      result: l,
      text: `${a} ${c} ${i} → ${l}`
    }
  };
}
function Jy(n = {}) {
  const e = n.shift ?? pl;
  return {
    kind: "date",
    supportedOperators: us.date,
    parse: n.parse ?? ((t) => nf(t, { ...n.order ? { order: n.order } : {} })),
    format: n.format ?? ((t) => t),
    adjust: n.adjust ?? ((t, r, o) => hf(t, r, o, e)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Uy(n = {}) {
  const e = n.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: us.clock,
    parse: n.parse ?? sf,
    format: n.format ?? ((t) => af(t, e)),
    adjust: n.adjust ?? pf,
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Xy(n = {}) {
  const e = n.style ?? "h-m", t = { ...n.round ? { round: n.round } : {} };
  return {
    kind: "duration",
    supportedOperators: us.duration,
    parse: n.parse ?? ds,
    format: n.format ?? ((r) => cf(r, { style: e })),
    adjust: n.adjust ?? ((r, o, i) => mf(r, o, i, t)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Zy(n, e, t, r = {}) {
  const o = String(t ?? "").trim(), i = n.parse(o);
  return i.status === "empty" ? r.emptyMeansClear ?? !0 ? {
    ok: !0,
    status: "empty",
    raw: o,
    value: null,
    targets: e.map((a) => ({ key: a.key, value: null }))
  } : { ok: !1, status: "empty", raw: o, value: null, targets: [] } : i.status === "invalid" ? {
    ok: !1,
    status: "invalid",
    raw: o,
    value: null,
    error: { code: i.code, message: i.message },
    targets: []
  } : {
    ok: !0,
    status: "valid",
    raw: o,
    value: i.value,
    targets: e.map((s) => ({ key: s.key, value: i.value }))
  };
}
function Qy(n, e) {
  let t = 0;
  const r = e.map((o) => {
    const i = n.parse(String(o.raw ?? "").trim());
    return i.status === "valid" ? { key: o.key, value: i.value, blank: !1 } : i.status === "empty" ? { key: o.key, value: null, blank: !0 } : (t++, {
      key: o.key,
      value: null,
      blank: !1,
      error: { code: i.code, message: i.message }
    });
  });
  return { ok: t === 0, cells: r, errors: t };
}
function yl(n, e) {
  const t = String(e ?? "");
  if (n.length === 0)
    return {
      ok: !1,
      status: "empty",
      targets: [],
      updates: {}
    };
  if (new Set(n.map((d) => d.adapter.kind)).size > 1) {
    const d = {
      code: "incompatible-kind",
      message: "Select cells of one date/time kind before adjusting."
    };
    return {
      ok: !1,
      status: "invalid",
      error: d,
      targets: n.map((p) => ({ key: p.key, base: p.value, error: d })),
      updates: {}
    };
  }
  const o = [], i = {};
  let s, a, l, c = !1, u = !1, f = !1;
  for (const d of n) {
    const p = gl(d.adapter, d.value, t);
    if (p.status === "empty") {
      f = !0, o.push({ key: d.key, base: d.value });
      continue;
    }
    if (p.status === "incomplete") {
      c = !0, a = p.operator, o.push({ key: d.key, base: d.value });
      continue;
    }
    if (p.status === "invalid") {
      u = !0, a = p.operator;
      const g = { code: p.code, message: p.message };
      s || (s = g), o.push({ key: d.key, base: d.value, error: g });
      continue;
    }
    a = p.operator, l = p.operandRaw, i[d.key] = p.value, o.push({
      key: d.key,
      base: d.value,
      value: p.value,
      preview: p.display,
      ...p.dayCarry !== void 0 ? { dayCarry: p.dayCarry } : {}
    });
  }
  if (u)
    return {
      ok: !1,
      status: "invalid",
      ...a ? { operator: a } : {},
      ...l !== void 0 ? { operandRaw: l } : {},
      ...s ? { error: s } : {},
      targets: o,
      updates: {}
    };
  if (c)
    return {
      ok: !1,
      status: "incomplete",
      ...a ? { operator: a } : {},
      ...l !== void 0 ? { operandRaw: l } : {},
      targets: o,
      updates: {}
    };
  if (f)
    return { ok: !1, status: "empty", targets: o, updates: {} };
  if (!o.every((d) => d.error === void 0 && d.value !== void 0)) {
    const d = { code: "unsupported-operand", message: "All selected targets must accept the same adjustment." };
    return {
      ok: !1,
      status: "invalid",
      error: d,
      targets: o.map((p) => ({ ...p, error: d })),
      updates: {}
    };
  }
  return {
    ok: !0,
    status: "valid",
    ...a ? { operator: a } : {},
    ...l !== void 0 ? { operandRaw: l } : {},
    targets: o,
    updates: i
  };
}
function ev(n, e, t) {
  const r = e.map((o) => ({
    key: o.key,
    value: o.value,
    adapter: n
  }));
  return yl(r, t);
}
function tv(n, e) {
  return yl(n, e);
}
const gf = /* @__PURE__ */ new Set(["+", "-", "*", "/", "×", "÷"]);
function yf(n, e, t, r = {}) {
  var u, f;
  const o = String(t ?? "").trim();
  if (!o) return { kind: "empty", status: "empty", draft: "", raw: "" };
  const i = o.startsWith("="), s = i ? o.slice(1).trimStart() : o, a = r.directOperator === !0 && !i && s.length > 0 && gf.has(s[0]);
  if (i || a) {
    const h = e == null ? void 0 : n.format(e);
    if (!s.trim())
      return { kind: "math", status: "incomplete", draft: o, ...h ? { left: h } : {} };
    if (e == null)
      return { kind: "math", status: "invalid", draft: o, error: {
        code: "missing-base",
        message: "Enter a current value before using a calculation."
      } };
    const d = gl(n, e, s);
    if (d.status === "empty")
      return { kind: "math", status: "incomplete", draft: o, ...h ? { left: h } : {} };
    if (d.status === "incomplete")
      return {
        kind: "math",
        status: "incomplete",
        draft: o,
        ...h ? { left: h } : {},
        operator: d.operator,
        right: `${io(d.operator)} `
      };
    if (d.status === "invalid")
      return {
        kind: "math",
        status: "invalid",
        draft: o,
        ...h ? { left: h } : {},
        ...d.operator ? { operator: d.operator } : {},
        ...d.operator && h ? { right: `${io(d.operator)} ${s.slice(1).trim()}` } : {},
        error: { code: d.code, message: d.message }
      };
    const p = r.baseIsLinked === !0, g = p ? (u = n.anchor) == null ? void 0 : u.fixedOverrideNote : void 0, b = io(d.operator);
    return {
      kind: "math",
      status: "valid",
      draft: o,
      value: d.value,
      display: n.format(d.value),
      ...h ? { left: h } : {},
      right: `${b} ${d.operandRaw}`,
      operator: d.operator,
      operandRaw: d.operandRaw,
      ...d.dayCarry !== void 0 ? { dayCarry: d.dayCarry } : {},
      ...p ? { fixedOverride: !0 } : {},
      ...g ? { note: g } : {}
    };
  }
  const l = r.keepsLiveExpression ?? ((f = n.anchor) == null ? void 0 : f.keepsLiveExpression);
  if (l != null && l(o))
    return { kind: "live", status: "live", draft: o, raw: o };
  const c = n.parse(o);
  return c.status === "empty" ? { kind: "empty", status: "empty", draft: o, raw: "" } : c.status === "invalid" ? {
    kind: "plain",
    status: "invalid",
    draft: o,
    error: { code: c.code, message: c.message }
  } : {
    kind: "plain",
    status: "valid",
    draft: o,
    value: c.value,
    display: n.format(c.value)
  };
}
function vf(n) {
  return n === 1 ? "+1 day" : n === -1 ? "-1 day" : `${n > 0 ? "+" : ""}${n} days`;
}
function bf(n, e, t = {}) {
  var r;
  if (n.status === "empty" || n.status === "live") return null;
  if (n.status === "invalid") {
    const o = ((r = n.error) == null ? void 0 : r.message) ?? "Enter a valid value.";
    return { status: "invalid", text: o, error: o };
  }
  if (n.status === "incomplete") {
    const o = n.left ?? t.baseLabel ?? "", i = n.right ?? "";
    return {
      status: "incomplete",
      text: `${o ? `${o} ` : ""}${i}…`,
      result: "…",
      ...o && n.operator ? { equation: { left: o, right: i, result: "" } } : {},
      detail: n.operator ? "Finish the adjustment." : "Enter an adjustment like +2h 5m."
    };
  }
  if (n.kind === "math" && n.value !== void 0 && n.operator && n.operandRaw !== void 0) {
    const o = n.left ?? t.baseLabel ?? "", i = n.right ?? `${io(n.operator)} ${n.operandRaw}`, s = n.display ?? e.format(n.value), a = [];
    return n.dayCarry && a.push(vf(n.dayCarry)), n.note && a.push(n.note), {
      status: "valid",
      text: `${o ? `${o} ` : ""}${i} → ${s}`,
      result: s,
      ...o ? { equation: { left: o, right: i, result: "" } } : {},
      ...a.length ? { detail: a.join(" · ") } : {}
    };
  }
  if (n.kind === "plain" && n.status === "valid") {
    if (!t.showLiteralPreview) return null;
    const o = n.display ?? (n.value !== void 0 ? e.format(n.value) : "");
    return o ? { status: "valid", text: o, result: o } : null;
  }
  return null;
}
function xf(n, e, t) {
  var o;
  if (n.kind === "live") {
    const i = ((o = t.livePreview) == null ? void 0 : o.call(t, n.draft)) ?? null;
    return { preview: i, error: !!(i != null && i.error) };
  }
  const r = bf(n, e, {
    showLiteralPreview: t.showLiteralPreview,
    ...t.baseLabel !== void 0 ? { baseLabel: t.baseLabel } : {}
  });
  if (!r) return { preview: null, error: !1 };
  if (r.status === "invalid") {
    const i = r.error ?? r.text;
    return { preview: { result: i, error: i }, error: !0 };
  }
  return r.status === "incomplete" ? {
    preview: {
      result: r.result ?? "…",
      ...r.equation ? { equation: r.equation } : {},
      ...r.detail ? { detail: r.detail } : {}
    },
    error: !1
  } : r.equation ? {
    preview: {
      result: r.result ?? "",
      equation: r.equation,
      ...r.detail ? { detail: r.detail } : {}
    },
    error: !1
  } : {
    preview: {
      result: r.result ?? r.text,
      ...r.detail ? { detail: r.detail } : {}
    },
    error: !1
  };
}
function nv({
  value: n,
  onChange: e,
  adapter: t,
  baseValue: r,
  directOperator: o = !1,
  keepsLiveExpression: i,
  baseIsLinked: s = !1,
  livePreview: a,
  onCommit: l,
  onCancel: c,
  onKeyDown: u,
  onBlur: f,
  onFocus: h,
  autoFocus: d = !1,
  selectAllOnOpen: p = !1,
  readOnly: g = !1,
  disabled: b = !1,
  ariaLabel: w = "Value",
  placeholder: x,
  bare: S = !1,
  variant: N,
  className: k,
  inputClassName: v,
  inputStyle: T,
  previewPlacement: A = "popover",
  showPreviewWhen: C = "always",
  showLiteralPreview: H = !1,
  commitOnBlur: $ = !1,
  tabBehavior: Q = "native",
  enterMovement: B = "stay",
  testId: E
}) {
  const P = Je(), _ = kn("md"), W = kn("sm"), z = P.coarse && P.scale > 0, le = I(null), K = I(!1), ue = I(!1), [ye, we] = he(!1), U = Or(), q = Ye(
    () => yf(t, r ?? null, n, {
      directOperator: o,
      ...i ? { keepsLiveExpression: i } : {},
      baseIsLinked: s
    }),
    [t, r, n, o, i, s]
  ), Me = Ye(
    () => r == null ? void 0 : t.format(r),
    [t, r]
  ), Te = xf(q, t, {
    showLiteralPreview: H,
    ...Me !== void 0 ? { baseLabel: Me } : {},
    ...a ? { livePreview: a } : {}
  }), Pe = q.kind === "plain" && q.status === "valid" && r !== null && r !== void 0 && Object.is(q.value, r) ? null : Te.preview, ve = Te.error, Z = q.status === "invalid" || q.status === "incomplete", ne = !b && !g && (C === "always" || ye || Z && n.trim() !== ""), te = !!Pe && ne, ce = N ?? (S ? "bare" : "field"), Se = !!(Pe != null && Pe.error) && Pe.error === Pe.result, Fe = Z;
  nt(() => {
    if (!d || b || g) return;
    const R = le.current;
    R && (R.focus(), p ? R.select() : R.setSelectionRange(R.value.length, R.value.length));
  }, []);
  const be = (R) => {
    if (b || g || Fe || K.current) return;
    K.current = !0;
    const G = {
      draft: n,
      kind: q.kind,
      status: q.status,
      raw: q.kind === "live" ? q.raw ?? q.draft : q.status === "empty" ? "" : q.draft,
      movement: R
    };
    q.value !== void 0 && (G.value = q.value), q.display !== void 0 && (G.display = q.display), q.fixedOverride && (G.fixedOverride = !0), q.dayCarry !== void 0 && (G.dayCarry = q.dayCarry), l == null || l(G);
  }, ht = (R) => {
    var G;
    if (!(b || g) && (u == null ? void 0 : u(R)) !== !0) {
      if (R.key === "Escape") {
        R.preventDefault(), R.stopPropagation(), K.current = !0, ue.current = !0, (G = le.current) == null || G.blur(), c == null || c();
        return;
      }
      if (R.key === "Enter" && !R.shiftKey) {
        if (Mn(R) || (R.preventDefault(), R.stopPropagation(), Fe)) return;
        be(B);
        return;
      }
      if (R.key === "Tab" && Q === "move") {
        if (R.preventDefault(), R.stopPropagation(), Fe) return;
        be(R.shiftKey ? "prev" : "next");
      }
    }
  }, Xe = () => {
    if (we(!1), ue.current) {
      ue.current = !1, K.current = !1, f == null || f();
      return;
    }
    $ && !Fe && be("stay"), f == null || f();
  }, pt = te && ve ? "border-[color:var(--ui-danger-text)]" : "", O = ce === "bare" ? `ui-touch-editable w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${v ?? ""}` : ce === "inline" ? `ui-touch-editable w-full min-w-0 rounded-[var(--ui-radius-input)] border border-transparent bg-transparent tabular-nums outline-none transition-colors hover:bg-[var(--ui-input-hover-bg)] focus:border-[color:var(--ui-input-focus-border)] focus:bg-[var(--ui-input-focus-bg)] disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${pt} ${v ?? ""}` : `${Zn("md")} w-full min-w-0 tabular-nums disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${pt} ${v ?? ""}`, V = ce === "bare" ? {
    display: "block",
    width: "100%",
    height: "100%",
    minHeight: 16,
    padding: 0,
    margin: 0,
    border: 0,
    outline: "none",
    background: "transparent",
    fontSize: z ? vo : "inherit",
    lineHeight: z ? `${Math.max(20, P.input.sm.lineHeight)}px` : "16px",
    fontFamily: "inherit",
    color: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    caretColor: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    ...T
  } : {
    ...ce === "field" ? _ : W,
    fontVariantNumeric: "tabular-nums",
    ...b ? { opacity: 0.55, cursor: "not-allowed" } : {},
    ...g && !b ? { cursor: "default" } : {},
    ...T
  }, X = /* @__PURE__ */ m(
    "input",
    {
      ref: le,
      type: "text",
      "data-datetime-entry": "",
      "data-datetime-kind": t.kind,
      "data-datetime-mode": q.kind,
      "data-datetime-status": q.status,
      "data-testid": E,
      value: n,
      readOnly: g,
      disabled: b,
      autoFocus: d && !b && !g,
      autoComplete: "off",
      autoCorrect: "off",
      spellCheck: !1,
      enterKeyHint: "done",
      "aria-label": w,
      "aria-invalid": te && ve ? !0 : void 0,
      "aria-describedby": te && (Pe != null && Pe.error) ? U : void 0,
      placeholder: x,
      className: O,
      style: V,
      onChange: (R) => {
        K.current = !1, ue.current = !1, e(R.target.value);
      },
      onFocus: () => {
        we(!0), h == null || h();
      },
      onKeyDown: ht,
      onBlur: Xe
    }
  ), Ee = te && Pe && (A === "below" && ce !== "bare" ? /* @__PURE__ */ m(
    vi,
    {
      preview: Pe,
      errorId: U,
      errorIsResult: Se,
      placement: "below"
    }
  ) : /* @__PURE__ */ m(
    ni,
    {
      open: !0,
      anchorRef: le,
      preview: Pe,
      errorId: U,
      errorIsResult: Se
    }
  ));
  return ce === "bare" ? /* @__PURE__ */ L(Sn, { children: [
    X,
    Ee
  ] }) : /* @__PURE__ */ L("div", { className: `flex min-w-0 flex-col gap-1 ${k ?? ""}`, children: [
    X,
    Ee
  ] });
}
function Un(n) {
  return String(n ?? "").trim().replace(/^=/, "").trim();
}
function rv(n) {
  const e = String(n ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: Un(e),
    raw: e
  };
}
function Tr(n, e) {
  return Number.isFinite(n) ? Math.max(0, Math.min(Math.trunc(n), e)) : e;
}
function vl(n, e) {
  const t = String(n ?? ""), r = Tr(e, t.length), o = t.slice(0, r), i = /[A-Za-z_][A-Za-z0-9_]*$/.exec(o), s = i ? i[0] : "";
  return { start: o.length - s.length, end: r, text: s };
}
function wf(n, e, t, r) {
  const o = String(n ?? ""), i = Tr(e, o.length);
  let s, a;
  return r ? (s = Tr(r.start, o.length), a = Math.max(s, Tr(r.end, o.length))) : (s = vl(o, i).start, a = i), { next: o.slice(0, s) + t + o.slice(a), caret: s + t.length };
}
function kf(n, e, t = {}) {
  const r = String(n ?? "");
  if (!r) return [];
  const o = t.valid !== !1, i = [];
  if (o && e) {
    const l = r.length, c = e.map((f) => ({
      decoration: f,
      start: Tr(f.start, l),
      end: Tr(f.end, l)
    })).filter((f) => f.end > f.start).sort((f, h) => f.start - h.start || h.end - f.end);
    let u = 0;
    for (const f of c)
      f.start < u || (i.push({ ...f.decoration, start: f.start, end: f.end }), u = f.end);
  }
  const s = [];
  let a = 0;
  for (const l of i)
    l.start > a && s.push({
      kind: "text",
      text: r.slice(a, l.start),
      start: a,
      end: l.start
    }), s.push({
      kind: "reference",
      text: r.slice(l.start, l.end),
      start: l.start,
      end: l.end,
      decoration: l
    }), a = l.end;
  return a < r.length && s.push({ kind: "text", text: r.slice(a), start: a, end: r.length }), s;
}
function Rr(n) {
  return n.category ?? n.kind;
}
function bl(n, e) {
  const t = String(e ?? "").split(/[\s,]+/).map((r) => r.trim().toLowerCase()).filter(Boolean);
  return t.length === 0 ? [...n] : n.filter((r) => {
    var i;
    const o = [
      r.key,
      r.label,
      r.kind,
      r.category ?? "",
      r.detail ?? "",
      r.example ?? "",
      r.keywords ?? "",
      r.insert ?? "",
      r.summary ?? "",
      ((i = r.result) == null ? void 0 : i.text) ?? ""
    ].join(`
`).toLowerCase();
    return t.every((s) => o.includes(s));
  });
}
function Sf(n, e = {}) {
  if (n.disabled) return "none";
  const t = n.action ?? "insert";
  return t === "none" ? "none" : e.showInsert !== !1 ? t === "copy" ? "none" : t === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function ji(n, e = {}) {
  const t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = Rr(o), s = t.get(i);
    s ? s.push(o) : t.set(i, [o]);
  }
  const r = [];
  for (const o of e.order ?? [])
    t.has(o) && r.push(o);
  for (const o of t.keys())
    r.includes(o) || r.push(o);
  return r.map((o) => {
    var i;
    return {
      key: o,
      label: ((i = e.labels) == null ? void 0 : i[o]) ?? o,
      entries: t.get(o) ?? []
    };
  });
}
function ov(n, e = {}) {
  return (t) => {
    if (e.enabled && !e.enabled(t)) return null;
    const r = (e.query ? e.query(t) : t.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const o = r ? bl(n, r) : [...n];
    if (o.length === 0) return null;
    const i = ji(o, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(n.map(Rr)).size > 1 && i.length > 0, c = i.map((f) => ({ key: f.key, label: f.label }));
    return {
      items: o.map((f) => ({
        id: f.key,
        label: f.label,
        ...f.detail ? { detail: f.detail } : {},
        ...l ? { group: Rr(f) } : {},
        insert: f.insert ?? f.key,
        ...f.disabled ? { disabled: !0 } : {},
        ...f.keywords ? { keywords: f.keywords } : {},
        kind: f.kind
      })),
      ...l ? { groups: c } : {},
      query: "",
      browseAll: !l,
      browseExpanded: l,
      highlightOnOpen: r.length > 0
    };
  };
}
function Mf(n) {
  return {
    id: n.id,
    label: n.label,
    ...n.detail ? { detail: n.detail } : {},
    ...n.group ? { group: n.group } : {},
    ...n.disabled ? { disabled: !0 } : {},
    ...n.keywords ? { keywords: n.keywords } : {}
  };
}
function ri(n) {
  const e = n.selectionStart ?? n.value.length, t = n.selectionEnd ?? e;
  return { start: e, end: t };
}
function fs(n) {
  return n === "forward" || n === "backward" ? n : "none";
}
function to(n, e) {
  const t = Math.max(0, Math.min(Math.trunc(n.start) || 0, e)), r = Math.max(t, Math.min(Math.trunc(n.end) || 0, e));
  return { start: t, end: r };
}
function Cf({
  initial: n,
  value: e,
  readOnly: t,
  onCommit: r,
  onDraftChange: o,
  onSelectionChange: i,
  cancelRef: s,
  clearDismissedDraft: a,
  preserveEntryPrefix: l = !1
}) {
  const [c, u] = he(n), [f, h] = he(n.length), d = I(null), p = I(c);
  p.current = c;
  const g = I(f);
  g.current = f;
  const b = I({ start: n.length, end: n.length }), w = I("none"), x = I(n.length), S = I(null), N = I(0), k = I(null), v = de((E, P) => {
    b.current = E, g.current = E.start, h(E.start), i == null || i({ start: E.start, end: E.end, draft: P });
  }, [i]), T = () => {
    const E = d.current;
    if (!E) return;
    const P = ri(E);
    w.current = fs(E.selectionDirection), b.current = P, g.current = P.start, h(P.start), i == null || i({ ...P, draft: p.current });
  }, A = de(() => {
    N.current += 1;
  }, []), C = de((E) => {
    k.current !== null && (cancelAnimationFrame(k.current), k.current = null);
    const P = N.current;
    k.current = requestAnimationFrame(() => {
      k.current = null, N.current === P && E();
    });
  }, []), H = de((E, P, _ = "none") => {
    const W = p.current.length, z = to({ start: E, end: P ?? E }, W);
    x.current = z.end;
    const le = () => {
      const K = d.current;
      if (!K) return;
      const ue = to(z, K.value.length);
      K.focus({ preventScroll: !0 }), _ === "none" ? K.setSelectionRange(ue.start, ue.end) : K.setSelectionRange(ue.start, ue.end, _), w.current = _, v(ue, p.current);
    };
    le(), C(le);
  }, [v, C]), $ = de((E, P, _ = "none") => {
    if (t) return p.current;
    const W = d.current, z = W ? ri(W) : { start: g.current, end: g.current }, K = to(P ?? z, E.length);
    return p.current = E, b.current = K, w.current = _, g.current = K.start, x.current = K.end, u(E), h(K.start), a(), S.current = null, o == null || o(E), i == null || i({ start: K.start, end: K.end, draft: E }), C(() => {
      const ue = d.current;
      if (!ue) return;
      ue.focus({ preventScroll: !0 });
      const ye = to(K, ue.value.length);
      _ === "none" ? ue.setSelectionRange(ye.start, ye.end) : ue.setSelectionRange(ye.start, ye.end, _), v(ye, p.current);
    }), E;
  }, [a, v, o, i, t, C]), Q = de(() => {
    const E = l ? String(e ?? "").trim() : Un(e);
    p.current = E, g.current = E.length, b.current = { start: E.length, end: E.length }, w.current = "none", u(E), h(E.length), a(), S.current = null, o == null || o(E), i == null || i({ start: E.length, end: E.length, draft: E }), C(() => {
      const P = d.current;
      !P || P.ownerDocument.activeElement !== P || P.setSelectionRange(E.length, E.length);
    });
  }, [a, o, i, l, C, e]), B = de((E = "stay") => {
    if (s.current) return;
    const P = l ? p.current.trim() : Un(p.current), _ = P !== e;
    S.current = p.current, _ && (p.current = P, u(P), o == null || o(P)), r(P, { changed: _, movement: E });
  }, [s, r, o, l, e]);
  return {
    draft: c,
    setDraft: u,
    caret: f,
    setCaret: h,
    draftRef: p,
    caretRef: g,
    selectionRef: b,
    selectionDirRef: w,
    savedBrowserCaretRef: x,
    lastCommittedDraftRef: S,
    inputRef: d,
    emitSelection: v,
    syncCaret: T,
    focusAt: H,
    noteFocusChange: A,
    applyDraft: $,
    resetDraft: Q,
    commitDraft: B
  };
}
function Nf({
  segments: n,
  boxRef: e,
  innerRef: t,
  boxClassName: r,
  boxStyle: o,
  innerStyle: i
}) {
  return /* @__PURE__ */ m(
    "div",
    {
      ref: e,
      "aria-hidden": "true",
      "data-formula-decorations": !0,
      className: r,
      style: o,
      children: /* @__PURE__ */ m("div", { ref: t, style: i, children: n.map((s) => s.kind === "reference" && s.decoration ? /* @__PURE__ */ m(
        "span",
        {
          "data-formula-reference": s.decoration.id ?? "",
          className: s.decoration.className,
          title: s.decoration.title,
          style: {
            ...s.decoration.color ? { color: s.decoration.color } : {},
            ...s.decoration.backgroundColor ? { backgroundColor: s.decoration.backgroundColor } : {},
            borderRadius: 2,
            boxDecorationBreak: "clone",
            WebkitBoxDecorationBreak: "clone"
          },
          children: s.text
        },
        `${s.start}:${s.end}`
      ) : /* @__PURE__ */ m("span", { children: s.text }, `${s.start}:${s.end}`)) })
    }
  );
}
function Ef({
  anchorRef: n,
  fieldBoxRef: e,
  leading: t,
  useTextarea: r,
  bare: o,
  fieldChrome: i,
  inputClassName: s,
  fieldInlineStyle: a,
  mirror: l,
  input: c,
  setInputNode: u,
  icon: f,
  showBookButton: h,
  readOnly: d,
  onBookClick: p
}) {
  const g = {
    role: "combobox",
    "aria-label": c.ariaLabel,
    "aria-expanded": c.suggestionsOpen,
    "aria-autocomplete": "list",
    "aria-invalid": c.previewError ? !0 : void 0,
    "aria-describedby": c.previewDescribesError ? c.errorId : void 0,
    value: c.value,
    readOnly: c.readOnly,
    placeholder: c.placeholder,
    spellCheck: !1,
    autoComplete: "off",
    onChange: c.onChange,
    onKeyDown: c.onKeyDown,
    onKeyUp: c.onKeyUp,
    onClick: c.onClick,
    onSelect: c.onSelect,
    onScroll: c.onScroll,
    onCompositionStart: c.onCompositionStart,
    onCompositionEnd: c.onCompositionEnd,
    onFocus: c.onFocus,
    onBlur: c.onBlur
  };
  return /* @__PURE__ */ L("div", { ref: n, className: "relative inline-flex w-full items-center gap-1", children: [
    t,
    /* @__PURE__ */ L("div", { ref: e, className: `relative min-w-0 ${t ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ m(
        Nf,
        {
          segments: l.segments,
          boxRef: l.boxRef,
          innerRef: l.innerRef,
          boxClassName: l.boxClassName,
          boxStyle: l.boxStyle,
          innerStyle: l.innerStyle
        }
      ),
      r ? /* @__PURE__ */ m(
        "textarea",
        {
          ...g,
          ref: u,
          rows: 1,
          wrap: "soft",
          "data-formula-inline": o ? "" : void 0,
          className: `${i} relative z-[1] block w-full resize-none overflow-hidden ${s}`,
          style: a
        }
      ) : /* @__PURE__ */ m(
        "input",
        {
          ...g,
          ref: u,
          type: "text",
          "data-formula-inline": o ? "" : void 0,
          className: `${i} relative z-[1] w-full ${s}`,
          style: a
        }
      ),
      h && /* @__PURE__ */ m(
        Wa,
        {
          disabled: d,
          "aria-label": "Formula browser",
          title: "Formula browser (F1)",
          "aria-keyshortcuts": "F1",
          "data-formula-book": !0,
          onMouseDown: (b) => {
            d || (b.preventDefault(), b.stopPropagation());
          },
          onClick: (b) => {
            d || (b.preventDefault(), b.stopPropagation(), p());
          },
          className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
          style: { width: f.box, height: f.box },
          children: /* @__PURE__ */ m(ku, { size: f.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function Tf({
  wrap: n,
  maxLines: e,
  draft: t,
  inputRef: r,
  fieldBoxRef: o,
  focusedRef: i,
  selectionRef: s,
  selectionDirRef: a,
  inputClassName: l,
  bare: c,
  hasBrowserButton: u,
  syncMirrorScroll: f
}) {
  const [h, d] = he(!1), [p, g] = he(0), b = I(!1), w = I(null), x = n && h;
  return nt(() => {
    if (!n) return;
    const S = o.current;
    if (!S || typeof ResizeObserver > "u") return;
    let N = S.getBoundingClientRect().width;
    const k = new ResizeObserver((v) => {
      var A;
      const T = ((A = v[0]) == null ? void 0 : A.contentRect.width) ?? S.getBoundingClientRect().width;
      Math.abs(T - N) <= 0.5 || (N = T, g((C) => C + 1));
    });
    return k.observe(S), () => k.disconnect();
  }, [n, o]), nt(() => {
    if (!n) return;
    const S = r.current;
    if (!S) return;
    const N = () => {
      s.current = ri(S), a.current = fs(S.selectionDirection);
    };
    if (S instanceof HTMLTextAreaElement) {
      const k = getComputedStyle(S), v = parseFloat(k.lineHeight) || 16, T = (parseFloat(k.paddingTop) || 0) + (parseFloat(k.paddingBottom) || 0), A = S.style.height, C = S.style.overflowY;
      S.style.height = "auto";
      const H = S.scrollHeight;
      S.style.height = A, S.style.overflowY = C, H <= v + T + 1 && (N(), b.current = !0, d(!1));
    } else S.scrollWidth > S.clientWidth + 1 && (N(), b.current = !0, d(!0));
  }, [n, t, x, p, e, l, c, u, r, s, a]), nt(() => {
    if (!n) return;
    const S = r.current;
    if (!(S instanceof HTMLTextAreaElement)) return;
    S.style.height = "auto";
    const N = getComputedStyle(S), k = parseFloat(N.lineHeight) || 16, v = (parseFloat(N.paddingTop) || 0) + (parseFloat(N.paddingBottom) || 0), T = k * Math.max(1, e) + v, A = S.scrollHeight, C = Math.min(T, Math.max(k + v, A));
    S.style.height = `${C}px`, S.style.overflowY = A > T ? "auto" : "hidden", f();
    const H = requestAnimationFrame(f);
    return () => cancelAnimationFrame(H);
  }, [n, x, t, e, l, c, u, f, r]), nt(() => {
    const S = r.current, N = S instanceof HTMLTextAreaElement ? "textarea" : "input", k = w.current;
    if (w.current = N, !n) {
      b.current = !1;
      return;
    }
    if (k === N) return;
    const v = b.current;
    if (b.current = !1, !v || !S || !i.current) return;
    const T = to(s.current, S.value.length);
    S.focus();
    const A = a.current;
    A === "none" ? S.setSelectionRange(T.start, T.end) : S.setSelectionRange(T.start, T.end, A);
  }, [n, x, t, r, i, s, a]), {
    useTextarea: x,
    isSwapping: () => b.current
  };
}
function Rf({
  menuKey: n,
  menuRef: e,
  anchorRef: t,
  suggestionResult: r,
  searchItems: o,
  searchGroups: i,
  panelWidth: s,
  menuMaxHeight: a,
  renderSuggestion: l,
  onSelectSuggestion: c,
  onDismiss: u
}) {
  const f = r.query ?? "", h = pi(rn());
  return /* @__PURE__ */ m(
    Gc,
    {
      ref: e,
      mode: "inline",
      theme: h,
      hideTrigger: !0,
      morph: !1,
      open: !0,
      anchorRef: t,
      placeholder: "Formula suggestions",
      items: o,
      groups: i,
      browseAll: r.browseAll ?? i.length === 0,
      browseExpanded: r.browseExpanded ?? (i.length > 0 && !r.query),
      expandableGroups: r.expandableGroups ?? !1,
      groupExpandMode: r.groupExpandMode ?? "single",
      highlightOnOpen: r.highlightOnOpen ?? f.trim().length > 0,
      selectedId: r.selectedId,
      query: f,
      panelWidth: r.panelWidth ?? s,
      maxMenuHeight: r.maxMenuHeight ?? a,
      onOpenChange: (d) => {
        d || u();
      },
      onSelect: (d) => {
        const p = r.items.find((g) => g.id === d.id);
        p && c(p);
      },
      renderItem: l ? (d) => {
        const p = r.items.find((g) => g.id === d.id);
        return p ? l(p, {
          checked: r.selectedId === p.id,
          disabled: p.disabled === !0
        }) : d.label;
      } : void 0
    },
    n
  );
}
function iv({
  ref: n,
  value: e,
  onCommit: t,
  onDraftChange: r,
  onCancel: o,
  onEntryTrigger: i,
  onOpenBrowser: s,
  browserOpen: a,
  suggestions: l,
  onSuggestionApplied: c,
  renderSuggestion: u,
  preview: f,
  decorate: h,
  showPreview: d = !0,
  previewPlacement: p = "below",
  clearDecorationsOnBlur: g = !0,
  blockCommitOnError: b = !0,
  commitOnTab: w = !1,
  containEscape: x = !1,
  wrap: S = !1,
  maxLines: N = 6,
  bare: k = !1,
  leading: v,
  inputStyle: T,
  readOnly: A = !1,
  preserveEntryPrefix: C = !1,
  ariaLabel: H,
  placeholder: $,
  autoFocus: Q = !1,
  className: B = "",
  inputClassName: E = "",
  panelWidth: P = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: _ = 280,
  onKeyDown: W,
  onSelectionChange: z,
  onEditingDraftChange: le,
  testId: K
}) {
  const ue = C ? String(e ?? "").trim() : Un(e), [ye, we] = he(!1), [U, q] = he(!1), [Me, Te] = he(null), [, vt] = he(0), Pe = de(() => Te(null), []), ve = I(null), Z = I(null), ne = I(null), te = I(null), ce = I(null), Se = I(!1), Fe = I(a === !0), be = I(!1), ht = I(a === !0), Xe = I("stay"), pt = I(!1);
  pt.current = ye;
  const O = I(!1), V = I(null), X = I(le);
  X.current = le;
  const Ee = Or(), R = bo(), G = R.iconButton, De = kn("md"), Re = k && R.coarse ? { fontSize: vo, lineHeight: "20px" } : {}, {
    draft: Oe,
    setDraft: zt,
    caret: Cn,
    setCaret: mn,
    draftRef: We,
    caretRef: Wt,
    selectionRef: $t,
    selectionDirRef: on,
    savedBrowserCaretRef: _r,
    lastCommittedDraftRef: Nn,
    inputRef: Ke,
    emitSelection: dr,
    syncCaret: En,
    focusAt: Lt,
    noteFocusChange: Be,
    applyDraft: fr,
    resetDraft: It,
    commitDraft: it
  } = Cf({
    initial: ue,
    value: e,
    readOnly: A,
    onCommit: t,
    onDraftChange: r,
    onSelectionChange: z,
    cancelRef: Se,
    clearDismissedDraft: Pe,
    preserveEntryPrefix: C
  }), Ft = de((D) => {
    Ke.current = D;
  }, [Ke]), { onFocus: bt } = mi(Ke);
  ge(() => {
    if (!ye && !a) {
      const D = C ? String(e ?? "").trim() : Un(e);
      zt(D), mn(D.length), $t.current = { start: D.length, end: D.length }, on.current = "none";
    }
  }, [e, ye, C]), ge(() => {
    if (A) {
      we(!1), pt.current = !1;
      const D = C ? String(e ?? "").trim() : Un(e);
      zt(D), mn(D.length), $t.current = { start: D.length, end: D.length }, on.current = "none";
    }
  }, [A, C]), ge(() => {
    if (Q && !A) {
      const D = Ke.current;
      if (!D) return;
      D.focus({ preventScroll: !0 }), D.setSelectionRange(Oe.length, Oe.length);
    }
  }, []), ge(() => {
    const D = a === !0;
    Fe.current = D, ht.current && !D && (Te(null), we(!0), vt((fe) => fe + 1)), ht.current && !D && be.current && (be.current = !1, requestAnimationFrame(() => {
      const fe = Ke.current;
      if (!fe || !fe.isConnected) return;
      fe.focus({ preventScroll: !0 });
      const ke = Math.min(_r.current, fe.value.length);
      fe.setSelectionRange(ke, ke), $t.current = { start: ke, end: ke }, on.current = "none", Wt.current = ke, mn(ke), z == null || z({ start: ke, end: ke, draft: We.current });
    })), ht.current = D;
  }, [a]), ge(() => {
    var fe;
    const D = !A && ye ? Oe : null;
    V.current !== D && (V.current = D, (fe = X.current) == null || fe.call(X, D));
  }, [Oe, ye, A]), ge(() => () => {
    var D;
    V.current !== null && (V.current = null, (D = X.current) == null || D.call(X, null));
  }, []);
  const jt = de(() => {
    A || !s || (_r.current = Wt.current, Fe.current = !0, be.current = !0, s());
  }, [s, A]), Tn = de((D, fe) => {
    if (A) return We.current;
    const ke = We.current, Ze = Ke.current, Pt = Ze && Ze.ownerDocument.activeElement === Ze ? Ze.selectionStart ?? Wt.current : Wt.current, ze = wf(ke, Pt, D, fe ?? null);
    return We.current = ze.next, Wt.current = ze.caret, $t.current = { start: ze.caret, end: ze.caret }, on.current = "none", _r.current = ze.caret, zt(ze.next), mn(ze.caret), Te(null), Nn.current = null, r == null || r(ze.next), z == null || z({ start: ze.caret, end: ze.caret, draft: ze.next }), requestAnimationFrame(() => {
      const xt = Ke.current;
      if (!xt) return;
      xt.focus({ preventScroll: !0 });
      const ct = Math.min(ze.caret, xt.value.length);
      xt.setSelectionRange(ct, ct), dr({ start: ct, end: ct }, ze.next);
    }), ze.next;
  }, [dr, r, z, A]);
  qa(n, () => ({
    insert(D, fe) {
      Tn(D, fe ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const D = Ke.current;
        if (!D || !D.isConnected) return;
        D.focus({ preventScroll: !0 });
        const fe = Math.min(Wt.current, D.value.length);
        D.setSelectionRange(fe, fe);
      });
    },
    getDraft: () => We.current,
    getCaret: () => Wt.current,
    getSelection: () => ({ ...$t.current }),
    setDraft(D, fe, ke) {
      fr(D, fe, ke ?? "none");
    },
    focusAt(D, fe, ke) {
      Lt(D, fe, ke ?? "none");
    },
    dismissSuggestions() {
      Te(We.current);
    },
    moveHighlight(D) {
      var fe;
      (fe = ce.current) == null || fe.moveHighlight(D);
    },
    activateHighlighted() {
      var D;
      return ((D = ce.current) == null ? void 0 : D.activateHighlighted()) ?? !1;
    }
  }), [fr, Tn, Lt]);
  const Wr = (D) => {
    if (A) return;
    const fe = Tn(D.insert, D.replaceRange ?? null);
    c == null || c(D, fe);
  }, jr = vl(Oe, Cn), He = !A && ye && !a && !Fe.current && !U && Me !== Oe && l ? l({ draft: Oe, caret: Cn, fragment: jr, empty: Oe.length === 0 }) : null, Vt = Ye(
    () => ((He == null ? void 0 : He.items) ?? []).map(Mf),
    [He]
  ), Hn = Ye(
    () => ((He == null ? void 0 : He.groups) ?? []).map((D) => ({
      key: D.key,
      label: D.label,
      ...D.count !== void 0 ? { count: D.count } : {}
    })),
    [He]
  ), Yt = !!He && Vt.length > 0, Co = (He == null ? void 0 : He.query) ?? "", hr = `${(He == null ? void 0 : He.key) ?? ""}:${Co}:${Vt.map((D) => D.id).join("|")}`, at = !A && (ye || a) && f ? f(Oe) : null, lt = at == null ? void 0 : at.error, Rn = Ye(() => !h || A || lt || !Oe ? [] : g && !ye && !a ? [] : kf(Oe, h(Oe), { valid: !0 }), [a, g, h, Oe, ye, lt, A]), gn = Rn.some((D) => D.kind === "reference"), Vr = !!(at != null && at.error) && at.error === at.result, sn = !!at && (d || !!at.error), an = p === "popover" && sn && !Yt && !a, No = !!lt && (p === "below" ? sn : an), ln = de(() => {
    const D = Ke.current, fe = te.current, ke = ne.current;
    if (!D || !fe || !ke) return;
    const Ze = D.scrollLeft || 0, Pt = D.scrollTop || 0;
    if (fe.style.transform = `translate(${-Ze}px, ${-Pt}px)`, D instanceof HTMLTextAreaElement) {
      const ze = getComputedStyle(ke), xt = (parseFloat(ze.paddingLeft) || 0) + (parseFloat(ze.paddingRight) || 0), ct = Math.max(0, D.clientWidth - xt);
      ct > 0 && (fe.style.width = `${ct}px`);
    }
  }, []), _n = Tf({
    wrap: S,
    maxLines: N,
    draft: Oe,
    inputRef: Ke,
    fieldBoxRef: Z,
    focusedRef: pt,
    selectionRef: $t,
    selectionDirRef: on,
    inputClassName: E,
    bare: k,
    hasBrowserButton: !!s,
    syncMirrorScroll: ln
  }), Xt = _n.useTextarea;
  nt(() => {
    if (!gn) return;
    ln();
    const D = requestAnimationFrame(ln);
    return () => cancelAnimationFrame(D);
  }, [gn, Oe, Xt, S, ye, ln]);
  const An = (D) => {
    if (A) return;
    const fe = D.target, ke = S ? fe.value.replace(/[\r\n]+/g, " ") : fe.value, Ze = Math.min(fe.selectionStart ?? ke.length, ke.length), Pt = Math.min(fe.selectionEnd ?? Ze, ke.length);
    let ze = Ze;
    if (Te(null), Nn.current = null, !C && ke.startsWith("=")) {
      const ct = ke.slice(1), Nt = Math.max(0, Math.min(ct.length, ze - 1));
      We.current = ct, Wt.current = Nt, $t.current = { start: Nt, end: Nt }, on.current = "none", zt(ct), mn(Nt), r == null || r(ct), z == null || z({ start: Nt, end: Nt, draft: ct }), i == null || i(), requestAnimationFrame(() => {
        const gr = Ke.current;
        if (!gr) return;
        const yr = Math.min(Nt, gr.value.length);
        gr.setSelectionRange(yr, yr);
      });
      return;
    }
    ze = Math.max(0, Math.min(ke.length, ze));
    const xt = Math.max(ze, Math.min(ke.length, Pt));
    We.current = ke, Wt.current = ze, $t.current = { start: ze, end: xt }, on.current = fs(fe.selectionDirection), zt(ke), mn(ze), r == null || r(ke), z == null || z({ start: ze, end: xt, draft: ke });
  }, Mi = (D) => {
    var fe, ke, Ze;
    if (A) {
      D.key === "Escape" && x && D.stopPropagation();
      return;
    }
    if (!(Mn(D.nativeEvent) || U || O.current)) {
      if (W) {
        const Pt = ri(D.currentTarget), ze = {
          draft: We.current,
          selection: Pt,
          suggestionsOpen: Yt,
          setDraft: (xt, ct, Nt) => {
            fr(xt, ct, Nt ?? "none");
          },
          focusAt: (xt, ct, Nt) => {
            Lt(xt, ct, Nt ?? "none");
          },
          dismissSuggestions: () => {
            Te(We.current);
          }
        };
        if (W(D, ze) === !0) return;
      }
      if (D.key === "F1" && s) {
        D.preventDefault(), D.stopPropagation(), jt();
        return;
      }
      if (Yt) {
        if (D.key === "ArrowDown" || D.key === "ArrowUp") {
          D.preventDefault(), D.stopPropagation(), (fe = ce.current) == null || fe.moveHighlight(D.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((D.key === "Enter" || D.key === "Tab") && !D.shiftKey && (ke = ce.current) != null && ke.activateHighlighted()) {
          D.preventDefault(), D.stopPropagation();
          return;
        }
        if (D.key === "Escape") {
          D.preventDefault(), D.stopPropagation(), Te(Oe);
          return;
        }
      }
      if (D.key === "Enter") {
        if (S && D.shiftKey) {
          D.preventDefault();
          return;
        }
        if (D.preventDefault(), D.stopPropagation(), lt && b) return;
        it("stay");
        return;
      }
      if (D.key === "Tab") {
        const Pt = D.shiftKey ? "shift-tab" : "tab";
        if (lt && b) {
          D.preventDefault();
          return;
        }
        w ? (D.preventDefault(), D.stopPropagation(), it(Pt)) : Xe.current = Pt;
        return;
      }
      D.key === "Escape" && (D.preventDefault(), x && D.stopPropagation(), Se.current = !0, Nn.current = null, It(), o == null || o(), (Ze = Ke.current) == null || Ze.blur());
    }
  }, Wn = () => {
    if (_n.isSwapping() || (Be(), Fe.current || a === !0)) return;
    if (pt.current = !1, we(!1), Te(null), A) {
      It();
      return;
    }
    if (Se.current) {
      Se.current = !1;
      const Ze = C ? String(e ?? "").trim() : Un(e);
      We.current = Ze, Wt.current = Ze.length, $t.current = { start: Ze.length, end: Ze.length }, on.current = "none", zt(Ze), mn(Ze.length);
      return;
    }
    if (Nn.current === We.current) return;
    const fe = Xe.current;
    Xe.current = "stay";
    const ke = f ? f(We.current) : null;
    ke != null && ke.error && b || it(fe);
  }, Zt = k ? "ui-touch-editable w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Zn("md"), Eo = s ? { paddingRight: `${G.box + 8}px` } : {}, pr = gn ? {
    color: "transparent",
    caretColor: (T == null ? void 0 : T.caretColor) ?? (T == null ? void 0 : T.color) ?? "var(--ui-input-text)"
  } : {}, To = {
    ...k ? Re : De,
    ...T,
    ...Eo,
    ...pr,
    ...Xt ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, mr = {
    ...k ? Re : De,
    ...T,
    ...Eo,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, Yr = Xt ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, Ro = gn ? {
    segments: Rn,
    boxRef: ne,
    innerRef: te,
    boxClassName: `${Zt} ${E} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${Xt ? "whitespace-pre-wrap" : ""}`,
    boxStyle: mr,
    innerStyle: Yr
  } : null;
  return /* @__PURE__ */ L(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...K ? { "data-testid": K } : {},
      className: `relative inline-flex flex-col gap-1 ${B}`,
      onMouseDown: (D) => {
        D.target !== Ke.current && D.preventDefault();
      },
      children: [
        /* @__PURE__ */ m(
          Ef,
          {
            anchorRef: ve,
            fieldBoxRef: Z,
            leading: v,
            useTextarea: Xt,
            bare: k,
            fieldChrome: Zt,
            inputClassName: E,
            fieldInlineStyle: To,
            mirror: Ro,
            input: {
              value: Oe,
              readOnly: A,
              ariaLabel: H,
              placeholder: $,
              suggestionsOpen: Yt,
              previewError: lt,
              previewDescribesError: No,
              errorId: Ee,
              onChange: An,
              onKeyDown: Mi,
              onKeyUp: En,
              onClick: En,
              onSelect: En,
              onScroll: ln,
              onCompositionStart: () => {
                O.current = !0, q(!0), Te(null);
              },
              onCompositionEnd: () => {
                O.current = !1, q(!1), En();
              },
              onFocus: () => {
                Be(), !A && (pt.current = !0, we(!0), Te(null), Nn.current = null, Se.current = !1, a !== !0 && (Fe.current = !1), En(), bt());
              },
              onBlur: Wn
            },
            setInputNode: Ft,
            icon: G,
            showBookButton: !!s,
            readOnly: A,
            onBookClick: jt
          }
        ),
        p === "below" && sn && at && /* @__PURE__ */ m(
          vi,
          {
            preview: at,
            errorId: Ee,
            errorIsResult: Vr,
            placement: "below"
          }
        ),
        /* @__PURE__ */ m(
          ni,
          {
            open: an,
            anchorRef: ve,
            preview: at,
            errorId: Ee,
            errorIsResult: Vr
          }
        ),
        Yt && He && /* @__PURE__ */ m(
          Rf,
          {
            menuKey: hr,
            menuRef: ce,
            anchorRef: ve,
            suggestionResult: He,
            searchItems: Vt,
            searchGroups: Hn,
            panelWidth: P,
            menuMaxHeight: _,
            renderSuggestion: u,
            onSelectSuggestion: Wr,
            onDismiss: () => Te(Oe)
          }
        )
      ]
    }
  );
}
const Af = { x: 0, y: 0, width: 0, height: 0 };
function qs(n, e) {
  return Math.abs(n.x - e.x) < 0.01 && Math.abs(n.y - e.y) < 0.01 && Math.abs(n.width - e.width) < 0.01 && Math.abs(n.height - e.height) < 0.01;
}
function bn(n, e) {
  const t = n.getBoundingClientRect();
  return Kr(
    { left: t.left, top: t.top, width: t.width, height: t.height },
    e.origin,
    e.scale
  );
}
function If(n, e) {
  return bn(n, Qn(e));
}
function Ai(n, e, t) {
  const r = n.createElement("div");
  return r.setAttribute("aria-hidden", "true"), r.style.cssText = `position:fixed;left:0;top:0;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;${t}`, e.appendChild(r), r;
}
function Jr(n, e) {
  const t = n.defaultView, r = n.body ?? n.documentElement;
  if (!t || !r) return null;
  const o = [];
  try {
    const i = Ai(n, r, "width:0;height:0;");
    o.push(i);
    const s = Ai(n, r, "right:0;bottom:0;width:auto;height:auto;");
    o.push(s);
    const a = Ai(n, r, "width:100px;height:100px;");
    o.push(a);
    const l = i.getBoundingClientRect(), c = s.getBoundingClientRect(), u = a.getBoundingClientRect(), f = t.visualViewport, h = Ku({
      vv: f ? {
        offsetLeft: f.offsetLeft,
        offsetTop: f.offsetTop,
        width: f.width,
        height: f.height,
        scale: f.scale
      } : null,
      innerWidth: t.innerWidth ?? 0,
      innerHeight: t.innerHeight ?? 0,
      fixedOrigin: { x: l.left, y: l.top },
      fixedInsetSize: { width: c.width, height: c.height }
    }), d = {
      x: u.width > 0 && Number.isFinite(u.width / 100) ? u.width / 100 : 1,
      y: u.height > 0 && Number.isFinite(u.height / 100) ? u.height / 100 : 1
    }, p = { x: u.left, y: u.top }, g = Kr(
      { left: h.x, top: h.y, width: h.width, height: h.height },
      p,
      d
    );
    return { origin: p, scale: d, viewport: g };
  } catch {
    return null;
  } finally {
    for (const i of o)
      i.parentNode && i.parentNode.removeChild(i);
  }
}
function Dn(n, e, t = 8) {
  return {
    left: Math.max(n.x + t, Math.min(n.x + (n.width - e.width) / 2, n.x + n.width - e.width - t)),
    top: Math.max(n.y + t, Math.min(n.y + (n.height - e.height) / 2, n.y + n.height - e.height - t))
  };
}
function no(n, e, t, r, o = 8) {
  return {
    left: Math.max(n.x + o, Math.min(t, n.x + n.width - e.width - o)),
    top: Math.max(n.y + o, Math.min(r, n.y + n.height - e.height - o))
  };
}
const Ff = 180;
function Of(n) {
  const e = Math.max(0, Math.min(1, n));
  return 0.5 - Math.cos(Math.PI * e) / 2;
}
function Df(n, e, t) {
  const r = Of(t);
  return {
    left: n.left + (e.left - n.left) * r,
    top: n.top + (e.top - n.top) * r,
    width: n.width + (e.width - n.width) * r,
    height: n.height + (e.height - n.height) * r
  };
}
function Gs(n, e, t) {
  return t < e ? e : Math.max(e, Math.min(n, t));
}
function zf(n, e, t = 8) {
  const r = Math.min(n.width, Math.max(0, e.width - t * 2)), o = Math.min(n.height, Math.max(0, e.height - t * 2)), i = n.dragged ? no(e, { width: r, height: o }, n.left, n.top, t) : Dn(e, { width: r, height: o }, t);
  return { left: i.left, top: i.top, width: r, height: o };
}
function Ii(n, e, t = 0.5) {
  return Math.abs(n.left - e.left) <= t && Math.abs(n.top - e.top) <= t && Math.abs(n.width - e.width) <= t && Math.abs(n.height - e.height) <= t;
}
function Js(n, e = 8) {
  const t = Dn(n.viewport, { width: n.width, height: n.height }, e), r = n.dragged ? Gs(n.left, n.viewport.x + e, n.viewport.x + n.viewport.width - n.width - e) : t.left, o = n.dragged ? Gs(n.top, n.viewport.y + e, n.viewport.y + n.viewport.height - n.height - e) : t.top;
  return { left: r, top: o, width: n.width, height: n.height };
}
function $f(n) {
  return { left: n.x, top: n.y, width: n.width, height: n.height };
}
function Lf(n, e) {
  const t = e.transform;
  if (!t || t === "none") return { ...n };
  const r = t.match(/^matrix\(([^)]+)\)$/);
  if (!r) return { ...n };
  const o = r[1].split(",").map(Number);
  if (o.length !== 6 || o.some((p) => !Number.isFinite(p))) return { ...n };
  const [i, s, a, l, c, u] = o;
  if (Math.abs(i) < 1e-6 || Math.abs(l) < 1e-6) return { ...n };
  const f = e.transformOrigin.split(" ").map(parseFloat), h = Number.isFinite(f[0]) ? f[0] : 0, d = Number.isFinite(f[1]) ? f[1] : 0;
  return {
    left: n.left - h * (1 - i) + a * d - c,
    top: n.top - d * (1 - l) + s * h - u,
    width: n.width / i,
    height: n.height / l
  };
}
const kr = /* @__PURE__ */ new WeakMap(), Ur = /* @__PURE__ */ new WeakMap(), Pf = 'input, textarea, select, [contenteditable="true"], [contenteditable=""]';
function Bf(n, e, t) {
  let r = n;
  for (; r && r !== e.body && r !== e.documentElement; ) {
    const i = t.getComputedStyle(r).overflowY;
    if ((i === "auto" || i === "scroll" || i === "overlay") && r.scrollHeight > r.clientHeight + 1) return r;
    r = r.parentElement;
  }
  return null;
}
function Us(n, e) {
  const t = n.defaultView, r = n.scrollingElement ?? n.documentElement;
  if (!(!t || !r) && (r.scrollLeft !== e.scrollX && (r.scrollLeft = e.scrollX), r.scrollTop !== e.scrollY && (r.scrollTop = e.scrollY), t.scrollX !== e.scrollX || t.scrollY !== e.scrollY))
    try {
      t.scrollTo({ left: e.scrollX, top: e.scrollY, behavior: "instant" });
    } catch {
      t.scrollTo(e.scrollX, e.scrollY);
    }
}
function Xs(n) {
  const e = n.defaultView, t = n.documentElement, r = n.scrollingElement ?? t;
  if (!e || !t || !r) return () => {
  };
  let o = kr.get(n);
  if (!o) {
    const a = (u) => {
      if (u.touches.length !== 1) return;
      const f = u.target;
      f instanceof Element && f.closest(Pf) || Bf(f, n, e) || u.preventDefault();
    }, l = (Ur.get(n) ?? 0) + 1;
    Ur.set(n, l);
    const c = {
      generation: l,
      count: 0,
      scrollX: r.scrollLeft,
      scrollY: r.scrollTop,
      htmlOverflow: t.style.overflow,
      htmlOverscrollBehavior: t.style.overscrollBehavior,
      onTouchMove: a,
      onScroll: () => {
      }
    };
    c.onScroll = (u) => {
      var f;
      u.target !== n && u.target !== r && u.target !== t || kr.get(n) !== c || Ur.get(n) !== c.generation || zn(((f = e.visualViewport) == null ? void 0 : f.scale) ?? 1) || Us(n, c);
    }, o = c, kr.set(n, o);
  }
  const i = o;
  i.count += 1, i.count === 1 && (t.style.overflow = "hidden", t.style.overscrollBehavior = "none", n.addEventListener("touchmove", i.onTouchMove, { passive: !1 }), n.addEventListener("scroll", i.onScroll, { passive: !0, capture: !0 }));
  let s = !1;
  return () => {
    if (s || (s = !0, kr.get(n) !== i || Ur.get(n) !== i.generation) || (i.count -= 1, i.count > 0)) return;
    kr.delete(n), n.removeEventListener("touchmove", i.onTouchMove), n.removeEventListener("scroll", i.onScroll, !0), t.style.overflow = i.htmlOverflow, t.style.overscrollBehavior = i.htmlOverscrollBehavior;
    const a = () => {
      kr.has(n) || Ur.get(n) !== i.generation || Us(n, i);
    };
    a(), e.queueMicrotask(a);
  };
}
function Kf(n, e) {
  return Kr(n, e.origin, e.scale);
}
function zn(n) {
  return Number.isFinite(n) && Math.abs(n - 1) > 0.01;
}
function Hf(n, e, t, r) {
  if (!n) return !1;
  const o = Math.abs(e.x - n.x) > 0.01 || Math.abs(e.y - n.y) > 0.01 || Math.abs(e.width - n.width) > 0.01 || Math.abs(e.height - n.height) > 0.01, i = Math.abs(r - t) > 1e-3;
  return !o && !i ? !1 : i || zn(r) || zn(t);
}
function _f(n, e, t) {
  const r = I(null);
  let o = null;
  n && t && (e || r.current) && (o = Bn(t), r.current = o);
  const [i, s] = he(Af), a = n && e && o ? o : null, l = I(null);
  if (a && l.current !== a) {
    l.current = a;
    const h = Qn(a).viewport;
    qs(i, h) || s(h);
  } else a || (l.current = null);
  nt(() => {
    if (!a) return;
    const h = a.ownerDocument, d = h == null ? void 0 : h.defaultView;
    if (!h || !d) return;
    let p = 0, g = !1;
    const b = (v) => typeof d.requestAnimationFrame == "function" ? d.requestAnimationFrame(v) : d.setTimeout(() => v(Date.now()), 16), w = (v) => {
      typeof d.cancelAnimationFrame == "function" ? d.cancelAnimationFrame(v) : d.clearTimeout(v);
    }, x = () => {
      if (p = 0, g || h.visibilityState === "hidden") return;
      const v = Qn(a).viewport;
      s((T) => qs(T, v) ? T : v);
    }, S = () => {
      g || p || (p = b(x));
    }, N = () => {
      h.visibilityState !== "hidden" && S();
    };
    x();
    const k = cs(d, h, { onChange: S });
    return d.addEventListener("orientationchange", S), d.addEventListener("pageshow", S), h.addEventListener("visibilitychange", N), () => {
      g = !0, p && w(p), k(), d.removeEventListener("orientationchange", S), d.removeEventListener("pageshow", S), h.removeEventListener("visibilitychange", N);
    };
  }, [a]);
  const c = de(() => {
    const h = r.current;
    return !h || !h.isConnected ? null : Qn(h);
  }, []), u = de((h) => {
    const d = c();
    return d ? bn(h, d) : null;
  }, [c]), f = de((h) => {
    const d = c();
    return d ? Kf(h, d) : null;
  }, [c]);
  return {
    enabled: n,
    layer: n ? r.current : null,
    viewport: i,
    measure: c,
    localRect: u,
    localRectOf: f
  };
}
const Lo = /* @__PURE__ */ new WeakMap();
function Zs(n) {
  let e = Lo.get(n);
  e || (e = { count: 0, originalZ: n.style.zIndex }, Lo.set(n, e)), e.count += 1, e.count === 1 && (n.style.zIndex = "9998");
  let t = !1;
  return () => {
    if (t) return;
    t = !0;
    const r = Lo.get(n);
    r && (r.count -= 1, r.count <= 0 && (n.style.zIndex = r.originalZ, Lo.delete(n)));
  };
}
function Qs(n, e, t, r, o) {
  const i = ++n.current, s = r(), a = e.ownerDocument.defaultView ?? (typeof window < "u" ? window : null);
  if (!s || !a) {
    o == null || o();
    return;
  }
  const l = bn(e, s), c = {
    left: l.x,
    top: l.y,
    width: l.width,
    height: l.height
  }, u = {
    left: t.x,
    top: t.y,
    width: t.width,
    height: t.height
  }, f = (h) => typeof a.requestAnimationFrame == "function" ? a.requestAnimationFrame(h) : a.setTimeout(() => h(Date.now()), 16);
  e.style.transition = "none", e.style.transform = ja(c, u), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), f(() => {
    f(() => {
      n.current === i && (e.style.transition = `transform ${qt}ms ${Jn}, opacity 180ms ease`, e.style.transform = "none", a.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", o == null || o());
      }, qt + 80));
    });
  });
}
const J = 8, Po = [120, 350, 650], Wf = 40, Fi = 8, xl = "[data-modal-stack]", Xo = 0.94, jf = 14, Vf = 4;
function ea({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ m(
    Sr.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "ui-focus-fill cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] focus-visible:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ m(Ja, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function Vn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Xr(n) {
  const e = n;
  return !e || e.nodeType !== 1 || typeof e.closest != "function" ? !1 : !!e.closest(
    'textarea, [contenteditable="true"], [contenteditable=""], input:not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="reset"]):not([type="file"]):not([type="image"]):not([type="range"]):not([type="color"]):not([type="hidden"])'
  );
}
function vn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function Yf(n, e, t, r) {
  const o = ++n.current, i = r ?? (typeof window < "u" ? window : null), s = (l) => i && typeof i.requestAnimationFrame == "function" ? i.requestAnimationFrame(l) : requestAnimationFrame(l), a = (l, c) => {
    i && typeof i.setTimeout == "function" ? i.setTimeout(l, c) : window.setTimeout(l, c);
  };
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${Xo})`, e.getBoundingClientRect(), s(() => {
    s(() => {
      n.current === o && (e.style.transition = `transform ${qt}ms ${Jn}`, e.style.transform = "none", a(() => {
        n.current === o && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, qt + 60));
    });
  });
}
function ta(n, e, t, r, o) {
  const i = ++n.current, s = o ?? (typeof window < "u" ? window : null), a = (d) => s && typeof s.requestAnimationFrame == "function" ? s.requestAnimationFrame(d) : requestAnimationFrame(d), l = (d, p) => {
    s && typeof s.setTimeout == "function" ? s.setTimeout(d, p) : window.setTimeout(d, p);
  }, c = r ? r(e) : null, u = c ? { left: c.x, top: c.y, width: c.width, height: c.height } : e.getBoundingClientRect(), f = 1 - Xo, h = { left: u.left + u.width * f / 2, top: u.top + u.height * f / 2, width: u.width * Xo, height: u.height * Xo };
  e.style.transition = `transform ${qt}ms ${Jn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = ja(u, h), e.style.opacity = "0", l(() => {
    n.current === i && (e.style.visibility = "hidden", t(), a(() => {
      n.current !== i || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, qt + 60);
}
function Oi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => ls(t) && t !== n && t.matches(xl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Bo(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => ls(t) && t !== n && t.matches(xl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
const Zr = /* @__PURE__ */ new WeakMap();
function oi({
  open: n,
  onClose: e,
  title: t,
  icon: r,
  width: o,
  footer: i,
  children: s,
  onReset: a,
  morph: l = !0,
  flat: c = !1,
  fit: u,
  closable: f = !0,
  dismissOnBackdrop: h = !0,
  theme: d,
  surface: p,
  accent: g
}) {
  var As;
  const b = rn(), w = Jc(
    { mode: d, accent: g, surface: p, context: "surface" },
    b
  ), x = w.mode, S = w.surface, N = w.accent, v = yo() === "next", T = lr(), A = _f(v, n, T), C = A.viewport, [H, $] = he(null), [Q, B] = he(null), E = H ?? C, P = v ? `${E.x}|${E.y}|${E.width}|${E.height}` : "", _ = I(v);
  _.current = v;
  const W = I(A.measure);
  W.current = A.measure;
  const z = I(A.localRect);
  z.current = A.localRect;
  const le = I(A.layer);
  A.layer && (le.current = A.layer);
  const K = I(null), ue = I(null), ye = I(null), we = Je(), { modal: U, iconButton: q } = we, Me = we.menu.touchTarget, Te = U.headerPx, vt = U.headerPy, Pe = U.headerFs, ve = U.flatFs, Z = U.flatPx, ne = U.flatPy, te = U.flatPy, ce = U.flatGap, Se = q.icon, Fe = q.icon, be = Me, ht = -(be - Math.round(Pe * 1.42)) / 2, Xe = -(be - Math.round(ve * 1.42)) / 2, pt = -(be - Se) / 2, O = -(be - Fe) / 2, V = U.resetFs, X = U.resetGlyph, Ee = U.resetPx, R = U.resetPy, G = { padding: `${vt}px ${Te}px` }, De = { fontSize: Pe }, Re = { padding: `${ne}px ${Z}px ${ce}px ${Z}px` }, Oe = { fontSize: ve }, zt = { padding: `0 ${Z}px ${ce}px` }, Cn = { padding: `${te}px ${Z}px` }, mn = { fontSize: V, padding: `${R}px ${Ee}px` }, [We, Wt] = he(!1), $t = I(null), on = de((y) => {
    K.current = y, y && ($t.current = y), Wt(y !== null);
  }, []), _r = ss(), Nn = as(), Ke = I(Nn);
  Ke.current = Nn;
  const dr = I(null), En = I(!1), [Lt, Be] = he(null), fr = I(Lt);
  fr.current = Lt;
  const It = I(null), it = I(!1), Ft = I(!1), bt = I(0), jt = I({ w: 0, h: 0 }), Tn = I(1), Wr = I(1), jr = I(null), Mo = I(() => {
  }), He = I(H);
  He.current = H;
  const Vt = I(Q);
  Vt.current = Q;
  const Hn = I(null), Yt = I(!1), [Co, hr] = he(!1), at = I(0), lt = I(!1), [Rn, gn] = he(!1), Vr = I(l);
  Vr.current = l;
  const sn = I(!1), an = I(null), No = I({ touchAction: "manipulation" }), ln = I(null), _n = I(!1), Xt = I(!1), An = I(!1), Mi = () => {
    const y = K.current;
    if (!y || !y.isConnected) return;
    const M = y.querySelector("[autofocus]"), F = y.querySelector(
      'textarea:not(:disabled), [contenteditable="true"]:not([contenteditable="false"]), input:not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="reset"]):not([type="file"]):not([type="image"]):not([type="range"]):not([type="color"]):not([type="hidden"]):not(:disabled)'
    ), Y = y.querySelector(
      'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]'
    ), se = [M, F, Y].find((ee) => !!ee && ee.isConnected && tu(ee));
    try {
      (se ?? y).focus({ preventScroll: !0 });
    } catch {
      try {
        (se ?? y).focus();
      } catch {
      }
    }
  }, Wn = () => {
    Xt.current = !0, hr(!0);
  }, Zt = () => {
    var y, M;
    if (Xt.current = !1, hr(!1), An.current) {
      An.current = !1;
      const F = (y = K.current) == null ? void 0 : y.ownerDocument, Y = F == null ? void 0 : F.activeElement, se = K.current;
      !!Y && (Y !== se && !!(se != null && se.contains(Y)) || !!((M = Y.closest) != null && M.call(Y, '[role="menu"], [data-radix-popper-content-wrapper]'))) || Mi();
    }
  };
  ge(() => {
    n ? (sn.current = !1, lt.current = !1, gn(!1)) : (Be(null), Yt.current = !1, it.current = !1, An.current = !1, Hn.current = null, B(null), Xt.current = !1, hr(!1), lt.current = !1, gn(!1), _.current && (He.current = null, $(null)));
  }, [n]), nt(() => {
    var M;
    if (!n) return;
    const y = T ?? ((M = Ke.current) == null ? void 0 : M.document) ?? null;
    if (y)
      return Xs(y);
  }, [n, T]), ge(() => {
    if (!(!v || !n || !A.layer))
      return Zs(A.layer);
  }, [v, n, A.layer]), nt(() => {
    if (n && !En.current) {
      const y = Ke.current ?? (typeof window < "u" ? window : null), M = (y == null ? void 0 : y.document) ?? (typeof document < "u" ? document : null);
      M && ($t.current = null, dr.current = Uc(M, K.current));
    }
    En.current = n;
  }, [n]);
  const Eo = de((y) => {
    y.preventDefault();
    const M = dr.current;
    if (!M) return;
    const F = $t.current;
    F && (F.isConnected || (dr.current = null, Xc(M, F)));
  }, []);
  nt(() => {
    var se, ee;
    if (!n || Yt.current || !We || !K.current) return;
    if (v) {
      const pe = K.current, re = W.current();
      if (!re || re.viewport.width <= 0 || re.viewport.height <= 0) return;
      const oe = z.current(pe);
      if (!oe) return;
      Yt.current = !0;
      const ae = re.viewport, xe = Math.max(ae.x + J, Math.min(ae.x + (ae.width - oe.width) / 2, ae.x + ae.width - oe.width - J)), Ae = Math.max(ae.y + J, Math.min(ae.y + (ae.height - oe.height) / 2, ae.y + ae.height - oe.height - J));
      pe.style.left = `${xe}px`, pe.style.top = `${Ae}px`, Be({ left: xe, top: Ae });
      return;
    }
    if (zn(((ee = (se = T == null ? void 0 : T.defaultView) == null ? void 0 : se.visualViewport) == null ? void 0 : ee.scale) ?? 1)) {
      const pe = K.current, re = Jr(pe.ownerDocument);
      if (re) {
        Yt.current = !0;
        const oe = bn(pe, re), ae = Dn(re.viewport, oe, J);
        pe.style.left = `${ae.left}px`, pe.style.top = `${ae.top}px`, Be(ae);
        return;
      }
    }
    Yt.current = !0;
    const y = K.current.getBoundingClientRect(), M = Ke.current ?? null, F = (M == null ? void 0 : M.innerWidth) ?? 0, Y = vn(M);
    Be({
      left: Math.max(J, Math.min((F - y.width) / 2, F - y.width - J)),
      top: Math.max(Y.top + J, Math.min(Y.top + (Y.height - y.height) / 2, Y.bottom - y.height - J))
    });
  }, [n, We, P]), nt(() => {
    var pe, re;
    if (!v) return;
    const y = ((re = (pe = T == null ? void 0 : T.defaultView) == null ? void 0 : pe.visualViewport) == null ? void 0 : re.scale) ?? 1;
    if (!n || !We || !Yt.current || !Ue) {
      jr.current = null, Wr.current = y;
      return;
    }
    const M = Ue, F = jr.current, Y = Wr.current;
    if (jr.current = { x: M.x, y: M.y, width: M.width, height: M.height }, Wr.current = y, !F || !Hf(F, M, Y, y) || lt.current || It.current || !K.current) return;
    const se = z.current(K.current);
    if (!se) return;
    if (it.current) {
      const oe = no(M, se, se.x, se.y, J);
      (Math.abs(oe.left - se.x) > 0.5 || Math.abs(oe.top - se.y) > 0.5) && Be(oe);
      return;
    }
    if (Ft.current && Math.abs(y - Y) <= 1e-3) return;
    const ee = Dn(M, se, J);
    (Math.abs(ee.left - se.x) > 0.5 || Math.abs(ee.top - se.y) > 0.5) && Be(ee);
  }, [v, n, We, P]), nt(() => {
    if (!n || !We || !l || Vn() || !K.current || v && Lt === null) return;
    const y = K.current, M = Oi(y), F = M[M.length - 1];
    if (An.current = !0, Wn(), F)
      if (v) {
        const Y = z.current(F);
        Y ? Qs(at, y, Y, W.current, Zt) : Zt();
      } else
        Os(at, y, F.getBoundingClientRect(), Zt);
    else
      Yf(at, y, Zt, v ? y.ownerDocument.defaultView : null);
  }, [n, We, v ? Lt === null ? "pending" : "ready" : ""]);
  const pr = de((y) => {
    var ut;
    const M = y.ownerDocument;
    (ut = Zr.get(M)) == null || ut.cancel();
    const F = y.cloneNode(!0);
    F.removeAttribute("data-modal-stack"), F.removeAttribute("data-state"), F.removeAttribute("role"), F.removeAttribute("data-aria-hidden"), F.removeAttribute("tabindex"), F.removeAttribute("id"), F.removeAttribute("autofocus");
    for (const je of Array.from(F.querySelectorAll("[id], [autofocus]")))
      je.removeAttribute("id"), je.removeAttribute("autofocus");
    F.setAttribute("aria-hidden", "true"), F.setAttribute("inert", ""), F.style.pointerEvents = "none";
    const Y = M.createElement("div");
    Y.className = "ui-modal-overlay fixed inset-0 z-[9999]", Y.setAttribute("aria-hidden", "true"), Object.assign(Y.style, No.current, { pointerEvents: "none" });
    const se = Xs(M), ee = { current: 0 };
    let pe = !1, re = null, oe = () => {
    };
    const ae = () => {
      var je;
      pe || (pe = !0, F.isConnected && F.remove(), Y.isConnected && Y.remove(), re == null || re(), re = null, se(), ((je = Zr.get(M)) == null ? void 0 : je.el) === Y && Zr.delete(M), an.current === oe && (an.current = null));
    };
    oe = () => {
      ee.current += 1, ae();
    }, Zr.set(M, { el: Y, cancel: oe });
    const xe = _.current;
    let Ae;
    if (xe) {
      const je = le.current && le.current.ownerDocument === M ? le.current : Bn(M);
      F.style.position = "absolute", re = Zs(je), Ae = je;
    } else
      Ae = M.body;
    Ae.appendChild(Y), Ae.appendChild(F);
    const Ce = [y, ...Array.from(y.querySelectorAll("*"))], Ne = [F, ...Array.from(F.querySelectorAll("*"))], Ve = Math.min(Ce.length, Ne.length);
    for (let je = 0; je < Ve; je += 1) {
      const $e = Ce[je], wt = Ne[je];
      typeof $e.scrollTop == "number" && ($e.scrollTop !== 0 && (wt.scrollTop = $e.scrollTop), $e.scrollLeft !== 0 && (wt.scrollLeft = $e.scrollLeft));
    }
    if (Y.offsetWidth, Y.classList.add("ui-modal-overlay-closing"), xe) {
      const je = Ae;
      ta(ee, F, ae, (wt) => If(wt, je), M.defaultView);
    } else
      ta(ee, F, ae);
    return oe;
  }, []), To = de(() => {
    if (!f || lt.current) return;
    const y = K.current, M = !!y && Oi(y).length > 0;
    if (!y || !l || Vn() || M) {
      e();
      return;
    }
    lt.current = !0, gn(!0), sn.current = !0, Wn(), an.current = pr(y), e();
  }, [l, e, f, pr]), mr = de(() => {
    const y = K.current;
    return !y || sn.current || !Vr.current || Vn() || Oi(y).length > 0 ? null : (sn.current = !0, pr(y));
  }, [pr]), Yr = I(null);
  nt(() => {
    const y = Yr.current;
    return y && (Yr.current = null, y(), sn.current = !1), () => {
      const M = mr();
      Yr.current = M;
    };
  }, [mr]), nt(() => {
    var F;
    if (!n) return;
    const y = ((F = K.current) == null ? void 0 : F.ownerDocument) ?? T;
    if (!y) return;
    const M = Zr.get(y);
    M != null && M.el.isConnected && M.el.remove();
  }, [n, We, T]), ge(() => {
    var F;
    if (!Rn) return;
    const y = ((F = K.current) == null ? void 0 : F.ownerDocument.defaultView) ?? (typeof window < "u" ? window : null);
    if (!y) return;
    const M = y.requestAnimationFrame(() => {
      var Y, se;
      !lt.current || !((Y = K.current) != null && Y.isConnected) || ((se = an.current) == null || se.call(an), an.current = null, lt.current = !1, sn.current = !1, gn(!1));
    });
    return () => y.cancelAnimationFrame(M);
  }, [Rn]);
  const Ro = I(n);
  nt(() => {
    const y = Ro.current;
    Ro.current = n, y && !n && mr();
  }, [n, We, mr]), ge(() => {
    if (!n || !We || !l || !K.current) return;
    const y = K.current, M = y.parentNode;
    if (!M) return;
    let F = 0, Y = null, se = !1;
    const ee = () => {
      F = 0;
      const re = Bo(y);
      if (re.length > 0) {
        y.style.opacity = "", y.style.pointerEvents = "";
        const oe = re[re.length - 1];
        Y = v ? z.current(oe) ?? oe.getBoundingClientRect() : oe.getBoundingClientRect(), se = !0, F = requestAnimationFrame(ee);
      } else if (se) {
        se = !1, Y && !Vn() && (Wn(), v ? Qs(at, y, Y, W.current, Zt) : Os(at, y, Y, Zt)), Y = null;
        const oe = Ke.current ?? null;
        oe == null || oe.setTimeout(() => {
          !y || !y.isConnected || getComputedStyle(y).opacity !== "1" && (y.style.opacity = "1", y.style.pointerEvents = "");
        }, 240);
      }
    }, pe = new MutationObserver(() => {
      !F && Bo(y).length > 0 && (F = requestAnimationFrame(ee));
    });
    return pe.observe(M, { childList: !0 }), () => {
      pe.disconnect(), F && cancelAnimationFrame(F);
    };
  }, [n, We, v]), ge(() => {
    if (!We || !l || Vn() || !K.current) return;
    const y = K.current, M = () => {
      if (v) {
        const ee = z.current(y);
        if (ee) return Math.round(ee.height);
      }
      return Math.round(y.getBoundingClientRect().height);
    };
    let F = M(), Y = !1;
    const se = new ResizeObserver(() => {
      var Ce, Ne;
      if (!y.isConnected || !v && zn(((Ne = (Ce = y.ownerDocument.defaultView) == null ? void 0 : Ce.visualViewport) == null ? void 0 : Ne.scale) ?? 1)) return;
      const ee = M();
      if (!Y) {
        Y = !0, F = ee;
        return;
      }
      if (Math.abs(ee - F) < 1) return;
      if (It.current || lt.current || Bo(y).length > 0) {
        F = ee;
        return;
      }
      if (Xt.current) return;
      if (Vt.current || !v && Ft.current || v && He.current) {
        F = ee;
        return;
      }
      const pe = F;
      if (F = ee, v) {
        const Ve = W.current(), ut = z.current(y);
        if (!Ve || !ut) return;
        const je = Ve.viewport, $e = !it.current && !Ft.current, wt = $e ? je.y + (je.height - pe) / 2 : ut.y, Qt = $e ? je.y + (je.height - ee) / 2 : ut.y;
        Wn(), y.style.transition = "none", y.style.height = `${pe}px`, $e && (y.style.top = `${wt}px`), ue.current && (ue.current.style.overflow = "hidden"), y.getBoundingClientRect();
        const Qe = y.ownerDocument.defaultView ?? window, st = (In) => typeof Qe.requestAnimationFrame == "function" ? Qe.requestAnimationFrame(In) : Qe.setTimeout(() => In(Date.now()), 16);
        st(() => {
          st(() => {
            y.style.height === `${pe}px` && (y.style.transition = `height ${qt}ms ${Jn}${$e ? `, top ${qt}ms ${Jn}` : ""}`, y.style.height = `${ee}px`, $e && (y.style.top = `${Qt}px`), Qe.setTimeout(() => {
              y.style.height === `${ee}px` && (y.style.transition = "", y.style.height = "", ue.current && (ue.current.style.overflow = ""), $e && Be({ left: ut.x, top: Qt }), Zt());
            }, qt + 60));
          });
        });
        return;
      }
      Wn();
      const re = y.getBoundingClientRect(), oe = vn(Ke.current ?? null), ae = !it.current && !Ft.current, xe = ae ? oe.top + (oe.height - pe) / 2 : re.top, Ae = ae ? oe.top + (oe.height - ee) / 2 : re.top;
      y.style.transition = "none", y.style.height = `${pe}px`, ae && (y.style.top = `${xe}px`), ue.current && (ue.current.style.overflow = "hidden"), y.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          y.style.height === `${pe}px` && (y.style.transition = `height ${qt}ms ${Jn}${ae ? `, top ${qt}ms ${Jn}` : ""}`, y.style.height = `${ee}px`, ae && (y.style.top = `${Ae}px`), window.setTimeout(() => {
            y.style.height === `${ee}px` && (y.style.transition = "", y.style.height = "", ue.current && (ue.current.style.overflow = ""), ae && Be({ left: re.left, top: Ae }), Zt());
          }, qt + 60));
        });
      });
    });
    return se.observe(y), () => se.disconnect();
  }, [We, v]), ge(() => {
    if (!We || !K.current || l && !Vn()) return;
    const y = K.current, M = new ResizeObserver(() => {
      var oe, ae;
      if (!y.isConnected || It.current || lt.current || Ft.current || Vt.current || v && He.current || Bo(y).length > 0 || !v && zn(((ae = (oe = y.ownerDocument.defaultView) == null ? void 0 : oe.visualViewport) == null ? void 0 : ae.scale) ?? 1)) return;
      if (v) {
        const xe = W.current(), Ae = z.current(y);
        if (!xe || !Ae) return;
        const Ce = xe.viewport, Ne = Math.max(Ce.y + J, Math.min(Ae.y, Ce.y + Ce.height - Ae.height - J)), Ve = Math.max(Ce.x + J, Math.min(Ae.x, Ce.x + Ce.width - Ae.width - J));
        (Math.abs(Ne - Ae.y) > 0.5 || Math.abs(Ve - Ae.x) > 0.5) && Be({ left: Ve, top: Ne });
        return;
      }
      const F = Ke.current ?? null, Y = vn(F), se = (F == null ? void 0 : F.innerWidth) ?? 0, ee = y.getBoundingClientRect(), pe = Math.max(Y.top + J, Math.min(ee.top, Y.bottom - ee.height - J)), re = Math.max(J, Math.min(ee.left, se - ee.width - J));
      (Math.abs(pe - ee.top) > 0.5 || Math.abs(re - ee.left) > 0.5) && Be({ left: re, top: pe });
    });
    return M.observe(y), () => M.disconnect();
  }, [We, l, v]);
  const D = de(() => {
    const y = K.current;
    if (!y) return null;
    if (v) {
      const F = z.current(y);
      return F ? { left: F.x, top: F.y, width: F.width, height: F.height } : null;
    }
    const M = y.getBoundingClientRect();
    return { left: M.left, top: M.top, width: M.width, height: M.height };
  }, [v]), fe = de((y, M) => {
    if (v) {
      const oe = W.current(), ae = D();
      if (!oe) return { left: y, top: M };
      const xe = oe.viewport, Ae = ae ? ae.width : Math.min(Math.max(0, xe.width - J * 2), 576), Ce = ae ? ae.height : Math.min(Math.max(0, xe.height - J * 2), 400);
      return {
        left: Math.max(xe.x + J, Math.min(y, xe.x + xe.width - Ae - J)),
        top: Math.max(xe.y + J, Math.min(M, xe.y + xe.height - Ce - J))
      };
    }
    const F = Ke.current ?? null, Y = (F == null ? void 0 : F.innerWidth) ?? 0, se = vn(F), ee = D(), pe = ee ? ee.width : Math.min(Y - J * 2, 576), re = ee ? ee.height : Math.min(se.height - J * 2, 400);
    return {
      left: Math.max(J, Math.min(y, Y - pe - J)),
      top: Math.max(se.top + J, Math.min(M, se.bottom - re - J))
    };
  }, [D, v]);
  ge(() => {
    var re;
    if (!n) return;
    const y = Ke.current ?? null, M = (y == null ? void 0 : y.visualViewport) ?? null;
    if (!y || !M) return;
    const F = 120;
    Ft.current = !1, jt.current = { w: y.innerWidth, h: y.innerHeight }, Tn.current = ((re = y.visualViewport) == null ? void 0 : re.scale) ?? 1;
    let Y = 0, se = [];
    const ee = () => {
      var je;
      if (lt.current || It.current) return;
      const oe = (y == null ? void 0 : y.innerHeight) ?? 0, ae = (y == null ? void 0 : y.innerWidth) ?? 0, xe = vn(y), Ae = ((je = y == null ? void 0 : y.visualViewport) == null ? void 0 : je.scale) ?? 1, Ce = zn(Ae), Ne = Math.abs(Ae - Tn.current) > 1e-3, Ve = !Ce && xe.height < oe - F, ut = !Ce && oe < jt.current.h - F && ae === jt.current.w;
      if (v ? (Ce || Ne) && (Ft.current = !1, bt.current && (clearTimeout(bt.current), bt.current = 0), Mo.current()) : Ce || Ne ? (Ft.current = !1, bt.current && (clearTimeout(bt.current), bt.current = 0)) : Ve || ut ? (Ft.current = !0, bt.current && (clearTimeout(bt.current), bt.current = 0)) : bt.current || (bt.current = (y == null ? void 0 : y.setTimeout(() => {
        Ft.current = !1, bt.current = 0;
      }, 600)) ?? 0), !v && (Ce || Ne)) {
        for (const $e of se) y == null || y.clearTimeout($e);
        se = Po.map(($e) => (y == null ? void 0 : y.setTimeout(() => {
          if (lt.current || It.current) return;
          const wt = K.current;
          if (!wt) return;
          const Qt = Jr(wt.ownerDocument);
          if (!Qt) return;
          const Qe = bn(wt, Qt), st = it.current ? no(Qt.viewport, Qe, Qe.x, Qe.y, J) : Dn(Qt.viewport, Qe, J);
          (it.current || Math.abs(st.left - Qe.x) > 0.5 || Math.abs(st.top - Qe.y) > 0.5) && Be(st);
        }, $e)) ?? 0);
      }
      Y || (Y = requestAnimationFrame(() => {
        var br, xr;
        Y = 0;
        const $e = K.current;
        if (!$e) return;
        const wt = ((br = y == null ? void 0 : y.visualViewport) == null ? void 0 : br.scale) ?? 1, Qt = Math.abs(wt - Tn.current) > 1e-3 || zn(wt);
        if (Tn.current = wt, Qt) {
          if (v) {
            const Et = W.current(), _e = z.current($e);
            if (!Et || !_e) return;
            Be(it.current ? fe(_e.x, _e.y) : Dn(Et.viewport, _e, J));
          } else {
            const Et = Jr($e.ownerDocument);
            if (Et) {
              const _e = bn($e, Et), et = it.current ? no(Et.viewport, _e, _e.x, _e.y, J) : Dn(Et.viewport, _e, J);
              (it.current || Math.abs(et.left - _e.x) > 0.5 || Math.abs(et.top - _e.y) > 0.5) && Be(et);
            }
          }
          return;
        }
        if (v) {
          if (He.current) return;
          const Et = W.current(), _e = z.current($e);
          if (!Et || !_e) return;
          const et = Et.viewport, Ni = vn(y), wr = (y == null ? void 0 : y.innerHeight) ?? 0, Fo = Ni.height < wr - F || wr < jt.current.h - F && (y == null ? void 0 : y.innerWidth) === jt.current.w;
          jt.current = { w: (y == null ? void 0 : y.innerWidth) ?? 0, h: wr };
          const yn = _e.y >= et.y + J && _e.y + _e.height <= et.y + et.height - J && _e.x >= et.x + J && _e.x + _e.width <= et.x + et.width - J, cn = () => {
            Be({
              left: Math.max(et.x + J, Math.min(et.x + (et.width - _e.width) / 2, et.x + et.width - _e.width - J)),
              top: Math.max(et.y + J, Math.min(et.y + (et.height - _e.height) / 2, et.y + et.height - _e.height - J))
            });
          };
          if (Fo && !ti) {
            if (it.current) {
              yn || Be(fe(_e.x, _e.y));
              return;
            }
            if (yn) return;
            cn();
            return;
          }
          if (Ft.current) return;
          if (it.current) {
            yn || Be(fe(_e.x, _e.y));
            return;
          }
          if (yn) return;
          cn();
          return;
        }
        const Qe = vn(Ke.current ?? null), st = $e.getBoundingClientRect(), In = ((xr = Ke.current) == null ? void 0 : xr.innerWidth) ?? 0, vr = (y == null ? void 0 : y.innerHeight) ?? 0, Io = Qe.height < vr - F || vr < jt.current.h - F && (y == null ? void 0 : y.innerWidth) === jt.current.w;
        jt.current = { w: (y == null ? void 0 : y.innerWidth) ?? 0, h: vr };
        const jn = st.top >= Qe.top + J && st.bottom <= Qe.bottom - J, Ci = () => {
          Be({
            left: Math.max(J, Math.min((In - st.width) / 2, In - st.width - J)),
            top: Math.max(Qe.top + J, Math.min(Qe.top + (Qe.height - st.height) / 2, Qe.bottom - st.height - J))
          });
        };
        if (!(Io && !ti) && !Ft.current) {
          if (it.current) {
            jn || Be(fe(st.left, st.top));
            return;
          }
          jn || Ci();
        }
      }));
    };
    M.addEventListener("resize", ee), M.addEventListener("scroll", ee);
    const pe = () => {
      lt.current || It.current || Y || (Y = requestAnimationFrame(() => {
        Y = 0;
        const oe = K.current;
        if (!oe) return;
        if (v) {
          if (He.current) return;
          const Ne = W.current(), Ve = z.current(oe);
          if (!Ne || !Ve) return;
          const ut = Ne.viewport;
          if (it.current) {
            Be(no(ut, Ve, Ve.x, Ve.y, J));
            return;
          }
          Be(Dn(ut, Ve, J));
          return;
        }
        const ae = Ke.current ?? null, xe = vn(ae), Ae = (ae == null ? void 0 : ae.innerWidth) ?? 0, Ce = oe.getBoundingClientRect();
        if (it.current) {
          Be(fe(Ce.left, Ce.top));
          return;
        }
        Be({
          left: Math.max(J, Math.min((Ae - Ce.width) / 2, Ae - Ce.width - J)),
          top: Math.max(xe.top + J, Math.min(xe.top + (xe.height - Ce.height) / 2, xe.bottom - Ce.height - J))
        });
      }));
    };
    return y.addEventListener("orientationchange", pe), () => {
      M.removeEventListener("resize", ee), M.removeEventListener("scroll", ee), y.removeEventListener("orientationchange", pe), Y && cancelAnimationFrame(Y);
      for (const oe of se) y == null || y.clearTimeout(oe);
      bt.current && clearTimeout(bt.current);
    };
  }, [n, fe]);
  const ke = de(() => {
    const y = K.current, M = ue.current, F = Hn.current;
    if (!y || !M || !F || !y.contains(F) || !M.contains(F)) return;
    const Y = _.current ? W.current() : Jr(y.ownerDocument);
    if (!Y) return;
    const se = Y.viewport, ee = bn(M, Y), pe = bn(F, Y), re = Math.max(ee.y, se.y) + Fi, oe = Math.min(ee.y + ee.height, se.y + se.height) - Fi;
    if (oe <= re) return;
    let ae = 0;
    if (pe.y < re)
      ae = pe.y - re;
    else if (pe.y + pe.height > oe) {
      const Ce = Math.max(re, oe - pe.height);
      ae = pe.y - Ce;
    }
    if (Math.abs(ae) < 0.5) return;
    const xe = Math.max(0, M.scrollHeight - M.clientHeight), Ae = Math.max(0, Math.min(xe, M.scrollTop + ae));
    Math.abs(Ae - M.scrollTop) >= 0.5 && (M.scrollTop = Ae);
  }, []);
  ge(() => {
    var Fs;
    if (!n) return;
    const y = T, M = y == null ? void 0 : y.defaultView;
    if (!y || !M) return;
    const F = M.visualViewport;
    let Y = 0, se = 0, ee = [], pe = 0, re = 0, oe = null, ae = null, xe = "keyboard", Ae = 0, Ce = Vt.current, Ne = null, Ve = null, ut = !1;
    const je = (me) => typeof M.requestAnimationFrame == "function" ? M.requestAnimationFrame(me) : M.setTimeout(() => me(Date.now()), 16), $e = (me) => {
      typeof M.cancelAnimationFrame == "function" ? M.cancelAnimationFrame(me) : M.clearTimeout(me);
    }, wt = () => {
      var me;
      return typeof ((me = M.performance) == null ? void 0 : me.now) == "function" ? M.performance.now() : Date.now();
    }, Qt = () => typeof M.matchMedia == "function" && M.matchMedia("(prefers-reduced-motion: reduce)").matches, Qe = () => {
      var Ie;
      const me = y.activeElement;
      return !!(me && ((Ie = K.current) != null && Ie.contains(me)) && Xr(me));
    }, st = () => _.current ? W.current() : K.current ? Jr(K.current.ownerDocument) : null, In = (me, Ie) => {
      var un;
      if (!ls(me)) return $f(bn(me, Ie));
      const tt = me.getBoundingClientRect(), en = ((un = me.ownerDocument.defaultView) == null ? void 0 : un.getComputedStyle(me)) ?? getComputedStyle(me), Bt = Lf(
        { left: tt.left, top: tt.top, width: tt.width, height: tt.height },
        { transform: en.transform, transformOrigin: en.transformOrigin }
      ), Ot = Kr(Bt, Ie.origin, Ie.scale);
      return { left: Ot.x, top: Ot.y, width: Ot.width, height: Ot.height };
    };
    Ve = ((Fs = st()) == null ? void 0 : Fs.viewport) ?? null;
    const vr = () => {
      for (const me of ee) M.clearTimeout(me);
      ee = [], pe = 0;
    }, Io = () => {
      se && ($e(se), se = 0);
    }, jn = () => {
      Y && ($e(Y), Y = 0);
    }, Ci = () => {
      se || (se = je(() => {
        se = 0, ke();
      }));
    }, br = (me) => {
      Ce = null, B(null), Be({ left: me.left, top: me.top }), _.current && Ve && (He.current = Ve, $(Ve)), Qe() || (Ne = null, Hn.current = null);
      const Ie = ue.current;
      if (Ie) {
        const tt = Math.max(0, Ie.scrollHeight - Ie.clientHeight);
        Ie.scrollTop > tt && (Ie.scrollTop = tt);
      }
    }, xr = (me, Ie) => {
      if (Ie === "base" && !Vt.current && !Ce || ae && xe === Ie && Ii(ae, me)) return;
      if (Y && xe === Ie) {
        ae = me;
        return;
      }
      const tt = Ce ?? (() => {
        const Bt = K.current, Ot = st();
        return Bt && Ot ? In(Bt, Ot) : null;
      })();
      if (!tt || Ie === "keyboard" && Ii(tt, me) && !Vt.current && !Y) return;
      if (Ie === "base" && Ii(tt, me)) {
        jn(), oe = null, ae = null, br(me);
        return;
      }
      if (Qt()) {
        jn(), oe = null, ae = null, Ie === "base" ? br(me) : (Ce = me, B(me));
        return;
      }
      oe = tt, ae = me, xe = Ie, Ae = wt();
      const en = (Bt) => {
        if (Y = 0, !oe || !ae) return;
        const Ot = Bt - Ae, un = Math.max(0, Math.min(1, Ot / Ff)), Fn = Df(oe, ae, un);
        if (un >= 1) {
          const Ei = ae, Vc = xe;
          oe = null, ae = null, Vc === "base" ? br(Ei) : (Ce = Ei, B(Ei));
          return;
        }
        Ce = Fn, B(Fn), Y = je(en);
      };
      Y = je(en);
    }, Et = () => {
      if (!Ne || ut) return;
      const me = st();
      if (!me) return;
      const Ie = me.viewport, tt = Math.max(0, Ne.viewport.y + Ne.viewport.height - (Ie.y + Ie.height)), en = Math.max(0, Ne.viewport.height - Ie.height);
      if (Math.max(tt, en) <= Wf) {
        xr(Js(Ne, J), "base");
        return;
      }
      const Bt = zf(Ne, Ie, J);
      xr(Bt, "keyboard");
    }, _e = () => {
      Ne && (ut = !0, xr(Js(Ne, J), "base"));
    }, et = () => {
      pe || (pe = Date.now(), ee = Po.map((me) => M.setTimeout(() => {
        y.visibilityState === "hidden" || !Ne || (Et(), me === Po[Po.length - 1] && (pe = 0, ee = []));
      }, me)));
    }, Ni = () => {
      re && $e(re), re = je(() => {
        re = 0, !Qe() && _e();
      });
    }, wr = (me) => {
      if (y.visibilityState === "hidden") return;
      const Ie = K.current, tt = me.target;
      if (!Ie || !Xr(tt) || !Ie.contains(tt)) return;
      re && ($e(re), re = 0), ut = !1;
      const en = st();
      if (en) {
        if (!Ne || !Ce && !Y && !ut) {
          const Bt = Ve ?? en.viewport, Ot = In(Ie, en), un = fr.current;
          if (Ne = {
            viewport: { x: Bt.x, y: Bt.y, width: Bt.width, height: Bt.height },
            left: un ? un.left : Ot.left,
            top: un ? un.top : Ot.top,
            width: Ot.width,
            height: Ot.height,
            dragged: it.current
          }, Ve = Ne.viewport, _.current) {
            const Fn = He.current;
            (!Fn || Fn.x !== Ne.viewport.x || Fn.y !== Ne.viewport.y || Fn.width !== Ne.viewport.width || Fn.height !== Ne.viewport.height) && (He.current = Ne.viewport, $(Ne.viewport));
          }
        }
        Hn.current = tt, Et(), Vt.current && ke(), Ci();
      }
    }, Fo = (me) => {
      if (y.visibilityState === "hidden") return;
      const Ie = K.current;
      if (!Ie || !Xr(me.target) || !Ie.contains(me.target)) return;
      const tt = me.relatedTarget;
      tt && Xr(tt) && Ie.contains(tt) || Ni();
    }, yn = () => {
      y.visibilityState === "hidden" || !Ne || ut || (Et(), et());
    }, cn = () => {
      if (y.visibilityState === "hidden") return;
      if (Ne && !ut) {
        Et();
        return;
      }
      if (Vt.current) return;
      const me = st();
      Ve = (me == null ? void 0 : me.viewport) ?? null, _.current && (He.current = null, $(null));
    }, Is = () => {
      y.visibilityState !== "hidden" && cn();
    };
    return Mo.current = () => {
      jn(), vr(), Io(), re && $e(re), re = 0, Ne = null, ut = !1, Ce = null, Hn.current = null, B(null), He.current = null, $(null), Ve = null;
    }, F == null || F.addEventListener("resize", yn), F == null || F.addEventListener("scroll", yn), M.addEventListener("resize", cn), M.addEventListener("orientationchange", cn), M.addEventListener("pageshow", cn), y.addEventListener("visibilitychange", Is), y.addEventListener("focusin", wr, !0), y.addEventListener("focusout", Fo, !0), () => {
      F == null || F.removeEventListener("resize", yn), F == null || F.removeEventListener("scroll", yn), M.removeEventListener("resize", cn), M.removeEventListener("orientationchange", cn), M.removeEventListener("pageshow", cn), y.removeEventListener("visibilitychange", Is), y.removeEventListener("focusin", wr, !0), y.removeEventListener("focusout", Fo, !0), jn(), vr(), Io(), re && $e(re), Mo.current = () => {
      };
    };
  }, [n, T, ke]), nt(() => {
    if (!n) return;
    if (Q) {
      ke();
      return;
    }
    const y = ue.current;
    if (y) {
      const M = Math.max(0, y.scrollHeight - y.clientHeight);
      y.scrollTop > M && (y.scrollTop = M);
    }
  }, [n, Q, ke]);
  const Ze = de((y) => {
    if (y.target.closest("button")) return;
    const M = D();
    if (M) {
      if (v) {
        const F = W.current();
        It.current = {
          startX: y.clientX,
          startY: y.clientY,
          posX: M.left,
          posY: M.top,
          active: !1,
          scaleX: (F == null ? void 0 : F.scale.x) ?? 1,
          scaleY: (F == null ? void 0 : F.scale.y) ?? 1
        };
      } else
        It.current = { startX: y.clientX, startY: y.clientY, posX: M.left, posY: M.top, active: !1 };
      y.target.setPointerCapture(y.pointerId);
    }
  }, [D, v]), Pt = de((y) => {
    const M = It.current;
    if (M) {
      if (!M.active) {
        if (Math.hypot(y.clientX - M.startX, y.clientY - M.startY) <= Vf) return;
        M.active = !0, it.current = !0;
      }
      if (y.preventDefault(), v) {
        const F = M.scaleX ?? 1, Y = M.scaleY ?? 1;
        Be(fe(M.posX + (y.clientX - M.startX) / F, M.posY + (y.clientY - M.startY) / Y));
        return;
      }
      Be(fe(M.posX + y.clientX - M.startX, M.posY + y.clientY - M.startY));
    }
  }, [fe, v]), ze = de(() => {
    It.current = null;
  }, []), xt = It.current !== null, ct = de(() => {
    if (it.current = !1, v) {
      const ee = W.current(), pe = K.current;
      if (!ee) return;
      const re = pe ? z.current(pe) : null, oe = (re == null ? void 0 : re.width) ?? 0, ae = (re == null ? void 0 : re.height) ?? 0, xe = ee.viewport;
      Be({
        left: Math.max(xe.x + J, Math.min(xe.x + (xe.width - oe) / 2, xe.x + xe.width - oe - J)),
        top: Math.max(xe.y + J, Math.min(xe.y + (xe.height - ae) / 2, xe.y + xe.height - ae - J))
      });
      return;
    }
    const y = Ke.current ?? null, M = vn(y), F = (y == null ? void 0 : y.innerWidth) ?? 0, Y = K.current, se = Y ? Y.getBoundingClientRect() : { width: 0, height: 0 };
    Be({
      left: Math.max(J, Math.min((F - se.width) / 2, F - se.width - J)),
      top: Math.max(M.top + J, Math.min(M.top + (M.height - se.height) / 2, M.bottom - se.height - J))
    });
  }, [v]), Nt = I(0), gr = de(() => {
    const y = Date.now();
    y - Nt.current < 300 ? (Nt.current = 0, ct()) : Nt.current = y;
  }, [ct]), yr = Lt !== null, Ue = v ? E.width > 0 && E.height > 0 ? E : ((As = A.measure()) == null ? void 0 : As.viewport) ?? E : null, Lc = v || yr ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", Pc = `${o ? `${o} w-full` : "max-w-xl w-full"}`, [Bc, Cs] = he(null);
  ge(() => {
    if (!n || u !== "visible-if-needed") {
      Cs(null);
      return;
    }
    if (v) return;
    const y = Ke.current ?? null;
    if (y)
      return Zc(y, (M) => {
        Cs((F) => {
          const Y = Math.max(0, Math.floor(M.usable.height - J * 2));
          return F === Y ? F : Y;
        });
      });
  }, [n, u, v]);
  const Ao = u === "visible-if-needed", Ns = Ao ? v ? Math.max(0, Math.floor(((Ue == null ? void 0 : Ue.height) ?? 0) - J * 2)) : Bc ?? (() => {
    const y = Ke.current ?? null;
    return y ? Math.max(0, Math.floor(Qc(y).usable.height - J * 2)) : 0;
  })() : null, Es = Q ? {
    left: Q.left,
    top: Q.top,
    width: `${Q.width}px`,
    height: `${Q.height}px`,
    maxHeight: `${Q.height}px`
  } : null, Ts = v ? {
    position: "absolute",
    ...Es ?? {
      ...yr ? { left: Lt.left, top: Lt.top } : {},
      width: `${Math.max(0, ((Ue == null ? void 0 : Ue.width) ?? 0) - J * 2)}px`,
      maxHeight: `${Ns ?? Math.max(0, Math.floor(((Ue == null ? void 0 : Ue.height) ?? 0) - J * 2))}px`
    },
    ...Ao ? { overflowY: "auto" } : {}
  } : Es ?? {
    ...yr ? { left: Lt.left, top: Lt.top } : {},
    width: `min(100%, calc(100dvw - ${J * 2}px))`,
    /* Hold the same max-height through keyboard transitions (no abrupt
       inline clamp toggle / content height jump); fit opt-ins still cap
       to the shared usable frame. */
    ...Ao ? { maxHeight: `${Ns}px`, overflowY: "auto" } : { maxHeight: `calc(100dvh - ${J * 2}px)` }
  }, Kc = Q ? { ...c ? zt : {}, scrollPaddingBottom: `${Fi}px`, overscrollBehavior: "contain" } : c ? zt : void 0, Hc = de((y) => {
    if (!An.current || !Xr(y.target)) return;
    const M = K.current;
    at.current += 1, M && (M.style.transition = "", M.style.transform = "", M.style.transformOrigin = ""), An.current = !1, Xt.current = !1, hr(!1);
  }, []), _c = de((y) => {
    !l || Vn() || y.preventDefault();
  }, [l]), Wc = de((y) => {
    var oe;
    if (y.key !== "Enter" || y.shiftKey || y.metaKey || y.ctrlKey || y.altKey) return;
    const M = y.target, F = ye.current;
    if (!(!!M.closest("[data-modal-close]") || !!F && F.contains(M) && !!M.closest('button, a, [role="button"]')) && M.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || (v ? ((oe = K.current) == null ? void 0 : oe.ownerDocument) ?? document : document).querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !F) return;
    const ee = Array.from(F.querySelectorAll("button[data-modal-confirm]")), pe = ee.length > 0 ? ee : Array.from(F.querySelectorAll("button")), re = pe[pe.length - 1];
    !re || re.disabled || (y.preventDefault(), re.click());
  }, [v]), jc = v ? A.layer ?? void 0 : _r ?? void 0, Rs = v ? {
    touchAction: "manipulation",
    position: "absolute",
    left: (Ue == null ? void 0 : Ue.x) ?? 0,
    top: (Ue == null ? void 0 : Ue.y) ?? 0,
    width: (Ue == null ? void 0 : Ue.width) ?? 0,
    height: (Ue == null ? void 0 : Ue.height) ?? 0,
    right: "auto",
    bottom: "auto"
  } : { touchAction: "manipulation" };
  return No.current = Rs, /* @__PURE__ */ m(eu, { theme: w, children: /* @__PURE__ */ m(Sr.Root, { open: n, onOpenChange: (y) => {
    y || To();
  }, children: /* @__PURE__ */ L(Sr.Portal, { container: jc, children: [
    n && /* @__PURE__ */ m(
      "div",
      {
        "data-state": "open",
        className: `ui-modal-overlay fixed inset-0 z-[9999]${Rn ? " ui-modal-overlay-closing" : ""}`,
        style: { ...Rs, pointerEvents: Rn ? "none" : "auto" },
        onTouchStart: (y) => {
          _n.current = !1;
          const M = y.touches.length === 1 ? y.touches[0] : null;
          ln.current = M ? { x: M.clientX, y: M.clientY } : null;
        },
        onTouchCancel: () => {
          ln.current = null;
        },
        onTouchEnd: (y) => {
          const M = ln.current;
          ln.current = null;
          const F = y.changedTouches[0];
          if (M && F && Math.hypot(F.clientX - M.x, F.clientY - M.y) > jf) {
            _n.current = !0;
            return;
          }
          lt.current || (v ? T ?? document : document).querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (y.preventDefault(), h && To());
        }
      }
    ),
    /* @__PURE__ */ L(
      Sr.Content,
      {
        ref: on,
        "aria-modal": "true",
        onFocusCapture: Hc,
        onOpenAutoFocus: _c,
        onCloseAutoFocus: Eo,
        onKeyDown: Wc,
        onInteractOutside: (y) => {
          if (!h) {
            y.preventDefault();
            return;
          }
          _n.current && (_n.current = !1, y.preventDefault());
        },
        "data-modal-stack": !0,
        "data-fit": Ao ? "visible-if-needed" : void 0,
        "data-mode": x,
        "data-accent": N,
        "data-surface": S,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${Lc} ${Pc}`,
        style: { touchAction: "manipulation", colorScheme: x, ...Rn ? { pointerEvents: "none" } : {}, ...Object.keys(Ts).length > 0 ? Ts : {} },
        children: [
          c ? /* @__PURE__ */ L(
            "div",
            {
              style: Re,
              className: `flex items-center justify-between ${xt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (y) => {
                Co || Ze(y);
              },
              onPointerMove: Pt,
              onPointerUp: ze,
              onClick: gr,
              children: [
                /* @__PURE__ */ m(Sr.Title, { style: Oe, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                f && /* @__PURE__ */ m(
                  ea,
                  {
                    iconSize: Fe,
                    boxSize: be,
                    marginY: Xe,
                    marginRight: O
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ L(
            "div",
            {
              style: G,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${xt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (y) => {
                Co || Ze(y);
              },
              onPointerMove: Pt,
              onPointerUp: ze,
              onClick: gr,
              children: [
                /* @__PURE__ */ L("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ m(
                    "span",
                    {
                      className: "text-[color:var(--ui-modal-icon)] shrink-0 inline-flex items-center justify-center [&>svg]:w-full [&>svg]:h-full",
                      style: { width: q.icon, height: q.icon },
                      children: r
                    }
                  ),
                  /* @__PURE__ */ m(Sr.Title, { style: De, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ L("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ L("button", { onClick: a, style: mn, className: "ui-focus-fill cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] focus-visible:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] focus-visible:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ m(lo, { style: { width: X, height: X } }),
                    "Reset"
                  ] }),
                  f && /* @__PURE__ */ m(
                    ea,
                    {
                      iconSize: Se,
                      boxSize: be,
                      marginY: ht,
                      marginRight: pt
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ m("div", { ref: ue, "data-testid": "modal-body", style: Kc, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          i && /* @__PURE__ */ m("div", { ref: ye, style: c ? Cn : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-2", children: i }) : i })
        ]
      }
    )
  ] }) }) });
}
function Vi({ children: n }) {
  const { modal: e } = Je(), t = e.footerPx, r = e.footerPy;
  return /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const qf = "ui-focus-fill inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Gf = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] focus-visible:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] focus-visible:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] focus-visible:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] focus-visible:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Jf = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] focus-visible:bg-[var(--ui-footer-ghost-hover-bg)] focus-visible:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] focus-visible:bg-[var(--ui-danger-hover-bg)] focus-visible:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] focus-visible:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function $n({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  disabled: o,
  onClick: i,
  onPointerDown: s,
  onPointerUp: a,
  onPointerCancel: l,
  ...c
}) {
  const { modalFooter: u } = bo(), f = { padding: `${u.py}px ${u.px}px`, fontSize: u.fs }, h = hn(() => {
  }, !!o);
  return /* @__PURE__ */ m(
    "button",
    {
      type: r,
      style: f,
      disabled: o,
      className: `${qf} ${n === "hero" ? Gf[e] : Jf[n]} ${t}`,
      onPointerDown: (d) => {
        ti && !o && d.pointerType === "touch" && d.cancelable && d.preventDefault(), h.onPointerDown(d), s == null || s(d);
      },
      onPointerUp: (d) => {
        h.onPointerUp(d), a == null || a(d);
      },
      onPointerCancel: (d) => {
        h.onPointerCancel(), l == null || l(d);
      },
      onClick: (d) => i == null ? void 0 : i(d),
      ...c
    }
  );
}
function Uf(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function Xf(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function Ko({
  disabled: n,
  onPointerDown: e,
  onPointerUp: t,
  onPointerCancel: r,
  type: o = "button",
  children: i,
  ...s
}) {
  const a = hn(() => {
  }, !!n);
  return /* @__PURE__ */ m(
    "button",
    {
      ...s,
      type: o,
      disabled: n,
      onPointerDown: (l) => {
        a.onPointerDown(l), e == null || e(l);
      },
      onPointerUp: (l) => {
        a.onPointerUp(l), t == null || t(l);
      },
      onPointerCancel: (l) => {
        a.onPointerCancel(), r == null || r(l);
      },
      children: i
    }
  );
}
function sv({
  open: n,
  onClose: e,
  entries: t,
  onInsert: r,
  closeOnInsert: o = !0,
  title: i = "Formula browser",
  icon: s,
  searchPlaceholder: a = "Search functions, references and values…",
  emptyLabel: l = "No matching entries",
  categoryLabels: c,
  categoryOrder: u,
  width: f = "max-w-2xl",
  variant: h = "simple",
  allCategoryLabel: d = "All",
  showInsert: p = !0,
  onReferenceLine: g,
  onCopy: b,
  entryAction: w,
  readOnly: x = !1
}) {
  const [S, N] = he(""), [k, v] = he("all"), [T, A] = he(null), [C, H] = he(null), $ = I(null), { onFocus: Q } = mi($, { enabled: n }), { formulaBrowser: B } = bo(), E = kn("md"), P = kn("sm"), _ = I(null), W = I(null), z = Or().replace(/[^a-zA-Z0-9_-]/g, ""), le = Ye(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), K = Ye(() => bl(t, S), [t, S]), ue = Ye(() => ji(K, le), [le, K]), ye = Ye(() => ji(t, le), [t, le]), we = Ye(
    () => [
      { key: "all", label: d },
      ...ye.map((O) => ({ key: O.key, label: O.label }))
    ],
    [ye, d]
  ), U = Ye(() => {
    const O = { all: K.length };
    for (const V of K) {
      const X = Rr(V);
      O[X] = (O[X] ?? 0) + 1;
    }
    return O;
  }, [K]), q = Ye(
    () => k === "all" ? K : K.filter((O) => Rr(O) === k),
    [k, K]
  ), Me = Ye(
    () => q.find((O) => O.key === T) ?? q[0] ?? null,
    [T, q]
  ), Te = Me ? q.findIndex((O) => O.key === Me.key) : -1, vt = p && !!g;
  if (ge(() => {
    n && (N(""), v("all"), A(null), H(null));
  }, [n]), ge(() => {
    h === "book" && (!T && q.length > 0 || T && q.length > 0 && !q.some((O) => O.key === T)) && A(q[0].key);
  }, [T, h, q]), ge(() => {
    var V, X;
    if (h !== "book" || Te < 0) return;
    const O = (V = _.current) == null ? void 0 : V.querySelector(`[data-formula-browser-index="${Te}"]`);
    (X = O == null ? void 0 : O.scrollIntoView) == null || X.call(O, { block: "nearest" });
  }, [k, S, Te, h]), ge(() => () => {
    W.current && window.clearTimeout(W.current);
  }, []), !n) return null;
  const Pe = (O) => {
    O.disabled || r(O) === !1 || o && e();
  };
  if (h === "simple")
    return /* @__PURE__ */ m(
      oi,
      {
        open: !0,
        onClose: e,
        title: i,
        icon: s,
        width: f,
        footer: /* @__PURE__ */ m(Vi, { children: /* @__PURE__ */ m($n, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ L("div", { className: "flex flex-col gap-3", style: { padding: B.panePad }, "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ m(
            "input",
            {
              type: "text",
              value: S,
              onChange: (O) => N(O.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              style: E,
              className: `w-full ${Zn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          ue.length === 0 ? /* @__PURE__ */ m("p", { style: { fontSize: B.detailFs }, className: "py-6 text-center text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ m("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: ue.map((O) => /* @__PURE__ */ L("section", { "data-formula-browser-group": O.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ m("h3", { style: { fontSize: B.metaFs }, className: "px-1 font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: O.label }),
            /* @__PURE__ */ m("ul", { role: "list", className: "flex flex-col gap-0.5", children: O.entries.map((V) => /* @__PURE__ */ m("li", { children: /* @__PURE__ */ m(
              Ko,
              {
                disabled: V.disabled,
                "data-formula-browser-entry": V.key,
                onClick: () => Pe(V),
                style: { padding: `${B.simpleRowPadY}px ${B.simpleRowPadX}px` },
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ L("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ m("span", { style: { fontSize: B.rowFs }, className: "block truncate font-semibold text-[color:var(--ui-text-strong)]", children: V.label }),
                  V.detail && /* @__PURE__ */ m("span", { style: { fontSize: B.detailFs }, className: "block text-[color:var(--ui-text-muted)]", children: V.detail }),
                  V.example && /* @__PURE__ */ m("code", { style: { fontSize: B.metaFs }, className: "mt-0.5 block break-words text-[color:var(--ui-text-faint)]", children: V.example })
                ] })
              }
            ) }, V.key)) })
          ] }, O.key)) })
        ] })
      }
    );
  const ve = (O) => w ? O.disabled ? "none" : w(O) : Sf(O, { showInsert: p, canReferenceLine: vt }), Z = (O) => {
    if (!O) return null;
    const V = ve(O);
    if (V === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ m(zs, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (V === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ m(zs, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (V === "copy") {
      const X = C === O.key;
      return {
        kind: "copy",
        label: X ? "Copied" : "Copy syntax",
        icon: X ? /* @__PURE__ */ m(yi, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ m(Ga, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, ne = (O, V = Z(O)) => {
    var X;
    if (!(!O || !V)) {
      if (V.kind === "insert") {
        if (x || r(O) === !1) return;
        o && e();
        return;
      }
      if (V.kind === "reference") {
        if (x) return;
        g == null || g(), o && e();
        return;
      }
      if (V.kind === "copy") {
        const Ee = O.copyText ?? O.insert ?? O.key;
        b ? b(Ee, O) : typeof navigator < "u" && ((X = navigator.clipboard) != null && X.writeText) && navigator.clipboard.writeText(Ee).catch(() => {
        }), H(O.key), W.current && window.clearTimeout(W.current), W.current = window.setTimeout(() => H(null), 1500);
      }
    }
  }, te = () => {
    var O;
    (O = $.current) == null || O.focus({ preventScroll: !0 });
  }, ce = (O) => {
    A(O.key), te();
  }, Se = (O) => {
    if (q.length === 0) return;
    const V = Te >= 0 ? Te : 0, X = Math.max(0, Math.min(q.length - 1, V + O));
    A(q[X].key);
  }, Fe = (O) => {
    if (!Mn(O)) {
      if (O.key === "ArrowDown") {
        O.preventDefault(), Se(1);
        return;
      }
      if (O.key === "ArrowUp") {
        O.preventDefault(), Se(-1);
        return;
      }
      if (O.key === "Home" && O.target === $.current) {
        O.preventDefault(), q.length > 0 && A(q[0].key);
        return;
      }
      if (O.key === "End" && O.target === $.current) {
        O.preventDefault(), q.length > 0 && A(q[q.length - 1].key);
        return;
      }
      if (O.key === "Enter") {
        if (O.target.tagName === "BUTTON") return;
        O.preventDefault(), ne(Me);
      }
    }
  }, be = (O) => `${z}-row-${O}`, ht = (O) => {
    var X;
    const V = Rr(O);
    return ((X = we.find((Ee) => Ee.key === V)) == null ? void 0 : X.label) ?? V;
  }, Xe = Z(Me), pt = Me ? /* @__PURE__ */ L(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] md:w-[var(--ui-formula-browser-details-width)] md:shrink-0 md:border-l md:border-t-0",
      style: { padding: B.panePad },
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ m("div", { style: { fontSize: B.metaFs }, className: "font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: ht(Me) }),
        /* @__PURE__ */ m("h3", { style: { fontSize: B.titleFs }, className: "mt-1 break-words font-mono font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: Me.label }),
        Me.result && /* @__PURE__ */ m(
          "p",
          {
            style: { fontSize: B.detailFs },
            className: `mt-1 break-words leading-snug tabular-nums ${Xf(Me.result.tone)}`,
            "data-formula-browser-result": !0,
            children: Me.result.text
          }
        ),
        Me.detail && /* @__PURE__ */ m("p", { style: { fontSize: B.detailFs }, className: "mt-2 break-words leading-relaxed text-[color:var(--ui-text-muted)]", children: Me.detail }),
        Me.example && /* @__PURE__ */ L(
          "div",
          {
            className: "mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2",
            "data-formula-browser-example": !0,
            children: [
              /* @__PURE__ */ m("div", { style: { fontSize: B.metaFs }, className: "font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Example" }),
              /* @__PURE__ */ m("code", { style: { fontSize: B.detailFs }, className: "mt-1 block whitespace-pre-wrap break-words font-mono leading-snug text-[color:var(--ui-text-strong)]", children: Me.example })
            ]
          }
        )
      ]
    }
  ) : /* @__PURE__ */ m(
    "div",
    {
      className: "flex min-h-0 flex-col items-center justify-center overflow-y-auto border-t border-[color:var(--ui-border)] text-center md:w-[var(--ui-formula-browser-details-width)] md:shrink-0 md:border-l md:border-t-0",
      style: { padding: B.panePad },
      "data-formula-browser-details": !0,
      children: /* @__PURE__ */ m("p", { style: { fontSize: B.detailFs }, className: "text-[color:var(--ui-text-faint)]", children: "Select an entry to see details." })
    }
  );
  return /* @__PURE__ */ m(
    oi,
    {
      open: !0,
      onClose: e,
      title: i,
      icon: s,
      width: f,
      footer: /* @__PURE__ */ m(Vi, { children: /* @__PURE__ */ L("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
        /* @__PURE__ */ L("div", { style: { fontSize: B.metaFs }, className: "hidden min-w-0 flex-1 items-center gap-3 text-[color:var(--ui-text-faint)] sm:flex", children: [
          /* @__PURE__ */ L("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "↑↓" }),
            " Select"
          ] }),
          /* @__PURE__ */ L("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "↵" }),
            " ",
            p ? "Insert" : "Copy"
          ] }),
          /* @__PURE__ */ L("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "Esc" }),
            " Close"
          ] })
        ] }),
        /* @__PURE__ */ L("div", { className: "ml-auto flex items-center gap-2", children: [
          /* @__PURE__ */ m($n, { variant: "ghost", onClick: e, children: "Close" }),
          Xe && /* @__PURE__ */ L(
            $n,
            {
              variant: "hero",
              onClick: () => ne(Me, Xe),
              disabled: x && Xe.kind !== "copy",
              "data-formula-browser-action": Xe.kind,
              children: [
                Xe.icon,
                " ",
                Xe.label
              ]
            }
          )
        ] })
      ] }) }),
      children: /* @__PURE__ */ L(
        "div",
        {
          className: "flex h-[min(560px,72dvh)] min-h-0 flex-col outline-none",
          "data-formula-browser": !0,
          "data-formula-browser-variant": "book",
          onKeyDown: Fe,
          children: [
            /* @__PURE__ */ L("div", { style: { padding: `${B.simpleRowPadY}px ${B.panePad}px` }, className: "shrink-0 border-b border-[color:var(--ui-border)]", children: [
              /* @__PURE__ */ m(
                "input",
                {
                  ref: $,
                  style: E,
                  className: `${Zn("md")} w-full`,
                  value: S,
                  onChange: (O) => {
                    N(O.target.value), v("all"), A(null), H(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${z}-listbox`,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": Te >= 0 ? be(Te) : void 0,
                  autoFocus: !0,
                  onFocus: Q,
                  spellCheck: !1,
                  "data-formula-browser-search": !0
                }
              ),
              /* @__PURE__ */ m("div", { className: "mt-2 md:hidden", children: /* @__PURE__ */ m(
                "select",
                {
                  value: k,
                  onChange: (O) => v(O.target.value),
                  "aria-label": "Formula browser category",
                  style: P,
                  className: `${Zn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: we.map((O) => /* @__PURE__ */ L("option", { value: O.key, children: [
                    O.label,
                    " (",
                    U[O.key] ?? 0,
                    ")"
                  ] }, O.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ L("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              q.length,
              " ",
              q.length === 1 ? "result" : "results",
              S.trim() ? ` for ${S.trim()}` : ""
            ] }),
            /* @__PURE__ */ L("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ m(
                "nav",
                {
                  className: "hidden w-[var(--ui-formula-browser-rail-width)] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: we.map((O) => {
                    const V = k === O.key;
                    return /* @__PURE__ */ L(
                      Ko,
                      {
                        onClick: () => v(O.key),
                        "aria-pressed": V,
                        "data-formula-browser-category": O.key,
                        style: { height: B.categoryHeight, fontSize: B.categoryFs },
                        className: `flex shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left ${V ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                        children: [
                          /* @__PURE__ */ m("span", { className: "truncate", children: O.label }),
                          /* @__PURE__ */ m("span", { style: { fontSize: B.metaFs }, className: "shrink-0 tabular-nums text-[color:var(--ui-text-faint)]", children: U[O.key] ?? 0 })
                        ]
                      },
                      O.key
                    );
                  })
                }
              ),
              /* @__PURE__ */ m(
                "div",
                {
                  ref: _,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${z}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: q.length === 0 ? /* @__PURE__ */ L("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ m("p", { style: { fontSize: B.detailFs }, className: "leading-relaxed text-[color:var(--ui-text-faint)]", children: S.trim() ? `No matches for “${S.trim()}”.` : l }),
                    S.trim() && /* @__PURE__ */ m(
                      Ko,
                      {
                        onClick: () => {
                          N(""), v("all"), A(null), H(null), te();
                        },
                        style: { fontSize: B.metaFs },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : q.map((O, V) => {
                    var G, De;
                    const X = (Me == null ? void 0 : Me.key) === O.key, Ee = O.summary ?? ((G = O.result) == null ? void 0 : G.text) ?? "", R = O.summaryTone ?? ((De = O.result) == null ? void 0 : De.tone) ?? "normal";
                    return /* @__PURE__ */ L(
                      Ko,
                      {
                        id: be(V),
                        role: "option",
                        "aria-selected": X,
                        disabled: O.disabled,
                        "data-formula-browser-row": O.key,
                        "data-formula-browser-index": V,
                        "data-formula-browser-entry": O.key,
                        onClick: () => ce(O),
                        onDoubleClick: () => ne(O),
                        style: { height: B.rowHeight },
                        className: `flex w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${X ? "bg-[var(--ui-item-hover-bg)]" : "hover:bg-[var(--ui-item-hover-bg)]"}`,
                        children: [
                          /* @__PURE__ */ m(
                            "span",
                            {
                              style: { fontSize: B.rowFs },
                              className: "min-w-0 flex-1 truncate font-mono text-[color:var(--ui-text-strong)]",
                              title: O.label,
                              children: O.label
                            }
                          ),
                          Ee && /* @__PURE__ */ m(
                            "span",
                            {
                              style: { fontSize: B.metaFs },
                              className: `max-w-[46%] shrink-0 truncate tabular-nums ${Uf(R)}`,
                              title: Ee,
                              children: Ee
                            }
                          )
                        ]
                      },
                      O.key
                    );
                  })
                }
              ),
              pt
            ] })
          ]
        }
      )
    }
  );
}
const wl = wu(null);
function av() {
  const n = xu(wl);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function lv({ children: n, theme: e, accent: t, surface: r }) {
  const [o, i] = he(null), [s, a] = he(!1), l = I(null), { dialog: c } = Je(), u = c.gap, f = c.descFs, h = kn(), d = I(o);
  d.current = o;
  const p = de(() => {
    const k = d.current;
    k && (k.kind === "confirm" ? k.resolve(!1) : k.kind === "prompt" ? k.resolve(null) : k.resolve());
  }, []), g = de((k) => {
    if (k.suppressKey) {
      const v = localStorage.getItem(k.suppressKey);
      if (v && Date.now() < parseInt(v, 10))
        return Promise.resolve(!0);
    }
    return new Promise((v) => {
      p(), a(!1), i({ kind: "confirm", options: k, resolve: v });
    });
  }, [p]), b = de((k) => new Promise((v) => {
    p(), i({ kind: "prompt", options: k, resolve: v });
  }), [p]), w = de((k) => new Promise((v) => {
    p(), i({ kind: "alert", options: k, resolve: v });
  }), [p]);
  ge(() => {
    if (o) {
      const k = setTimeout(() => {
        var v;
        return (v = l.current) == null ? void 0 : v.focus({ preventScroll: !0 });
      }, 50);
      return () => clearTimeout(k);
    }
  }, [o]);
  const x = de(() => {
    var k, v;
    if (o) {
      if (o.kind === "confirm") {
        const T = o.options;
        T.suppressKey && s && localStorage.setItem(T.suppressKey, String(Date.now() + 864e5)), o.resolve(!0);
      } else o.kind === "prompt" ? o.resolve(((v = (k = l.current) == null ? void 0 : k.value) == null ? void 0 : v.trim()) || null) : o.resolve();
      i(null);
    }
  }, [o, s]), S = o !== null;
  ge(() => {
    if (!S) return;
    const k = (v) => {
      v.key !== "Enter" || v.shiftKey || v.metaKey || v.ctrlKey || v.altKey || (v.preventDefault(), v.stopImmediatePropagation(), !Mn(v) && x());
    };
    return document.addEventListener("keydown", k, !0), () => document.removeEventListener("keydown", k, !0);
  }, [S, x]);
  const N = de(() => {
    o && (o.kind === "confirm" ? o.resolve(!1) : o.kind === "prompt" ? o.resolve(null) : o.resolve(), i(null));
  }, [o]);
  return /* @__PURE__ */ L(wl.Provider, { value: { confirm: g, prompt: b, alert: w }, children: [
    n,
    S && /* @__PURE__ */ m(
      oi,
      {
        open: !0,
        onClose: N,
        closable: (o == null ? void 0 : o.kind) !== "alert",
        dismissOnBackdrop: (o == null ? void 0 : o.kind) !== "alert",
        title: (o == null ? void 0 : o.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: o && /* @__PURE__ */ L(Sn, { children: [
          o.kind !== "alert" && /* @__PURE__ */ m($n, { variant: "ghost", onClick: N, children: "Cancel" }),
          o.kind === "alert" ? /* @__PURE__ */ m($n, { onClick: x, children: "OK" }) : o.kind === "confirm" ? /* @__PURE__ */ m(
            $n,
            {
              "data-modal-confirm": !0,
              variant: o.options.danger ? "danger-solid" : "hero",
              onClick: x,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ m($n, { "data-modal-confirm": !0, onClick: x, children: "Save" })
        ] }),
        children: /* @__PURE__ */ L("div", { className: "flex flex-col", style: { gap: u }, children: [
          (o == null ? void 0 : o.options.message) && /* @__PURE__ */ m("p", { style: { fontSize: f }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: o.options.message }),
          (o == null ? void 0 : o.kind) === "confirm" && o.options.suppressKey && /* @__PURE__ */ m(
            Va,
            {
              block: !0,
              checked: s,
              onChange: a,
              tone: "danger",
              label: "Don't ask again (24 hours)"
            }
          ),
          (o == null ? void 0 : o.kind) === "prompt" && /* @__PURE__ */ m(
            "input",
            {
              ref: l,
              type: "text",
              defaultValue: o.options.defaultValue || "",
              placeholder: o.options.placeholder,
              style: h,
              className: "w-full ui-input"
            }
          )
        ] })
      }
    )
  ] });
}
const Zf = 500, Qf = 250, eh = 5, kt = 88, na = 4;
function kl(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const o = performance.now(), i = (s) => {
    const a = s - o, l = Math.min(a / e, 1);
    t.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(i);
  };
  requestAnimationFrame(i);
}
function Sl({ svgRef: n }) {
  return /* @__PURE__ */ L("svg", { ref: n, width: kt, height: kt, viewBox: `0 0 ${kt} ${kt}`, children: [
    /* @__PURE__ */ m(
      "circle",
      {
        cx: kt / 2,
        cy: kt / 2,
        r: 40,
        fill: "none",
        stroke: "rgba(0,0,0,0.45)",
        strokeWidth: na + 2,
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ m(
      "circle",
      {
        cx: kt / 2,
        cy: kt / 2,
        r: 40,
        fill: "none",
        stroke: "rgba(255,255,255,0.85)",
        strokeWidth: na,
        strokeLinecap: "round",
        style: { transform: "rotate(-90deg)", transformOrigin: "center" }
      }
    )
  ] });
}
function th({ x: n, y: e, ms: t }) {
  const r = I(null), o = ss(), i = nu(o), s = ru(
    { x: n - kt / 2, y: e - kt / 2 },
    i.origin,
    i.scale
  );
  return ge(() => {
    r.current && kl(r.current, t);
  }, [t]), cr(
    /* @__PURE__ */ m(
      "div",
      {
        style: {
          position: "fixed",
          left: s.x,
          top: s.y,
          width: kt,
          height: kt,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ m(Sl, { svgRef: r })
      }
    ),
    o ?? document.body
  );
}
function nh({ x: n, y: e, ms: t }) {
  const r = I(null), o = lr(), i = o ? Bn(o) : null, [s, a] = he(null);
  return nt(() => {
    if (!i) return;
    const l = Qn(i), c = Kr(
      { left: n, top: e, width: 0, height: 0 },
      l.origin,
      l.scale
    );
    a({ x: c.x - kt / 2, y: c.y - kt / 2 });
  }, [i, n, e]), ge(() => {
    r.current && kl(r.current, t);
  }, [t]), i ? cr(
    /* @__PURE__ */ m(
      "div",
      {
        style: {
          position: "absolute",
          left: (s == null ? void 0 : s.x) ?? 0,
          top: (s == null ? void 0 : s.y) ?? 0,
          width: kt,
          height: kt,
          zIndex: 99999,
          pointerEvents: "none",
          visibility: s ? "visible" : "hidden"
        },
        children: /* @__PURE__ */ m(Sl, { svgRef: r })
      }
    ),
    i
  ) : null;
}
function rh(n) {
  return yo() === "next" ? /* @__PURE__ */ m(nh, { ...n }) : /* @__PURE__ */ m(th, { ...n });
}
function cv() {
  return { "data-no-longpress": "true" };
}
function oh(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function uv({
  children: n,
  showRing: e = !0,
  longPressMs: t = Zf,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: o,
  onLongPress: i
}) {
  const [s, a] = he(null), l = lr(), c = I(null), u = I(null), f = I({ x: 0, y: 0, target: null }), h = I(!1), d = Math.min(Qf, t * 0.5), p = I(o);
  p.current = o;
  const g = I(i);
  return g.current = i, ge(() => {
    if (!ti || !l) return;
    const b = (N) => {
      if (!Ds(N.pointerType) || N.button !== 0) return;
      const k = N.target;
      if (!k.closest(r) || (p.current ? !p.current(k) : oh(k))) return;
      const v = N.clientX, T = N.clientY;
      f.current = { x: v, y: T, target: N.target }, h.current = !0, e && (u.current = setTimeout(() => a({ x: v, y: T }), d)), c.current = setTimeout(() => {
        if (!h.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const A = f.current.target;
        if (!A) return;
        const C = g.current;
        if (C) {
          C(A, v, T);
          return;
        }
        const H = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: v,
          clientY: T,
          button: 2,
          view: window
        });
        A.dispatchEvent(H);
      }, t);
    }, w = (N) => {
      if (!h.current || c.current === null) return;
      const k = N.clientX - f.current.x, v = N.clientY - f.current.y;
      Math.sqrt(k * k + v * v) > eh && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), h.current = !1, a(null));
    }, x = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), h.current = !1, a(null);
    }, S = (N) => {
      Ds(N.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), h.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", b), l.addEventListener("pointermove", w), l.addEventListener("pointerup", x), l.addEventListener("pointercancel", x), l.addEventListener("pointerleave", S), () => {
      l.removeEventListener("pointerdown", b), l.removeEventListener("pointermove", w), l.removeEventListener("pointerup", x), l == null || l.removeEventListener("pointercancel", x), l == null || l.removeEventListener("pointerleave", S), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, t, d, r]), /* @__PURE__ */ L(Sn, { children: [
    n,
    e && s && /* @__PURE__ */ m(rh, { x: s.x, y: s.y, ms: t - d })
  ] });
}
const ih = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, sh = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, ah = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function dv({
  active: n = !1,
  warn: e = !1,
  style: t,
  className: r = "",
  type: o = "button",
  children: i,
  ...s
}) {
  return /* @__PURE__ */ m(
    "button",
    {
      type: o,
      className: `fixed z-[100] flex cursor-pointer items-center justify-center ${r}`,
      style: {
        width: 48,
        height: 48,
        borderRadius: 24,
        touchAction: "manipulation",
        backdropFilter: "blur(8px)",
        ...e ? ah : n ? sh : ih,
        ...t
      },
      ...s,
      children: i
    }
  );
}
const lh = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ch = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Yn({
  btnRef: n,
  disabled: e,
  onClick: t,
  onPointerDown: r,
  onPointerUp: o,
  onPointerCancel: i,
  type: s = "button",
  children: a,
  ...l
}) {
  const c = hn(() => {
  }, !!e);
  return /* @__PURE__ */ m(
    "button",
    {
      ...l,
      ref: n,
      type: s,
      disabled: e,
      onClick: t,
      onPointerDown: (u) => {
        c.onPointerDown(u), r == null || r(u);
      },
      onPointerUp: (u) => {
        c.onPointerUp(u), o == null || o(u);
      },
      onPointerCancel: (u) => {
        c.onPointerCancel(), i == null || i(u);
      },
      children: a
    }
  );
}
function fv({ selected: n, onChange: e, theme: t, showChips: r = !0, className: o = "", initialView: i }) {
  const s = rn(), a = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!i) return l;
    const R = /* @__PURE__ */ new Date(i + "T00:00:00");
    return isNaN(R.getTime()) ? l : R;
  })(), u = dn(l.getFullYear(), l.getMonth(), l.getDate()), [f, h] = he(c.getFullYear()), [d, p] = he(c.getMonth()), [g, b] = he("days"), [w, x] = he(null), [S, N] = he(() => dn(c.getFullYear(), c.getMonth(), c.getDate())), k = I(/* @__PURE__ */ new Map()), v = I(/* @__PURE__ */ new Map()), T = I(/* @__PURE__ */ new Map()), A = I(null), C = I(null), H = I(null), $ = I(null), { onFocus: Q } = mi(A), B = Ye(() => new Set(n), [n]), E = (R) => {
    B.has(R) ? e(n.filter((G) => G !== R)) : e([...n, R]);
  }, P = (R) => {
    const G = n.indexOf(R);
    $.current = { index: Math.max(G, 0), removedKey: R }, E(R);
  }, _ = Ye(() => {
    const R = or(f, d), G = new Date(f, d, 1).getDay(), De = [];
    for (let Re = 0; Re < G; Re++) De.push({ key: `pad-${Re}`, day: 0, empty: !0 });
    for (let Re = 1; Re <= R; Re++) De.push({ key: dn(f, d, Re), day: Re, empty: !1 });
    return De;
  }, [f, d]), W = `${f}-${String(d + 1).padStart(2, "0")}-`, z = (R) => R.startsWith(W), le = n.find(z), K = z(S) ? S : z(u) ? u : le ?? dn(f, d, 1), ue = (R) => {
    const G = k.current.get(R);
    return G ? (G.focus({ preventScroll: !0 }), !0) : !1;
  };
  ge(() => {
    if (g !== "days") return;
    const R = C.current;
    if (!R) return;
    const G = k.current.get(R);
    G && (C.current = null, G.focus({ preventScroll: !0 }));
  }, [g, f, d, _]), ge(() => {
    if (g !== "months") return;
    const R = H.current;
    if (R == null) return;
    const G = v.current.get(R);
    G && (H.current = null, G.focus({ preventScroll: !0 }));
  }, [g, f, d]), ge(() => {
    const R = $.current;
    if (!R || n.includes(R.removedKey)) return;
    $.current = null;
    const G = n[Math.min(R.index, n.length - 1)], De = G != null ? T.current.get(G) : void 0;
    if (De) {
      De.focus({ preventScroll: !0 });
      return;
    }
    if (g === "days") {
      const Re = z(R.removedKey) ? R.removedKey : K;
      Re !== S && N(Re);
      const Oe = k.current.get(Re);
      Oe && Oe.focus({ preventScroll: !0 });
    } else {
      const Re = v.current.get(d);
      Re && Re.focus({ preventScroll: !0 });
    }
  }, [n, g, f, d, S, K]);
  const ye = (R) => h((G) => Math.max(Gt, Math.min(Jt, G + R))), we = (R) => {
    const G = fl(f, d, R);
    if (G.year === f && G.month === d) return;
    const De = er(K), Re = Math.min((De == null ? void 0 : De.day) ?? 1, or(G.year, G.month));
    h(G.year), p(G.month), N(dn(G.year, G.month, Re));
  }, U = () => {
    if (w === null) return;
    const R = parseInt(w, 10);
    !isNaN(R) && R >= Gt && R <= Jt && h(R), x(null);
  }, q = () => {
    H.current = d, b("months");
  }, Me = (R) => {
    p(R), b("days");
    const G = `${f}-${String(R + 1).padStart(2, "0")}-`;
    let Re = n.find((Oe) => Oe.startsWith(G)) ?? (f === l.getFullYear() && R === l.getMonth() ? u : dn(f, R, 1));
    er(Re) || (Re = dn(f, R, 1)), N(Re), C.current = Re;
  }, Te = () => {
    h(l.getFullYear()), p(l.getMonth()), b("days"), N(u), C.current = u;
  }, vt = (R) => {
    const G = er(R);
    G && (N(R), G.year !== f || G.month !== d ? (C.current = R, h(G.year), p(G.month)) : ue(R));
  }, Pe = (R, G) => {
    if (R.altKey || R.ctrlKey || R.metaKey || !Ud(R.key)) return;
    R.preventDefault();
    const De = Xd(G, R.key, { shiftKey: R.shiftKey });
    De !== G && vt(De);
  }, ve = (R) => n.some((G) => G.startsWith(`${f}-${String(R + 1).padStart(2, "0")}`)), { datePicker: Z } = Je(), ne = { padding: Z.navPad }, te = { width: Z.navIcon, height: Z.navIcon }, ce = { fontSize: Z.dayHeaderFs, paddingTop: Z.dayHeaderPy, paddingBottom: Z.dayHeaderPy }, Se = { fontSize: Z.cellFs, paddingTop: Z.cellPy, paddingBottom: Z.cellPy }, Fe = { fontSize: Z.monthCellFs, paddingTop: Z.monthCellPy, paddingBottom: Z.monthCellPy }, be = { fontSize: Z.chipFs, padding: `${Z.chipPy}px ${Z.chipPx}px` }, ht = { padding: `${Z.headerPadY}px ${Z.headerPadX}px` }, Xe = { padding: `${Z.headerPadY}px ${Z.headerPadX}px` }, pt = { fontSize: Z.monthCellFs, padding: `${Z.chipPy}px ${Z.chipPx}px` }, O = { width: Z.yearW, fontSize: Z.monthCellFs, paddingTop: Z.chipPy, paddingBottom: Z.chipPy }, V = { width: Z.dot, height: Z.dot };
  Z.yearW;
  const X = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Ee = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ L("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${o}`, children: [
    /* @__PURE__ */ L("div", { style: ht, className: "flex items-center justify-between border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ m(
        Yn,
        {
          onClick: () => g === "months" ? ye(-1) : we(-1),
          style: ne,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ m(Su, { style: te })
        }
      ),
      g === "days" ? /* @__PURE__ */ m(
        Yn,
        {
          onClick: q,
          "aria-label": `${Gr(f, d)} — select year and month`,
          style: pt,
          className: "font-semibold rounded transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: Gr(f, d)
        }
      ) : /* @__PURE__ */ m(
        "input",
        {
          ref: A,
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: w ?? String(f),
          onChange: (R) => x(R.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (R) => {
            R.target.select(), Q();
          },
          onBlur: U,
          onKeyDown: (R) => {
            R.key === "Enter" && (R.preventDefault(), U()), R.key === "Escape" && x(null);
          },
          style: O,
          className: "text-center font-semibold rounded outline-none bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ m(
        Yn,
        {
          onClick: () => g === "months" ? ye(1) : we(1),
          style: ne,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ m(Ua, { style: te })
        }
      )
    ] }),
    /* @__PURE__ */ m("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: Gr(f, d) }),
    g === "months" ? /* @__PURE__ */ L("div", { children: [
      /* @__PURE__ */ m("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: ch.map((R, G) => /* @__PURE__ */ L(
        Yn,
        {
          btnRef: (De) => {
            De ? v.current.set(G, De) : v.current.delete(G);
          },
          onClick: () => Me(G),
          "aria-label": Gr(f, G),
          "aria-current": G === d ? "true" : void 0,
          style: Fe,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${G === d ? X : Ee}`,
          children: [
            R,
            ve(G) && /* @__PURE__ */ m("span", { style: V, className: `absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full ${G === d ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        R
      )) }),
      /* @__PURE__ */ m("div", { style: Xe, className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ m(
        Yn,
        {
          onClick: Te,
          style: { ...Se, fontSize: Z.footerFs },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ L(
      "div",
      {
        role: "group",
        "aria-label": Gr(f, d),
        className: "grid grid-cols-7 text-center",
        children: [
          lh.map((R) => /* @__PURE__ */ m("div", { "aria-hidden": "true", style: ce, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: R }, R)),
          _.map((R) => R.empty ? /* @__PURE__ */ m("div", {}, R.key) : /* @__PURE__ */ m(
            Yn,
            {
              btnRef: (G) => {
                G ? k.current.set(R.key, G) : k.current.delete(R.key);
              },
              onClick: () => E(R.key),
              onFocus: () => N(R.key),
              onKeyDown: (G) => Pe(G, R.key),
              tabIndex: R.key === K ? 0 : -1,
              "aria-pressed": B.has(R.key),
              "aria-current": R.key === u ? "date" : void 0,
              "aria-label": tf(f, d, R.day, { today: R.key === u }),
              style: Se,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${B.has(R.key) ? X : Ee}`,
              children: R.day
            },
            R.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ L("div", { style: Xe, className: "border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ L("div", { style: { fontSize: Z.footerFs }, className: "uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ m("div", { className: "flex flex-wrap gap-1", children: n.map((R) => {
        const G = /* @__PURE__ */ new Date(R + "T00:00:00"), De = G.getFullYear() === l.getFullYear() ? G.toLocaleString("default", { month: "short", day: "numeric" }) : G.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ L(
          Yn,
          {
            btnRef: (Re) => {
              Re ? T.current.set(R, Re) : T.current.delete(R);
            },
            onClick: () => P(R),
            "aria-label": `Remove ${De} — ${Qd(R)}`,
            style: be,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              De,
              /* @__PURE__ */ m("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          R
        );
      }) })
    ] })
  ] });
}
function uh({
  onToggle: n,
  disabled: e,
  checked: t,
  style: r,
  className: o,
  dataProps: i,
  children: s
}) {
  const a = hn(() => {
  }, e);
  return /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      disabled: e,
      "aria-pressed": t,
      onClick: n,
      className: o,
      style: r,
      onPointerDown: a.onPointerDown,
      onPointerUp: a.onPointerUp,
      onPointerCancel: a.onPointerCancel,
      ...i,
      children: s
    }
  );
}
function hv({
  items: n,
  selected: e,
  onToggle: t,
  title: r,
  onToggleAll: o,
  allSelected: i = !1,
  toggleAllLabel: s,
  emptyHint: a = "Nothing here",
  maxHeight: l,
  disabled: c = !1,
  checkPosition: u = "leading",
  theme: f,
  className: h = ""
}) {
  const d = (k) => e instanceof Set ? e.has(k) : e.includes(k), { check: p } = bo(), g = p.checklistPadX, b = p.checklistPadY, w = p.checklistFs, x = p.checkDim, S = hn(() => {
  }, c), N = r != null || o != null;
  return /* @__PURE__ */ L("div", { className: h, ...f ? { "data-theme": f } : {}, children: [
    N && /* @__PURE__ */ L("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ m("span", { className: "ui-checklist-title", children: r }),
      o != null && /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          disabled: c,
          onClick: o,
          className: "ui-checklist-toggleall",
          onPointerDown: S.onPointerDown,
          onPointerUp: S.onPointerUp,
          onPointerCancel: S.onPointerCancel,
          children: s ?? (i ? "Deselect all" : "Select all")
        }
      )
    ] }),
    /* @__PURE__ */ L(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const v = d(k.id), T = /* @__PURE__ */ m(ou, { checked: v, size: x });
            return /* @__PURE__ */ L(
              uh,
              {
                disabled: c,
                checked: v,
                onToggle: () => t(k.id),
                className: `ui-checklist-item ${v ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${b}px ${g}px`, fontSize: w },
                dataProps: k.dataProps,
                children: [
                  u === "leading" && T,
                  k.leading != null && /* @__PURE__ */ m("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ m("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ m("span", { className: "ui-checklist-secondary", children: k.secondary }),
                  u === "trailing" && /* @__PURE__ */ m("span", { className: "ml-auto flex shrink-0", children: T })
                ]
              },
              k.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ m("div", { className: "ui-checklist-empty", children: a })
        ]
      }
    )
  ] });
}
function pv({
  items: n,
  value: e,
  onChange: t,
  title: r,
  "aria-label": o,
  "aria-labelledby": i,
  emptyHint: s = "Nothing here",
  maxHeight: a,
  compact: l = !1,
  disabled: c = !1,
  theme: u,
  className: f = ""
}) {
  const h = iu(), { check: d } = Je({ compact: l || h === "compact" }), p = d.radioPadX, g = d.radioPadY, b = d.radioFs, w = d.radioCircle, x = Or(), S = Or(), N = i ?? (r != null ? S : void 0);
  return /* @__PURE__ */ L("div", { className: f, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ m("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ m("span", { id: S, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ L(
      "div",
      {
        role: "radiogroup",
        "aria-label": N ? void 0 : o,
        "aria-labelledby": N,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const v = e === k.id;
            return /* @__PURE__ */ L(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${v ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${g}px ${p}px`, fontSize: b },
                children: [
                  /* @__PURE__ */ m(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: x,
                      value: String(k.id),
                      checked: v,
                      disabled: c,
                      onChange: () => t(k.id)
                    }
                  ),
                  /* @__PURE__ */ m("span", { className: "ui-radio-circle", style: { width: w, height: w }, "aria-hidden": !0, children: v && /* @__PURE__ */ m("span", { className: "ui-radio-dot" }) }),
                  k.leading != null && /* @__PURE__ */ m("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ m("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ m("span", { className: "ui-checklist-secondary", children: k.secondary })
                ]
              },
              k.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ m("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const dh = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: o = "visible",
  offset: i = 8
}) => {
  const s = as(), { refs: a, floatingStyles: l } = Hu({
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
        fn: (c) => {
          var x;
          if (o !== "visible") return {};
          const u = (x = c.elements.floating.ownerDocument) == null ? void 0 : x.defaultView;
          if (!u) return {};
          const f = c.rects.reference, h = Math.max(f.x, 0), d = Math.max(f.y, 0), p = Math.min(f.x + f.width, u.innerWidth), g = Math.min(f.y + f.height, u.innerHeight);
          if (p <= h || g <= d) return {};
          const b = r === "left" ? p - (f.x + f.width) : r === "right" ? h - f.x : 0, w = r === "top" ? d - f.y : r === "bottom" ? g - (f.y + f.height) : 0;
          return { x: c.x + b, y: c.y + w };
        }
      },
      Za(i),
      Qa({ padding: 8 }),
      el({ padding: 8 }),
      // Final hard clamp into the viewport. Floating UI's shift measures the
      // panel's *current* DOM rect (one update behind), so a large scroll jump
      // can leave it off-screen next to a scrolled-out reference — this clamp
      // uses the freshly computed coords + measured size and always wins.
      {
        name: "viewportClamp",
        fn: (c) => {
          var g;
          const u = (g = c.elements.floating.ownerDocument) == null ? void 0 : g.defaultView;
          if (!u) return {};
          const f = c.rects.floating.width, h = c.rects.floating.height, d = Math.max(8, Math.min(c.x, u.innerWidth - f - 8)), p = Math.max(8, Math.min(c.y, u.innerHeight - h - 8));
          return { x: d, y: p };
        }
      }
    ],
    whileElementsMounted: _u
  });
  return nt(() => {
    t && a.setReference(t);
  }, [t, a]), /* @__PURE__ */ L(Sn, { children: [
    !t && /* @__PURE__ */ m("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && cr(
      /* @__PURE__ */ m(
        "div",
        {
          ref: a.setFloating,
          className: `ui-chrome ${n}`,
          style: l,
          onMouseDown: (c) => c.stopPropagation(),
          onClick: (c) => c.stopPropagation(),
          onDragStart: (c) => c.preventDefault(),
          children: e
        }
      ),
      s.document.body
    )
  ] });
}, fh = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: o = "visible",
  offset: i = 8
}) => {
  const s = as(), a = s ? Bn(s.document) : null, l = I(null), c = I(null), [u, f] = he(null);
  return nt(() => {
    if (!a || !a.isConnected) return;
    const h = t ?? l.current, d = c.current;
    if (!h || !d || !h.isConnected || !d.isConnected) return;
    const p = a.ownerDocument, g = p.defaultView;
    if (!g) return;
    let b = !1, w = 0, x = 0;
    const S = (H) => typeof g.requestAnimationFrame == "function" ? g.requestAnimationFrame(H) : g.setTimeout(() => H(Date.now()), 16), N = (H) => {
      typeof g.cancelAnimationFrame == "function" ? g.cancelAnimationFrame(H) : g.clearTimeout(H);
    }, k = () => {
      if (b || !d.isConnected || !h.isConnected) return;
      const H = Qn(a), $ = H.viewport, Q = h.getBoundingClientRect(), B = Kr(
        { left: Q.left, top: Q.top, width: Q.width, height: Q.height },
        H.origin,
        H.scale
      );
      if (![B.x, B.y, B.width, B.height].every(Number.isFinite) || ![$.x, $.y, $.width, $.height].every(Number.isFinite)) return;
      const E = {
        getBoundingClientRect: () => ({
          x: B.x,
          y: B.y,
          left: B.x,
          top: B.y,
          right: B.x + B.width,
          bottom: B.y + B.height,
          width: B.width,
          height: B.height
        }),
        contextElement: h
      }, P = su(H, B), _ = ++x;
      Wu(E, d, {
        strategy: "absolute",
        placement: r,
        platform: P,
        middleware: [
          {
            name: "visibleAnchor",
            fn: (W) => {
              if (o !== "visible") return {};
              const z = W.rects.reference, le = Math.max(z.x, $.x), K = Math.max(z.y, $.y), ue = Math.min(z.x + z.width, $.x + $.width), ye = Math.min(z.y + z.height, $.y + $.height);
              if (ue <= le || ye <= K) return {};
              const we = r === "left" ? ue - (z.x + z.width) : r === "right" ? le - z.x : 0, U = r === "top" ? K - z.y : r === "bottom" ? ye - (z.y + z.height) : 0;
              return { x: W.x + we, y: W.y + U };
            }
          },
          Za(i),
          Qa({ padding: 8 }),
          el({ padding: 8 }),
          {
            name: "viewportClamp",
            fn: (W) => {
              const z = W.rects.floating.width, le = W.rects.floating.height, K = Math.max($.x + 8, Math.min(W.x, $.x + $.width - z - 8)), ue = Math.max($.y + 8, Math.min(W.y, $.y + $.height - le - 8));
              return { x: K, y: ue };
            }
          }
        ]
      }).then(({ x: W, y: z }) => {
        b || _ !== x || !Number.isFinite(W) || !Number.isFinite(z) || f((le) => le && le.left === W && le.top === z ? le : { left: W, top: z });
      }).catch(() => {
      });
    }, v = () => {
      b || w || (w = S(() => {
        w = 0, b || k();
      }));
    };
    k();
    const T = cs(g, p, {
      onChange: v,
      ignoreScrollTarget: (H) => {
        const $ = H;
        return !!($ && ($ === d || d.contains($)));
      }
    }), A = g.ResizeObserver ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0);
    let C = null;
    return A && (C = new A(v), C.observe(h), C.observe(d)), () => {
      b = !0, x += 1, w && N(w), T(), C == null || C.disconnect();
    };
  }, [a, t, r, o, i]), /* @__PURE__ */ L(Sn, { children: [
    !t && /* @__PURE__ */ m("div", { ref: l, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && a && cr(
      /* @__PURE__ */ m(
        "div",
        {
          ref: c,
          className: `ui-chrome ${n}`,
          style: {
            position: "absolute",
            left: (u == null ? void 0 : u.left) ?? 0,
            top: (u == null ? void 0 : u.top) ?? 0,
            visibility: u ? "visible" : "hidden",
            /* The floating layer is pointer-transparent; the panel re-enables
               pointer events for its controls. */
            pointerEvents: "auto"
          },
          onMouseDown: (h) => h.stopPropagation(),
          onClick: (h) => h.stopPropagation(),
          onDragStart: (h) => h.preventDefault(),
          children: e
        }
      ),
      a
    )
  ] });
}, mv = (n) => yo() === "next" ? /* @__PURE__ */ m(fh, { ...n }) : /* @__PURE__ */ m(dh, { ...n }), hh = 250;
function ph(n, e, t) {
  const [r, o] = Tt.useState(null), [i, s] = Tt.useState(!1), a = Tt.useRef(null), l = Tt.useRef(t);
  l.current = t;
  const c = Tt.useCallback(() => {
    var h;
    const f = (h = e.current) == null ? void 0 : h[l.current];
    f && o({ left: f.offsetLeft, width: f.offsetWidth });
  }, [e]);
  Tt.useLayoutEffect(() => {
    c();
  }, [t, c]), Tt.useLayoutEffect(() => {
    const f = n.current;
    if (!f) return;
    const h = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), hh), c();
    }, d = new ResizeObserver(h);
    d.observe(f);
    for (const p of e.current ?? []) p && d.observe(p);
    return () => {
      d.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [n, e, c]);
  const u = Tt.useMemo(
    () => {
      var f;
      return typeof window < "u" && !!((f = window.matchMedia) != null && f.call(window, "(prefers-reduced-motion: reduce)").matches);
    },
    []
  );
  return {
    style: r ? { left: 0, width: r.width, transform: `translateX(${r.left}px)` } : null,
    motionClass: u || i ? "" : "transition-[transform,width] duration-200 ease-out"
  };
}
function bi() {
  const n = Je(), { toolbar: e } = n, t = n.coarse && n.scale > 0;
  return {
    toggle: { width: e.toggle, height: e.toggle },
    control: { height: e.controlHeight, padding: `0 ${e.controlPx}px`, fontSize: e.controlFs, gap: e.btnGap },
    input: {
      height: e.controlHeight,
      padding: `0 ${e.inputPx}px`,
      fontSize: t ? vo : `${e.inputFs}px`,
      ...t ? { lineHeight: "20px" } : {},
      gap: e.btnGap
    }
  };
}
const gv = "ui-tb-row-label font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0", mh = "ui-tb-btn font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center transition-colors", Ho = "ui-tb-btn-icon font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center transition-colors", gh = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", yv = "ui-tb-toggle rounded border flex items-center justify-center disabled:opacity-25 transition-colors", vv = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", bv = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", yh = "ui-tb-input h-7 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", xv = "ui-tb-num bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Ml = "ui-tb-divider w-px bg-[var(--ui-sep)]", vh = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", bh = "ui-tb-picker rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", _o = ({ onClick: n, disabled: e, title: t, className: r = mh, children: o }) => {
  const i = bi(), s = hn(() => {
  }, !!e);
  return /* @__PURE__ */ m(Gn, { content: t, children: /* @__PURE__ */ m(
    "button",
    {
      onClick: n,
      disabled: e,
      "aria-label": t,
      style: i.control,
      className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`,
      onPointerDown: s.onPointerDown,
      onPointerUp: s.onPointerUp,
      onPointerCancel: s.onPointerCancel,
      children: o
    }
  ) });
};
function ra({ onActivate: n, disabled: e, style: t, className: r, btnRef: o, children: i, ...s }) {
  const a = hn(() => {
  }, !!e);
  return /* @__PURE__ */ m(
    "button",
    {
      ...s,
      ref: o,
      type: "button",
      disabled: e,
      onClick: n,
      style: t,
      className: r,
      onPointerDown: a.onPointerDown,
      onPointerUp: a.onPointerUp,
      onPointerCancel: a.onPointerCancel,
      children: i
    }
  );
}
const Wo = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, wv = ({ value: n, options: e, onChange: t, disabled: r, active: o, stretch: i, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: f = !0, ariaLabel: h }) => {
  const d = rn(), p = l ?? au(d), g = l === "blue" || l === "emerald" ? l : (d == null ? void 0 : d.accent) ?? "zinc", b = { "data-mode": p === "dark" ? "dark" : "light", "data-accent": g }, w = bi(), { seg: x } = Je(), S = s ? x.chromeDenseHeight : x.chromeHeight, N = s ? x.trackDenseHeight : x.trackHeight, k = {
    padding: `0 ${x.trackPaddingX}px`,
    fontSize: x.trackFs,
    height: s ? x.trackDenseSegmentHeight : x.trackSegmentHeight
  }, v = ($) => o ? o($) : n === $, T = Tt.useRef(null), A = Tt.useRef([]), C = Math.max(0, e.findIndex(($) => v($.v))), H = ph(T, A, C);
  return a === "track" ? /* @__PURE__ */ L(
    "div",
    {
      ref: T,
      role: c ? "tablist" : "group",
      "aria-label": h,
      ...b,
      style: { height: N },
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${i ? "w-full" : ""} ${Wo.wrap}`,
      children: [
        H.style && /* @__PURE__ */ m(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Wo.pill} ${H.motionClass}`,
            style: { ...H.style, top: 2, bottom: 2 }
          }
        ),
        e.map(($, Q) => {
          const B = v($.v), E = u && !!$.icon;
          return /* @__PURE__ */ m(
            ra,
            {
              btnRef: (P) => {
                A.current[Q] = P;
              },
              ...$.dataProps,
              disabled: r,
              onActivate: () => t($.v),
              title: $.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? B : void 0,
              "aria-pressed": c ? void 0 : B,
              "aria-label": $.ariaLabel ?? ($.l ? void 0 : $.title),
              style: { ...k, gap: E ? 0 : x.trackGap },
              className: `ui-focus-fill relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${E ? "group" : ""} ${i ? "flex-1" : ""} ${B ? Wo.active : `${Wo.idle} focus-visible:bg-[var(--ui-accent-hover-bg)]`}`,
              children: /* @__PURE__ */ m(
                lu,
                {
                  icon: $.icon,
                  collapse: E,
                  iconWithLabel: f,
                  active: B,
                  gap: x.trackGap,
                  children: $.l
                }
              )
            },
            $.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ L("div", { ref: T, ...b, className: `relative ${vh} bg-[var(--ui-seg-track-bg)]${i ? " w-full" : ""}`, children: [
      H.style && /* @__PURE__ */ m(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${H.motionClass}`,
          style: { ...H.style, top: 0, bottom: 0 }
        }
      ),
      e.map(($, Q) => {
        const B = v($.v);
        return /* @__PURE__ */ L(
          ra,
          {
            btnRef: (E) => {
              A.current[Q] = E;
            },
            ...$.dataProps,
            disabled: r,
            onActivate: () => t($.v),
            title: $.title,
            style: { ...w.control, height: S },
            className: `ui-focus-fill relative z-10 font-medium transition-colors disabled:opacity-30 ${i ? "flex-1" : ""} ${B ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)] focus-visible:bg-[var(--ui-accent-hover-bg)]"} ${$.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              $.icon,
              $.l
            ]
          },
          $.v
        );
      })
    ] })
  );
}, kv = ({ children: n }) => {
  const { toolbar: e } = Je();
  return /* @__PURE__ */ L("div", { className: "flex items-center gap-2 min-w-max", children: [
    /* @__PURE__ */ m("span", { className: "font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", style: { fontSize: e.sectionHeaderFs }, children: n }),
    /* @__PURE__ */ m("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
  ] });
}, xh = "font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", wh = "font-medium text-[color:var(--ui-label)] uppercase tracking-wider shrink-0", Sv = ({ label: n, children: e, tall: t }) => {
  const { toolbar: r } = Je(), o = {
    fontSize: r.rowLabelFs,
    ...t ? {} : { width: r.rowLabelW }
  };
  return /* @__PURE__ */ L("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
    n && /* @__PURE__ */ m("span", { className: t ? xh : wh, style: o, children: n }),
    e
  ] });
}, Mv = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ L("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ m("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Cv = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r }) => {
  const { toolbar: o } = Je(), i = { width: o.icon, height: o.icon }, s = { height: o.dividerH, marginLeft: o.dividerMargin, marginRight: o.dividerMargin };
  return (
    // One unbreakable cluster: when a header's trailing wraps, the move pair and
    // the duplicate/delete pair stay together (no orphaned icons on a line).
    /* @__PURE__ */ L("div", { className: "flex items-center gap-1 shrink-0", children: [
      /* @__PURE__ */ m(_o, { onClick: () => r(-1), disabled: n, title: "Move up", className: Ho, children: /* @__PURE__ */ m(Mu, { className: "w-2.5 h-2.5", style: i }) }),
      /* @__PURE__ */ m(_o, { onClick: () => r(1), disabled: n, title: "Move down", className: Ho, children: /* @__PURE__ */ m(Cu, { className: "w-2.5 h-2.5", style: i }) }),
      /* @__PURE__ */ m(_o, { onClick: e, disabled: n, title: "Duplicate", className: Ho, children: /* @__PURE__ */ m(Nu, { className: "w-2.5 h-2.5", style: i }) }),
      /* @__PURE__ */ m("div", { className: Ml, style: s }),
      /* @__PURE__ */ m(_o, { onClick: t, disabled: n, title: "Delete", className: `${Ho} ${gh}`, children: /* @__PURE__ */ m(Eu, { className: "w-2.5 h-2.5", style: i }) })
    ] })
  );
};
var oa = Object.defineProperty, kh = (n, e) => {
  let t = {};
  for (var r in n) oa(t, r, {
    get: n[r],
    enumerable: !0
  });
  return oa(t, Symbol.toStringTag, { value: "Module" }), t;
};
function gt(n) {
  this.content = n;
}
gt.prototype = {
  constructor: gt,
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
    var r = t && t != n ? this.remove(t) : this, o = r.find(n), i = r.content.slice();
    return o == -1 ? i.push(t || n, e) : (i[o + 1] = e, t && (i[o] = t)), new gt(i);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new gt(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new gt([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new gt(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), o = r.content.slice(), i = r.find(n);
    return o.splice(i == -1 ? o.length : i, 0, e, t), new gt(o);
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
    return n = gt.from(n), n.size ? new gt(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = gt.from(n), n.size ? new gt(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = gt.from(n);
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
gt.from = function(n) {
  if (n instanceof gt) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new gt(e);
};
function Cl(n, e, t) {
  for (let r = 0; ; r++) {
    if (r == n.childCount || r == e.childCount)
      return n.childCount == e.childCount ? null : t;
    let o = n.child(r), i = e.child(r);
    if (o == i) {
      t += o.nodeSize;
      continue;
    }
    if (!o.sameMarkup(i))
      return t;
    if (o.isText && o.text != i.text) {
      let s = o.text, a = i.text, l = 0;
      for (; s[l] == a[l]; l++)
        t++;
      return l && l < s.length && l < a.length && Tl(s.charCodeAt(l - 1)) && El(s.charCodeAt(l)) && t--, t;
    }
    if (o.content.size || i.content.size) {
      let s = Cl(o.content, i.content, t + 1);
      if (s != null)
        return s;
    }
    t += o.nodeSize;
  }
}
function Nl(n, e, t, r) {
  for (let o = n.childCount, i = e.childCount; ; ) {
    if (o == 0 || i == 0)
      return o == i ? null : { a: t, b: r };
    let s = n.child(--o), a = e.child(--i), l = s.nodeSize;
    if (s == a) {
      t -= l, r -= l;
      continue;
    }
    if (!s.sameMarkup(a))
      return { a: t, b: r };
    if (s.isText && s.text != a.text) {
      let c = s.text, u = a.text, f = c.length, h = u.length;
      for (; f > 0 && h > 0 && c[f - 1] == u[h - 1]; )
        f--, h--, t--, r--;
      return f && h && f < c.length && Tl(c.charCodeAt(f - 1)) && El(c.charCodeAt(f)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = Nl(s.content, a.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= l, r -= l;
  }
}
function El(n) {
  return n >= 56320 && n < 57344;
}
function Tl(n) {
  return n >= 55296 && n < 56320;
}
class j {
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
  nodesBetween(e, t, r, o = 0, i) {
    for (let s = 0, a = 0; a < t; s++) {
      let l = this.content[s], c = a + l.nodeSize;
      if (c > e && r(l, o + a, i || null, s) !== !1 && l.content.size) {
        let u = a + 1;
        l.nodesBetween(Math.max(0, e - u), Math.min(l.content.size, t - u), r, o + u);
      }
      a = c;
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
  textBetween(e, t, r, o) {
    let i = "", s = !0;
    return this.nodesBetween(e, t, (a, l) => {
      let c = a.isText ? a.text.slice(Math.max(e, l) - l, t - l) : a.isLeaf ? o ? typeof o == "function" ? o(a) : o : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
      a.isBlock && (a.isLeaf && c || a.isTextblock) && r && (s ? s = !1 : i += r), i += c;
    }, 0), i;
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
    let t = this.lastChild, r = e.firstChild, o = this.content.slice(), i = 0;
    for (t.isText && t.sameMarkup(r) && (o[o.length - 1] = t.withText(t.text + r.text), i = 1); i < e.content.length; i++)
      o.push(e.content[i]);
    return new j(o, this.size + e.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(e, t = this.size) {
    if (e == 0 && t == this.size)
      return this;
    let r = [], o = 0;
    if (t > e)
      for (let i = 0, s = 0; s < t; i++) {
        let a = this.content[i], l = s + a.nodeSize;
        l > e && ((s < e || l > t) && (a.isText ? a = a.cut(Math.max(0, e - s), Math.min(a.text.length, t - s)) : a = a.cut(Math.max(0, e - s - 1), Math.min(a.content.size, t - s - 1))), r.push(a), o += a.nodeSize), s = l;
      }
    return new j(r, o);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? j.empty : e == 0 && t == this.content.length ? this : new j(this.content.slice(e, t));
  }
  /**
  Create a new fragment in which the node at the given index is
  replaced by the given node.
  */
  replaceChild(e, t) {
    let r = this.content[e];
    if (r == t)
      return this;
    let o = this.content.slice(), i = this.size + t.nodeSize - r.nodeSize;
    return o[e] = t, new j(o, i);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new j([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new j(this.content.concat(e), this.size + e.nodeSize);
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
      let o = this.content[t];
      e(o, r, t), r += o.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, t = 0) {
    return Cl(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return Nl(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return jo(0, e);
    if (e == this.size)
      return jo(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let o = this.child(t), i = r + o.nodeSize;
      if (i >= e)
        return i == e ? jo(t + 1, i) : jo(t, r);
      r = i;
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
      return j.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return j.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return j.empty;
    let t, r = 0;
    for (let o = 0; o < e.length; o++) {
      let i = e[o];
      r += i.nodeSize, o && i.isText && e[o - 1].sameMarkup(i) ? (t || (t = e.slice(0, o)), t[t.length - 1] = i.withText(t[t.length - 1].text + i.text)) : t && t.push(i);
    }
    return new j(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return j.empty;
    if (e instanceof j)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new j([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
j.empty = new j([], 0);
const Di = { index: 0, offset: 0 };
function jo(n, e) {
  return Di.index = n, Di.offset = e, Di;
}
function ii(n, e) {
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
      if (!ii(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !ii(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let qe = class Yi {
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
    for (let o = 0; o < e.length; o++) {
      let i = e[o];
      if (this.eq(i))
        return e;
      if (this.type.excludes(i.type))
        t || (t = e.slice(0, o));
      else {
        if (i.type.excludes(this.type))
          return e;
        !r && i.type.rank > this.type.rank && (t || (t = e.slice(0, o)), t.push(this), r = !0), t && t.push(i);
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
    return this == e || this.type == e.type && ii(this.attrs, e.attrs);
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
      return Yi.none;
    if (e instanceof Yi)
      return [e];
    let t = e.slice();
    return t.sort((r, o) => r.type.rank - o.type.rank), t;
  }
};
qe.none = [];
class co extends Error {
}
class ie {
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
    let r = Al(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new ie(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new ie(Rl(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return ie.empty;
    let r = t.openStart || 0, o = t.openEnd || 0;
    if (typeof r != "number" || typeof o != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new ie(j.fromJSON(e, t.content), r, o);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(e, t = !0) {
    let r = 0, o = 0;
    for (let i = e.firstChild; i && !i.isLeaf && (t || !i.type.spec.isolating); i = i.firstChild)
      r++;
    for (let i = e.lastChild; i && !i.isLeaf && (t || !i.type.spec.isolating); i = i.lastChild)
      o++;
    return new ie(e, r, o);
  }
}
ie.empty = new ie(j.empty, 0, 0);
function Rl(n, e, t) {
  let { index: r, offset: o } = n.findIndex(e), i = n.maybeChild(r), { index: s, offset: a } = n.findIndex(t);
  if (o == e || i.isText) {
    if (a != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, i.copy(Rl(i.content, e - o - 1, t - o - 1)));
}
function Al(n, e, t, r, o, i) {
  let { index: s, offset: a } = n.findIndex(e), l = n.maybeChild(s);
  if (a == e || l.isText)
    return i && r <= 0 && o <= 0 && !i.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = Al(l.content, e - a - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? o - 1 : 0, l);
  return c && n.replaceChild(s, l.copy(c));
}
function Sh(n, e, t) {
  if (t.openStart > n.depth)
    throw new co("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new co("Inconsistent open depths");
  return Il(n, e, t, 0);
}
function Il(n, e, t, r) {
  let o = n.index(r), i = n.node(r);
  if (o == e.index(r) && r < n.depth - t.openStart) {
    let s = Il(n, e, t, r + 1);
    return i.copy(i.content.replaceChild(o, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, a = s.content;
      return nr(s, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = Mh(t, n);
      return nr(i, Ol(n, s, a, e, r));
    }
  else return nr(i, si(n, e, r));
}
function Fl(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new co("Cannot join " + e.type.name + " onto " + n.type.name);
}
function qi(n, e, t) {
  let r = n.node(t);
  return Fl(r, e.node(t)), r;
}
function tr(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function so(n, e, t, r) {
  let o = (e || n).node(t), i = 0, s = e ? e.index(t) : o.childCount;
  n && (i = n.index(t), n.depth > t ? i++ : n.textOffset && (tr(n.nodeAfter, r), i++));
  for (let a = i; a < s; a++)
    tr(o.child(a), r);
  e && e.depth == t && e.textOffset && tr(e.nodeBefore, r);
}
function nr(n, e) {
  if (!n.type.validContent(e))
    throw new co("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Ol(n, e, t, r, o) {
  let i = n.depth > o && qi(n, e, o + 1), s = r.depth > o && qi(t, r, o + 1), a = [];
  return so(null, n, o, a), i && s && e.index(o) == t.index(o) ? (Fl(i, s), tr(nr(i, Ol(n, e, t, r, o + 1)), a)) : (i && tr(nr(i, si(n, e, o + 1)), a), so(e, t, o, a), s && tr(nr(s, si(t, r, o + 1)), a)), so(r, null, o, a), new j(a);
}
function si(n, e, t) {
  let r = [];
  if (so(null, n, t, r), n.depth > t) {
    let o = qi(n, e, t + 1);
    tr(nr(o, si(n, e, t + 1)), r);
  }
  return so(e, null, t, r), new j(r);
}
function Mh(n, e) {
  let t = e.depth - n.openStart, o = e.node(t).copy(n.content);
  for (let i = t - 1; i >= 0; i--)
    o = e.node(i).copy(j.from(o));
  return {
    start: o.resolveNoCache(n.openStart + t),
    end: o.resolveNoCache(o.content.size - n.openEnd - t)
  };
}
class uo {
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
    let r = this.pos - this.path[this.path.length - 1], o = e.child(t);
    return r ? e.child(t).cut(r) : o;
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
    let r = this.path[t * 3], o = t == 0 ? 0 : this.path[t * 3 - 1] + 1;
    for (let i = 0; i < e; i++)
      o += r.child(i).nodeSize;
    return o;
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
      return qe.none;
    if (this.textOffset)
      return e.child(t).marks;
    let r = e.maybeChild(t - 1), o = e.maybeChild(t);
    if (!r) {
      let a = r;
      r = o, o = a;
    }
    let i = r.marks;
    for (var s = 0; s < i.length; s++)
      i[s].type.spec.inclusive === !1 && (!o || !i[s].isInSet(o.marks)) && (i = i[s--].removeFromSet(i));
    return i;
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
    let r = t.marks, o = e.parent.maybeChild(e.index());
    for (var i = 0; i < r.length; i++)
      r[i].type.spec.inclusive === !1 && (!o || !r[i].isInSet(o.marks)) && (r = r[i--].removeFromSet(r));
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
        return new ai(this, e, r);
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
    let r = [], o = 0, i = t;
    for (let s = e; ; ) {
      let { index: a, offset: l } = s.content.findIndex(i), c = i - l;
      if (r.push(s, a, o + l), !c || (s = s.child(a), s.isText))
        break;
      i = c - 1, o += l + 1;
    }
    return new uo(t, r, i);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = ia.get(e);
    if (r)
      for (let i = 0; i < r.elts.length; i++) {
        let s = r.elts[i];
        if (s.pos == t)
          return s;
      }
    else
      ia.set(e, r = new Ch());
    let o = r.elts[r.i] = uo.resolve(e, t);
    return r.i = (r.i + 1) % Nh, o;
  }
}
class Ch {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Nh = 12, ia = /* @__PURE__ */ new WeakMap();
class ai {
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
const Eh = /* @__PURE__ */ Object.create(null);
let Ar = class Gi {
  /**
  @internal
  */
  constructor(e, t, r, o = qe.none) {
    this.type = e, this.attrs = t, this.marks = o, this.content = r || j.empty;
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
  nodesBetween(e, t, r, o = 0) {
    this.content.nodesBetween(e, t, r, o, this);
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
  textBetween(e, t, r, o) {
    return this.content.textBetween(e, t, r, o);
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
    return this.type == e && ii(this.attrs, t || e.defaultAttrs || Eh) && qe.sameSet(this.marks, r || qe.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Gi(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Gi(this.type, this.attrs, this.content, e);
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
      return ie.empty;
    let o = this.resolve(e), i = this.resolve(t), s = r ? 0 : o.sharedDepth(t), a = o.start(s), c = o.node(s).content.cut(o.pos - a, i.pos - a);
    return new ie(c, o.depth - s, i.depth - s);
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
    return Sh(this.resolve(e), this.resolve(t), r);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(e) {
    for (let t = this; ; ) {
      let { index: r, offset: o } = t.content.findIndex(e);
      if (t = t.maybeChild(r), !t)
        return null;
      if (o == e || t.isText)
        return t;
      e -= o + 1;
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
    let o = this.content.child(t - 1);
    return { node: o, index: t - 1, offset: r - o.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(e) {
    return uo.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return uo.resolve(this, e);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(e, t, r) {
    let o = !1;
    return t > e && this.nodesBetween(e, t, (i) => (r.isInSet(i.marks) && (o = !0), !o)), o;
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Dl(this.marks, e);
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
  canReplace(e, t, r = j.empty, o = 0, i = r.childCount) {
    let s = this.contentMatchAt(e).matchFragment(r, o, i), a = s && s.matchFragment(this.content, t);
    if (!a || !a.validEnd)
      return !1;
    for (let l = o; l < i; l++)
      if (!this.type.allowsMarks(r.child(l).marks))
        return !1;
    return !0;
  }
  /**
  Test whether replacing the range `from` to `to` (by index) with
  a node of the given type would leave the node's content valid.
  */
  canReplaceWith(e, t, r, o) {
    if (o && !this.type.allowsMarks(o))
      return !1;
    let i = this.contentMatchAt(e).matchType(r), s = i && i.matchFragment(this.content, t);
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
    this.type.checkContent(this.content), sa(this.type.attrs, this.attrs, "node", this.type.name);
    let e = qe.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      sa(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!qe.sameSet(e, this.marks))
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
    let o = j.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, o, r);
  }
};
Ar.prototype.text = void 0;
class li extends Ar {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    if (super(e, t, null, o), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Dl(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new li(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new li(this.type, this.attrs, e, this.marks);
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
function Dl(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function sa(n, e, t, r) {
  for (let o in e)
    if (!(o in n))
      throw new RangeError(`Unsupported attribute ${o} for ${t} of type ${r}`);
  for (let o in n)
    n[o].validate && n[o].validate(e[o]);
}
class ir {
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
    let r = new Th(e, t);
    if (r.next == null)
      return ir.empty;
    let o = zl(r);
    r.next && r.err("Unexpected trailing text");
    let i = zh(Dh(o));
    return $h(i, r), i;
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
    let o = this;
    for (let i = t; o && i < r; i++)
      o = o.matchType(e.child(i).type);
    return o;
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
    let o = [this];
    function i(s, a) {
      let l = s.matchFragment(e, r);
      if (l && (!t || l.validEnd))
        return j.from(a.map((c) => c.createAndFill()));
      for (let c = 0; c < s.next.length; c++) {
        let { type: u, next: f } = s.next[c];
        if (!(u.isText || u.hasRequiredAttrs()) && o.indexOf(f) == -1) {
          o.push(f);
          let h = i(f, a.concat(u));
          if (h)
            return h;
        }
      }
      return null;
    }
    return i(this, []);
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
      let o = r.shift(), i = o.match;
      if (i.matchType(e)) {
        let s = [];
        for (let a = o; a.type; a = a.via)
          s.push(a.type);
        return s.reverse();
      }
      for (let s = 0; s < i.next.length; s++) {
        let { type: a, next: l } = i.next[s];
        !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in t) && (!o.type || l.validEnd) && (r.push({ match: a.contentMatch, type: a, via: o }), t[a.name] = !0);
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
      for (let o = 0; o < r.next.length; o++)
        e.indexOf(r.next[o].next) == -1 && t(r.next[o].next);
    }
    return t(this), e.map((r, o) => {
      let i = o + (r.validEnd ? "*" : " ") + " ";
      for (let s = 0; s < r.next.length; s++)
        i += (s ? ", " : "") + r.next[s].type.name + "->" + e.indexOf(r.next[s].next);
      return i;
    }).join(`
`);
  }
}
ir.empty = new ir(!0);
class Th {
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
function zl(n) {
  let e = [];
  do
    e.push(Rh(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Rh(n) {
  let e = [];
  do
    e.push(Ah(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Ah(n) {
  let e = Oh(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = Ih(n, e);
    else
      break;
  return e;
}
function aa(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Ih(n, e) {
  let t = aa(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = aa(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function Fh(n, e) {
  let t = n.nodeTypes, r = t[e];
  if (r)
    return [r];
  let o = [];
  for (let i in t) {
    let s = t[i];
    s.isInGroup(e) && o.push(s);
  }
  return o.length == 0 && n.err("No node type or group '" + e + "' found"), o;
}
function Oh(n) {
  if (n.eat("(")) {
    let e = zl(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Fh(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Dh(n) {
  let e = [[]];
  return o(i(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function r(s, a, l) {
    let c = { term: l, to: a };
    return e[s].push(c), c;
  }
  function o(s, a) {
    s.forEach((l) => l.to = a);
  }
  function i(s, a) {
    if (s.type == "choice")
      return s.exprs.reduce((l, c) => l.concat(i(c, a)), []);
    if (s.type == "seq")
      for (let l = 0; ; l++) {
        let c = i(s.exprs[l], a);
        if (l == s.exprs.length - 1)
          return c;
        o(c, a = t());
      }
    else if (s.type == "star") {
      let l = t();
      return r(a, l), o(i(s.expr, l), l), [r(l)];
    } else if (s.type == "plus") {
      let l = t();
      return o(i(s.expr, a), l), o(i(s.expr, l), l), [r(l)];
    } else {
      if (s.type == "opt")
        return [r(a)].concat(i(s.expr, a));
      if (s.type == "range") {
        let l = a;
        for (let c = 0; c < s.min; c++) {
          let u = t();
          o(i(s.expr, l), u), l = u;
        }
        if (s.max == -1)
          o(i(s.expr, l), l);
        else
          for (let c = s.min; c < s.max; c++) {
            let u = t();
            r(l, u), o(i(s.expr, l), u), l = u;
          }
        return [r(l)];
      } else {
        if (s.type == "name")
          return [r(a, void 0, s.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function $l(n, e) {
  return e - n;
}
function la(n, e) {
  let t = [];
  return r(e), t.sort($l);
  function r(o) {
    let i = n[o];
    if (i.length == 1 && !i[0].term)
      return r(i[0].to);
    t.push(o);
    for (let s = 0; s < i.length; s++) {
      let { term: a, to: l } = i[s];
      !a && t.indexOf(l) == -1 && r(l);
    }
  }
}
function zh(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(la(n, 0));
  function t(r) {
    let o = [];
    r.forEach((s) => {
      n[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < o.length; u++)
          o[u][0] == a && (c = o[u][1]);
        la(n, l).forEach((u) => {
          c || o.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let i = e[r.join(",")] = new ir(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < o.length; s++) {
      let a = o[s][1].sort($l);
      i.next.push({ type: o[s][0], next: e[a.join(",")] || t(a) });
    }
    return i;
  }
}
function $h(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let o = r[t], i = !o.validEnd, s = [];
    for (let a = 0; a < o.next.length; a++) {
      let { type: l, next: c } = o.next[a];
      s.push(l.name), i && !(l.isText || l.hasRequiredAttrs()) && (i = !1), r.indexOf(c) == -1 && r.push(c);
    }
    i && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Ll(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Pl(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let r in n) {
    let o = n[r], i = e && e[r];
    if (i === void 0)
      if (o.hasDefault)
        i = o.default;
      else
        throw new RangeError("No value supplied for attribute " + r);
    else o.validate && o.validate(i);
    t[r] = i;
  }
  return t;
}
function Bl(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new Ph(n, r, e[r]);
  return t;
}
class ci {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Bl(e, r.attrs), this.defaultAttrs = Ll(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == ir.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Pl(this.attrs, e);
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
    return new Ar(this, this.computeAttrs(e), j.from(t), qe.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = j.from(t), this.checkContent(t), new Ar(this, this.computeAttrs(e), t, qe.setFrom(r));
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
    if (e = this.computeAttrs(e), t = j.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let o = this.contentMatch.matchFragment(t), i = o && o.fillBefore(j.empty, !0);
    return i ? new Ar(this, e, t.append(i), qe.setFrom(r)) : null;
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
    return t ? t.length ? t : qe.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((i, s) => r[i] = new ci(i, t, s));
    let o = t.spec.topNode || "doc";
    if (!r[o])
      throw new RangeError("Schema is missing its top node type ('" + o + "')");
    if (!r.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let i in r.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return r;
  }
}
function Lh(n, e, t) {
  let r = t.split("|");
  return (o) => {
    let i = o === null ? "null" : typeof o;
    if (r.indexOf(i) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${i}`);
  };
}
class Ph {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Lh(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class xi {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    this.name = e, this.rank = t, this.schema = r, this.spec = o, this.attrs = Bl(e, o.attrs), this.excluded = null;
    let i = Ll(this.attrs);
    this.instance = i ? new qe(this, i) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new qe(this, Pl(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), o = 0;
    return e.forEach((i, s) => r[i] = new xi(i, o++, t, s)), r;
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
class Bh {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let o in e)
      t[o] = e[o];
    t.nodes = gt.from(e.nodes), t.marks = gt.from(e.marks || {}), this.nodes = ci.compile(this.spec.nodes, this), this.marks = xi.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in this.nodes) {
      if (o in this.marks)
        throw new RangeError(o + " can not be both a node and a mark");
      let i = this.nodes[o], s = i.spec.content || "", a = i.spec.marks;
      if (i.contentMatch = r[s] || (r[s] = ir.parse(s, this.nodes)), i.inlineContent = i.contentMatch.inlineContent, i.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!i.isInline || !i.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = i;
      }
      i.markSet = a == "_" ? null : a ? ca(this, a.split(" ")) : a == "" || !i.inlineContent ? [] : null;
    }
    for (let o in this.marks) {
      let i = this.marks[o], s = i.spec.excludes;
      i.excluded = s == null ? [i] : s == "" ? [] : ca(this, s.split(" "));
    }
    this.nodeFromJSON = (o) => Ar.fromJSON(this, o), this.markFromJSON = (o) => qe.fromJSON(this, o), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(e, t = null, r, o) {
    if (typeof e == "string")
      e = this.nodeType(e);
    else if (e instanceof ci) {
      if (e.schema != this)
        throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(t, r, o);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(e, t) {
    let r = this.nodes.text;
    return new li(r, r.defaultAttrs, e, qe.setFrom(t));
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
function ca(n, e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let o = e[r], i = n.marks[o], s = i;
    if (i)
      t.push(i);
    else
      for (let a in n.marks) {
        let l = n.marks[a];
        (o == "_" || l.spec.group && l.spec.group.split(" ").indexOf(o) > -1) && t.push(s = l);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return t;
}
function Kh(n) {
  return n.tag != null;
}
function Hh(n) {
  return n.style != null;
}
class Ir {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((o) => {
      if (Kh(o))
        this.tags.push(o);
      else if (Hh(o)) {
        let i = /[^=]*/.exec(o.style)[0];
        r.indexOf(i) < 0 && r.push(i), this.styles.push(o);
      }
    }), this.normalizeLists = !this.tags.some((o) => {
      if (!/^(ul|ol)\b/.test(o.tag) || !o.node)
        return !1;
      let i = e.nodes[o.node];
      return i.contentMatch.matchType(i);
    });
  }
  /**
  Parse a document from the content of a DOM node.
  */
  parse(e, t = {}) {
    let r = new da(this, t, !1);
    return r.addAll(e, qe.none, t.from, t.to), r.finish();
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
    let r = new da(this, t, !0);
    return r.addAll(e, qe.none, t.from, t.to), ie.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let o = r ? this.tags.indexOf(r) + 1 : 0; o < this.tags.length; o++) {
      let i = this.tags[o];
      if (jh(e, i.tag) && (i.namespace === void 0 || e.namespaceURI == i.namespace) && (!i.context || t.matchesContext(i.context))) {
        if (i.getAttrs) {
          let s = i.getAttrs(e);
          if (s === !1)
            continue;
          i.attrs = s || void 0;
        }
        return i;
      }
    }
  }
  /**
  @internal
  */
  matchStyle(e, t, r, o) {
    for (let i = o ? this.styles.indexOf(o) + 1 : 0; i < this.styles.length; i++) {
      let s = this.styles[i], a = s.style;
      if (!(a.indexOf(e) != 0 || s.context && !r.matchesContext(s.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      a.length > e.length && (a.charCodeAt(e.length) != 61 || a.slice(e.length + 1) != t))) {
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
    function r(o) {
      let i = o.priority == null ? 50 : o.priority, s = 0;
      for (; s < t.length; s++) {
        let a = t[s];
        if ((a.priority == null ? 50 : a.priority) < i)
          break;
      }
      t.splice(s, 0, o);
    }
    for (let o in e.marks) {
      let i = e.marks[o].spec.parseDOM;
      i && i.forEach((s) => {
        r(s = fa(s)), s.mark || s.ignore || s.clearMark || (s.mark = o);
      });
    }
    for (let o in e.nodes) {
      let i = e.nodes[o].spec.parseDOM;
      i && i.forEach((s) => {
        r(s = fa(s)), s.node || s.ignore || s.mark || (s.node = o);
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
    return e.cached.domParser || (e.cached.domParser = new Ir(e, Ir.schemaRules(e)));
  }
}
const Kl = {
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
}, _h = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Hl = { ol: !0, ul: !0 }, fo = 1, Ji = 2, ao = 4;
function ua(n, e, t) {
  return e != null ? (e ? fo : 0) | (e === "full" ? Ji : 0) : n && n.whitespace == "pre" ? fo | Ji : t & ~ao;
}
class Vo {
  constructor(e, t, r, o, i, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = o, this.options = s, this.content = [], this.activeMarks = qe.none, this.match = i || (s & ao ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(j.from(e));
      if (t)
        this.match = this.type.contentMatch.matchFragment(t);
      else {
        let r = this.type.contentMatch, o;
        return (o = r.findWrapping(e.type)) ? (this.match = r, o) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & fo)) {
      let r = this.content[this.content.length - 1], o;
      if (r && r.isText && (o = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let i = r;
        r.text.length == o[0].length ? this.content.pop() : this.content[this.content.length - 1] = i.withText(i.text.slice(0, i.text.length - o[0].length));
      }
    }
    let t = j.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(j.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Kl.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class da {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let o = t.topNode, i, s = ua(null, t.preserveWhitespace, 0) | (r ? ao : 0);
    o ? i = new Vo(o.type, o.attrs, qe.none, !0, t.topMatch || o.type.contentMatch, s) : r ? i = new Vo(null, null, qe.none, !0, null, s) : i = new Vo(e.schema.topNodeType, null, qe.none, !0, null, s), this.nodes = [i], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, o = this.top, i = o.options & Ji ? "full" : this.localPreserveWS || (o.options & fo) > 0, { schema: s } = this.parser;
    if (i === "full" || o.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (i)
        if (i === "full")
          r = r.replace(/\r\n?/g, `
`);
        else if (s.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(s.linebreakReplacement.create())) {
          let a = r.split(/\r?\n|\r/);
          for (let l = 0; l < a.length; l++)
            l && this.insertNode(s.linebreakReplacement.create(), t, !0), a[l] && this.insertNode(s.text(a[l]), t, !/\S/.test(a[l]));
          r = "";
        } else
          r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
        let a = o.content[o.content.length - 1], l = e.previousSibling;
        (!a || l && l.nodeName == "BR" || a.isText && /[ \t\r\n\u000c]$/.test(a.text)) && (r = r.slice(1));
      }
      r && this.insertNode(s.text(r), t, !/\S/.test(r)), this.findInText(e);
    } else
      this.findInside(e);
  }
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(e, t, r) {
    let o = this.localPreserveWS, i = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let s = e.nodeName.toLowerCase(), a;
    Hl.hasOwnProperty(s) && this.parser.normalizeLists && Wh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : _h.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (Kl.hasOwnProperty(s))
        i.content.length && i.content[0].isInline && this.open && (this.open--, i = this.top), c = !0, i.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let f = l && l.skip ? t : this.readStyles(e, t);
      f && this.addAll(e, f), c && this.sync(i), this.needsBlock = u;
    } else {
      let c = this.readStyles(e, t);
      c && this.addElementByRule(e, l, c, l.consuming === !1 ? a : void 0);
    }
    this.localPreserveWS = o;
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
      for (let o = 0; o < this.parser.matchedStyles.length; o++) {
        let i = this.parser.matchedStyles[o], s = r.getPropertyValue(i);
        if (s)
          for (let a = void 0; ; ) {
            let l = this.parser.matchStyle(i, s, this, a);
            if (!l)
              break;
            if (l.ignore)
              return null;
            if (l.clearMark ? t = t.filter((c) => !l.clearMark(c)) : t = t.concat(this.parser.schema.marks[l.mark].create(l.attrs)), l.consuming === !1)
              a = l;
            else
              break;
          }
      }
    return t;
  }
  // Look up a handler for the given node. If none are found, return
  // false. Otherwise, apply it, use its return value to drive the way
  // the node's content is wrapped, and return true.
  addElementByRule(e, t, r, o) {
    let i, s;
    if (t.node)
      if (s = this.parser.schema.nodes[t.node], s.isLeaf)
        this.insertNode(s.create(t.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
      else {
        let l = this.enter(s, t.attrs || null, r, t.preserveWhitespace);
        l && (i = !0, r = l);
      }
    else {
      let l = this.parser.schema.marks[t.mark];
      r = r.concat(l.create(t.attrs));
    }
    let a = this.top;
    if (s && s.isLeaf)
      this.findInside(e);
    else if (o)
      this.addElement(e, r, o);
    else if (t.getContent)
      this.findInside(e), t.getContent(e, this.parser.schema).forEach((l) => this.insertNode(l, r, !1));
    else {
      let l = e;
      typeof t.contentElement == "string" ? l = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? l = t.contentElement(e) : t.contentElement && (l = t.contentElement), this.findAround(e, l, !0), this.addAll(l, r), this.findAround(e, l, !1);
    }
    i && this.sync(a) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, t, r, o) {
    let i = r || 0;
    for (let s = r ? e.childNodes[r] : e.firstChild, a = o == null ? null : e.childNodes[o]; s != a; s = s.nextSibling, ++i)
      this.findAtPoint(e, i), this.addDOM(s, t);
    this.findAtPoint(e, i);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, t, r) {
    let o, i;
    for (let s = this.open, a = 0; s >= 0; s--) {
      let l = this.nodes[s], c = l.findWrapping(e);
      if (c && (!o || o.length > c.length + a) && (o = c, i = l, !c.length))
        break;
      if (l.solid) {
        if (r)
          break;
        a += 2;
      }
    }
    if (!o)
      return null;
    this.sync(i);
    for (let s = 0; s < o.length; s++)
      t = this.enterInner(o[s], null, t, !1);
    return t;
  }
  // Try to insert the given node, adjusting the context when needed.
  insertNode(e, t, r) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let i = this.textblockFromContext();
      i && (t = this.enterInner(i, null, t));
    }
    let o = this.findPlace(e, t, r);
    if (o) {
      this.closeExtra();
      let i = this.top;
      i.match && (i.match = i.match.matchType(e.type));
      let s = qe.none;
      for (let a of o.concat(e.marks))
        (i.type ? i.type.allowsMarkType(a.type) : ha(a.type, e.type)) && (s = a.addToSet(s));
      return i.content.push(e.mark(s)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(e, t, r, o) {
    let i = this.findPlace(e.create(t), r, !1);
    return i && (i = this.enterInner(e, t, r, !0, o)), i;
  }
  // Open a node of the given type
  enterInner(e, t, r, o = !1, i) {
    this.closeExtra();
    let s = this.top;
    s.match = s.match && s.match.matchType(e);
    let a = ua(e, i, s.options);
    s.options & ao && s.content.length == 0 && (a |= ao);
    let l = qe.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : ha(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new Vo(e, t, l, o, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= fo);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let t = this.open; t >= 0; t--) {
      let r = this.nodes[t].content;
      for (let o = r.length - 1; o >= 0; o--)
        e += r[o].nodeSize;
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
      for (let o = 0; o < this.find.length; o++)
        this.find[o].pos == null && e.nodeType == 1 && e.contains(this.find[o].node) && t.compareDocumentPosition(this.find[o].node) & (r ? 2 : 4) && (this.find[o].pos = this.currentPos);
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
    let t = e.split("/"), r = this.options.context, o = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), i = -(r ? r.depth + 1 : 0) + (o ? 0 : 1), s = (a, l) => {
      for (; a >= 0; a--) {
        let c = t[a];
        if (c == "") {
          if (a == t.length - 1 || a == 0)
            continue;
          for (; l >= i; l--)
            if (s(a - 1, l))
              return !0;
          return !1;
        } else {
          let u = l > 0 || l == 0 && o ? this.nodes[l].type : r && l >= i ? r.node(l - i).type : null;
          if (!u || u.name != c && !u.isInGroup(c))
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
function Wh(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Hl.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function jh(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function fa(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function ha(n, e) {
  let t = e.schema.nodes;
  for (let r in t) {
    let o = t[r];
    if (!o.allowsMarkType(n))
      continue;
    let i = [], s = (a) => {
      i.push(a);
      for (let l = 0; l < a.edgeCount; l++) {
        let { type: c, next: u } = a.edge(l);
        if (c == e || i.indexOf(u) < 0 && s(u))
          return !0;
      }
    };
    if (s(o.contentMatch))
      return !0;
  }
}
const _l = 65535, Wl = Math.pow(2, 16);
function Vh(n, e) {
  return n + e * Wl;
}
function pa(n) {
  return n & _l;
}
function Yh(n) {
  return (n - (n & _l)) / Wl;
}
const jl = 1, Vl = 2, Zo = 4, Yl = 8;
class Ui {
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
    return (this.delInfo & Yl) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (jl | Zo)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Vl | Zo)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Zo) > 0;
  }
}
class Kt {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && Kt.empty)
      return Kt.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = pa(e);
    if (!this.inverted)
      for (let o = 0; o < r; o++)
        t += this.ranges[o * 3 + 2] - this.ranges[o * 3 + 1];
    return this.ranges[r * 3] + t + Yh(e);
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
    let o = 0, i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? o : 0);
      if (l > e)
        break;
      let c = this.ranges[a + i], u = this.ranges[a + s], f = l + c;
      if (e <= f) {
        let h = c ? e == l ? -1 : e == f ? 1 : t : t, d = l + o + (h < 0 ? 0 : u);
        if (r)
          return d;
        let p = e == (t < 0 ? l : f) ? null : Vh(a / 3, e - l), g = e == l ? Vl : e == f ? jl : Zo;
        return (t < 0 ? e != l : e != f) && (g |= Yl), new Ui(d, g, p);
      }
      o += u - c;
    }
    return r ? e + o : new Ui(e + o, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, o = pa(t), i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? r : 0);
      if (l > e)
        break;
      let c = this.ranges[a + i], u = l + c;
      if (e <= u && a == o * 3)
        return !0;
      r += this.ranges[a + s] - c;
    }
    return !1;
  }
  /**
  Calls the given function on each of the changed ranges included in
  this map.
  */
  forEach(e) {
    let t = this.inverted ? 2 : 1, r = this.inverted ? 1 : 2;
    for (let o = 0, i = 0; o < this.ranges.length; o += 3) {
      let s = this.ranges[o], a = s - (this.inverted ? i : 0), l = s + (this.inverted ? 0 : i), c = this.ranges[o + t], u = this.ranges[o + r];
      e(a, a + c, l, l + u), i += u - c;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new Kt(this.ranges, !this.inverted);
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
    return e == 0 ? Kt.empty : new Kt(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Kt.empty = new Kt([]);
class ui {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(e, t, r = 0, o = e ? e.length : 0) {
    this.mirror = t, this.from = r, this.to = o, this._maps = e || [], this.ownData = !(e || t);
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
    return new ui(this._maps, this.mirror, e, t);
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
      let o = e.getMirror(t);
      this.appendMap(e._maps[t], o != null && o < t ? r + o : void 0);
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
      let o = e.getMirror(t);
      this.appendMap(e._maps[t].invert(), o != null && o > t ? r - o - 1 : void 0);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let e = new ui();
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
    let o = 0;
    for (let i = this.from; i < this.to; i++) {
      let s = this._maps[i], a = s.mapResult(e, t);
      if (a.recover != null) {
        let l = this.getMirror(i);
        if (l != null && l > i && l < this.to) {
          i = l, e = this._maps[l].recover(a.recover);
          continue;
        }
      }
      o |= a.delInfo, e = a.pos;
    }
    return r ? e : new Ui(e, o, null);
  }
}
const zi = /* @__PURE__ */ Object.create(null);
class Ct {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Kt.empty;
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
    let r = zi[t.stepType];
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
    if (e in zi)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return zi[e] = t, t.prototype.jsonID = e, t;
  }
}
class ft {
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
    return new ft(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new ft(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, o) {
    try {
      return ft.ok(e.replace(t, r, o));
    } catch (i) {
      if (i instanceof co)
        return ft.fail(i.message);
      throw i;
    }
  }
}
function hs(n, e, t) {
  let r = [];
  for (let o = 0; o < n.childCount; o++) {
    let i = n.child(o);
    i.content.size && (i = i.copy(hs(i.content, e, i))), i.isInline && (i = e(i, t, o)), r.push(i);
  }
  return j.fromArray(r);
}
class Ln extends Ct {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), o = r.node(r.sharedDepth(this.to)), i = new ie(hs(t.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), o), t.openStart, t.openEnd);
    return ft.fromReplace(e, this.from, this.to, i);
  }
  invert() {
    return new tn(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Ln(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Ln && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Ln(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Ln(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Ct.jsonID("addMark", Ln);
class tn extends Ct {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new ie(hs(t.content, (o) => o.mark(this.mark.removeFromSet(o.marks)), e), t.openStart, t.openEnd);
    return ft.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Ln(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new tn(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof tn && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new tn(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new tn(t.from, t.to, e.markFromJSON(t.mark));
  }
}
Ct.jsonID("removeMark", tn);
class Pn extends Ct {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return ft.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return ft.fromReplace(e, this.pos, this.pos + 1, new ie(j.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let o = 0; o < t.marks.length; o++)
          if (!t.marks[o].isInSet(r))
            return new Pn(this.pos, t.marks[o]);
        return new Pn(this.pos, this.mark);
      }
    }
    return new sr(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Pn(t.pos, this.mark);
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
    return new Pn(t.pos, e.markFromJSON(t.mark));
  }
}
Ct.jsonID("addNodeMark", Pn);
class sr extends Ct {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return ft.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return ft.fromReplace(e, this.pos, this.pos + 1, new ie(j.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Pn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new sr(t.pos, this.mark);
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
    return new sr(t.pos, e.markFromJSON(t.mark));
  }
}
Ct.jsonID("removeNodeMark", sr);
class dt extends Ct {
  /**
  The given `slice` should fit the 'gap' between `from` and
  `to`—the depths must line up, and the surrounding nodes must be
  able to be joined with the open sides of the slice. When
  `structure` is true, the step will fail if the content between
  from and to is not just a sequence of closing and then opening
  tokens (this is to guard against rebased replace steps
  overwriting something they weren't supposed to).
  */
  constructor(e, t, r, o = !1) {
    super(), this.from = e, this.to = t, this.slice = r, this.structure = o;
  }
  apply(e) {
    return this.structure && Xi(e, this.from, this.to) ? ft.fail("Structure replace would overwrite content") : ft.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Kt([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new dt(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && dt.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new dt(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof dt) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? ie.empty : new ie(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new dt(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? ie.empty : new ie(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new dt(e.from, this.to, t, this.structure);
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
    return new dt(t.from, t.to, ie.fromJSON(e, t.slice), !!t.structure);
  }
}
dt.MAP_BIAS = 1;
Ct.jsonID("replace", dt);
class mt extends Ct {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, t, r, o, i, s, a = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = r, this.gapTo = o, this.slice = i, this.insert = s, this.structure = a;
  }
  apply(e) {
    if (this.structure && (Xi(e, this.from, this.gapFrom) || Xi(e, this.gapTo, this.to)))
      return ft.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return ft.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? ft.fromReplace(e, this.from, this.to, r) : ft.fail("Content does not fit in gap");
  }
  getMap() {
    return new Kt([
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
    return new mt(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), o = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), i = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || o < t.pos || i > r.pos ? null : new mt(t.pos, r.pos, o, i, this.slice, this.insert, this.structure);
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
    return new mt(t.from, t.to, t.gapFrom, t.gapTo, ie.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
Ct.jsonID("replaceAround", mt);
function Xi(n, e, t) {
  let r = n.resolve(e), o = t - e, i = r.depth;
  for (; o > 0 && i > 0 && r.indexAfter(i) == r.node(i).childCount; )
    i--, o--;
  if (o > 0) {
    let s = r.node(i).maybeChild(r.indexAfter(i));
    for (; o > 0; ) {
      if (!s || s.isLeaf)
        return !0;
      s = s.firstChild, o--;
    }
  }
  return !1;
}
function qh(n, e, t, r) {
  let o = [], i = [], s, a;
  n.doc.nodesBetween(e, t, (l, c, u) => {
    if (!l.isInline)
      return;
    let f = l.marks;
    if (!r.isInSet(f) && u.type.allowsMarkType(r.type)) {
      let h = Math.max(c, e), d = Math.min(c + l.nodeSize, t), p = r.addToSet(f);
      for (let g = 0; g < f.length; g++)
        f[g].isInSet(p) || (s && s.to == h && s.mark.eq(f[g]) ? s.to = d : o.push(s = new tn(h, d, f[g])));
      a && a.to == h ? a.to = d : i.push(a = new Ln(h, d, r));
    }
  }), o.forEach((l) => n.step(l)), i.forEach((l) => n.step(l));
}
function Gh(n, e, t, r) {
  let o = [], i = 0;
  n.doc.nodesBetween(e, t, (s, a) => {
    if (!s.isInline)
      return;
    i++;
    let l = null;
    if (r instanceof xi) {
      let c = s.marks, u;
      for (; u = r.isInSet(c); )
        (l || (l = [])).push(u), c = u.removeFromSet(c);
    } else r ? r.isInSet(s.marks) && (l = [r]) : l = s.marks;
    if (l && l.length) {
      let c = Math.min(a + s.nodeSize, t);
      for (let u = 0; u < l.length; u++) {
        let f = l[u], h;
        for (let d = 0; d < o.length; d++) {
          let p = o[d];
          p.step == i - 1 && f.eq(o[d].style) && (h = p);
        }
        h ? (h.to = c, h.step = i) : o.push({ style: f, from: Math.max(a, e), to: c, step: i });
      }
    }
  }), o.forEach((s) => n.step(new tn(s.from, s.to, s.style)));
}
function ps(n, e, t, r = t.contentMatch, o = !0) {
  let i = n.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < i.childCount; l++) {
    let c = i.child(l), u = a + c.nodeSize, f = r.matchType(c.type);
    if (!f)
      s.push(new dt(a, u, ie.empty));
    else {
      r = f;
      for (let h = 0; h < c.marks.length; h++)
        t.allowsMarkType(c.marks[h].type) || n.step(new tn(a, u, c.marks[h]));
      if (o && c.isText && t.whitespace != "pre") {
        let h, d = /\r?\n|\r/g, p;
        for (; h = d.exec(c.text); )
          p || (p = new ie(j.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), s.push(new dt(a + h.index, a + h.index + h[0].length, p));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(j.empty, !0);
    n.replace(a, a, new ie(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    n.step(s[l]);
}
function Jh(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Hr(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, o = 0, i = 0; ; --r) {
    let s = n.$from.node(r), a = n.$from.index(r) + o, l = n.$to.indexAfter(r) - i;
    if (r < n.depth && s.canReplace(a, l, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !Jh(s, a, l))
      break;
    a && (o = 1), l < s.childCount && (i = 1);
  }
  return null;
}
function Uh(n, e, t) {
  let { $from: r, $to: o, depth: i } = e, s = r.before(i + 1), a = o.after(i + 1), l = s, c = a, u = j.empty, f = 0;
  for (let p = i, g = !1; p > t; p--)
    g || r.index(p) > 0 ? (g = !0, u = j.from(r.node(p).copy(u)), f++) : l--;
  let h = j.empty, d = 0;
  for (let p = i, g = !1; p > t; p--)
    g || o.after(p + 1) < o.end(p) ? (g = !0, h = j.from(o.node(p).copy(h)), d++) : c++;
  n.step(new mt(l, c, s, a, new ie(u.append(h), f, d), u.size - f, !0));
}
function ql(n, e, t = null, r = n) {
  let o = Xh(n, e), i = o && Zh(r, e);
  return i ? o.map(ma).concat({ type: e, attrs: t }).concat(i.map(ma)) : null;
}
function ma(n) {
  return { type: n, attrs: null };
}
function Xh(n, e) {
  let { parent: t, startIndex: r, endIndex: o } = n, i = t.contentMatchAt(r).findWrapping(e);
  if (!i)
    return null;
  let s = i.length ? i[0] : e;
  return t.canReplaceWith(r, o, s) ? i : null;
}
function Zh(n, e) {
  let { parent: t, startIndex: r, endIndex: o } = n, i = t.child(r), s = e.contentMatch.findWrapping(i.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < o; c++)
    l = l.matchType(t.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function Qh(n, e, t) {
  let r = j.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = t[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = j.from(t[s].type.create(t[s].attrs, r));
  }
  let o = e.start, i = e.end;
  n.step(new mt(o, i, o, i, new ie(r, 0, 0), t.length, !0));
}
function ep(n, e, t, r, o) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let i = n.steps.length;
  n.doc.nodesBetween(e, t, (s, a) => {
    let l = typeof o == "function" ? o(s) : o;
    if (s.isTextblock && !s.hasMarkup(r, l) && tp(n.doc, n.mapping.slice(i).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let d = r.whitespace == "pre", p = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        d && !p ? c = !1 : !d && p && (c = !0);
      }
      c === !1 && Jl(n, s, a, i), ps(n, n.mapping.slice(i).map(a, 1), r, void 0, c === null);
      let u = n.mapping.slice(i), f = u.map(a, 1), h = u.map(a + s.nodeSize, 1);
      return n.step(new mt(f, h, f + 1, h - 1, new ie(j.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && Gl(n, s, a, i), !1;
    }
  });
}
function Gl(n, e, t, r) {
  e.forEach((o, i) => {
    if (o.isText) {
      let s, a = /\r?\n|\r/g;
      for (; s = a.exec(o.text); ) {
        let l = n.mapping.slice(r).map(t + 1 + i + s.index);
        n.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function Jl(n, e, t, r) {
  e.forEach((o, i) => {
    if (o.type == o.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + i);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function tp(n, e, t) {
  let r = n.resolve(e), o = r.index();
  return r.parent.canReplaceWith(o, o + 1, t);
}
function np(n, e, t, r, o) {
  let i = n.doc.nodeAt(e);
  if (!i)
    throw new RangeError("No node at given position");
  t || (t = i.type);
  let s = t.create(r, null, o || i.marks);
  if (i.isLeaf)
    return n.replaceWith(e, e + i.nodeSize, s);
  if (!t.validContent(i.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new mt(e, e + i.nodeSize, e + 1, e + i.nodeSize - 1, new ie(j.from(s), 0, 0), 1, !0));
}
function wn(n, e, t = 1, r) {
  let o = n.resolve(e), i = o.depth - t, s = r && r[r.length - 1] || o.parent;
  if (i < 0 || o.parent.type.spec.isolating || !o.parent.canReplace(o.index(), o.parent.childCount) || !s.type.validContent(o.parent.content.cutByIndex(o.index(), o.parent.childCount)))
    return !1;
  for (let c = o.depth - 1, u = t - 2; c > i; c--, u--) {
    let f = o.node(c), h = o.index(c);
    if (f.type.spec.isolating)
      return !1;
    let d = f.content.cutByIndex(h, f.childCount), p = r && r[u + 1];
    p && (d = d.replaceChild(0, p.type.create(p.attrs)));
    let g = r && r[u] || f;
    if (!f.canReplace(h + 1, f.childCount) || !g.type.validContent(d))
      return !1;
  }
  let a = o.indexAfter(i), l = r && r[0];
  return o.node(i).canReplaceWith(a, a, l ? l.type : o.node(i + 1).type);
}
function rp(n, e, t = 1, r) {
  let o = n.doc.resolve(e), i = j.empty, s = j.empty;
  for (let a = o.depth, l = o.depth - t, c = t - 1; a > l; a--, c--) {
    i = j.from(o.node(a).copy(i));
    let u = r && r[c];
    s = j.from(u ? u.type.create(u.attrs, s) : o.node(a).copy(s));
  }
  n.step(new dt(e, e, new ie(i.append(s), t, t), !0));
}
function ur(n, e) {
  let t = n.resolve(e), r = t.index();
  return Ul(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function op(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let o = 0; o < e.childCount; o++) {
    let i = e.child(o), s = i.type == r ? n.type.schema.nodes.text : i.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(i.marks))
      return !1;
  }
  return t.validEnd;
}
function Ul(n, e) {
  return !!(n && e && !n.isLeaf && op(n, e));
}
function wi(n, e, t = -1) {
  let r = n.resolve(e);
  for (let o = r.depth; ; o--) {
    let i, s, a = r.index(o);
    if (o == r.depth ? (i = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (i = r.node(o + 1), a++, s = r.node(o).maybeChild(a)) : (i = r.node(o).maybeChild(a - 1), s = r.node(o + 1)), i && !i.isTextblock && Ul(i, s) && r.node(o).canReplace(a, a + 1))
      return e;
    if (o == 0)
      break;
    e = t < 0 ? r.before(o) : r.after(o);
  }
}
function ip(n, e, t) {
  let r = null, { linebreakReplacement: o } = n.doc.type.schema, i = n.doc.resolve(e - t), s = i.node().type;
  if (o && s.inlineContent) {
    let u = s.whitespace == "pre", f = !!s.contentMatch.matchType(o);
    u && !f ? r = !1 : !u && f && (r = !0);
  }
  let a = n.steps.length;
  if (r === !1) {
    let u = n.doc.resolve(e + t);
    Jl(n, u.node(), u.before(), a);
  }
  s.inlineContent && ps(n, e + t - 1, s, i.node().contentMatchAt(i.index()), r == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new dt(c, l.map(e + t, -1), ie.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    Gl(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function sp(n, e, t) {
  let r = n.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), t))
    return e;
  if (r.parentOffset == 0)
    for (let o = r.depth - 1; o >= 0; o--) {
      let i = r.index(o);
      if (r.node(o).canReplaceWith(i, i, t))
        return r.before(o + 1);
      if (i > 0)
        return null;
    }
  if (r.parentOffset == r.parent.content.size)
    for (let o = r.depth - 1; o >= 0; o--) {
      let i = r.indexAfter(o);
      if (r.node(o).canReplaceWith(i, i, t))
        return r.after(o + 1);
      if (i < r.node(o).childCount)
        return null;
    }
  return null;
}
function ki(n, e, t = e, r = ie.empty) {
  if (e == t && !r.size)
    return null;
  let o = n.resolve(e), i = n.resolve(t);
  return Xl(o, i, r) ? new dt(e, t, r) : new ap(o, i, r).fit();
}
function Xl(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class ap {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = j.empty;
    for (let o = 0; o <= e.depth; o++) {
      let i = e.node(o);
      this.frontier.push({
        type: i.type,
        match: i.contentMatchAt(e.indexAfter(o))
      });
    }
    for (let o = e.depth; o > 0; o--)
      this.placed = j.from(e.node(o).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, r = this.$from, o = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!o)
      return null;
    let i = this.placed, s = r.depth, a = o.depth;
    for (; s && a && i.childCount == 1; )
      i = i.firstChild.content, s--, a--;
    let l = new ie(i, s, a);
    return e > -1 ? new mt(r.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || r.pos != this.$to.pos ? new dt(r.pos, o.pos, l) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
  findFittable() {
    let e = this.unplaced.openStart;
    for (let t = this.unplaced.content, r = 0, o = this.unplaced.openEnd; r < e; r++) {
      let i = t.firstChild;
      if (t.childCount > 1 && (o = 0), i.type.spec.isolating && o <= r) {
        e = r;
        break;
      }
      t = i.content;
    }
    for (let t = 1; t <= 2; t++)
      for (let r = t == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
        let o, i = null;
        r ? (i = $i(this.unplaced.content, r - 1).firstChild, o = i.content) : o = this.unplaced.content;
        let s = o.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, f = null;
          if (t == 1 && (s ? c.matchType(s.type) || (f = c.fillBefore(j.from(s), !1)) : i && l.compatibleContent(i.type)))
            return { sliceDepth: r, frontierDepth: a, parent: i, inject: f };
          if (t == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: i, wrap: u };
          if (i && c.matchType(i.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = $i(e, t);
    return !o.childCount || o.firstChild.isLeaf ? !1 : (this.unplaced = new ie(e, t + 1, Math.max(r, o.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = $i(e, t);
    if (o.childCount <= 1 && t > 0) {
      let i = e.size - t <= t + o.size;
      this.unplaced = new ie(ro(e, t - 1, 1), t - 1, i ? t - 1 : r);
    } else
      this.unplaced = new ie(ro(e, t, 1), t, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: r, inject: o, wrap: i }) {
    for (; this.depth > t; )
      this.closeFrontierNode();
    if (i)
      for (let g = 0; g < i.length; g++)
        this.openFrontierNode(i[g]);
    let s = this.unplaced, a = r ? r.content : s.content, l = s.openStart - e, c = 0, u = [], { match: f, type: h } = this.frontier[t];
    if (o) {
      for (let g = 0; g < o.childCount; g++)
        u.push(o.child(g));
      f = f.matchFragment(o);
    }
    let d = a.size + e - (s.content.size - s.openEnd);
    for (; c < a.childCount; ) {
      let g = a.child(c), b = f.matchType(g.type);
      if (!b)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (f = b, u.push(Zl(g.mark(h.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? d : -1)));
    }
    let p = c == a.childCount;
    p || (d = -1), this.placed = oo(this.placed, t, j.from(u)), this.frontier[t].match = f, p && d < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, b = a; g < d; g++) {
      let w = b.lastChild;
      this.frontier.push({ type: w.type, match: w.contentMatchAt(w.childCount) }), b = w.content;
    }
    this.unplaced = p ? e == 0 ? ie.empty : new ie(ro(s.content, e - 1, 1), e - 1, d < 0 ? s.openEnd : e - 1) : new ie(ro(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !Li(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, o = this.$to.after(r);
    for (; r > 1 && o == this.$to.end(--r); )
      ++o;
    return o;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: o } = this.frontier[t], i = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = Li(e, t, o, r, i);
      if (s) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = Li(e, a, c, l, !0);
          if (!u || u.childCount)
            continue e;
        }
        return { depth: t, fit: s, move: i ? e.doc.resolve(e.after(t + 1)) : e };
      }
    }
  }
  close(e) {
    let t = this.findCloseLevel(e);
    if (!t)
      return null;
    for (; this.depth > t.depth; )
      this.closeFrontierNode();
    t.fit.childCount && (this.placed = oo(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let o = e.node(r), i = o.type.contentMatch.fillBefore(o.content, !0, e.index(r));
      this.openFrontierNode(o.type, o.attrs, i);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let o = this.frontier[this.depth];
    o.match = o.match.matchType(e), this.placed = oo(this.placed, this.depth, j.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(j.empty, !0);
    t.childCount && (this.placed = oo(this.placed, this.frontier.length, t));
  }
}
function ro(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(ro(n.firstChild.content, e - 1, t)));
}
function oo(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(oo(n.lastChild.content, e - 1, t)));
}
function $i(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function Zl(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, Zl(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(j.empty, !0)))), n.copy(r);
}
function Li(n, e, t, r, o) {
  let i = n.node(e), s = o ? n.indexAfter(e) : n.index(e);
  if (s == i.childCount && !t.compatibleContent(i.type))
    return null;
  let a = r.fillBefore(i.content, !0, s);
  return a && !lp(t, i.content, s) ? a : null;
}
function lp(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function cp(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function up(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let o = n.doc.resolve(e), i = n.doc.resolve(t);
  if (Xl(o, i, r))
    return n.step(new dt(e, t, r));
  let s = ec(o, i);
  s[s.length - 1] == 0 && s.pop();
  let a = -(o.depth + 1);
  s.unshift(a);
  for (let h = o.depth, d = o.pos - 1; h > 0; h--, d--) {
    let p = o.node(h).type.spec;
    if (p.defining || p.definingAsContext || p.isolating)
      break;
    s.indexOf(h) > -1 ? a = h : o.before(h) == d && s.splice(1, 0, -h);
  }
  let l = s.indexOf(a), c = [], u = r.openStart;
  for (let h = r.content, d = 0; ; d++) {
    let p = h.firstChild;
    if (c.push(p), d == r.openStart)
      break;
    h = p.content;
  }
  for (let h = u - 1; h >= 0; h--) {
    let d = c[h], p = cp(d.type);
    if (p && !d.sameMarkup(o.node(Math.abs(a) - 1)))
      u = h;
    else if (p || !d.type.isTextblock)
      break;
  }
  for (let h = r.openStart; h >= 0; h--) {
    let d = (h + u + 1) % (r.openStart + 1), p = c[d];
    if (p)
      for (let g = 0; g < s.length; g++) {
        let b = s[(g + l) % s.length], w = !0;
        b < 0 && (w = !1, b = -b);
        let x = o.node(b - 1), S = o.index(b - 1);
        if (x.canReplaceWith(S, S, p.type, p.marks))
          return n.replace(o.before(b), w ? i.after(b) : t, new ie(Ql(r.content, 0, r.openStart, d), d, r.openEnd));
      }
  }
  let f = n.steps.length;
  for (let h = s.length - 1; h >= 0 && (n.replace(e, t, r), !(n.steps.length > f)); h--) {
    let d = s[h];
    d < 0 || (e = o.before(d), t = i.after(d));
  }
}
function Ql(n, e, t, r, o) {
  if (e < t) {
    let i = n.firstChild;
    n = n.replaceChild(0, i.copy(Ql(i.content, e + 1, t, r, i)));
  }
  if (e > r) {
    let i = o.contentMatchAt(0), s = i.fillBefore(n).append(n);
    n = s.append(i.matchFragment(s).fillBefore(j.empty, !0));
  }
  return n;
}
function dp(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let o = sp(n.doc, e, r.type);
    o != null && (e = t = o);
  }
  n.replaceRange(e, t, new ie(j.from(r), 0, 0));
}
function fp(n, e, t) {
  let r = n.doc.resolve(e), o = n.doc.resolve(t);
  if (r.parent.isTextblock && o.parent.isTextblock && r.start() != o.start() && r.parentOffset == 0 && o.parentOffset == 0) {
    let s = r.sharedDepth(t), a = !1;
    for (let l = r.depth; l > s; l--)
      r.node(l).type.spec.isolating && (a = !0);
    for (let l = o.depth; l > s; l--)
      o.node(l).type.spec.isolating && (a = !0);
    if (!a) {
      for (let l = r.depth; l > 0 && e == r.start(l); l--)
        e = r.before(l);
      for (let l = o.depth; l > 0 && t == o.start(l); l--)
        t = o.before(l);
      r = n.doc.resolve(e), o = n.doc.resolve(t);
    }
  }
  let i = ec(r, o);
  for (let s = 0; s < i.length; s++) {
    let a = i[s], l = s == i.length - 1;
    if (l && a == 0 || r.node(a).type.contentMatch.validEnd)
      return n.delete(r.start(a), o.end(a));
    if (a > 0 && (l || r.node(a - 1).canReplace(r.index(a - 1), o.indexAfter(a - 1))))
      return n.delete(r.before(a), o.after(a));
  }
  for (let s = 1; s <= r.depth && s <= o.depth; s++)
    if (e - r.start(s) == r.depth - s && t > r.end(s) && o.end(s) - t != o.depth - s && r.start(s - 1) == o.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), o.index(s - 1)))
      return n.delete(r.before(s), t);
  n.delete(e, t);
}
function ec(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let o = r; o >= 0; o--) {
    let i = n.start(o);
    if (i < n.pos - (n.depth - o) || e.end(o) > e.pos + (e.depth - o) || n.node(o).type.spec.isolating || e.node(o).type.spec.isolating)
      break;
    (i == e.start(o) || o == n.depth && o == e.depth && n.parent.inlineContent && e.parent.inlineContent && o && e.start(o - 1) == i - 1) && t.push(o);
  }
  return t;
}
class Fr extends Ct {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return ft.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in t.attrs)
      r[i] = t.attrs[i];
    r[this.attr] = this.value;
    let o = t.type.create(r, null, t.marks);
    return ft.fromReplace(e, this.pos, this.pos + 1, new ie(j.from(o), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return Kt.empty;
  }
  invert(e) {
    return new Fr(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Fr(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Fr(t.pos, t.attr, t.value);
  }
}
Ct.jsonID("attr", Fr);
class ho extends Ct {
  /**
  Construct an attribute step.
  */
  constructor(e, t) {
    super(), this.attr = e, this.value = t;
  }
  apply(e) {
    let t = /* @__PURE__ */ Object.create(null);
    for (let o in e.attrs)
      t[o] = e.attrs[o];
    t[this.attr] = this.value;
    let r = e.type.create(t, e.content, e.marks);
    return ft.ok(r);
  }
  getMap() {
    return Kt.empty;
  }
  invert(e) {
    return new ho(this.attr, e.attrs[this.attr]);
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
    return new ho(t.attr, t.value);
  }
}
Ct.jsonID("docAttr", ho);
let Dr = class extends Error {
};
Dr = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
Dr.prototype = Object.create(Error.prototype);
Dr.prototype.constructor = Dr;
Dr.prototype.name = "TransformError";
class hp {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new ui();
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
      throw new Dr(t.failed);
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
      let o = this.mapping.maps[r];
      r && (e = o.map(e, 1), t = o.map(t, -1)), o.forEach((i, s, a, l) => {
        e = Math.min(e, a), t = Math.max(t, l);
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
  replace(e, t = e, r = ie.empty) {
    let o = ki(this.doc, e, t, r);
    return o && this.step(o), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new ie(j.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, ie.empty);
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
    return up(this, e, t, r), this;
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
    return dp(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return fp(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Uh(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return ip(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Qh(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, o = null) {
    return ep(this, e, t, r, o), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, o) {
    return np(this, e, t, r, o), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new Fr(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new ho(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Pn(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof qe)
      t.isInSet(r.marks) && this.step(new sr(e, t));
    else {
      let o = r.marks, i, s = [];
      for (; i = t.isInSet(o); )
        s.push(new sr(e, i)), o = i.removeFromSet(o);
      for (let a = s.length - 1; a >= 0; a--)
        this.step(s[a]);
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
    return rp(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return qh(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return Gh(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return ps(this, e, t, r), this;
  }
}
const Pi = /* @__PURE__ */ Object.create(null);
class rt {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new pp(e.min(t), e.max(t))];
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
  replace(e, t = ie.empty) {
    let r = t.content.lastChild, o = null;
    for (let a = 0; a < t.openEnd; a++)
      o = r, r = r.lastChild;
    let i = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(i);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? ie.empty : t), a == 0 && va(e, i, (r ? r.isInline : o && o.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let r = e.steps.length, o = this.ranges;
    for (let i = 0; i < o.length; i++) {
      let { $from: s, $to: a } = o[i], l = e.mapping.slice(r), c = l.map(s.pos), u = l.map(a.pos);
      i ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, t), va(e, r, t.isInline ? -1 : 1));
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
    let o = e.parent.inlineContent ? new Dt(e) : Mr(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (o)
      return o;
    for (let i = e.depth - 1; i >= 0; i--) {
      let s = t < 0 ? Mr(e.node(0), e.node(i), e.before(i + 1), e.index(i), t, r) : Mr(e.node(0), e.node(i), e.after(i + 1), e.index(i) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new nn(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Mr(e, e, 0, 0, 1) || new nn(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Mr(e, e, e.content.size, e.childCount, -1) || new nn(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = Pi[t.type];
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
    if (e in Pi)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return Pi[e] = t, t.prototype.jsonID = e, t;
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
    return Dt.between(this.$anchor, this.$head).getBookmark();
  }
}
rt.prototype.visible = !0;
class pp {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let ga = !1;
function ya(n) {
  !ga && !n.parent.inlineContent && (ga = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class Dt extends rt {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    ya(e), ya(t), super(e, t);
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
      return rt.near(r);
    let o = e.resolve(t.map(this.anchor));
    return new Dt(o.parent.inlineContent ? o : r, r);
  }
  replace(e, t = ie.empty) {
    if (super.replace(e, t), t == ie.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof Dt && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Si(this.anchor, this.head);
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
    return new Dt(e.resolve(t.anchor), e.resolve(t.head));
  }
  /**
  Create a text selection from non-resolved positions.
  */
  static create(e, t, r = t) {
    let o = e.resolve(t);
    return new this(o, r == t ? o : e.resolve(r));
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
    let o = e.pos - t.pos;
    if ((!r || o) && (r = o >= 0 ? 1 : -1), !t.parent.inlineContent) {
      let i = rt.findFrom(t, r, !0) || rt.findFrom(t, -r, !0);
      if (i)
        t = i.$head;
      else
        return rt.near(t, r);
    }
    return e.parent.inlineContent || (o == 0 ? e = t : (e = (rt.findFrom(e, -r, !0) || rt.findFrom(e, r, !0)).$anchor, e.pos < t.pos != o < 0 && (e = t))), new Dt(e, t);
  }
}
rt.jsonID("text", Dt);
class Si {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Si(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return Dt.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class Ge extends rt {
  /**
  Create a node selection. Does not verify the validity of its
  argument.
  */
  constructor(e) {
    let t = e.nodeAfter, r = e.node(0).resolve(e.pos + t.nodeSize);
    super(e, r), this.node = t;
  }
  map(e, t) {
    let { deleted: r, pos: o } = t.mapResult(this.anchor), i = e.resolve(o);
    return r ? rt.near(i) : new Ge(i);
  }
  content() {
    return new ie(j.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof Ge && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new ms(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new Ge(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new Ge(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
Ge.prototype.visible = !1;
rt.jsonID("node", Ge);
class ms {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Si(r, r) : new ms(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && Ge.isSelectable(r) ? new Ge(t) : rt.near(t);
  }
}
class nn extends rt {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = ie.empty) {
    if (t == ie.empty) {
      e.delete(0, e.doc.content.size);
      let r = rt.atStart(e.doc);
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
    return new nn(e);
  }
  map(e) {
    return new nn(e);
  }
  eq(e) {
    return e instanceof nn;
  }
  getBookmark() {
    return mp;
  }
}
rt.jsonID("all", nn);
const mp = {
  map() {
    return this;
  },
  resolve(n) {
    return new nn(n);
  }
};
function Mr(n, e, t, r, o, i = !1) {
  if (e.inlineContent)
    return Dt.create(n, t);
  for (let s = r - (o > 0 ? 0 : 1); o > 0 ? s < e.childCount : s >= 0; s += o) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!i && Ge.isSelectable(a))
        return Ge.create(n, t - (o < 0 ? a.nodeSize : 0));
    } else {
      let l = Mr(n, a, t + o, o < 0 ? a.childCount : 0, o, i);
      if (l)
        return l;
    }
    t += a.nodeSize * o;
  }
  return null;
}
function va(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let o = n.steps[r];
  if (!(o instanceof dt || o instanceof mt))
    return;
  let i = n.mapping.maps[r], s;
  i.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), n.setSelection(rt.near(n.doc.resolve(s), t));
}
function ba(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Yo {
  constructor(e, t, r) {
    this.name = e, this.init = ba(t.init, r), this.apply = ba(t.apply, r);
  }
}
new Yo("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Yo("selection", {
  init(n, e) {
    return n.selection || rt.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Yo("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Yo("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const tc = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function nc(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const rc = (n, e, t) => {
  let r = nc(n, t);
  if (!r)
    return !1;
  let o = gs(r);
  if (!o) {
    let s = r.blockRange(), a = s && Hr(s);
    return a == null ? !1 : (e && e(n.tr.lift(s, a).scrollIntoView()), !0);
  }
  let i = o.nodeBefore;
  if (fc(n, o, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (zr(i, "end") || Ge.isSelectable(i)))
    for (let s = r.depth; ; s--) {
      let a = ki(n.doc, r.before(s), r.after(s), ie.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(zr(i, "end") ? rt.findFrom(l.doc.resolve(l.mapping.map(o.pos, -1)), -1) : Ge.create(l.doc, o.pos - i.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos - i.nodeSize, o.pos).scrollIntoView()), !0) : !1;
}, gp = (n, e, t) => {
  let r = nc(n, t);
  if (!r)
    return !1;
  let o = gs(r);
  return o ? oc(n, o, e) : !1;
}, yp = (n, e, t) => {
  let r = sc(n, t);
  if (!r)
    return !1;
  let o = ys(r);
  return o ? oc(n, o, e) : !1;
};
function oc(n, e, t) {
  let r = e.nodeBefore, o = r, i = e.pos - 1;
  for (; !o.isTextblock; i--) {
    if (o.type.spec.isolating)
      return !1;
    let u = o.lastChild;
    if (!u)
      return !1;
    o = u;
  }
  let s = e.nodeAfter, a = s, l = e.pos + 1;
  for (; !a.isTextblock; l++) {
    if (a.type.spec.isolating)
      return !1;
    let u = a.firstChild;
    if (!u)
      return !1;
    a = u;
  }
  let c = ki(n.doc, i, l, ie.empty);
  if (!c || c.from != i || c instanceof dt && c.slice.size >= l - i)
    return !1;
  if (t) {
    let u = n.tr.step(c);
    u.setSelection(Dt.create(u.doc, i)), t(u.scrollIntoView());
  }
  return !0;
}
function zr(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const ic = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    i = gs(r);
  }
  let s = i && i.nodeBefore;
  return !s || !Ge.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(Ge.create(n.doc, i.pos - s.nodeSize)).scrollIntoView()), !0);
};
function gs(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function sc(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const ac = (n, e, t) => {
  let r = sc(n, t);
  if (!r)
    return !1;
  let o = ys(r);
  if (!o)
    return !1;
  let i = o.nodeAfter;
  if (fc(n, o, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (zr(i, "start") || Ge.isSelectable(i))) {
    let s = ki(n.doc, r.before(), r.after(), ie.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = n.tr.step(s);
        a.setSelection(zr(i, "start") ? rt.findFrom(a.doc.resolve(a.mapping.map(o.pos)), 1) : Ge.create(a.doc, a.mapping.map(o.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos, o.pos + i.nodeSize).scrollIntoView()), !0) : !1;
}, lc = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    i = ys(r);
  }
  let s = i && i.nodeAfter;
  return !s || !Ge.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(Ge.create(n.doc, i.pos)).scrollIntoView()), !0);
};
function ys(n) {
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
const vp = (n, e) => {
  let t = n.selection, r = t instanceof Ge, o;
  if (r) {
    if (t.node.isTextblock || !ur(n.doc, t.from))
      return !1;
    o = t.from;
  } else if (o = wi(n.doc, t.from, -1), o == null)
    return !1;
  if (e) {
    let i = n.tr.join(o);
    r && i.setSelection(Ge.create(i.doc, o - n.doc.resolve(o).nodeBefore.nodeSize)), e(i.scrollIntoView());
  }
  return !0;
}, bp = (n, e) => {
  let t = n.selection, r;
  if (t instanceof Ge) {
    if (t.node.isTextblock || !ur(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = wi(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, xp = (n, e) => {
  let { $from: t, $to: r } = n.selection, o = t.blockRange(r), i = o && Hr(o);
  return i == null ? !1 : (e && e(n.tr.lift(o, i).scrollIntoView()), !0);
}, cc = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function vs(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const wp = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let o = t.node(-1), i = t.indexAfter(-1), s = vs(o.contentMatchAt(i));
  if (!s || !o.canReplaceWith(i, i, s))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(rt.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, uc = (n, e) => {
  let t = n.selection, { $from: r, $to: o } = t;
  if (t instanceof nn || r.parent.inlineContent || o.parent.inlineContent)
    return !1;
  let i = vs(o.parent.contentMatchAt(o.indexAfter()));
  if (!i || !i.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && o.index() < o.parent.childCount ? r : o).pos, a = n.tr.insert(s, i.createAndFill());
    a.setSelection(Dt.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, dc = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let i = t.before();
    if (wn(n.doc, i))
      return e && e(n.tr.split(i).scrollIntoView()), !0;
  }
  let r = t.blockRange(), o = r && Hr(r);
  return o == null ? !1 : (e && e(n.tr.lift(r, o).scrollIntoView()), !0);
};
function kp(n) {
  return (e, t) => {
    if (e.selection instanceof Ge && e.selection.node.isBlock) {
      let { $from: d } = e.selection;
      return !d.parentOffset || !wn(e.doc, d.pos) ? !1 : (t && t(e.tr.split(d.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof Dt || e.selection instanceof nn) && r.deleteSelection();
    let { $from: o } = r.selection, i = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let d = o.depth; ; d--)
      if (o.node(d).isBlock) {
        c = o.end(d) == o.pos + (o.depth - d), u = o.start(d) == o.pos - (o.depth - d), l = vs(o.node(d - 1).contentMatchAt(o.indexAfter(d - 1))), s.unshift(c && l ? { type: l } : null), a = d;
        break;
      } else {
        if (d == 1)
          return !1;
        s.unshift(null);
      }
    let f = o.pos, h = wn(r.doc, f, s.length, s);
    if (h || (s[0] = l ? { type: l } : null, h = wn(r.doc, f, s.length, s)), !h)
      return !1;
    if (r.split(f, s.length, s), !c && u && o.node(a).type != l) {
      let d = r.mapping.slice(i), p = d.map(o.before(a)), g = r.doc.resolve(p);
      l && o.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(d.map(o.before(a)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Sp = kp(), Mp = (n, e) => {
  let { $from: t, to: r } = n.selection, o, i = t.sharedDepth(r);
  return i == 0 ? !1 : (o = t.before(i), e && e(n.tr.setSelection(Ge.create(n.doc, o))), !0);
};
function Cp(n, e, t) {
  let r = e.nodeBefore, o = e.nodeAfter, i = e.index();
  return !r || !o || !r.type.compatibleContent(o.type) ? !1 : !r.content.size && e.parent.canReplace(i - 1, i) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(i, i + 1) || !(o.isTextblock || ur(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function fc(n, e, t, r) {
  let o = e.nodeBefore, i = e.nodeAfter, s, a, l = o.type.spec.isolating || i.type.spec.isolating;
  if (!l && Cp(n, e, t))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = o.contentMatchAt(o.childCount)).findWrapping(i.type)) && a.matchType(s[0] || i.type).validEnd) {
    if (t) {
      let d = e.pos + i.nodeSize, p = j.empty;
      for (let w = s.length - 1; w >= 0; w--)
        p = j.from(s[w].create(null, p));
      p = j.from(o.copy(p));
      let g = n.tr.step(new mt(e.pos - 1, d, e.pos, d, new ie(p, 1, 0), s.length, !0)), b = g.doc.resolve(d + 2 * s.length);
      b.nodeAfter && b.nodeAfter.type == o.type && ur(g.doc, b.pos) && g.join(b.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let u = i.type.spec.isolating || r > 0 && l ? null : rt.findFrom(e, 1), f = u && u.$from.blockRange(u.$to), h = f && Hr(f);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(f, h).scrollIntoView()), !0;
  if (c && zr(i, "start", !0) && zr(o, "end")) {
    let d = o, p = [];
    for (; p.push(d), !d.isTextblock; )
      d = d.lastChild;
    let g = i, b = 1;
    for (; !g.isTextblock; g = g.firstChild)
      b++;
    if (d.canReplace(d.childCount, d.childCount, g.content)) {
      if (t) {
        let w = j.empty;
        for (let S = p.length - 1; S >= 0; S--)
          w = j.from(p[S].copy(w));
        let x = n.tr.step(new mt(e.pos - p.length, e.pos + i.nodeSize, e.pos + b, e.pos + i.nodeSize - b, new ie(w, p.length, 0), 0, !0));
        t(x.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function hc(n) {
  return function(e, t) {
    let r = e.selection, o = n < 0 ? r.$from : r.$to, i = o.depth;
    for (; o.node(i).isInline; ) {
      if (!i)
        return !1;
      i--;
    }
    return o.node(i).isTextblock ? (t && t(e.tr.setSelection(Dt.create(e.doc, n < 0 ? o.start(i) : o.end(i)))), !0) : !1;
  };
}
const Np = hc(-1), Ep = hc(1);
function Tp(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i), a = s && ql(s, n, e);
    return a ? (r && r(t.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function xa(n, e = null) {
  return function(t, r) {
    let o = !1;
    for (let i = 0; i < t.selection.ranges.length && !o; i++) {
      let { $from: { pos: s }, $to: { pos: a } } = t.selection.ranges[i];
      t.doc.nodesBetween(s, a, (l, c) => {
        if (o)
          return !1;
        if (!(!l.isTextblock || l.hasMarkup(n, e)))
          if (l.type == n)
            o = !0;
          else {
            let u = t.doc.resolve(c), f = u.index();
            o = u.parent.canReplaceWith(f, f + 1, n);
          }
      });
    }
    if (!o)
      return !1;
    if (r) {
      let i = t.tr;
      for (let s = 0; s < t.selection.ranges.length; s++) {
        let { $from: { pos: a }, $to: { pos: l } } = t.selection.ranges[s];
        i.setBlockType(a, l, n, e);
      }
      r(i.scrollIntoView());
    }
    return !0;
  };
}
function bs(...n) {
  return function(e, t, r) {
    for (let o = 0; o < n.length; o++)
      if (n[o](e, t, r))
        return !0;
    return !1;
  };
}
bs(tc, rc, ic);
bs(tc, ac, lc);
bs(cc, uc, dc, Sp);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Rp(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i);
    if (!s)
      return !1;
    let a = r ? t.tr : null;
    return Ap(a, s, n, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function Ap(n, e, t, r = null) {
  let o = !1, i = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    i = new ai(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new ai(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), o = !0;
  }
  let a = ql(i, t, r, e);
  return a ? (n && Ip(n, e, a, o, t), !0) : !1;
}
function Ip(n, e, t, r, o) {
  let i = j.empty;
  for (let u = t.length - 1; u >= 0; u--)
    i = j.from(t[u].type.create(t[u].attrs, i));
  n.step(new mt(e.start - (r ? 2 : 0), e.end, e.start, e.end, new ie(i, 0, 0), t.length, !0));
  let s = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == o && (s = u + 1);
  let a = t.length - s, l = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, f = e.endIndex, h = !0; u < f; u++, h = !1)
    !h && wn(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return n;
}
function Fp(n) {
  return function(e, t) {
    let { $from: r, $to: o } = e.selection, i = r.blockRange(o, (s) => s.childCount > 0 && s.firstChild.type == n);
    return i ? t ? r.node(i.depth - 1).type == n ? Op(e, t, n, i) : Dp(e, t, i) : !0 : !1;
  };
}
function Op(n, e, t, r) {
  let o = n.tr, i = r.end, s = r.$to.end(r.depth);
  i < s && (o.step(new mt(i - 1, s, i, s, new ie(j.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new ai(o.doc.resolve(r.$from.pos), o.doc.resolve(s), r.depth));
  const a = Hr(r);
  if (a == null)
    return !1;
  o.lift(r, a);
  let l = o.doc.resolve(o.mapping.map(i, -1) - 1);
  return ur(o.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && o.join(l.pos), e(o.scrollIntoView()), !0;
}
function Dp(n, e, t) {
  let r = n.tr, o = t.parent;
  for (let d = t.end, p = t.endIndex - 1, g = t.startIndex; p > g; p--)
    d -= o.child(p).nodeSize, r.delete(d - 1, d + 1);
  let i = r.doc.resolve(t.start), s = i.nodeAfter;
  if (r.mapping.map(t.end) != t.start + i.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == o.childCount, c = i.node(-1), u = i.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? j.empty : j.from(o))))
    return !1;
  let f = i.pos, h = f + s.nodeSize;
  return r.step(new mt(f - (a ? 1 : 0), h + (l ? 1 : 0), f + 1, h - 1, new ie((a ? j.empty : j.from(o.copy(j.empty))).append(l ? j.empty : j.from(o.copy(j.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function zp(n) {
  return function(e, t) {
    let { $from: r, $to: o } = e.selection, i = r.blockRange(o, (c) => c.childCount > 0 && c.firstChild.type == n);
    if (!i)
      return !1;
    let s = i.startIndex;
    if (s == 0)
      return !1;
    let a = i.parent, l = a.child(s - 1);
    if (l.type != n)
      return !1;
    if (t) {
      let c = l.lastChild && l.lastChild.type == a.type, u = j.from(c ? n.create() : null), f = new ie(j.from(n.create(null, j.from(a.type.create(null, u)))), c ? 3 : 1, 0), h = i.start, d = i.end;
      t(e.tr.step(new mt(h - (c ? 3 : 1), d, h, d, f, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function pc(n) {
  const { state: e, transaction: t } = n;
  let { selection: r } = t, { doc: o } = t, { storedMarks: i } = t;
  return {
    ...e,
    apply: e.apply.bind(e),
    applyTransaction: e.applyTransaction.bind(e),
    plugins: e.plugins,
    schema: e.schema,
    reconfigure: e.reconfigure.bind(e),
    toJSON: e.toJSON.bind(e),
    get storedMarks() {
      return i;
    },
    get selection() {
      return r;
    },
    get doc() {
      return o;
    },
    get tr() {
      return r = t.selection, o = t.doc, i = t.storedMarks, t;
    }
  };
}
var $p = class mc {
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
    const { rawCommands: e, editor: t, state: r } = this, { view: o } = t, { tr: i } = r, s = this.buildProps(i);
    return Object.fromEntries(Object.entries(e).map(([a, l]) => [a, (...u) => {
      const f = l(...u)(s);
      return !i.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(i), f;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, t = !0) {
    const { rawCommands: r, editor: o, state: i } = this, { view: s } = o, a = [], l = !!e, c = e || i.tr, u = () => (!l && t && !c.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(c), a.every((h) => h === !0)), f = {
      ...Object.fromEntries(Object.entries(r).map(([h, d]) => [h, (...g) => {
        const b = this.buildProps(c, t), w = d(...g)(b);
        return a.push(w), f;
      }])),
      run: u
    };
    return f;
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
    const { rawCommands: t, state: r } = this, o = !1, i = e || r.tr, s = this.buildProps(i, o);
    return {
      ...Object.fromEntries(Object.entries(t).map(([a, l]) => [a, (...c) => l(...c)({
        ...s,
        dispatch: void 0
      })])),
      chain: () => this.createChain(i, o)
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
    const e = mc.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (t, r) => {
      if (r !== "then")
        return r === "chain" ? t.chain : () => !1;
    } });
  }
  buildProps(e, t = !0) {
    const { rawCommands: r, editor: o, state: i } = this, { view: s } = o, a = {
      tr: e,
      editor: o,
      view: s,
      state: pc({
        state: i,
        transaction: e
      }),
      dispatch: t ? () => {
      } : void 0,
      chain: () => this.createChain(e, t),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(r).map(([l, c]) => [l, (...u) => c(...u)(a)]));
      }
    };
    return a;
  }
};
const Lp = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), Pp = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Bp = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: o } = r;
  return t && o.forEach(({ $from: i, $to: s }) => {
    n.doc.nodesBetween(i.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, f = c.resolve(u.map(l)), h = c.resolve(u.map(l + a.nodeSize)), d = f.blockRange(h);
      if (!d) return;
      const p = Hr(d);
      if (a.type.isTextblock) {
        const { defaultType: g } = f.parent.contentMatchAt(f.index());
        e.setNodeMarkup(d.start, g);
      }
      (p || p === 0) && e.lift(d, p);
    });
  }), !0;
}, Kp = (n) => (e) => n(e), Hp = () => ({ state: n, dispatch: e }) => uc(n, e), _p = (n, e) => ({ editor: t, tr: r }) => {
  const { state: o } = t, i = o.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, i.content), r.setSelection(new yt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Wp = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, r = t.$anchor.node();
  if (r.content.size > 0) return !1;
  const o = n.selection.$anchor;
  for (let i = o.depth; i > 0; i -= 1) if (o.node(i).type === r.type) {
    if (e) {
      const s = o.before(i), a = o.after(i);
      n.delete(s, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function Mt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const jp = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const o = Mt(n, t.schema), i = e.selection.$anchor;
  for (let s = i.depth; s > 0; s -= 1) if (i.node(s).type === o) {
    if (r) {
      const a = i.before(s), l = i.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Vp = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: o } = n;
  return t && e.delete(r, o), !0;
}, Yp = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, wa = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Yp(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, qp = (n, e, t) => ({
  from: wa(n, t, "left"),
  to: wa(e, t, "right")
}), Gp = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, o = t.steps.length;
    r.forEach((i) => {
      const s = t.mapping.slice(o), a = t.doc.resolve(s.map(i.$from.pos)), l = t.doc.resolve(s.map(i.$to.pos)), { from: c, to: u } = qp(a, l, n.schema);
      t.deleteRange(c, u);
    }), t.selection.empty || t.setSelection(yt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Jp = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Up = () => ({ state: n, dispatch: e }) => wp(n, e);
function Xp(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function di(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((o) => t.strict ? e[o] === n[o] : Xp(e[o]) ? e[o].test(n[o]) : e[o] === n[o]) : !0;
}
function gc(n, e, t = {}) {
  return n.find((r) => r.type === e && di(Object.fromEntries(Object.keys(t).map((o) => [o, r.attrs[o]])), t));
}
function ka(n, e, t = {}) {
  return !!gc(n, e, t);
}
function yc(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!gc([...r.node.marks], e, t)) return;
  let o = r.index, i = n.start() + r.offset, s = o + 1, a = i + r.node.nodeSize;
  for (; o > 0 && ka([...n.parent.child(o - 1).marks], e, t); )
    o -= 1, i -= n.parent.child(o).nodeSize;
  for (; s < n.parent.childCount && ka([...n.parent.child(s).marks], e, t); )
    a += n.parent.child(s).nodeSize, s += 1;
  return {
    from: i,
    to: a
  };
}
function Kn(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Zp = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const i = Kn(n, r.schema), { doc: s, selection: a } = t, { $from: l, from: c, to: u } = a;
  if (o) {
    const f = yc(l, i, e);
    if (f && f.from <= c && f.to >= u) {
      const h = yt.create(s, f.from, f.to);
      t.setSelection(h);
    }
  }
  return !0;
}, Qp = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function vc(n) {
  return n instanceof yt;
}
function Xn(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function em(n, e = null) {
  if (!e) return null;
  const t = Er.atStart(n), r = Er.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const o = t.from, i = r.to;
  return e === "all" ? yt.create(n, Xn(0, o, i), Xn(n.content.size, o, i)) : yt.create(n, Xn(e, o, i), Xn(e, o, i));
}
function Sa() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function fi() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function tm() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const nm = (n = null, e = {}) => ({ editor: t, view: r, tr: o, dispatch: i }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (fi() || Sa()) && r.dom.focus(), tm() && !fi() && !Sa() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (i && n === null && !vc(t.state.selection))
    return s(), !0;
  const a = em(o.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return i && (l || o.setSelection(a), l && o.storedMarks && o.setStoredMarks(o.storedMarks), s()), !0;
}, rm = (n, e) => (t) => n.every((r, o) => e(r, {
  ...t,
  index: o
})), om = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), bc = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && bc(r);
  }
  return n;
};
function qo(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return bc(t);
}
function xc(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function $r(n, e, t) {
  if (xc(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const o = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return j.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const i = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && i.check(), i;
  } catch (i) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: i });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", i), $r("", e, t);
  }
  if (o) {
    if (t.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new Bh({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: {
          content: "inline*",
          group: "block",
          parseDOM: [{
            tag: "*",
            getAttrs: (c) => (s = !0, a = typeof c == "string" ? c : c.outerHTML, null)
          }]
        } })
      });
      if (t.slice ? Ir.fromSchema(l).parseSlice(qo(n), t.parseOptions) : Ir.fromSchema(l).parse(qo(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const i = Ir.fromSchema(e);
    return t.slice ? i.parseSlice(qo(n), t.parseOptions).content : i.parse(qo(n), t.parseOptions);
  }
  return $r("", e, t);
}
function wc(n) {
  return !("type" in n);
}
function kc(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const o = n.steps[r];
  if (!(o instanceof dt || o instanceof mt)) return;
  const i = n.mapping.maps[r];
  let s = 0;
  i.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), n.setSelection(Er.near(n.doc.resolve(s), t));
}
const im = (n, e, t) => ({ tr: r, dispatch: o, editor: i }) => {
  if (o) {
    t = {
      parseOptions: i.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let a;
    const l = (b) => {
      i.emit("contentError", {
        editor: i,
        error: b,
        disableCollaboration: () => {
          "collaboration" in i.storage && typeof i.storage.collaboration == "object" && i.storage.collaboration && (i.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !i.options.enableContentCheck && i.options.emitContentError) try {
      $r(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (b) {
      l(b);
    }
    try {
      var s;
      a = $r(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : i.options.enableContentCheck
      });
    } catch (b) {
      return l(b), !1;
    }
    let { from: u, to: f } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, h = !0, d = !0;
    const p = wc(a) ? a.content : [a];
    if (p.forEach((b) => {
      b.check(), h = h ? b.isText && b.marks.length === 0 : !1, d = d ? b.isBlock : !1;
    }), u === f && d) {
      const { parent: b } = r.doc.resolve(u);
      b.isTextblock && !b.type.spec.code && !b.childCount && (u -= 1, f += 1);
    }
    let g;
    if (h)
      Array.isArray(e) ? g = e.map((b) => b.text || "").join("") : xc(e) ? g = p.map((b) => {
        var w;
        return (w = b.text) !== null && w !== void 0 ? w : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, f);
    else {
      g = j.from(p);
      const b = r.doc.resolve(u), w = b.node(), x = b.parentOffset === 0, S = w.isText || w.isTextblock, N = w.content.size > 0;
      x && S && N && d && (u = Math.max(0, u - 1)), r.replaceWith(u, f, p);
    }
    t.updateSelection && kc(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function Sc(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const sm = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: o, attrs: i, content: s, updateSelection: a = !0 } = n;
  let l;
  typeof o == "number" ? l = e.doc.resolve(o) : o ? l = o : l = e.selection.$from;
  const c = Sc(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), f = i ? Object.fromEntries(Object.entries(i).filter(([d]) => u.includes(d))) : {};
  let h;
  if (s) {
    const d = $r(s, r.schema);
    h = c.createAndFill(f, d);
  } else h = c.createAndFill(f);
  return h ? (t && (e.insert(l.pos, h), a && kc(e, e.steps.length - 1, -1)), !0) : !1;
}, am = () => ({ state: n, dispatch: e }) => vp(n, e), lm = () => ({ state: n, dispatch: e }) => bp(n, e), cm = () => ({ state: n, dispatch: e }) => rc(n, e), um = () => ({ state: n, dispatch: e }) => ac(n, e), dm = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = wi(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, fm = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = wi(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, hm = () => ({ state: n, dispatch: e }) => gp(n, e), pm = () => ({ state: n, dispatch: e }) => yp(n, e);
function Mc() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function mm(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, o, i, s;
  for (let a = 0; a < e.length - 1; a += 1) {
    const l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) s = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) o = !0;
    else if (/^s(hift)?$/i.test(l)) i = !0;
    else if (/^mod$/i.test(l))
      fi() || Mc() ? s = !0 : o = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (t = `Alt-${t}`), o && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), i && (t = `Shift-${t}`), t;
}
const gm = (n) => ({ editor: e, view: t, tr: r, dispatch: o }) => {
  const i = mm(n).split(/-(?!$)/), s = i.find((c) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(c)), a = new KeyboardEvent("keydown", {
    key: s === "Space" ? " " : s,
    altKey: i.includes("Alt"),
    ctrlKey: i.includes("Ctrl"),
    metaKey: i.includes("Meta"),
    shiftKey: i.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), l = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (c) => c(t, a));
  });
  return l == null || l.steps.forEach((c) => {
    const u = c.map(r.mapping);
    u && o && r.maybeStep(u);
  }), !0;
};
function xs(n, e, t = {}) {
  const { from: r, to: o, empty: i } = n.selection, s = e ? Mt(e, n.schema) : null, a = [];
  n.doc.nodesBetween(r, o, (u, f) => {
    if (u.isText) return;
    const h = Math.max(r, f), d = Math.min(o, f + u.nodeSize);
    a.push({
      node: u,
      from: h,
      to: d
    });
  });
  const l = o - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => di(u.node.attrs, t, { strict: !1 }));
  return i ? !!c.length : c.reduce((u, f) => u + f.to - f.from, 0) >= l;
}
const ym = (n, e = {}) => ({ state: t, dispatch: r }) => xs(t, Mt(n, t.schema), e) ? xp(t, r) : !1, vm = () => ({ state: n, dispatch: e }) => dc(n, e), bm = (n) => ({ state: e, dispatch: t }) => {
  const r = Mt(n, e.schema);
  return Fp(r)(e, t);
}, xm = () => ({ state: n, dispatch: e }) => cc(n, e);
function Cc(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Ma(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, o) => (t.includes(o) || (r[o] = n[o]), r), {});
}
const wm = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = Cc(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = Mt(n, r.schema)), a === "mark" && (s = Kn(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, f) => {
      i && i === u.type && (l = !0, o && t.setNodeMarkup(f, void 0, Ma(u.attrs, e))), s && u.marks.length && u.marks.forEach((h) => {
        s === h.type && (l = !0, o && t.addMark(f, f + u.nodeSize, s.create(Ma(h.attrs, e))));
      });
    });
  }), l;
}, km = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Sm = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Ju(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Mm = () => ({ state: n, dispatch: e }) => ic(n, e), Cm = () => ({ state: n, dispatch: e }) => lc(n, e), Nm = () => ({ state: n, dispatch: e }) => Mp(n, e), Em = () => ({ state: n, dispatch: e }) => Ep(n, e), Tm = () => ({ state: n, dispatch: e }) => Np(n, e);
function Rm(n, e, t = {}, r = {}) {
  return $r(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Am = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: o, tr: i, dispatch: s, commands: a }) => {
  const { doc: l } = i;
  if (r.preserveWhitespace !== "full") {
    const c = Rm(n, o.schema, r, { errorOnInvalidContent: e ?? o.options.enableContentCheck });
    if (s) {
      const u = wc(c) ? c.content : [c];
      i.replaceWith(0, l.content.size, u).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return s && i.setMeta("preventUpdate", !t), a.insertContentAt({
    from: 0,
    to: l.content.size
  }, n, {
    parseOptions: r,
    errorOnInvalidContent: e ?? o.options.enableContentCheck
  });
};
function Im(n, e) {
  const t = Kn(e, n.schema), { from: r, to: o, empty: i } = n.selection, s = [];
  i ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, o, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function Fm(n, e) {
  const t = new hp(n);
  return e.forEach((r) => {
    r.steps.forEach((o) => {
      t.step(o);
    });
  }), t;
}
function Om(n, e) {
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
function ws(n) {
  return (e) => Om(e.$from, n);
}
function po(n, e, t) {
  return n.config[e] === void 0 && n.parent ? po(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? po(n.parent, e, t) : null
  }) : n.config[e];
}
function Dm(n) {
  return typeof n == "function";
}
function Zi(n, e = void 0, ...t) {
  return Dm(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Nc(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function zm(n, e, t) {
  const { from: r, to: o } = e, { blockSeparator: i = `

`, textSerializers: s = {} } = t || {};
  let a = "";
  return n.nodesBetween(r, o, (l, c, u, f) => {
    l.isBlock && c > r && (a += i);
    const h = s == null ? void 0 : s[l.type.name];
    if (h)
      return u && (a += h({
        node: l,
        pos: c,
        parent: u,
        index: f,
        range: e
      })), !1;
    if (l.isText) {
      var d;
      a += l == null || (d = l.text) === null || d === void 0 ? void 0 : d.slice(Math.max(r, c) - c, o - c);
    }
  }), a;
}
function $m(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Lm(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const o = e(r);
    return Object.prototype.hasOwnProperty.call(t, o) ? !1 : t[o] = !0;
  });
}
function Pm(n) {
  const e = Lm(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((o, i) => i !== r).some((o) => t.oldRange.from >= o.oldRange.from && t.oldRange.to <= o.oldRange.to && t.newRange.from >= o.newRange.from && t.newRange.to <= o.newRange.to));
}
function Bm(n) {
  const { mapping: e, steps: t } = n, r = [];
  return e.maps.forEach((o, i) => {
    const s = [];
    if (o.ranges.length)
      o.forEach((a, l) => {
        s.push({
          from: a,
          to: l
        });
      });
    else {
      const { from: a, to: l } = t[i];
      if (a === void 0 || l === void 0) return;
      s.push({
        from: a,
        to: l
      });
    }
    s.forEach(({ from: a, to: l }) => {
      const c = e.slice(i).map(a, -1), u = e.slice(i).map(l), f = e.invert().map(c, -1), h = e.invert().map(u);
      r.push({
        oldRange: {
          from: f,
          to: h
        },
        newRange: {
          from: c,
          to: u
        }
      });
    });
  }), Pm(r);
}
function Qo(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const o = n.find((i) => i.type === e && i.name === r);
    return o ? o.attribute.keepOnSplit : !1;
  }));
}
function Km(n, e, t = {}) {
  const { empty: r, ranges: o } = n.selection, i = e ? Kn(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => i ? i.name === u.type.name : !0).find((u) => di(u.attrs, t, { strict: !1 }));
  let s = 0;
  const a = [];
  if (o.forEach(({ $from: u, $to: f }) => {
    const h = u.pos, d = f.pos;
    n.doc.nodesBetween(h, d, (p, g) => {
      if (i && p.inlineContent && !p.type.allowsMarkType(i)) return !1;
      if (!p.isText && !p.marks.length) return;
      const b = Math.max(h, g), w = Math.min(d, g + p.nodeSize), x = w - b;
      s += x, a.push(...p.marks.map((S) => ({
        mark: S,
        from: b,
        to: w
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => i ? i.name === u.mark.type.name : !0).filter((u) => di(u.mark.attrs, t, { strict: !1 })).reduce((u, f) => u + f.to - f.from, 0), c = a.filter((u) => i ? u.mark.type !== i && u.mark.type.excludes(i) : !0).reduce((u, f) => u + f.to - f.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function Bi(n, e) {
  const { nodeExtensions: t } = Nc(e), r = t.find((i) => i.name === n);
  if (!r) return !1;
  const o = Zi(po(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof o != "string" ? !1 : o.split(" ").includes("list");
}
function Ec(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
    let o = !0;
    return n.content.forEach((i) => {
      o !== !1 && (Ec(i, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (o = !1));
    }), o;
  }
  return !1;
}
function Hm(n, e, t) {
  const { selection: r } = e;
  let o = null;
  if (vc(r) && (o = r.$cursor), o) {
    var i;
    const a = (i = n.storedMarks) !== null && i !== void 0 ? i : o.marks();
    return o.parent.type.allowsMarkType(t) && (!!t.isInSet(a) || !a.some((l) => l.type.excludes(t)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: a, $to: l }) => {
    let c = a.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(a.pos, l.pos, (u, f, h) => {
      if (c) return !1;
      if (u.isInline) {
        const d = !h || h.type.allowsMarkType(t), p = !!t.isInSet(u.marks) || !u.marks.some((g) => g.type.excludes(t));
        c = d && p;
      }
      return !c;
    }), c;
  });
}
const _m = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = t, { empty: s, ranges: a } = i, l = Kn(n, r.schema);
  if (o)
    if (s) {
      const c = Im(r, l);
      t.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const u = c.$from.pos, f = c.$to.pos;
      r.doc.nodesBetween(u, f, (h, d) => {
        const p = Math.max(d, u), g = Math.min(d + h.nodeSize, f);
        h.marks.find((b) => b.type === l) ? h.marks.forEach((b) => {
          l === b.type && t.addMark(p, g, l.create({
            ...b.attrs,
            ...e
          }));
        }) : t.addMark(p, g, l.create(e));
      });
    });
  return Hm(r, t, l);
}, Wm = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), jm = (n, e = {}) => ({ state: t, dispatch: r, chain: o }) => {
  const i = Mt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), i.isTextblock ? o().command(({ commands: a }) => xa(i, {
    ...s,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => xa(i, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Vm = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, o = Xn(n, 0, r.content.size), i = Rt.create(r, o);
    e.setSelection(i);
  }
  return !0;
}, Ym = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = i.from, a = i.to), o && t.doc.nodesBetween(s, a, (l, c) => {
    l.isText || t.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, qm = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: o, to: i } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = yt.atStart(r).from, a = yt.atEnd(r).to, l = Xn(o, s, a), c = Xn(i, s, a), u = yt.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, Gm = (n) => ({ state: e, dispatch: t }) => {
  const r = Mt(n, e.schema);
  return zp(r)(e, t);
};
function Ca(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((o) => e == null ? void 0 : e.includes(o.type.name));
    n.tr.ensureMarks(r);
  }
}
const Jm = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: o }) => {
  const { selection: i, doc: s } = e, { $from: a, $to: l } = i, c = o.extensionManager.attributes, u = Qo(c, a.node().type.name, a.node().attrs);
  if (i instanceof Rt && i.node.isBlock)
    return !a.parentOffset || !wn(s, a.pos) ? !1 : (r && (n && Ca(t, o.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const f = l.parentOffset === l.parent.content.size, h = a.depth === 0 ? void 0 : Sc(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let d = f && h ? [{
    type: h,
    attrs: u
  }] : void 0, p = wn(e.doc, e.mapping.map(a.pos), 1, d);
  if (!d && !p && wn(e.doc, e.mapping.map(a.pos), 1, h ? [{ type: h }] : void 0) && (p = !0, d = h ? [{
    type: h,
    attrs: u
  }] : void 0), r) {
    if (p && (i instanceof yt && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, d), h && !f && !a.parentOffset && a.parent.type !== h)) {
      const g = e.mapping.map(a.before()), b = e.doc.resolve(g);
      a.node(-1).canReplaceWith(b.index(), b.index() + 1, h) && e.setNodeMarkup(e.mapping.map(a.before()), h);
    }
    n && Ca(t, o.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return p;
}, Um = (n, e = {}) => ({ tr: t, state: r, dispatch: o, editor: i }) => {
  const s = Mt(n, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const f = i.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (o) {
      var h;
      let w = j.empty;
      const x = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let A = a.depth - x; A >= a.depth - 3; A -= 1) w = j.from(a.node(A).copy(w));
      const S = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, N = {
        ...Qo(f, a.node().type.name, a.node().attrs),
        ...e
      }, k = ((h = s.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(N)) || void 0;
      w = w.append(j.from(s.createAndFill(null, k) || void 0));
      const v = a.before(a.depth - (x - 1));
      t.replace(v, a.after(-S), new ie(w, 4 - x, 0));
      let T = -1;
      t.doc.nodesBetween(v, t.doc.content.size, (A, C) => {
        if (T > -1) return !1;
        A.isTextblock && A.content.size === 0 && (T = C + 1);
      }), T > -1 && t.setSelection(yt.near(t.doc.resolve(T))), t.scrollIntoView();
    }
    return !0;
  }
  const d = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, p = {
    ...Qo(f, u.type.name, u.attrs),
    ...e
  }, g = {
    ...Qo(f, a.node().type.name, a.node().attrs),
    ...e
  };
  t.delete(a.pos, l.pos);
  const b = d ? [{
    type: s,
    attrs: p
  }, {
    type: d,
    attrs: g
  }] : [{
    type: s,
    attrs: p
  }];
  if (!wn(t.doc, a.pos, 2)) return !1;
  if (o) {
    const { selection: w, storedMarks: x } = r, { splittableMarks: S } = i.extensionManager, N = x || w.$to.parentOffset && w.$from.marks();
    if (t.split(a.pos, 2, b).scrollIntoView(), !N || !o) return !0;
    const k = N.filter((v) => S.includes(v.type.name));
    t.ensureMarks(k);
  }
  return !0;
};
function Na(n) {
  return !n || n === "1" ? null : n;
}
function Tc(n, e) {
  return Na(n) === Na(e);
}
const Ki = (n, e) => {
  const t = ws((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && ur(n.doc, t.pos)) || !Tc(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(t.pos), !0;
}, Hi = (n, e) => {
  const t = ws((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && ur(n.doc, r)) || !Tc(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(r), !0;
};
function Xm(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), o = e.resolve(t.nodeSize - 1);
  return yt.between(r, o);
}
const Zm = (n, e, t, r = {}) => ({ editor: o, tr: i, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: f, splittableMarks: h } = o.extensionManager, d = Mt(n, s.schema), p = Mt(e, s.schema), { selection: g, storedMarks: b } = s, { $from: w, $to: x } = g, S = w.blockRange(x), N = b || g.$to.parentOffset && g.$from.marks();
  if (!S) return !1;
  const k = ws((B) => Bi(B.type.name, f))(g), v = g.from === 0 && g.to === s.doc.content.size, T = s.doc.content.content, A = T.length === 1 ? T[0] : null, C = v && A && Bi(A.type.name, f) ? {
    node: A,
    pos: 0
  } : null, H = k ?? C, $ = !!k && S.depth >= 1 && S.depth - k.depth <= 1, Q = !!C;
  if (($ || Q) && H) {
    if (H.node.type === d)
      return v && Q ? l().command(({ tr: B, dispatch: E }) => {
        const P = Xm(B);
        return P ? (B.setSelection(P), E && E(B), !0) : !1;
      }).liftListItem(p).run() : c.liftListItem(p);
    if (Bi(H.node.type.name, f) && d.validContent(H.node.content)) return l().command(() => (i.setNodeMarkup(H.pos, d), !0)).command(() => Ki(i, d)).command(() => Hi(i, d)).run();
  }
  return !t || !N || !a ? l().command(() => u().wrapInList(d, r) ? !0 : c.clearNodes()).wrapInList(d, r).command(() => Ki(i, d)).command(() => Hi(i, d)).run() : l().command(() => {
    const B = u().wrapInList(d, r), E = N.filter((P) => h.includes(P.type.name));
    return i.ensureMarks(E), B ? !0 : c.clearNodes();
  }).wrapInList(d, r).command(() => Ki(i, d)).command(() => Hi(i, d)).run();
}, Qm = (n, e = {}, t = {}) => ({ state: r, commands: o }) => {
  const { extendEmptyMarkRange: i = !1 } = t, s = Kn(n, r.schema);
  return Km(r, s, e) ? o.unsetMark(s, { extendEmptyMarkRange: i }) : o.setMark(s, e);
}, eg = (n, e, t = {}) => ({ state: r, commands: o }) => {
  const i = Mt(n, r.schema), s = Mt(e, r.schema), a = xs(r, i, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? o.setNode(s, l) : o.setNode(i, {
    ...l,
    ...t
  });
}, tg = (n, e = {}) => ({ state: t, commands: r }) => {
  const o = Mt(n, t.schema);
  return xs(t, o, e) ? r.lift(o) : r.wrapIn(o, e);
}, ng = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const o = t[r];
    let i;
    if (o.spec.isInputRules && (i = o.getState(n))) {
      if (e) {
        const s = n.tr, a = i.transform;
        for (let l = a.steps.length - 1; l >= 0; l -= 1) s.step(a.steps[l].invert(a.docs[l]));
        if (i.text) {
          const l = s.doc.resolve(i.from).marks();
          s.replaceWith(i.from, i.to, n.schema.text(i.text, l));
        } else s.delete(i.from, i.to);
      }
      return !0;
    }
  }
  return !1;
}, rg = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { ignoreClearable: o = !1 } = n, { selection: i } = e, { empty: s, ranges: a } = i;
  if (s) return !0;
  const { nonClearableMarks: l } = r.extensionManager;
  if (t) {
    const c = Object.values(r.schema.marks).filter((u) => o || !l.includes(u.name));
    a.forEach((u) => {
      for (const f of c) e.removeMark(u.$from.pos, u.$to.pos, f);
    });
  }
  return !0;
}, og = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { extendEmptyMarkRange: i = !1 } = e, { selection: s } = t, a = Kn(n, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!o) return !0;
  if (c && i) {
    var f;
    let { from: h, to: d } = s;
    const p = yc(l, a, (f = l.marks().find((g) => g.type === a)) === null || f === void 0 ? void 0 : f.attrs);
    p && (h = p.from, d = p.to), t.removeMark(h, d, a);
  } else u.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, ig = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: o } = t;
  let i, s;
  return typeof n == "number" ? (i = n, s = n) : n && "from" in n && "to" in n ? (i = n.from, s = n.to) : (i = o.from, s = o.to), r && e.doc.nodesBetween(i, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, sg = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = Cc(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = Mt(n, r.schema)), a === "mark" && (s = Kn(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    const u = c.$from.pos, f = c.$to.pos;
    let h, d, p, g;
    t.selection.empty ? r.doc.nodesBetween(u, f, (b, w) => {
      i && i === b.type && (l = !0, p = Math.max(w, u), g = Math.min(w + b.nodeSize, f), h = w, d = b);
    }) : r.doc.nodesBetween(u, f, (b, w) => {
      w < u && i && i === b.type && (l = !0, p = Math.max(w, u), g = Math.min(w + b.nodeSize, f), h = w, d = b), w >= u && w <= f && (i && i === b.type && (l = !0, o && t.setNodeMarkup(w, void 0, {
        ...b.attrs,
        ...e
      })), s && b.marks.length && b.marks.forEach((x) => {
        if (s === x.type && (l = !0, o)) {
          const S = Math.max(w, u), N = Math.min(w + b.nodeSize, f);
          t.addMark(S, N, s.create({
            ...x.attrs,
            ...e
          }));
        }
      }));
    }), d && (h !== void 0 && o && t.setNodeMarkup(h, void 0, {
      ...d.attrs,
      ...e
    }), s && d.marks.length && d.marks.forEach((b) => {
      s === b.type && o && t.addMark(p, g, s.create({
        ...b.attrs,
        ...e
      }));
    }));
  }), l;
}, ag = new Ht("__tiptap_decorations__"), lg = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(ag, {
  type: "force",
  name: n
}), !0), cg = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = Mt(n, t.schema);
  return Tp(o, e)(t, r);
}, ug = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = Mt(n, t.schema);
  return Rp(o, e)(t, r);
};
var dg = /* @__PURE__ */ kh({
  blur: () => Lp,
  clearContent: () => Pp,
  clearNodes: () => Bp,
  command: () => Kp,
  createParagraphNear: () => Hp,
  cut: () => _p,
  deleteCurrentNode: () => Wp,
  deleteNode: () => jp,
  deleteRange: () => Vp,
  deleteSelection: () => Gp,
  enter: () => Jp,
  exitCode: () => Up,
  extendMarkRange: () => Zp,
  first: () => Qp,
  focus: () => nm,
  forEach: () => rm,
  insertContent: () => om,
  insertContentAt: () => im,
  insertDefaultBlock: () => sm,
  joinBackward: () => cm,
  joinDown: () => lm,
  joinForward: () => um,
  joinItemBackward: () => dm,
  joinItemForward: () => fm,
  joinTextblockBackward: () => hm,
  joinTextblockForward: () => pm,
  joinUp: () => am,
  keyboardShortcut: () => gm,
  lift: () => ym,
  liftEmptyBlock: () => vm,
  liftListItem: () => bm,
  newlineInCode: () => xm,
  resetAttributes: () => wm,
  scrollIntoView: () => km,
  selectAll: () => Sm,
  selectNodeBackward: () => Mm,
  selectNodeForward: () => Cm,
  selectParentNode: () => Nm,
  selectTextblockEnd: () => Em,
  selectTextblockStart: () => Tm,
  setContent: () => Am,
  setMark: () => _m,
  setMeta: () => Wm,
  setNode: () => jm,
  setNodeSelection: () => Vm,
  setTextDirection: () => Ym,
  setTextSelection: () => qm,
  sinkListItem: () => Gm,
  splitBlock: () => Jm,
  splitListItem: () => Um,
  toggleList: () => Zm,
  toggleMark: () => Qm,
  toggleNode: () => eg,
  toggleWrap: () => tg,
  undoInputRule: () => ng,
  unsetAllMarks: () => rg,
  unsetMark: () => og,
  unsetTextDirection: () => ig,
  updateAttributes: () => sg,
  updateDecorations: () => lg,
  wrapIn: () => cg,
  wrapInList: () => ug
});
typeof process < "u" && process.env.NODE_ENV;
function fg(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Go(n) {
  return fg(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Rc(n, e) {
  const t = { ...n };
  return Go(n) && Go(e) && Object.keys(e).forEach((r) => {
    Go(e[r]) && Go(n[r]) ? t[r] = Rc(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Ac = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Zi(po(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Zi(po(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Rc(this.options, n)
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
}, hg = class Ic extends Ac {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Ic(t);
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: r } = e.state, o = e.state.selection.$from;
    if (o.pos === o.end()) {
      const i = o.marks();
      if (!i.find((a) => (a == null ? void 0 : a.type.name) === t.name)) return !1;
      const s = i.find((a) => (a == null ? void 0 : a.type.name) === t.name);
      return s && r.removeStoredMark(s), r.insertText(" ", o.pos), e.view.dispatch(r), !0;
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
}, _t = class Fc extends Ac {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Fc(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
_t.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new pn({
      key: new Ht("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: o } = e, i = $m(t), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: i
        };
        return [...o.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => zm(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
_t.create({
  name: "commands",
  addCommands() {
    return { ...dg };
  }
});
_t.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const o = () => {
      var i, s, a;
      if ((i = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, n)) !== null && i !== void 0 ? i : n.getMeta("y-sync$")) return;
      const l = Fm(n.before, [n, ...e]);
      Bm(l).forEach((u) => {
        l.mapping.mapResult(u.oldRange.from).deletedAfter && l.mapping.mapResult(u.oldRange.to).deletedBefore && l.before.nodesBetween(u.oldRange.from, u.oldRange.to, (f, h) => {
          const d = h + f.nodeSize - 2, p = u.oldRange.from <= h && d <= u.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: f,
            from: h,
            to: d,
            newFrom: l.mapping.map(h),
            newTo: l.mapping.map(d),
            deletedRange: u.oldRange,
            newRange: u.newRange,
            partial: !p,
            editor: this.editor,
            transaction: n,
            combinedTransform: l
          });
        });
      });
      const c = l.mapping;
      l.steps.forEach((u, f) => {
        if (u instanceof tn) {
          var h, d;
          const p = c.slice(f).map(u.from, -1), g = c.slice(f).map(u.to), b = c.invert().map(p, -1), w = c.invert().map(g), x = p > 0 ? (h = l.doc.nodeAt(p - 1)) === null || h === void 0 ? void 0 : h.marks.some((N) => N.eq(u.mark)) : !1, S = (d = l.doc.nodeAt(g)) === null || d === void 0 ? void 0 : d.marks.some((N) => N.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: b,
              to: w
            },
            newRange: {
              from: p,
              to: g
            },
            partial: !!(S || x),
            editor: this.editor,
            transaction: n,
            combinedTransform: l
          });
        }
      });
    };
    !((t = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && t !== void 0) || t ? setTimeout(o, 0) : o();
  }
});
_t.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new pn({
      key: new Ht("tiptapDrop"),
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
_t.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new pn({
      key: new Ht("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const pg = new Ht("focusEvents");
_t.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new pn({
      key: pg,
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
_t.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: f } = l, { pos: h, parent: d } = f, p = f.parent.isTextblock && h > 0 ? a.doc.resolve(h - 1) : f, g = p.parent.type.spec.isolating, b = f.pos - f.parentOffset, w = g && p.parent.childCount === 1 ? b === f.pos : Er.atStart(c).from === h;
        return !u || !d.type.isTextblock || d.textContent.length || !w || w && f.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    }, o = { ...r }, i = {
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
    return fi() || Mc() ? i : o;
  },
  addProseMirrorPlugins() {
    return [new pn({
      key: new Ht("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((d) => d.getMeta("composition"))) return;
        const r = n.some((d) => d.docChanged) && !e.doc.eq(t.doc), o = n.some((d) => d.getMeta("preventClearDocument"));
        if (!r || o) return;
        const { empty: i, from: s, to: a } = e.selection, l = Er.atStart(e.doc).from, c = Er.atEnd(e.doc).to;
        if (i || !(s === l && a === c) || !Ec(t.doc)) return;
        const u = t.tr, f = pc({
          state: t,
          transaction: u
        }), { commands: h } = new $p({
          editor: this.editor,
          state: f
        });
        if (h.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
_t.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new pn({
      key: new Ht("tiptapPaste"),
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
_t.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new pn({
      key: new Ht("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
_t.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = Nc(this.extensions);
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
    return [new pn({
      key: new Ht("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const mg = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), gg = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), yg = /^(https?:\/\/|mailto:)/i;
function vg(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const o = t.slice(0, r).trim().toLowerCase(), i = t.slice(r + 1).trim();
    gg.has(o) && i && e.push(`${o}: ${i}`);
  }
  return e.join("; ");
}
function Qi(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(Qi(l));
    return a;
  };
  if (!mg.has(t)) return r();
  if (t === "a") {
    const a = e.getAttribute("href") || "";
    if (!yg.test(a)) return r();
  }
  const o = document.createElement(t), i = e.getAttribute("style"), s = vg(i || "");
  if (s && o.setAttribute("style", s), t === "span") {
    const a = e.getAttribute("data-text-style");
    a && o.setAttribute("data-text-style", a);
  }
  if (t === "a") {
    o.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && o.setAttribute("target", a), l && o.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) o.appendChild(Qi(a));
  return o;
}
function Oc(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function bg(n) {
  const e = Oc(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(Qi(s));
  const o = document.createElement("div");
  return o.appendChild(r), o.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Nv(n) {
  const e = Oc(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Ev(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function xg(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Ea(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const wg = { text: "#52525b" }, kg = ({ node: n, selected: e, extension: t, editor: r, view: o, getPos: i }) => {
  var h;
  const s = n.attrs.field ?? "", a = t.options, l = ((h = a.resolve) == null ? void 0 : h.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? wg, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, f = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ m(
    Yu,
    {
      as: "span",
      "data-type": "token",
      className: `rt-token inline-block ${e ? "rt-token-selected" : ""}`,
      style: {
        background: c.text,
        color: "#fff",
        borderRadius: 10,
        padding: "0 var(--ui-editor-token-pad-x, 6px)",
        margin: "0 2px",
        fontWeight: 600,
        whiteSpace: "nowrap",
        fontSize: "inherit",
        lineHeight: "inherit"
      },
      onMouseDown: (d) => {
        var S, N;
        if (d.button !== 0 || !r.isEditable) return;
        d.preventDefault(), r.isFocused || r.commands.focus();
        const p = typeof i == "function" ? i() : null;
        if (p == null) return;
        const g = d.currentTarget.getBoundingClientRect();
        if (o.state.selection instanceof Rt && o.state.selection.from === p) {
          const k = r.commands.activateTokenPart;
          if (k != null && k(p)) {
            (S = a.onTokenClick) == null || S.call(a, s, g, p);
            return;
          }
        }
        const w = o.state.doc.resolve(p), x = w.nodeAfter;
        x && Rt.isSelectable(x) && o.dispatch(o.state.tr.setSelection(new Rt(w))), (N = a.onTokenClick) == null || N.call(a, s, g, p);
      },
      children: f ? /* @__PURE__ */ m("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, Sg = ad.extend({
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
    return Vu(kg);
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
    return ["span", ju({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
});
function ot(n) {
  var e;
  return !!n && ((e = n.type) == null ? void 0 : e.name) === "token";
}
function mo(n) {
  var e;
  return ot(n) ? String(((e = n.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function Mg(n, e) {
  const t = n.resolve(e);
  if (!ot(t.nodeAfter)) return null;
  const r = t.parent;
  let o = t.parentOffset, i = 0;
  for (; i < r.childCount && o !== 0; ) {
    const a = r.child(i);
    if (o < a.nodeSize) return null;
    o -= a.nodeSize, i++;
  }
  if (o !== 0) return null;
  const s = r.maybeChild(i);
  return ot(s) ? { parent: r, index: i, node: s } : null;
}
function ar(n, e, t) {
  return ot(n) && ot(e) && t(mo(n), mo(e));
}
function xn(n, e, t) {
  const r = Mg(n, e);
  if (!r) return null;
  const { parent: o, index: i } = r;
  let s = i, a = i;
  for (; s > 0; ) {
    const d = o.maybeChild(s - 1), p = o.maybeChild(s);
    if (!ar(d, p, t)) break;
    s--;
  }
  for (; a + 1 < o.childCount; ) {
    const d = o.maybeChild(a), p = o.maybeChild(a + 1);
    if (!ar(d, p, t)) break;
    a++;
  }
  let l = e;
  for (let d = i - 1; d >= s; d--) l -= o.child(d).nodeSize;
  let c = e + o.child(i).nodeSize;
  for (let d = i + 1; d <= a; d++) c += o.child(d).nodeSize;
  const u = [], f = [];
  let h = l;
  for (let d = s; d <= a; d++)
    u.push(h), f.push(mo(o.child(d))), h += o.child(d).nodeSize;
  return { start: l, end: c, positions: u, keys: f };
}
function Cr(n, e, t) {
  const r = n.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : ar(r.nodeBefore, r.nodeAfter, t);
}
function Nr(n, e, t) {
  const r = n.resolve(e), o = r.nodeBefore, i = r.nodeAfter;
  return ar(o, i, t) ? xn(n, e - o.nodeSize, t) : ot(i) ? xn(n, e, t) : ot(o) ? xn(n, e - o.nodeSize, t) : null;
}
function es(n, e, t) {
  const r = n.resolve(e), o = r.nodeAfter, i = r.nodeBefore;
  return !ot(o) || !ar(i, o, t) ? null : mo(i);
}
function Cg(n, e) {
  const t = /* @__PURE__ */ new Map();
  return n.descendants((r, o, i, s) => {
    if (r.type.name !== "token") return;
    const a = i == null ? void 0 : i.maybeChild(s - 1), l = i == null ? void 0 : i.maybeChild(s + 1);
    return t.set(o, {
      linkedPrev: ar(a, r, e),
      linkedNext: ar(r, l, e)
    }), !1;
  }), t;
}
function Ng(n, e, t, r) {
  if (e == null || !t || !r || t.left === 0 && t.right === 0 && r.left === 0 && r.right === 0) return n.start;
  const o = Math.min(t.left, r.left), i = Math.max(t.right, r.right);
  return e < (o + i) / 2 ? n.start : n.end;
}
function Eg(n, e, t, r, o) {
  var l, c, u, f;
  if (e.kind === "node") {
    const h = n.nodeAt(e.pos);
    if (!ot(h)) return null;
    const d = xn(n, e.pos, o);
    if (!d || d.positions.length <= 1) return null;
    const p = d.positions.indexOf(e.pos);
    return p < 0 ? null : r ? t === "ArrowLeft" ? { kind: "text", anchor: e.pos + h.nodeSize, head: d.start } : { kind: "text", anchor: e.pos, head: d.end } : t === "ArrowLeft" ? p > 0 ? { kind: "node", pos: d.positions[p - 1] } : { kind: "text", anchor: d.start, head: d.start } : p < d.positions.length - 1 ? { kind: "node", pos: d.positions[p + 1] } : { kind: "text", anchor: d.end, head: d.end };
  }
  const { anchor: i, head: s } = e;
  if (!r) {
    if (!e.empty) return null;
    const h = e.from;
    let d = null;
    if (t === "ArrowLeft")
      if (Cr(n, h, o))
        d = ((l = Nr(n, h, o)) == null ? void 0 : l.start) ?? null;
      else {
        const p = n.resolve(h).nodeBefore;
        if (ot(p)) {
          const g = xn(n, h - p.nodeSize, o);
          g && g.positions.length > 1 && g.end === h && (d = g.start);
        }
      }
    else if (Cr(n, h, o))
      d = ((c = Nr(n, h, o)) == null ? void 0 : c.end) ?? null;
    else {
      const p = n.resolve(h).nodeAfter;
      if (ot(p)) {
        const g = xn(n, h, o);
        g && g.positions.length > 1 && g.start === h && (d = g.end);
      }
    }
    return d == null ? null : { kind: "text", anchor: d, head: d };
  }
  let a = null;
  if (t === "ArrowLeft")
    if (Cr(n, s, o))
      a = ((u = Nr(n, s, o)) == null ? void 0 : u.start) ?? null;
    else {
      const h = n.resolve(s).nodeBefore;
      if (ot(h)) {
        const d = xn(n, s - h.nodeSize, o);
        d && d.positions.length > 1 && d.end === s && (a = d.start);
      }
    }
  else if (Cr(n, s, o))
    a = ((f = Nr(n, s, o)) == null ? void 0 : f.end) ?? null;
  else {
    const h = n.resolve(s).nodeAfter;
    if (ot(h)) {
      const d = xn(n, s, o);
      d && d.positions.length > 1 && d.start === s && (a = d.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: i, head: a };
}
function Ta(n, e, t) {
  if (e.kind === "node") {
    const a = n.nodeAt(e.pos);
    return ot(a) && es(n, e.pos, t) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: o } = e;
  if (r >= o) return null;
  const i = n.nodeAt(r);
  if (!ot(i)) return null;
  if (r + i.nodeSize === o)
    return es(n, r, t) != null ? r : null;
  const s = xn(n, r, t);
  return s && s.start === r && s.end === o && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Tg(n, e, t = !0) {
  if (!t || !e) return [];
  const r = /* @__PURE__ */ new Map(), o = (i, s) => r.set(`${i}:${s}`, { from: i, to: s });
  return n.descendants((i, s) => {
    var c;
    if (((c = i.type) == null ? void 0 : c.name) !== "token") return;
    const a = s + i.nodeSize;
    let l = !1;
    if (e.kind === "node" ? l = e.pos === s : e.empty ? l = e.from === s || e.from === a : l = e.from === s || e.to === s || e.from === a || e.to === a || e.from <= s && e.to >= a, l) {
      const u = n.resolve(s).nodeBefore;
      u != null && u.isText && String(u.text ?? "").endsWith(" ") && o(s - 1, s);
      const f = n.resolve(a).nodeAfter;
      f != null && f.isText && String(f.text ?? "").startsWith(" ") && o(a, a + 1);
    }
    return !1;
  }), [...r.values()];
}
const On = new Ht("tokenCompounds"), _i = { activePos: null, savedSelection: null, savedDoc: null };
function Ra() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function ts(n) {
  var t, r;
  const e = n;
  return !e || e.nodeType !== 1 ? null : (t = e.classList) != null && t.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function Jo(n) {
  return n instanceof Rt && ot(n.node) ? { kind: "node", pos: n.from } : n instanceof yt ? {
    kind: "text",
    anchor: n.anchor,
    head: n.head,
    from: n.from,
    to: n.to,
    empty: n.empty
  } : null;
}
function Aa(n, e, t) {
  const r = n.nodeAt(e);
  if (!ot(r)) return null;
  const o = es(n, e, t);
  return o == null ? null : { key: mo(r), parentKey: o };
}
function Rg(n, e) {
  const t = Cg(n.state.doc, e);
  for (const [r, o] of t) {
    const i = ts(n.nodeDOM(r));
    i && (o.linkedPrev ? i.dataset.linkedPrev = "true" : delete i.dataset.linkedPrev, o.linkedNext ? i.dataset.linkedNext = "true" : delete i.dataset.linkedNext);
  }
}
const Ag = _t.create({
  name: "tokenCompounds",
  addOptions() {
    return {
      related: null,
      onActivate: null,
      onCancel: null,
      spaceMarkers: null
    };
  },
  addCommands() {
    const n = this.editor, e = this.options, t = (o, i) => {
      var s;
      return ((s = e.related) == null ? void 0 : s.call(e, o, i)) ?? !1;
    }, r = (o, i, s) => {
      var l;
      const a = ts(n.view.nodeDOM(o));
      (l = e.onActivate) == null || l.call(e, {
        pos: o,
        key: i,
        parentKey: s,
        anchor: a,
        rect: (a == null ? void 0 : a.getBoundingClientRect()) ?? null
      });
    };
    return {
      activateTokenPart: (o) => ({ state: i, tr: s, dispatch: a }) => {
        let l = o ?? null;
        if (l == null) {
          const u = Jo(i.selection);
          l = u ? Ta(i.doc, u, t) : null;
        }
        if (l == null) return !1;
        const c = Aa(i.doc, l, t);
        return c ? (a && (s.setMeta(On, {
          type: "activate",
          pos: l,
          selection: i.selection,
          doc: i.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: o, tr: i, dispatch: s }) => {
        var l;
        const a = On.getState(o);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === o.doc && a.savedSelection)
            i.setSelection(a.savedSelection);
          else {
            const c = o.doc.nodeAt(a.activePos);
            ot(c) && Rt.isSelectable(c) && i.setSelection(Rt.create(o.doc, a.activePos));
          }
          i.setMeta(On, { type: "cancel" }), s(i), n.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (o, i) => ({ state: s, tr: a, dispatch: l }) => {
        var h, d;
        const c = ((h = On.getState(s)) == null ? void 0 : h.activePos) ?? null;
        let u = i ?? c;
        if (u == null && s.selection instanceof Rt && ot(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const f = s.doc.nodeAt(u);
        if (!ot(f)) return !1;
        if (String(((d = f.attrs) == null ? void 0 : d.field) ?? "") !== o) {
          a.setNodeMarkup(u, void 0, { ...f.attrs, field: o });
          const p = a.doc.resolve(u);
          ot(p.nodeAfter) && Rt.isSelectable(p.nodeAfter) && a.setSelection(Rt.create(a.doc, u));
        }
        return a.setMeta(On, { type: "clear" }), l && l(a), !0;
      }
    };
  },
  addProseMirrorPlugins() {
    const n = this.options, e = (c, u) => {
      var f;
      return ((f = n.related) == null ? void 0 : f.call(n, c, u)) ?? !1;
    };
    let t = null, r = null;
    const o = (c) => {
      const u = c, f = c.target;
      !t || typeof u.clientX != "number" || !(f instanceof Node) || !t.dom.contains(f) || (r = { x: u.clientX, at: Ra() });
    }, i = () => r && Ra() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, f) => {
      const h = s(c.nodeDOM(u.positions[0])), d = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return Ng(u, f, h, d);
    }, l = (c, u) => {
      var d;
      const f = Aa(c.state.doc, u, e);
      if (!f) return !1;
      c.dispatch(
        c.state.tr.setMeta(On, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const h = ts(c.nodeDOM(u));
      return (d = n.onActivate) == null || d.call(n, {
        pos: u,
        key: f.key,
        parentKey: f.parentKey,
        anchor: h,
        rect: (h == null ? void 0 : h.getBoundingClientRect()) ?? null
      }), !0;
    };
    return [
      new pn({
        key: On,
        state: {
          init: () => _i,
          apply(c, u) {
            const f = c.getMeta(On);
            if ((f == null ? void 0 : f.type) === "activate")
              return { activePos: f.pos, savedSelection: f.selection, savedDoc: f.doc };
            if ((f == null ? void 0 : f.type) === "cancel" || (f == null ? void 0 : f.type) === "clear") return _i;
            if (u.activePos != null && c.docChanged) {
              const h = c.mapping.mapResult(u.activePos, 1);
              return h.deleted ? _i : { ...u, activePos: h.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof n.spaceMarkers == "function" ? n.spaceMarkers() === !0 : n.spaceMarkers === !0;
            if (!u) return null;
            const f = Jo(c.selection), h = Tg(c.doc, f, u);
            return h.length === 0 ? null : eo.create(
              c.doc,
              h.map((d) => tl.inline(d.from, d.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || Mn(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const f = Jo(c.state.selection);
              if (!f) return !1;
              const h = Eg(
                c.state.doc,
                f,
                u.key,
                u.shiftKey,
                e
              );
              if (!h) return !1;
              const d = c.state.tr;
              if (h.kind === "node") {
                const p = c.state.doc.nodeAt(h.pos);
                if (!ot(p) || !Rt.isSelectable(p)) return !1;
                d.setSelection(Rt.create(c.state.doc, h.pos));
              } else
                d.setSelection(yt.create(c.state.doc, h.anchor, h.head));
              return c.dispatch(d), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const f = Jo(c.state.selection);
              if (!f) return !1;
              const h = Ta(c.state.doc, f, e);
              return h == null ? !1 : l(c, h);
            }
            return !1;
          },
          handleDOMEvents: {
            pointerdown(c, u) {
              return o(u), !1;
            },
            mousedown(c, u) {
              if (o(u), !c.editable) return !1;
              const f = u;
              if (f.button !== 0 || f.metaKey || f.ctrlKey || f.altKey) return !1;
              const h = f.target instanceof Element ? f.target : null;
              if (!h || !c.dom.contains(h) || h.closest(".rt-token")) return !1;
              const d = c.posAtCoords({ left: f.clientX, top: f.clientY });
              if (!d || !Cr(c.state.doc, d.pos, e)) return !1;
              const p = Nr(c.state.doc, d.pos, e);
              if (!p) return !1;
              f.preventDefault(), f.stopPropagation();
              const g = a(c, p, f.clientX);
              return c.focus(), c.dispatch(
                c.state.tr.setSelection(yt.create(c.state.doc, g, g))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, f) {
          if (!t || t.composing || !t.editable || !c.some((g) => g.selectionSet || g.docChanged)) return null;
          const h = f.selection;
          if (!(h instanceof yt) || !h.empty || !Cr(f.doc, h.from, e)) return null;
          const d = Nr(f.doc, h.from, e);
          if (!d) return null;
          const p = a(t, d, i());
          return p === h.from ? null : f.tr.setSelection(yt.create(f.doc, p, p));
        },
        view(c) {
          t = c;
          let u = !1, f = null;
          const h = () => {
            u || c.isDestroyed || Rg(c, e);
          };
          return typeof MutationObserver < "u" && (f = new MutationObserver(h), f.observe(c.dom, { childList: !0, subtree: !0 })), queueMicrotask(h), {
            update(d) {
              t = d, h();
            },
            destroy() {
              u = !0, f == null || f.disconnect(), f = null, t === c && (t = null);
            }
          };
        }
      })
    ];
  }
}), Ig = ({ props: n, engineMode: e, doc: t, revision: r, onApi: o }) => {
  var k;
  const i = e === "next", s = cu(i ? t : null), a = I(null), { editor: l } = Je(), c = l.suggestionW, u = l.suggestionH, f = I(n);
  f.current = n;
  const [h, d] = he(null), p = i && n.items.length > 0 && s !== null, g = de(() => {
    var H;
    const v = f.current, T = (H = v.clientRect) == null ? void 0 : H.call(v);
    if (!T) return null;
    const C = (v.placement ?? "bottom-start").endsWith("-end") ? 0 : T.width;
    return { x: T.left + C, y: T.top, width: T.width, height: T.height };
  }, []);
  is({
    open: p,
    anchor: g,
    panelRef: a,
    layer: i ? s : null,
    placement: n.placement ?? "bottom-start",
    gap: ((k = n.offset) == null ? void 0 : k.mainAxis) ?? 4,
    maxHeight: u,
    refreshKey: r,
    onPosition: d
  }), ge(() => {
    p || d((v) => v === null ? v : null);
  }, [p]);
  const b = uu();
  du(t);
  const w = I(o);
  w.current = o, ge(() => {
    w.current(b);
  }, [b]);
  const x = I(null);
  ge(() => {
    var v;
    b.pointerDriven || fu((v = x.current) == null ? void 0 : v.querySelector(".ui-item-highlighted"));
  }, [b.highlightedIndex, b.pointerDriven]), ge(() => {
    n.items.length > 0 && b.highlightedIndex === -1 && b.setHighlighted(0, "keyboard");
  }, [n.items.length, b.highlightedIndex, b]);
  const S = Ya(), N = i ? {
    position: "absolute",
    left: (h == null ? void 0 : h.left) ?? 0,
    top: (h == null ? void 0 : h.top) ?? 0,
    visibility: h ? "visible" : "hidden",
    pointerEvents: "auto",
    width: c,
    maxHeight: (h == null ? void 0 : h.maxH) ?? u
  } : { width: c, maxHeight: u };
  return /* @__PURE__ */ m(hu.Provider, { value: b, children: /* @__PURE__ */ m(
    "div",
    {
      ref: a,
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: N,
      onMouseDown: (v) => v.preventDefault(),
      children: /* @__PURE__ */ m("div", { ref: x, children: n.items.map((v) => /* @__PURE__ */ m(
        Fg,
        {
          item: v,
          d: S,
          command: () => n.command({ field: v.key })
        },
        v.key
      )) })
    }
  ) });
}, Fg = ({ item: n, d: e, command: t }) => {
  const r = I(t);
  r.current = t;
  const { highlighted: o, pointerMove: i } = pu({
    label: () => n.label,
    activate: () => r.current()
  }), s = mu(), { meta: a, menu: l } = Je();
  return /* @__PURE__ */ L(
    "div",
    {
      role: "option",
      "aria-selected": o,
      style: s,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${o ? "ui-item-highlighted" : ""}`,
      onPointerMove: i,
      onClick: t,
      children: [
        /* @__PURE__ */ m("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ m("span", { className: "block rounded-full", style: { width: a.gap, height: a.gap, background: n.color.text } }) }),
        /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ m("span", { style: { fontSize: l.group.fs, color: n.color.text }, className: "shrink-0 uppercase tracking-wider", children: n.group })
      ]
    }
  );
};
function Og(n = {}) {
  const e = n.engineMode ?? (() => "legacy"), t = n.popoutDocument ?? (() => null), r = n.pluginKey ?? id;
  let o = null;
  const i = (l) => {
    var c, u, f;
    return t() ?? ((f = (u = (c = l.editor) == null ? void 0 : c.view) == null ? void 0 : u.dom) == null ? void 0 : f.ownerDocument) ?? (typeof document < "u" ? document : null);
  }, s = (l) => {
    o && (o.props = l, o.revision += 1, o.holder.style.display = l.items.length > 0 ? "" : "none", o.root.render(
      /* @__PURE__ */ m(
        Ig,
        {
          props: l,
          engineMode: o.engineMode,
          doc: o.doc,
          revision: o.revision,
          onApi: (c) => {
            o && (o.api = c);
          }
        }
      )
    ));
  }, a = () => {
    var l;
    !o || o.engineMode !== "legacy" || ((l = o.unmount) == null || l.call(o), o.unmount = o.props.mount(o.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x: c, y: u, placement: f, strategy: h }) => {
        var g, b;
        if (!o || o.engineMode !== "legacy") return;
        const d = (b = (g = o.props) == null ? void 0 : g.clientRect) == null ? void 0 : b.call(g), p = d && !f.endsWith("-end") ? d.width : 0;
        o.holder.style.position = h, o.holder.style.left = `${c + p}px`, o.holder.style.top = `${u}px`;
      }
    }));
  };
  return {
    onStart(l) {
      var h;
      const c = e(), u = i(l);
      if (!u) return;
      const f = u.createElement("div");
      if (f.style.zIndex = "10002", o = { holder: f, root: null, unmount: null, props: l, api: null, engineMode: c, doc: u, revision: 0, cleanup: null }, c === "next") {
        f.style.position = "absolute", f.style.left = "0", f.style.top = "0", f.style.width = "0", f.style.height = "0", f.style.pointerEvents = "none";
        const d = Bn(u);
        if (!d) {
          o = null;
          return;
        }
        d.appendChild(f);
        const p = (h = l.editor) == null ? void 0 : h.view, g = (b) => {
          const w = b.target;
          !p || !w || typeof w.nodeType != "number" || f.contains(w) || p.dom.contains(w) || sd(p, r);
        };
        u.addEventListener("pointerdown", g, !0), o.cleanup = () => u.removeEventListener("pointerdown", g, !0);
      }
      o.root = ld(f), c === "legacy" && a(), s(l);
    },
    onUpdate(l) {
      o && (s(l), o.engineMode === "legacy" && a());
    },
    onKeyDown({ event: l }) {
      if (!(o != null && o.props) || !o.api) return !1;
      const { items: c, command: u } = o.props;
      if (c.length === 0) return !1;
      const f = o.api, h = l.key;
      if (h === "ArrowDown" || h === "ArrowUp") {
        l.preventDefault();
        const d = f.highlightedIndex, p = h === "ArrowDown" ? 1 : -1;
        return f.setHighlighted((d + p + c.length) % c.length, "keyboard"), !0;
      }
      if (h === "Enter" || h === "Tab") {
        if (h === "Enter" && Mn(l)) return !1;
        l.preventDefault();
        const d = f.highlightedIndex, p = d >= 0 ? d : 0, g = f.items[p];
        return g ? g.activate() : c[p] && u({ field: c[p].key }), !0;
      }
      return !1;
    },
    onExit() {
      var l, c;
      o && ((l = o.cleanup) == null || l.call(o), (c = o.unmount) == null || c.call(o), o.root.unmount(), o.holder.remove(), o = null);
    }
  };
}
const Dg = hg.create({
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
}), ei = new Ht("retainedSelectionHighlight"), zg = _t.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new pn({
        key: ei,
        state: {
          init: () => ({ held: !1, decorations: eo.empty }),
          apply(n, e) {
            const t = n.getMeta(ei), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: eo.empty };
            const { from: o, to: i, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? eo.empty : eo.create(n.doc, [tl.inline(o, i, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = ei.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Tv = {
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
function Dc(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function $g(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", o = r.lastIndexOf(".");
  if (o < 0) return null;
  const i = e.pos - r.length + o, s = Dc(n, i);
  return s == null ? null : { chipKey: s, dotPos: i };
}
const Lg = Tt.forwardRef(({
  value: n,
  onChange: e,
  placeholder: t,
  disabled: r,
  className: o,
  label: i,
  labelledBy: s,
  onStateChange: a,
  resolveToken: l,
  suggestionItems: c,
  attributeItems: u,
  onTokenClick: f,
  onSelectionChange: h,
  tokenRelationship: d,
  onTokenPartActivate: p,
  onTokenPartCancel: g,
  markBoundarySpaces: b
}, w) => {
  const x = rn(), S = (x == null ? void 0 : x.mode) ?? "dark", N = (x == null ? void 0 : x.accent) ?? "zinc", k = I(l);
  k.current = l;
  const v = I(c);
  v.current = c;
  const T = I(u);
  T.current = u;
  const A = I(f);
  A.current = f;
  const C = I(h);
  C.current = h;
  const H = I(d);
  H.current = d;
  const $ = I(p);
  $.current = p;
  const Q = I(g);
  Q.current = g;
  const B = I(b);
  B.current = b;
  const E = I(null), P = I(null), _ = I(e);
  _.current = e;
  const W = I(r);
  W.current = r;
  const z = I(a);
  z.current = a;
  const le = I(null), K = yo(), ue = I(K);
  ue.current = K;
  const ye = gu(), we = I((ye == null ? void 0 : ye.document) ?? null);
  we.current = (ye == null ? void 0 : ye.document) ?? null;
  const { viewport: U, revealElement: q } = Ha(), Me = (te) => {
    var Ee;
    const ce = te.getAttributes("textStyle"), Se = te.getAttributes("reportTextStyle"), { from: Fe, to: be, empty: ht } = te.state.selection;
    let Xe = !1, pt = !1, O = !1;
    if (!ht) {
      const R = /* @__PURE__ */ new Set(), G = /* @__PURE__ */ new Set(), De = /* @__PURE__ */ new Set();
      te.state.doc.nodesBetween(Fe, be, (Re) => {
        if (!Re.isText) return;
        const Oe = Re.marks.find((Cn) => Cn.type.name === "textStyle");
        R.add((Oe == null ? void 0 : Oe.attrs.fontFamily) || ""), G.add((Oe == null ? void 0 : Oe.attrs.fontSize) || "");
        const zt = Re.marks.find((Cn) => Cn.type.name === "reportTextStyle");
        De.add((zt == null ? void 0 : zt.attrs.styleId) || "");
      }), Xe = R.size > 1, pt = G.size > 1, O = De.size > 1;
    }
    const V = {
      bold: te.isActive("bold"),
      italic: te.isActive("italic"),
      underline: te.isActive("underline"),
      strike: te.isActive("strike"),
      link: te.isActive("link"),
      color: ce.color || "",
      fontFamily: ce.fontFamily || "",
      fontSize: ce.fontSize || "",
      textStyle: Se.styleId || "",
      hasSelection: !ht,
      fontFamilyMixed: Xe,
      fontSizeMixed: pt,
      textStyleMixed: O
    }, X = le.current;
    X && X.bold === V.bold && X.italic === V.italic && X.underline === V.underline && X.strike === V.strike && X.link === V.link && X.color === V.color && X.fontFamily === V.fontFamily && X.fontSize === V.fontSize && X.textStyle === V.textStyle && X.hasSelection === V.hasSelection && X.fontFamilyMixed === V.fontFamilyMixed && X.fontSizeMixed === V.fontSizeMixed && X.textStyleMixed === V.textStyleMixed || (le.current = V, (Ee = z.current) == null || Ee.call(z, V));
  }, Te = (te) => {
    var ht;
    const ce = te.state.selection;
    let Se = null;
    ce instanceof Rt && ce.node.type.name === "token" ? (Se = { key: ce.node.attrs.field ?? "", pos: ce.from }, E.current = ce.from) : E.current != null && (E.current = te.state.tr.mapping.map(E.current));
    const Fe = P.current, be = Fe && Se && Fe.key === Se.key && Fe.pos === Se.pos;
    !Fe && !Se || be || (P.current = Se, (ht = C.current) == null || ht.call(C, Se));
  }, vt = (te) => {
    const ce = bg(xg(te));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(ce) ? "" : ce;
  }, Pe = Tt.useMemo(() => {
    const te = new Ht("tokenSuggestion"), ce = new Ht("tokenAttributeSuggestion"), Se = (V) => () => Og({
      engineMode: () => ue.current,
      popoutDocument: () => we.current,
      pluginKey: V
    }), Fe = Se(te), be = Se(ce), ht = {
      pluginKey: te,
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: V }) => {
        var X;
        return ((X = v.current) == null ? void 0 : X.call(v, V)) ?? [];
      },
      command: ({ editor: V, range: X, props: Ee }) => {
        V.chain().focus(void 0, { scrollIntoView: !1 }).insertContentAt(X, { type: "token", attrs: { field: Ee.field } }).run();
      },
      render: Fe
    }, Xe = Sg.configure({
      resolve: k.current ?? null,
      suggestion: ht,
      onTokenClick: (V, X, Ee) => {
        var R;
        E.current = Ee, (R = A.current) == null || R.call(A, V, X, Ee);
      }
    }), pt = _t.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          od({
            pluginKey: ce,
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: V, range: X }) => Dc(V, X.from) != null,
            items: ({ editor: V, query: X }) => {
              var R;
              const Ee = $g(V);
              return Ee ? ((R = T.current) == null ? void 0 : R.call(T, Ee.chipKey, X)) ?? [] : [];
            },
            command: ({ editor: V, range: X, props: Ee }) => {
              V.chain().focus().insertContentAt(X, { type: "token", attrs: { field: Ee.field } }).run();
            },
            render: be
          })
        ];
      }
    }), O = Ag.configure({
      related: (V, X) => {
        var Ee;
        return ((Ee = H.current) == null ? void 0 : Ee.call(H, V, X)) ?? !1;
      },
      onActivate: (V) => {
        var X;
        return (X = $.current) == null ? void 0 : X.call($, V);
      },
      onCancel: () => {
        var V;
        return (V = Q.current) == null ? void 0 : V.call(Q);
      },
      spaceMarkers: () => B.current === !0
    });
    return [Xe, pt, O];
  }, []), ve = Tt.useMemo(() => {
    if (!(!i && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": i ?? "" }
      };
  }, [i, s]), Z = Tt.useMemo(
    () => ve ? { attributes: ve } : void 0,
    [ve]
  ), ne = qu({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Z ? { editorProps: Z } : {},
    extensions: [
      // StarterKit v3 bundles Link and Underline; we configure both below so
      // they stay listed here disabled to avoid duplicate-extension warnings.
      Uu.configure({ link: !1, underline: !1 }),
      Xu.configure({ placeholder: t }),
      Zu,
      Qu,
      ed,
      Dg,
      zg,
      td,
      rd,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      nd.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Pe
    ],
    content: Ea(n || ""),
    editable: !r,
    onUpdate: ({ editor: te }) => {
      _.current(vt(te.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: te }) => {
      Me(te), Te(te);
    }
  });
  return ge(() => {
    if (!ne) return;
    const te = () => q(ne.view.dom);
    return ne.on("focus", te), () => {
      ne.off("focus", te);
    };
  }, [ne, q]), ge(() => {
    if (!ne) return;
    const te = ne.view.dom;
    (ne.isFocused || te.contains(te.ownerDocument.activeElement)) && q(te);
  }, [ne, U, q]), ge(() => {
    if (!ne || ne.isFocused) return;
    vt(ne.getHTML()) !== n && (le.current = null, ne.commands.setContent(Ea(n || ""), { emitUpdate: !1 }), Me(ne));
  }, [n, ne]), ge(() => {
    ne && ne.setEditable(!r);
  }, [r, ne]), ge(() => {
    ne && (le.current = null, Me(ne), Te(ne));
  }, [ne]), qa(w, () => ({
    exec: (te, ce, Se) => {
      if (!ne || W.current) return;
      const Fe = ne.chain(), be = (Se == null ? void 0 : Se.focus) === !1 ? Fe : Fe.focus(void 0, { scrollIntoView: !1 });
      switch (te) {
        case "bold":
          be.toggleBold().run();
          break;
        case "italic":
          be.toggleItalic().run();
          break;
        case "underline":
          be.toggleUnderline().run();
          break;
        case "strikeThrough":
          be.toggleStrike().run();
          break;
        case "foreColor":
          ce && be.setColor(ce).run();
          break;
        case "unsetColor":
          be.unsetColor().run();
          break;
        case "fontFamily":
          ce && be.setFontFamily(ce).run();
          break;
        case "unsetFontFamily":
          be.unsetFontFamily().run();
          break;
        case "fontSize":
          ce && be.setFontSize(ce).run();
          break;
        case "unsetFontSize":
          be.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          ce && be.setMark("reportTextStyle", { styleId: ce }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          be.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          be.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          ce && be.extendMarkRange("link").setLink({ href: ce }).run();
          break;
        case "unlink":
          be.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (te) => ne == null ? void 0 : ne.commands.focus(te, { scrollIntoView: !1 }),
    insertToken: (te) => {
      !ne || W.current || ne.chain().focus(void 0, { scrollIntoView: !1 }).insertContent({ type: "token", attrs: { field: te } }).run();
    },
    replaceToken: (te) => {
      if (!ne || W.current) return;
      const ce = E.current;
      ce != null && ne.commands.command(({ tr: Se }) => {
        const Fe = Se.doc.nodeAt(ce);
        if (!Fe || Fe.type.name !== "token") return !1;
        Se.setNodeMarkup(ce, void 0, { field: te });
        const be = Se.doc.resolve(ce);
        return be.nodeAfter && be.nodeAfter.type.name === "token" && Se.setSelection(new Rt(be)), !0;
      });
    },
    holdSelectionHighlight: (te) => {
      !ne || ne.isDestroyed || ne.view.dispatch(ne.state.tr.setMeta(ei, { held: te }));
    },
    activateTokenPart: (te) => !ne || ne.isDestroyed || W.current ? !1 : ne.commands.activateTokenPart(te),
    cancelTokenActivation: () => {
      !ne || ne.isDestroyed || W.current || ne.commands.cancelTokenActivation();
    },
    replaceTokenPart: (te, ce) => !ne || ne.isDestroyed || W.current ? !1 : ne.commands.replaceTokenPart(te, ce)
  }), [ne]), /* @__PURE__ */ m("div", { "data-mode": S, "data-accent": N, className: "contents", children: /* @__PURE__ */ m(Gu, { editor: ne, className: `richtext-editor ${o || ""}` }) });
});
Lg.displayName = "RichTextEditor";
function ns({
  disabled: n,
  onClick: e,
  onPointerDown: t,
  onPointerUp: r,
  onPointerCancel: o,
  type: i = "button",
  children: s,
  ...a
}) {
  const l = hn(() => {
  }, !!n);
  return /* @__PURE__ */ m(
    "button",
    {
      ...a,
      type: i,
      disabled: n,
      onClick: e,
      onPointerDown: (c) => {
        l.onPointerDown(c), t == null || t(c);
      },
      onPointerUp: (c) => {
        l.onPointerUp(c), r == null || r(c);
      },
      onPointerCancel: (c) => {
        l.onPointerCancel(), o == null || o(c);
      },
      children: s
    }
  );
}
const Pg = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Bg = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Ia = ({ className: n = "w-3 h-3", style: e }) => /* @__PURE__ */ m("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, style: e, children: /* @__PURE__ */ m("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Kg = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [o, i] = he(!1), s = rn();
  s == null || s.mode;
  const a = pi(s), { toolbar: l } = Je();
  return /* @__PURE__ */ m(
    gi,
    {
      open: o,
      onOpenChange: i,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ L(
        ns,
        {
          disabled: e,
          className: `${bh} w-28 justify-between`,
          style: { height: l.pickerHeight, padding: `0 ${l.pickerPx}px`, fontSize: l.pickerFs, gap: l.pickerGap },
          children: [
            r ? /* @__PURE__ */ m("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ m("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
            /* @__PURE__ */ m(rr, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0", style: { width: l.glyph, height: l.glyph } })
          ]
        }
      ),
      children: Pg.map((c) => /* @__PURE__ */ m(Qr, { onClick: () => {
        t(c), i(!1);
      }, icon: !r && c === n ? /* @__PURE__ */ m(yi, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ m("span", { style: { fontFamily: c }, children: c }) }, c))
    }
  );
}, Hg = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, o] = he(!1), i = bi(), { toolbar: s } = Je(), a = rn(), l = (a == null ? void 0 : a.mode) ?? "dark", c = pi(a), [u, f] = he(""), h = () => {
    var p;
    const d = u.trim();
    d && ((p = n.current) == null || p.exec("link", d), o(!1));
  };
  return /* @__PURE__ */ m(
    gi,
    {
      open: r,
      onOpenChange: o,
      theme: c,
      width: "w-64",
      trigger: /* @__PURE__ */ m(
        St,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (d) => d.preventDefault(),
          style: { ...i.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ m(Iu, { className: "w-3 h-3", style: { width: s.glyph, height: s.glyph } })
        }
      ),
      children: /* @__PURE__ */ L("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ m(
          "input",
          {
            value: u,
            onChange: (d) => f(d.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (d) => {
              if (d.key === "Enter") {
                if (d.preventDefault(), Mn(d)) return;
                h();
              }
            },
            style: i.input,
            className: yh + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ L("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ m(St, { theme: l, onClick: h, style: i.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ m(
            St,
            {
              theme: l,
              onClick: () => {
                var d;
                (d = n.current) == null || d.exec("unlink"), o(!1);
              },
              style: i.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, Rv = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: o, font: i, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = he(!1), f = (C, H) => {
    var $;
    return ($ = n.current) == null ? void 0 : $.exec(C, H);
  }, h = bi(), d = Je(), { toolbar: p, formatSwatch: g, formatSwatchGlyph: b } = d, w = rn(), x = (w == null ? void 0 : w.mode) ?? "dark", S = pi(w), N = (C) => !!(r != null && r[C]), k = "flex items-center gap-1 shrink-0", v = { width: p.glyph, height: p.glyph }, T = { height: p.dividerH, marginLeft: p.dividerMargin, marginRight: p.dividerMargin }, A = l ? /* @__PURE__ */ m("div", { className: Ml, style: T }) : null;
  return /* @__PURE__ */ L("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ L("div", { className: k, children: [
      /* @__PURE__ */ m(Gn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ m(St, { theme: x, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || N("bold"), disabled: e || N("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => f("bold"), style: { ...h.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ m(Gn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ m(St, { theme: x, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || N("italic"), disabled: e || N("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => f("italic"), style: { ...h.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ m(Gn, { content: "Underline", children: /* @__PURE__ */ m(St, { theme: x, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => f("underline"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(Tu, { className: "w-3 h-3", style: v }) }) }),
      /* @__PURE__ */ m(Gn, { content: "Strikethrough", children: /* @__PURE__ */ m(St, { theme: x, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => f("strikeThrough"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(Ru, { className: "w-3 h-3", style: v }) }) })
    ] }),
    A,
    /* @__PURE__ */ m("div", { className: k, children: /* @__PURE__ */ m(Hg, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    A,
    /* @__PURE__ */ m("div", { className: k, children: /* @__PURE__ */ m(
      gi,
      {
        open: c,
        onOpenChange: u,
        theme: S,
        width: "w-36",
        trigger: /* @__PURE__ */ L(St, { theme: x, disabled: e, style: h.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ m("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { ...v, background: t.color } }) : /* @__PURE__ */ m(Ia, { style: v }),
          /* @__PURE__ */ m(rr, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]", style: v })
        ] }),
        children: /* @__PURE__ */ L("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ m(
            ns,
            {
              onClick: () => {
                f("unsetColor"), u(!1);
              },
              className: `rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              style: { width: g, height: g },
              title: "Default (black ink)",
              children: /* @__PURE__ */ m(Ia, { className: "", style: { width: b, height: b } })
            }
          ),
          Bg.map((C) => /* @__PURE__ */ m(
            ns,
            {
              onClick: () => {
                f("foreColor", C), u(!1);
              },
              className: `rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${C === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { width: g, height: g, background: C },
              title: C
            },
            C
          ))
        ] })
      }
    ) }),
    (i || s || a) && /* @__PURE__ */ L(Sn, { children: [
      A,
      /* @__PURE__ */ L("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        i && /* @__PURE__ */ m(Kg, { value: i.value || "Helvetica", mixed: i.mixed, disabled: e, onChange: i.onChange }),
        /* @__PURE__ */ L("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ m(Gn, { content: "Clear formatting", children: /* @__PURE__ */ m(
            St,
            {
              theme: x,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => f("clearFormatting"),
              style: { ...h.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ m(Au, { className: "w-3 h-3", style: v })
            }
          ) })
        ] })
      ] })
    ] }),
    o && /* @__PURE__ */ L(Sn, { children: [
      A,
      /* @__PURE__ */ m("div", { className: k, children: o })
    ] })
  ] });
};
function ks(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function _g(n, e, t, r, o) {
  return ks(n + e * o, t, r);
}
const Wg = 2;
function jg(n, e, t, r, o) {
  return ks(n + Math.trunc(e / Wg) * o, t, r);
}
const Vg = 3;
function Fa({
  disabled: n,
  className: e,
  children: t,
  onPointerDown: r,
  onPointerUp: o,
  onPointerCancel: i,
  ...s
}) {
  const a = hn(() => {
  }, !!n);
  return /* @__PURE__ */ m(
    "button",
    {
      ...s,
      type: "button",
      tabIndex: -1,
      disabled: n,
      className: e,
      onPointerDown: (l) => {
        a.onPointerDown(l), r == null || r(l);
      },
      onPointerUp: (l) => {
        a.onPointerUp(l), o == null || o(l);
      },
      onPointerCancel: (l) => {
        a.onPointerCancel(), i == null || i(l);
      },
      children: t
    }
  );
}
function Av({
  value: n,
  min: e,
  max: t,
  fallback: r,
  onCommit: o,
  step: i = 1,
  readOnly: s,
  disabled: a,
  ariaLabel: l,
  className: c,
  title: u,
  placeholder: f,
  theme: h
}) {
  const [d, p] = he(null), [g, b] = he(!1), w = I(!1), x = I(null), S = I(null), N = I(null), k = Je(), { numberInput: v, menu: T, toolbar: A } = k, C = kn(), H = c === void 0, { onFocus: $ } = mi(N);
  ge(() => () => {
    var U;
    return (U = x.current) == null ? void 0 : U.call(x);
  }, []), nt(() => {
    const U = N.current, q = S.current;
    !H && U && q && (q.style.color = getComputedStyle(U).color);
  }, [H, c]), ge(() => {
    w.current || p(null);
  }, [n]);
  const Q = n ?? r, B = d !== null ? d : n != null ? String(n) : f ? "" : String(r), E = (U) => ks(U, e, t), P = (U) => {
    const q = _g(Q, U, e, t, i);
    q !== Q && (w.current && p(String(q)), o(q));
  }, _ = (U) => {
    if (a || s || U.pointerType !== "mouse" || U.button !== 0) return;
    const q = U.currentTarget, Me = U.clientY, Te = Q;
    let vt = Te, Pe = !1;
    const ve = (ne) => {
      const te = Me - ne.clientY;
      if (!Pe) {
        if (Math.abs(te) < Vg) return;
        Pe = !0, q.blur(), q.style.userSelect = "none";
      }
      const ce = jg(Te, te, e, t, i);
      ce !== vt && (vt = ce, o(ce));
    }, Z = () => {
      x.current = null, window.removeEventListener("pointermove", ve), window.removeEventListener("pointerup", Z), window.removeEventListener("pointercancel", Z), q.style.userSelect = "", Pe && q.blur();
    };
    x.current = Z, window.addEventListener("pointermove", ve), window.addEventListener("pointerup", Z), window.addEventListener("pointercancel", Z);
  }, W = (U) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": U === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (U === 1 ? Q >= t : Q <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (q) => q.preventDefault(),
    onClick: () => P(U)
  }), z = H ? v.stepperW : v.bareStepperW, le = H ? v.chevron : v.bareChevron, K = Math.max(0, Math.ceil((T.touchTarget - (z - 2)) / 2)), ue = v.stepOverhang, ye = k.coarse && k.scale > 0, we = H ? {} : {
    fontSize: ye ? vo : `${A.inputFs}px`,
    ...ye ? { lineHeight: "20px" } : {}
  };
  return /* @__PURE__ */ L(
    "span",
    {
      ref: S,
      className: `ui-number ${H ? "ui-number-box" : ""}`,
      ...h ? { "data-theme": h } : {},
      children: [
        /* @__PURE__ */ m(
          "input",
          {
            ref: N,
            type: "number",
            "aria-label": l,
            title: u,
            placeholder: f,
            value: B,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...H ? { ...C, minHeight: v.minHeight } : we,
              paddingRight: z + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              w.current = !0, b(!0), $();
            },
            onChange: (U) => {
              const q = U.target.value;
              p(q);
              const Me = parseInt(q, 10);
              q !== "" && !Number.isNaN(Me) && o(E(Me));
            },
            onBlur: () => {
              if (w.current = !1, b(!1), d === null) return;
              const U = parseInt(d, 10);
              Number.isNaN(U) || o(E(U)), p(null);
            },
            onKeyDown: (U) => {
              if (U.key === "Enter") {
                if (Mn(U)) return;
                U.target.blur();
              }
              U.key === "Escape" && (p(null), U.target.blur()), !s && !a && (U.key === "ArrowUp" || U.key === "ArrowDown") && (U.preventDefault(), P(U.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: _
          }
        ),
        /* @__PURE__ */ L(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: z,
              "--ui-number-step-hit-x": `${K}px`,
              "--ui-number-step-overhang": `${ue}px`
            },
            children: [
              /* @__PURE__ */ m(Fa, { ...W(1), className: "ui-number-step", children: /* @__PURE__ */ m(Fu, { style: { width: le, height: le } }) }),
              /* @__PURE__ */ m(Fa, { ...W(-1), className: "ui-number-step", children: /* @__PURE__ */ m(rr, { style: { width: le, height: le } }) })
            ]
          }
        )
      ]
    }
  );
}
function Iv({ title: n, icon: e, count: t, tone: r = "default", collapsed: o, onToggle: i, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const { cardSection: f } = Je(), h = { padding: `${f.headPy}px ${f.headPx}px`, fontSize: f.headFs }, d = { width: f.chevron, height: f.chevron }, p = f.countFs, g = f.gap, b = { padding: f.bodyPad, display: "flex", flexDirection: "column", gap: f.bodyGap }, w = { fontSize: p, padding: `0 ${f.countPadX}px` }, x = hn(() => {
  }, !1);
  return /* @__PURE__ */ L("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ L("div", { className: "flex flex-wrap items-center bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: { ...h, rowGap: g, columnGap: g }, children: [
      /* @__PURE__ */ L(
        "button",
        {
          type: "button",
          onClick: i,
          onPointerDown: x.onPointerDown,
          onPointerUp: x.onPointerUp,
          onPointerCancel: x.onPointerCancel,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            o ? /* @__PURE__ */ m(Ua, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: d }) : /* @__PURE__ */ m(rr, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: d }),
            e && /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ m("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ m("span", { className: "ui-card-count shrink-0", style: w, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ m("div", { className: "shrink-0", children: s })
    ] }),
    !o && u && /* @__PURE__ */ m("div", { className: a || "ui-card-band border-t", style: a ? void 0 : b, children: u })
  ] });
}
function Yg({
  label: n,
  disabled: e = !1,
  title: t = "Drag to reorder",
  className: r = "",
  style: o,
  ref: i,
  ...s
}) {
  const { dragGrip: a } = Je(), l = { width: a.icon, height: a.icon };
  return /* @__PURE__ */ m(
    "button",
    {
      ...s,
      ref: i,
      type: "button",
      disabled: e,
      "aria-label": `Drag ${n} to reorder`,
      "aria-keyshortcuts": e ? void 0 : "ArrowUp ArrowDown",
      title: t,
      "data-drag-grip": "",
      style: { touchAction: "none", padding: a.pad, ...o },
      className: `flex shrink-0 mx-auto rounded text-[color:var(--ui-text-faint)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${e ? "cursor-not-allowed opacity-40" : "cursor-grab active:cursor-grabbing hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]"} ${r}`,
      children: /* @__PURE__ */ m(Ou, { className: "w-3.5 h-3.5", style: l, "aria-hidden": !0 })
    }
  );
}
const zc = 4;
function qg(n, e, t = zc) {
  return Math.hypot(n, e) >= t;
}
function Oa(n, e, t) {
  const r = n.find((s) => s.key === e);
  if (!r || !r.draggable) return null;
  let o = null, i = 1 / 0;
  for (const s of n) {
    if (!s.draggable || s.zone !== r.zone) continue;
    const a = s.top + s.height / 2, l = Math.abs(a - t);
    l < i && (i = l, o = s.key);
  }
  return o;
}
function Gg(n, e, t, r, o) {
  const i = /* @__PURE__ */ new Map(), s = n.find((u) => u.key === e);
  if (!s || !s.draggable) return i;
  i.set(e, { translateY: r, kind: "active" });
  const a = n.filter((u) => u.draggable && u.zone === s.zone).map((u) => u.key), l = a.indexOf(e), c = a.indexOf(t);
  if (l < 0 || c < 0 || l === c) return i;
  if (l < c)
    for (let u = l + 1; u <= c; u++) i.set(a[u], { translateY: -o, kind: "shifted" });
  else
    for (let u = c; u < l; u++) i.set(a[u], { translateY: o, kind: "shifted" });
  return i;
}
function Jg({
  rows: n,
  rowElement: e,
  onReorder: t
}) {
  const r = I(n);
  r.current = n;
  const o = I(e);
  o.current = e;
  const i = I(t);
  i.current = t;
  const s = I(null), [a, l] = he(null), c = de((h) => {
    const d = h.grip.ownerDocument.defaultView ?? window;
    d.removeEventListener("pointermove", h.onMove, !0), d.removeEventListener("pointerup", h.onUp, !0), d.removeEventListener("pointercancel", h.onCancel, !0), d.removeEventListener("keydown", h.onKey, !0), h.grip.removeEventListener("lostpointercapture", h.onLost), h.activated && h.doc && (h.doc.body.style.userSelect = h.prevUserSelect);
    try {
      h.grip.hasPointerCapture(h.pointerId) && h.grip.releasePointerCapture(h.pointerId);
    } catch {
    }
    s.current === h && (s.current = null), l(null);
  }, []);
  ge(() => () => {
    const h = s.current;
    h && c(h);
  }, [c]);
  const u = de((h) => ({
    onPointerDown: (d) => {
      if (s.current || !d.isPrimary || d.pointerType === "mouse" && d.button !== 0) return;
      const p = r.current.find((S) => S.key === h);
      if (!p || p.draggable === !1) return;
      const g = d.currentTarget, b = g.ownerDocument, w = b.defaultView ?? window;
      try {
        g.focus({ preventScroll: !0 });
      } catch {
      }
      const x = {
        pointerId: d.pointerId,
        key: h,
        grip: g,
        startX: d.clientX,
        startY: d.clientY,
        rows: r.current,
        activated: !1,
        geometry: null,
        doc: null,
        prevUserSelect: ""
      };
      x.onMove = (S) => {
        if (s.current !== x || S.pointerId !== x.pointerId) return;
        const N = S.clientX - x.startX, k = S.clientY - x.startY;
        if (!x.activated) {
          if (!qg(N, k, zc)) return;
          const H = x.rows.map((Q) => {
            var P;
            if (!(Q.draggable !== !1)) return { key: Q.key, zone: Q.zone, draggable: !1, top: 0, height: 0 };
            const E = (P = o.current(Q.key)) == null ? void 0 : P.getBoundingClientRect();
            return {
              key: Q.key,
              zone: Q.zone,
              draggable: !0,
              top: (E == null ? void 0 : E.top) ?? 0,
              height: (E == null ? void 0 : E.height) ?? 0
            };
          }), $ = H.find((Q) => Q.key === x.key);
          if (!$ || $.height <= 0) {
            c(x);
            return;
          }
          x.activated = !0, x.geometry = H, x.doc = b, x.prevUserSelect = b.body.style.userSelect, b.body.style.userSelect = "none";
        }
        S.preventDefault();
        const v = x.geometry, T = v.find((H) => H.key === x.key), A = T.top + T.height / 2 + (S.clientY - x.startY), C = Oa(v, x.key, A) ?? x.key;
        l({ key: x.key, overKey: C, deltaY: S.clientY - x.startY, geometry: v });
      }, x.onUp = (S) => {
        if (s.current !== x || S.pointerId !== x.pointerId) return;
        if (!x.activated) {
          c(x);
          return;
        }
        S.preventDefault();
        const N = x.geometry, k = N.find((A) => A.key === x.key), v = k ? Oa(N, x.key, k.top + k.height / 2 + (S.clientY - x.startY)) ?? x.key : x.key, T = x.key;
        c(x), v !== T && i.current(T, v);
      }, x.onCancel = (S) => {
        s.current !== x || S.pointerId !== x.pointerId || c(x);
      }, x.onKey = (S) => {
        S.key !== "Escape" || s.current !== x || (S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation(), c(x));
      }, x.onLost = () => {
        s.current === x && c(x);
      }, s.current = x, w.addEventListener("pointermove", x.onMove, !0), w.addEventListener("pointerup", x.onUp, !0), w.addEventListener("pointercancel", x.onCancel, !0), w.addEventListener("keydown", x.onKey, !0), g.addEventListener("lostpointercapture", x.onLost);
      try {
        g.setPointerCapture(d.pointerId);
      } catch {
      }
    }
  }), [c]), f = de((h) => {
    if (!a) return;
    const d = a.geometry.find((b) => b.key === a.key);
    if (!d) return;
    if (h === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = Gg(
      a.geometry,
      a.key,
      a.overKey,
      a.deltaY,
      d.height
    ).get(h);
    if (!(!g || g.kind !== "shifted"))
      return {
        transform: `translateY(${Math.round(g.translateY)}px)`,
        transition: "transform 160ms ease",
        position: "relative",
        zIndex: 1
      };
  }, [a]);
  return {
    draggingKey: (a == null ? void 0 : a.key) ?? null,
    overKey: (a == null ? void 0 : a.overKey) ?? null,
    gripProps: u,
    rowStyle: f
  };
}
const At = "all", Lr = "All columns", Ss = 1, Ug = "glide-column-view:v1";
function Ms(n) {
  const e = /* @__PURE__ */ new Set(), t = [];
  for (const r of n) {
    if (!r || typeof r.key != "string") continue;
    const o = r.key.trim();
    !o || e.has(o) || (e.add(o), t.push({
      ...r,
      key: o,
      label: r.label && r.label.trim() ? r.label : o
    }));
  }
  return t;
}
function Pr(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return;
  const e = {};
  let t = !1;
  for (const [r, o] of Object.entries(n)) {
    if (!r || typeof o != "number" || !Number.isFinite(o)) continue;
    const i = Math.max(40, Math.round(o));
    e[r] = i, t = !0;
  }
  return t ? e : void 0;
}
function hi(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function Da(n) {
  const e = Ms(n);
  if (!e.some((o) => o.defaultVisible === !1 && !o.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((o) => o.locked || o.defaultVisible !== !1).map((o) => o.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((o) => o.key), visible: r, frozen: [] };
}
function Ut(n, e, t) {
  const r = Ms(n), o = new Map(r.map((C) => [C.key, C])), i = r.map((C) => C.key), s = new Set(i), a = r.filter((C) => C.locked).map((C) => C.key), l = new Set(a), c = new Set(r.filter((C) => C.identity && !C.locked).map((C) => C.key)), u = e ?? (t == null ? void 0 : t.defaultLayout) ?? Da(r), f = (C, H, $, Q, B) => {
    const E = i.filter((le) => !l.has(le)), P = E.filter((le) => Q.includes(le) && c.has(le)), _ = E.filter((le) => !P.includes(le)), W = [...a, ...P, ..._], z = [...W];
    return za(
      r,
      o,
      a,
      c,
      z,
      W,
      P,
      { mode: C, order: [], visible: null, frozen: P, ...B ? { widths: B } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const C = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter(($) => typeof $ == "string") : [], H = Pr(u == null ? void 0 : u.widths);
    return f("all", [], null, C, H);
  }
  const h = Array.isArray(u.order) ? u.order.filter((C) => typeof C == "string") : [], d = Array.isArray(u.visible) ? u.visible.filter((C) => typeof C == "string") : [], p = Array.isArray(u.frozen) ? u.frozen.filter((C) => typeof C == "string") : [], g = Pr(u.widths), b = /* @__PURE__ */ new Set([...h, ...d]), w = [], x = /* @__PURE__ */ new Set();
  for (const C of h)
    s.has(C) && !x.has(C) && (w.push(C), x.add(C));
  for (const C of d)
    s.has(C) && !x.has(C) && (w.push(C), x.add(C));
  for (const C of i)
    x.has(C) || (w.push(C), x.add(C), b.has(C) || b.add(C));
  const S = /* @__PURE__ */ new Set();
  for (const C of d) s.has(C) && S.add(C);
  for (const C of a) S.add(C);
  if (S.size === 0)
    return Ut(r, Da(r));
  const N = /* @__PURE__ */ new Set();
  for (const C of p)
    c.has(C) && S.has(C) && N.add(C);
  const k = Xg(w, a, S, N, c), v = k.filter((C) => S.has(C)), T = k.filter((C) => N.has(C) && S.has(C) && !l.has(C)), A = k;
  return za(
    r,
    o,
    a,
    c,
    v,
    A,
    T,
    {
      mode: "custom",
      order: A,
      visible: v,
      frozen: T,
      ...g ? { widths: g } : {}
    }
  );
}
function Xg(n, e, t, r, o) {
  const i = e.filter((f) => t.has(f)), s = new Set(i), a = n.filter((f) => r.has(f) && o.has(f) && t.has(f) && !s.has(f)), l = new Set(a);
  for (const f of r)
    o.has(f) && t.has(f) && !s.has(f) && !l.has(f) && (a.push(f), l.add(f));
  const c = /* @__PURE__ */ new Set([...i, ...a]), u = n.filter((f) => !c.has(f));
  return [...i, ...a, ...u];
}
function za(n, e, t, r, o, i, s, a) {
  const l = new Set(o), c = new Set(s), u = new Set(t), f = i.map((w, x) => {
    const S = e.get(w);
    return S ? {
      spec: S,
      visible: l.has(w),
      frozen: c.has(w) && !u.has(w),
      orderIndex: x
    } : null;
  }).filter((w) => w != null), h = f.filter((w) => w.visible), d = f.filter((w) => !w.visible), p = t.filter((w) => l.has(w)), g = s.filter((w) => l.has(w)), b = [...p, ...g];
  return {
    specs: n,
    ordered: f,
    visible: h,
    visibleKeys: h.map((w) => w.spec.key),
    hidden: d,
    hiddenKeys: d.map((w) => w.spec.key),
    hiddenCount: d.length,
    lockedKeys: p,
    frozenKeys: g,
    pinnedKeys: b,
    pinnedCount: b.length,
    layout: a
  };
}
function Fv(n, e) {
  const t = Pr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function ko(n, e, t, r, o) {
  return Ut(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...o ? { widths: o } : {}
  }).layout;
}
function So(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function Ov(n, e, t, r) {
  const o = Ut(e, n), i = o.ordered.find((u) => u.spec.key === t);
  if (!i) return o.layout;
  if (i.spec.locked && r !== !0) return n ?? o.layout;
  const s = r ?? !i.visible;
  if (s === i.visible || !s && o.visibleKeys.length <= 1) return n ?? o.layout;
  const a = new Set(o.visibleKeys);
  s ? a.add(t) : a.delete(t);
  const l = So(o), c = l.filter((u) => a.has(u));
  return ko(e, l, c, o.frozenKeys, n == null ? void 0 : n.widths);
}
function Dv(n, e, t) {
  const r = Ut(e, n), o = new Set(t), i = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && o.has(c.spec.key) && (i.add(c.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const a = So(r), l = a.filter((c) => i.has(c));
  return ko(e, a, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Zg(n, e) {
  const t = Ut(e, n);
  return Ut(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Qg(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], o = [], i = [];
  for (const a of n.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : t.has(l) ? o.push(a) : i.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), o.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: o }), i.length > 0 && s.push({ zone: "rest", label: "Columns", columns: i }), s;
}
function go(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function Br(n, e) {
  const t = go(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), o = new Set(n.frozenKeys), i = So(n);
  return t === "frozen" ? i.filter((s) => o.has(s)) : i.filter((s) => !r.has(s) && !o.has(s));
}
function ey(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = go(n, e), o = go(n, t);
  if (!r || r !== o || r === "locked") return -1;
  const i = Br(n, e), s = i.indexOf(e), a = i.indexOf(t);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function ty(n, e, t) {
  const r = Br(n, e), o = r.indexOf(e);
  return o < 0 || t < 0 || t >= r.length || o === t ? 0 : t > o ? 1 : -1;
}
function ny(n, e, t, r) {
  const o = Ut(e, n);
  if (!t || !r || t === r) return n ?? o.layout;
  const i = go(o, t), s = go(o, r);
  if (!i || i !== s || i === "locked") return n ?? o.layout;
  const a = Br(o, t), l = a.indexOf(t), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return n ?? o.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, t);
  const f = new Set(o.lockedKeys), h = new Set(o.frozenKeys);
  let d = 0;
  const p = So(o).map((w) => (i === "frozen" ? h.has(w) : !f.has(w) && !h.has(w)) ? u[d++] : w), g = new Set(o.visibleKeys), b = p.filter((w) => g.has(w));
  return ko(e, p, b, o.frozenKeys, n == null ? void 0 : n.widths);
}
function zv(n, e, t, r) {
  const o = Ut(e, n), i = o.ordered.find((c) => c.spec.key === t);
  if (!i || i.spec.locked) return n ?? o.layout;
  const s = Br(o, t), a = s.indexOf(t), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? n ?? o.layout : ny(n, e, t, s[l]);
}
function $v(n, e, t, r) {
  const o = Ut(e, n), i = o.ordered.find((l) => l.spec.key === t);
  if (!i || !i.spec.identity || i.spec.locked || !i.visible || i.frozen === r) return n ?? o.layout;
  const s = new Set(o.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const a = So(o);
  return ko(e, a, o.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function Lv(n, e) {
  const t = Ut(e, n), r = Ms(e).map((s) => s.key), o = new Set(t.visibleKeys), i = r.filter((s) => o.has(s));
  return ko(e, r, i, t.frozenKeys, n == null ? void 0 : n.widths);
}
function ry() {
  return {
    id: At,
    name: Lr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function oy(n) {
  return [ry(), ...n.presets.map((e) => ({ ...e, layout: hi(e.layout) }))];
}
function iy(n) {
  return oy({ presets: [...n] });
}
let $a = 0;
function sy(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    $a += 1, t = `preset-${Date.now().toString(36)}-${$a.toString(36)}`;
  while (e.has(t));
  return t;
}
function ay(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const o = r.toLowerCase();
  if (o === Lr.toLowerCase())
    return `“${Lr}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const i = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === o);
    if (i) return `A preset named “${i.name}” already exists.`;
  }
  return null;
}
function Pv(n, e, t, r) {
  const o = e.trim();
  if (!o || o.toLowerCase() === Lr.toLowerCase())
    return { store: n, preset: null };
  const i = o.toLowerCase(), s = n.presets.find((u) => u.name.trim().toLowerCase() === i), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== At && !n.presets.some((u) => u.id === r) ? r : sy(n)),
    name: o,
    layout: hi(t)
  }, c = s ? n.presets.map((u) => u.id === s.id ? l : u) : [...n.presets, l];
  return { store: { ...n, presets: c }, preset: l };
}
function Bv(n, e, t) {
  const r = t.trim();
  if (!r || e === At || r.toLowerCase() === Lr.toLowerCase()) return n;
  const o = n.presets.find((s) => s.id === e);
  if (!o) return n;
  const i = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === i) || o.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function Kv(n, e) {
  return e === At || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function Hv(n, e, t) {
  if (e === At) {
    const i = Zg(n.layout, t);
    return { ...n, layout: La(i), activePresetId: At };
  }
  const r = n.presets.find((i) => i.id === e);
  if (!r) return n;
  const o = Ut(t, r.layout).layout;
  return { ...n, layout: La(o), activePresetId: e };
}
function La(n) {
  const { widths: e, ...t } = n;
  return t;
}
function ly(n) {
  if (!n || n.builtin) return;
  const e = Pr(n.layout.widths);
  return e ? { ...e } : void 0;
}
function cy(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const o of t) if (n[o] !== e[o]) return !1;
  return !0;
}
function Pa(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function _v(n, e, t, r) {
  const o = n.layout;
  if (o.mode === "all") return At;
  const i = Pa(o), s = Pr(r);
  for (const a of e) {
    if (a.builtin || a.id === At) continue;
    const l = Ut(t, a.layout).layout;
    if (l.mode === "custom" && Pa(l) === i && cy(ly(a), s))
      return a.id;
  }
  return null;
}
function uy(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function Wv(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = ((r = o.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(i);
    s || (s = { group: i, columns: [] }, t.set(i, s), e.push(s)), s.columns.push(o);
  }
  return e;
}
const rs = () => ({
  version: Ss,
  layout: null,
  activePresetId: null,
  presets: []
});
function jv() {
  return rs();
}
function Ba(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], o = t === "all" ? [] : r(e.order), i = t === "all" ? null : r(e.visible), s = r(e.frozen), a = Pr(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: o,
    visible: i,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function Vv(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return rs();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return rs();
  const t = e, r = Ba(t.layout), o = [], i = /* @__PURE__ */ new Set([At]);
  if (Array.isArray(t.presets))
    for (const l of t.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || i.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === Lr.toLowerCase()) continue;
      const u = Ba(c.layout);
      u && (i.add(c.id), o.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = t.activePresetId, a = typeof s == "string" && (s === At || o.some((l) => l.id === s)) ? s : null;
  return { version: Ss, layout: r, activePresetId: a, presets: o };
}
function Yv(n) {
  const e = {
    version: Ss,
    layout: n.layout ? hi(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: hi(t.layout) }))
  };
  return JSON.stringify(e);
}
function qv(n) {
  var i, s;
  const e = (a) => encodeURIComponent(a || ""), t = e(((i = n.userId) == null ? void 0 : i.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), o = e(n.gridKey.trim());
  return `${Ug}:${t}:${r}:${o}`;
}
function Gv(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), o = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), i = Math.min(r, o), s = Math.max(r, o), a = new Set(e.slice(i, s + 1)), l = [];
  if (t.forEach((f, h) => {
    a.has(f) && l.push(h);
  }), l.length === 0) return;
  const c = l[0], u = l[l.length - 1];
  if (u - c + 1 === l.length) {
    for (let f = c; f <= u; f++)
      if (!a.has(t[f])) return;
    return [c, u];
  }
}
function dy({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: o, reorderColumn: i } = n, s = kn("sm"), { iconButton: a, meta: l, menu: c } = Je(), u = 10 + a.icon + 6, f = 8 + a.box, h = I(null), d = Ye(() => new Set(r.lockedKeys), [r.lockedKeys]), p = Ye(() => new Set(r.frozenKeys), [r.frozenKeys]), g = r.visibleKeys.length, b = r.hiddenCount, w = Ye(() => Qg(r), [r]), x = Ye(() => {
    if (!e.trim()) return w;
    const P = new Set(
      uy(r.ordered.map((_) => _.spec), e).map((_) => _.key)
    );
    return w.map((_) => ({ ..._, columns: _.columns.filter((W) => P.has(W.spec.key)) })).filter((_) => _.columns.length > 0);
  }, [w, r.ordered, e]), S = de((E, P) => {
    if (d.has(E)) return !1;
    const _ = Br(r, E), W = _.indexOf(E), z = W + P;
    return W >= 0 && z >= 0 && z < _.length;
  }, [d, r]), N = I(/* @__PURE__ */ new Map()), k = I(/* @__PURE__ */ new Map()), v = de((E) => N.current.get(E) ?? null, []), [T, A] = he(null), C = de((E, P) => {
    if (i) {
      i(E, P);
      return;
    }
    const _ = ey(r, E, P);
    _ < 0 || A({ key: E, targetIndex: _, lastLayout: null, lastIndex: null });
  }, [i, r]);
  ge(() => {
    if (!T || T.lastLayout === r.layout) return;
    const P = Br(r, T.key).indexOf(T.key);
    if (P < 0) {
      A(null);
      return;
    }
    if (T.lastIndex !== null && P === T.lastIndex) {
      A(null);
      return;
    }
    const _ = ty(r, T.key, T.targetIndex);
    if (_ === 0) {
      A(null);
      return;
    }
    A({ ...T, lastLayout: r.layout, lastIndex: P }), o(T.key, _);
  }, [T, r, o]);
  const [H, $] = he(null);
  ge(() => {
    if (!H) return;
    const E = k.current.get(H);
    if (!E) {
      $(null);
      return;
    }
    E.focus({ preventScroll: !0 }), $(null);
  }, [H, r.visibleKeys]);
  const Q = Ye(() => x.flatMap(
    (E) => E.columns.map((P) => ({
      key: P.spec.key,
      zone: E.zone,
      draggable: !d.has(P.spec.key)
    }))
  ), [x, d]), B = Jg({
    rows: Q,
    rowElement: v,
    onReorder: C
  });
  return /* @__PURE__ */ L("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ L("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ L("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ m(Du, { style: { width: a.icon, height: a.icon }, className: "pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ m(
          "input",
          {
            ref: h,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (E) => t(E.target.value),
            placeholder: "Search columns, groups…",
            "aria-label": "Search columns",
            style: { ...s, paddingLeft: u, paddingRight: f },
            className: `w-full ${Zn("sm")}`,
            "data-glide-column-search": !0
          }
        ),
        e && /* @__PURE__ */ m(
          Wa,
          {
            "aria-label": "Clear column search",
            title: "Clear search",
            onClick: () => {
              var E;
              t(""), (E = h.current) == null || E.focus();
            },
            style: { width: a.box, height: a.box },
            className: "absolute right-1 top-1/2 -translate-y-1/2 rounded flex items-center justify-center text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ m(Ja, { style: { width: a.icon, height: a.icon }, "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ L("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ m(
          St,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: b === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ m(Uo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ m(
          St,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ m(lo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ m(
          St,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ m(lo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset widths"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ m(
      "div",
      {
        className: "max-h-[min(46vh,440px)] overflow-y-auto rounded-[var(--ui-radius-input)] border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]",
        "data-glide-column-list": !0,
        children: x.length === 0 ? /* @__PURE__ */ m("p", { style: { fontSize: l.fs }, className: "px-3 py-6 text-center text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : x.map((E) => /* @__PURE__ */ L(Tt.Fragment, { children: [
          /* @__PURE__ */ m(
            "div",
            {
              "data-glide-zone": E.zone,
              style: { fontSize: l.fs },
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: E.label
            }
          ),
          E.columns.map((P) => {
            const _ = P.spec.key, W = P.spec.label, z = P.visible, le = d.has(_), K = p.has(_), ue = z && g <= 1, ye = B.draggingKey === _;
            return /* @__PURE__ */ L(
              "div",
              {
                ref: (we) => {
                  we ? N.current.set(_, we) : N.current.delete(_);
                },
                "data-glide-order-row": _,
                "data-glide-column-row": _,
                "data-column-zone": E.zone,
                "data-column-visible": z ? "true" : "false",
                "data-dragging": ye ? "true" : void 0,
                "data-drop-target": B.draggingKey && B.overKey === _ ? "true" : void 0,
                style: { ...B.rowStyle(_), fontSize: c.row.fs },
                className: `flex items-center gap-2 px-2.5 py-1.5 hover:bg-[var(--ui-item-hover-bg)] ${ye ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : z ? "" : "opacity-60"}`,
                children: [
                  le ? /* @__PURE__ */ m("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ m(
                    Yg,
                    {
                      ref: (we) => {
                        we ? k.current.set(_, we) : k.current.delete(_);
                      },
                      label: W,
                      ...B.gripProps(_),
                      onKeyDown: (we) => {
                        if (we.key !== "ArrowUp" && we.key !== "ArrowDown") return;
                        we.preventDefault(), we.stopPropagation();
                        const U = we.key === "ArrowUp" ? -1 : 1;
                        S(_, U) && (o(_, U), $(_));
                      }
                    }
                  ),
                  le ? /* @__PURE__ */ L("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ m("span", { className: "truncate", title: W, children: W }),
                    P.spec.group && /* @__PURE__ */ m("span", { style: { fontSize: l.xsFs }, className: "shrink-0 font-normal text-[color:var(--ui-text-faint)]", children: P.spec.group })
                  ] }) : /* @__PURE__ */ m(
                    Va,
                    {
                      variant: "plain",
                      checked: z,
                      disabled: ue,
                      onChange: (we) => n.toggleColumn(_, we),
                      label: /* @__PURE__ */ L("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ m("span", { className: `truncate ${z ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: W, children: W }),
                        P.spec.group && /* @__PURE__ */ m("span", { style: { fontSize: l.xsFs }, className: "shrink-0 font-normal text-[color:var(--ui-text-faint)]", children: P.spec.group }),
                        !z && /* @__PURE__ */ m("span", { style: { fontSize: l.xsFs }, className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  le ? /* @__PURE__ */ L("span", { style: { fontSize: l.fs }, className: "inline-flex shrink-0 items-center gap-1 text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ m(zu, { style: { width: a.icon, height: a.icon }, "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : P.spec.identity && /* @__PURE__ */ m(
                    St,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: K,
                      disabled: !z,
                      onClick: () => n.setFrozen(_, !K),
                      "aria-label": K ? `Unfreeze ${W}` : `Freeze ${W}`,
                      title: K ? `Unfreeze ${W}` : `Freeze ${W}`,
                      children: K ? /* @__PURE__ */ m($u, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ m(Lu, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              _
            );
          })
        ] }, E.zone))
      }
    )
  ] });
}
function $c(n) {
  const e = iy(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === At && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = At);
  const o = r ? e.find((i) => i.id === r) ?? null : null;
  return o ? { presets: e, activeId: o.id, label: o.name } : { presets: e, activeId: null, label: "Custom" };
}
function fy(n, e, t) {
  const r = n.trim(), o = r.toLowerCase(), i = e.find((s) => s.builtin && s.name.trim().toLowerCase() === o);
  return i && i.id !== At ? `“${i.name}” is reserved for the built-in view.` : ay(r, e, { excludeId: t });
}
function hy({ open: n, onClose: e, model: t, theme: r }) {
  const o = rn(), i = r ?? (o == null ? void 0 : o.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = t, [f, h] = he(""), [d, p] = he(!1), g = I(null), b = I(0), w = Ye(
    () => $c(t),
    [t.resolved, t.presets, t.activePresetId]
  ), x = a.hiddenCount, S = a.visibleKeys.length, N = Ye(
    () => w.presets.map((E) => ({
      id: E.id,
      name: E.name,
      builtin: !!E.builtin
    })),
    [w.presets]
  );
  ge(() => {
    n && (h(""), p(!1), g.current = null);
  }, [n]);
  const k = de((E) => {
    p(E), E || (g.current = null);
  }, []), v = de((E) => {
    t.applyPreset(E);
  }, [t]), T = de(() => {
    b.current += 1;
    const E = `draft-view-${Date.now().toString(36)}-${b.current}`;
    return g.current = E, E;
  }, []), A = de((E, P) => {
    const _ = w.presets.find((le) => le.id === E);
    if (_ && (_.builtin || _.id === At))
      return "Built-in views cannot be renamed.";
    const W = E === g.current && !_, z = fy(P, w.presets, W ? null : E);
    if (z) return z;
    W ? (g.current = null, t.savePreset(P.trim())) : t.renamePreset(E, P.trim());
  }, [w.presets, t]), C = de((E) => {
    const P = w.presets.find((_) => _.id === E);
    !P || P.builtin || E === At || t.deletePreset(E);
  }, [w.presets, t]), { meta: H, iconButton: $ } = Je(), Q = /* @__PURE__ */ L(Vi, { children: [
    /* @__PURE__ */ m(
      "span",
      {
        style: { fontSize: H.mdFs },
        className: "mr-auto text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": x,
        children: x > 0 ? `${x} hidden · ${S} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ m($n, { variant: "hero", onClick: e, children: "Done" })
  ] }), B = /* @__PURE__ */ L(
    St,
    {
      variant: "subtle",
      size: "minimal",
      theme: i,
      "data-glide-current-view-trigger": !0,
      "data-glide-current-view": w.activeId ?? "custom",
      "aria-label": `Current view: ${w.label}`,
      title: "Column views",
      children: [
        /* @__PURE__ */ m("span", { className: "max-w-[220px] truncate", children: w.label }),
        /* @__PURE__ */ m(rr, { style: { width: $.icon, height: $.icon }, className: "shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ m(
    oi,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ m(Xa, {}),
      width: "max-w-[640px]",
      theme: r,
      footer: Q,
      children: /* @__PURE__ */ L("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ L("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ m("span", { style: { fontSize: H.fs }, className: "font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ m(
            yu,
            {
              open: d,
              onClose: k,
              items: N,
              activeId: w.activeId ?? "",
              onSelect: v,
              onRename: A,
              onDelete: C,
              onCreate: T,
              closeOnSelect: !0,
              theme: i,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: B
            }
          )
        ] }),
        /* @__PURE__ */ m(
          dy,
          {
            model: t,
            query: f,
            onQueryChange: h
          }
        )
      ] })
    }
  );
}
function Ka() {
  const n = Ya(bu());
  return /* @__PURE__ */ m(cd.Separator, { className: n.separator });
}
function Jv({
  model: n,
  extraItems: e,
  reveal: t = !1,
  compact: r = !1,
  theme: o,
  align: i = "left",
  presenceAnchor: s,
  className: a = "",
  label: l = "View columns",
  testId: c
}) {
  const u = rn(), f = bo(), h = f.menu.icon.glyph, d = o ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), p = d === "dark" ? "dark" : "light", [g, b] = he(!1), [w, x] = he(!1), S = I(null), { resolved: N, canResetWidths: k } = n, v = N.hiddenCount, T = Ye(
    () => $c(n),
    [n.resolved, n.presets, n.activePresetId]
  ), A = T.presets, C = T.activeId, H = v > 0 ? /* @__PURE__ */ m(
    "span",
    {
      "data-glide-hidden-count": !0,
      style: { fontSize: f.menu.group.fs },
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: v
    }
  ) : null, $ = v > 0 ? `${l} — ${v} hidden` : l, Q = de(() => {
    b(!1), x(!0);
  }, []), B = de(() => {
    var _;
    const P = (_ = S.current) == null ? void 0 : _.querySelector('button, [role="button"]');
    P == null || P.focus(), Q();
  }, [Q]), E = t ? /* @__PURE__ */ L(
    St,
    {
      theme: p,
      variant: "subtle",
      title: $,
      "aria-label": $,
      icon: /* @__PURE__ */ m(Uo, { width: h, height: h, className: "shrink-0" }),
      collapse: v === 0,
      revealOnHover: v === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        H,
        /* @__PURE__ */ m(rr, { style: { width: h - 2, height: h - 2 }, className: "shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ L(
    St,
    {
      theme: p,
      variant: "subtle",
      size: "minimal",
      title: $,
      "aria-label": $,
      icon: /* @__PURE__ */ m(Uo, { width: h, height: h, className: "shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        H,
        /* @__PURE__ */ m(rr, { style: { width: h - 2, height: h - 2 }, className: "shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ L("span", { ref: S, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ L(
      gi,
      {
        open: g,
        onOpenChange: b,
        width: "w-64",
        theme: d,
        align: i,
        trigger: E,
        children: [
          /* @__PURE__ */ m(
            Qr,
            {
              onClick: B,
              icon: /* @__PURE__ */ m(Xa, { width: h, height: h, className: "shrink-0" }),
              trailing: v > 0 ? /* @__PURE__ */ L("span", { "data-glide-hidden-count": !0, style: { fontSize: f.menu.group.fs }, className: "tabular-nums text-[color:var(--ui-text-faint)]", children: [
                v,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ m(
            Qr,
            {
              onClick: () => {
                n.showAll(), b(!1);
              },
              disabled: v === 0 && N.layout.mode === "all",
              icon: /* @__PURE__ */ m(Uo, { width: h, height: h, className: "shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ m(
            Qr,
            {
              onClick: () => {
                n.resetOrder(), k && n.resetWidths(), b(!1);
              },
              icon: /* @__PURE__ */ m(lo, { width: h, height: h, className: "shrink-0" }),
              children: k ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ m(Ka, {}),
          /* @__PURE__ */ m(vu, { id: "glide-column-views", label: "Column views", width: "w-64", children: A.map((P) => {
            const _ = C === P.id;
            return /* @__PURE__ */ m(
              Qr,
              {
                selected: _,
                onClick: () => {
                  n.applyPreset(P.id), b(!1);
                },
                trailing: _ ? /* @__PURE__ */ m(yi, { width: h, height: h, className: "shrink-0" }) : void 0,
                children: P.name
              },
              P.id
            );
          }) }),
          e ? /* @__PURE__ */ L(Sn, { children: [
            /* @__PURE__ */ m(Ka, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ m(
      hy,
      {
        open: w,
        onClose: () => x(!1),
        model: n,
        theme: p
      }
    )
  ] });
}
export {
  At as ALL_COLUMNS_PRESET_ID,
  Lr as ALL_COLUMNS_PRESET_NAME,
  St as Button,
  Iv as CardSection,
  ou as CheckMark,
  Va as Checkbox,
  hv as Checklist,
  Mv as ChromeHeader,
  Sv as ContentRow,
  Zv as ContextMenu,
  Qv as ContextMenuDivider,
  eb as ContextMenuItem,
  tb as ContextMenuSub,
  us as DATE_TIME_SUPPORTED_OPERATORS,
  Fd as DEFAULT_STAT_EXCLUDED_ROLES,
  zc as DRAG_ACTIVATION_DISTANCE,
  nb as DROPDOWN_MAX_HEIGHT,
  fv as DatePicker,
  nv as DateTimeEntryField,
  lv as DialogProvider,
  Yg as DragGrip,
  Qr as DropdownItem,
  gi as DropdownMenu,
  vu as DropdownSubmenu,
  rb as DropdownThemeContext,
  ob as FLOATING_ENGINE_STORAGE_KEY,
  Pg as FONTS,
  mv as FloatingChrome,
  ib as FloatingEngineProvider,
  Oy as FloatingSurface,
  dv as FloatingToggle,
  Kg as FontMenu,
  Rv as FormatToolbar,
  sv as FormulaBrowserDialog,
  iv as FormulaInput,
  vi as FormulaPreviewContent,
  ni as FormulaPreviewPopover,
  sb as GLIDE_ANNOTATION_FILL_GUARD,
  ab as GLIDE_ANNOTATION_KINDS,
  lb as GLIDE_ANNOTATION_LANE,
  cb as GLIDE_ANNOTATION_SEVERITIES,
  Ug as GLIDE_COLUMN_STORE_PREFIX,
  Ss as GLIDE_COLUMN_STORE_VERSION,
  ub as GLIDE_DEFAULT_FONT_SIZE,
  db as GLIDE_DEFAULT_HEADER_HEIGHT,
  fb as GLIDE_DEFAULT_ROW_HEIGHT,
  hb as GLIDE_FOCUS_QUIET_FILL,
  xw as GLIDE_KEYBOARD_MARGIN_PX,
  qy as GhostValueText,
  pb as GlideAnnotationIcon,
  mb as GlideAnnotationSummaryView,
  hy as GlideColumnManagerDialog,
  gb as GlidePeekOverlay,
  yb as GlideTableSection,
  Jv as GlideViewMenu,
  ti as IS_COARSE,
  vb as IS_TOUCH_CAPABLE,
  yu as ItemManagerDropdown,
  zy as KeyboardViewportPage,
  uv as LongPressMenuProvider,
  Jn as MORPH_EASE,
  qt as MORPH_MS,
  bb as MORPH_OPACITY_MS,
  xb as MenuDensityProvider,
  hu as MenuHighlightContext,
  wb as MenuSearchContext,
  oi as Modal,
  Vi as ModalFooter,
  $n as ModalFooterButton,
  kb as MorphActionField,
  Sb as MorphSearchField,
  Mb as NO_SELECTION_IDS,
  Av as NumberInput,
  By as NumericEntryField,
  Cb as OVERLAY_PROBE_SIZE,
  Ew as PENDING_DRAFT_ROW_FLAG,
  Tw as PENDING_DRAFT_ROW_KEY,
  Nb as PickerField,
  Eb as PopoutWindowContext,
  Tv as RICH_TEXT_STATE_IDLE,
  pv as RadioList,
  Lg as RichTextEditor,
  Tb as RowDisclosureButton,
  Wg as SCRUB_PX_PER_STEP,
  Gc as SearchMenu,
  kv as SectionHeader,
  wv as Seg,
  Rb as SelectionCheck,
  Ab as SelectionContext,
  Ib as SelectionFooter,
  jy as SelectionStatsBar,
  Cv as StructureControls,
  Fb as SubmenuContext,
  Ob as TAB_PILL,
  mh as TB_BTN,
  Ho as TB_BTN_ICON,
  gh as TB_DANGER,
  Ml as TB_DIVIDER,
  yh as TB_INPUT,
  xv as TB_NUM,
  bh as TB_PICKER,
  gv as TB_ROW_LABEL,
  vh as TB_SEG,
  yv as TB_TOGGLE,
  bv as TB_TOGGLE_OFF,
  vv as TB_TOGGLE_ON,
  vo as TOUCH_EDITABLE_FONT,
  lu as TabFace,
  Db as ThemeProvider,
  zb as ThemeScope,
  Sg as Token,
  kg as TokenChipView,
  Ag as TokenCompounds,
  _o as ToolButton,
  Gn as Tooltip,
  Dy as ViewportFrame,
  $b as ZOOM_FROM,
  _v as activeGlideColumnPresetId,
  lf as addClockMinutes,
  pl as applyCalendarOffset,
  Hv as applyGlideColumnPreset,
  Lb as buildEditCommitBatch,
  Pb as buildSearchMenuRows,
  ry as builtInAllColumnsPreset,
  Bb as buttonCloudOf,
  Kb as canEditRecordItem,
  ks as clampNumber,
  Cd as classifyNumericDraft,
  Kr as clientRectToLocal,
  Hb as clientRectsAreVisualRelative,
  ml as clockMinutes,
  _b as cloneOverlayClose,
  Wb as coarseCssVar,
  jb as coarsePx,
  Vb as coarseTokenCssVars,
  Yb as commitEditOperation,
  qb as composeEditedMultiText,
  Rw as composePendingDraftRows,
  $d as computeSelectionStats,
  Wd as computeSelectionStatsChunked,
  Gb as countHidden,
  Ld as countReducer,
  ov as createCatalogSuggestionProvider,
  Uy as createClockAdapter,
  Jy as createDateAdapter,
  Xy as createDurationAdapter,
  Jb as createEditSession,
  ww as createGlideOverlayBridge,
  su as createLocalPlatform,
  Py as createNumericAdapter,
  Ub as createPendingDraftRows,
  bf as dateTimeFieldPreview,
  Da as defaultGlideColumnLayout,
  _y as defaultSelectionStatReducers,
  jd as defaultSelectionStatView,
  Kv as deleteGlideColumnPreset,
  Xb as drawGlideAnnotationLane,
  Zb as editCellKey,
  jv as emptyGlideColumnStore,
  Ta as enterTarget,
  Ev as escapeHtml,
  af as formatClockTime,
  io as formatDateTimeOperator,
  Gy as formatDateValue,
  cf as formatDurationValue,
  Qb as formatGlideAnnotationCount,
  rl as formatNumericOperator,
  ex as formatPickerValues,
  Rr as formulaCatalogCategory,
  ji as formulaCatalogGroups,
  kf as formulaDecorationSegments,
  vl as formulaFragmentAt,
  tx as frameFromParts,
  nx as getCoarseScale,
  Ya as getDropdownClasses,
  Bn as getFloatingLayer,
  rx as getHardwareKeyboard,
  ox as getLastPointerType,
  qd as ghostCanReset,
  Yy as ghostOriginLabel,
  Yd as ghostPresentation,
  Gd as ghostResetLabel,
  Vd as ghostValue,
  Vy as ghostValueFromLayer,
  ix as glideAnnotationColor,
  sx as glideAnnotationLaneGeometry,
  ax as glideAnnotationSeverity,
  Aw as glideCellActionLabels,
  oy as glideColumnPresetList,
  ey as glideColumnReorderTargetIndex,
  qv as glideColumnStoreKey,
  Br as glideColumnZoneKeys,
  go as glideColumnZoneOfKey,
  Qg as glideColumnZones,
  lx as glideFocusQuietFill,
  Iw as glideHeaderChrome,
  kw as glideKeyboardBand,
  Sw as glideKeyboardRevealDelta,
  ay as glidePresetNameError,
  ly as glidePresetWidths,
  cx as glideRowCap,
  $y as glideRowTheme,
  ux as glideVerticalMetrics,
  Wv as groupGlideColumns,
  dx as groupSelectionState,
  xo as hasNumericSnapshotToken,
  fx as hasPickerMatch,
  Zn as inputCls,
  wf as insertFormulaText,
  hx as isCoarseBumped,
  qg as isDragActivated,
  px as isEditableElement,
  Fw as isGlideCellSelectable,
  mx as isGlideFocusQuietRow,
  Mn as isImeConfirm,
  oh as isInteractiveElement,
  Cr as isLinkedBoundary,
  Ow as isPendingDraftRow,
  gx as isPhoneViewport,
  Ds as isTouchLike,
  sl as iterateSelectionCells,
  yx as lastPickerSegment,
  es as linkedParentOf,
  ru as localOverlayPoint,
  vx as localOverlayViewportBox,
  bx as matchSearchItem,
  Hd as maxReducer,
  Bd as meanReducer,
  Qn as measureFloatingSpace,
  xx as measureKeyboardViewport,
  Ky as medianReducer,
  wx as menuAttributesOf,
  pi as menuThemeOf,
  Kd as minReducer,
  kx as mountGlideEditorLayer,
  Mw as mountModalGridLayer,
  zv as moveGlideColumn,
  Ng as nearestChainEdge,
  Oa as nearestDragTarget,
  Sx as nearestOverlayOrigin,
  ty as nextGlideColumnMove,
  Mx as normalizeEditOperation,
  Cx as normalizeGlideAnnotationCount,
  Ms as normalizeGlideColumnSpecs,
  fn as normalizeNumericExpression,
  Dw as normalizePendingDraftValidation,
  Oc as normalizeSpaces,
  Zc as observeFrame,
  Nx as orderByCatalogue,
  Ex as overlayLocalPoint,
  Tx as overlayMorphEnabled,
  Rx as overlayOriginFromRect,
  Ax as overlaySpaceFromRect,
  Ix as overlayViewportPoint,
  rf as parseCalendarOffset,
  sf as parseClockInput,
  nf as parseDateInput,
  ds as parseDurationInput,
  Vv as parseGlideColumnStore,
  Fx as parseSearchTags,
  df as parseTypedMathInput,
  zw as pendingDraftKeyOf,
  $w as pendingDraftRowPalette,
  Ox as pickerCommittedKeys,
  Dx as pickerItemKey,
  zx as pickerItemLabel,
  $x as pickerSegments,
  Zy as planDateTimeEntry,
  yf as planDateTimeFieldEntry,
  ev as planDateTimeMath,
  tv as planDateTimeMathAcrossTargets,
  Qy as planDateTimePaste,
  Lx as planEditOperation,
  il as planNumericEntry,
  Ly as planNumericPaste,
  Px as playOverlayClose,
  Bx as playOverlayOpen,
  Ea as preprocessTokenHtml,
  iy as presetListFor,
  gl as previewTypedMath,
  _d as rangeReducer,
  Kx as readFixedOrigin,
  Qc as readFrame,
  Hx as readOverlayOrigin,
  _x as readOverlaySpace,
  Gv as remapGlideSpan,
  Bv as renameGlideColumnPreset,
  ny as reorderGlideColumn,
  Lv as resetGlideColumnOrder,
  Wx as resolveCoarseTokens,
  Eg as resolveCompoundArrow,
  Sf as resolveFormulaBrowserAction,
  Lw as resolveGlideActionKey,
  Ut as resolveGlideColumns,
  jx as resolveGlideFocusRow,
  Vx as resolvePickerSegment,
  Yx as resolvePickerText,
  qx as resolveRecordEdit,
  Gx as revealElementInViewport,
  Dv as revealGlideColumns,
  fu as revealRowInScroller,
  Jx as safeAreaInsets,
  Ux as sameSelection,
  bg as sanitizeRichText,
  Pv as saveGlideColumnPreset,
  Cw as scrollPageToReveal,
  jg as scrubbedValue,
  bl as searchFormulaCatalog,
  uy as searchGlideColumns,
  Xx as searchMenuContent,
  au as segModeOf,
  Dd as selectionStatsRanges,
  Yv as serializeGlideColumnStore,
  Zx as setCoarseScale,
  $v as setGlideColumnFrozen,
  Qx as setSelected,
  Zg as showAllGlideColumns,
  Fv as snapshotGlideColumnLayout,
  rv as splitFormulaEntry,
  _g as steppedValue,
  Un as stripFormulaEntryPrefix,
  Nv as stripRichText,
  xg as stripTokenWrappers,
  ew as subscribeCoarseScale,
  Ps as substituteNumericSnapshotTokens,
  Pd as sumReducer,
  tw as summarizeGlideAnnotations,
  Pw as summarizePendingDraftIssues,
  nw as syncCoarseCssVars,
  Ov as toggleGlideColumn,
  rw as toggleSelected,
  xn as tokenChainAt,
  Nr as tokenChainAtBoundary,
  Mg as tokenIndexAt,
  mo as tokenKey,
  Cg as tokenLinkFlags,
  Tg as tokenSpaceMarkerRanges,
  Hy as uniqueCountReducer,
  ow as unknownPickerValues,
  iw as useAccordionItemIndent,
  hn as useCoarseItemTap,
  sw as useCoarseScale,
  aw as useCoarseSize,
  Je as useCoarseTokens,
  lr as useCurrentDocument,
  as as useCurrentWindow,
  av as useDialog,
  Yc as useDropdownPosition,
  bu as useDropdownTheme,
  yo as useFloatingEngineMode,
  cu as useFloatingLayer,
  is as useFloatingSurface,
  Bw as useGlideCellActionFocus,
  Wy as useGlideSelectionStats,
  lw as useHardwareKeyboard,
  _a as useIconButtonSize,
  kn as useInputSize,
  mu as useItemSize,
  mi as useKeyboardReveal,
  Ha as useKeyboardViewport,
  rn as useKitTheme,
  cw as useLastPointerType,
  cv as useLongPressOptOut,
  iu as useMenuDensity,
  uw as useMenuGroupSize,
  dw as useMenuHeaderSize,
  fw as useMenuHighlight,
  hw as useMenuSearch,
  bo as useMenuTokens,
  qc as useOverlayMorph,
  pw as useOverlayOrigin,
  nu as useOverlaySpace,
  gu as usePopoutWindow,
  ss as usePortalTarget,
  mw as useRevealRowOnOpen,
  gw as useSelection,
  yw as useSelectionContext,
  ph as useSlidingPill,
  bi as useToolbarChrome,
  Jg as useVerticalDragReorder,
  hd as useViewportFrame,
  Gg as verticalDragTransforms,
  Ku as visibleViewportClientRect,
  vw as visualViewportBox,
  Kw as withGlideActionFocus,
  Hw as withGlideCellSelectable
};
