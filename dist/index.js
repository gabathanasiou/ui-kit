"use client";
import { b as fr, N as zn, O as as, Q as ja, S as ls, T as bo, u as tn, U as Yc, V as qc, a as At, W as uo, X as bn, Y as Va, Z as Zn, _ as sr, $ as Rr, a0 as Ya, a1 as hi, a2 as Gc, a3 as pi, a4 as mi, a5 as qa, a6 as Vt, a7 as Qn, a8 as Jc, a9 as cs, aa as us, ab as Uc, ac as Xc, ad as Ls, ae as Zc, af as Qc, ag as eu, ah as ct, ai as ei, aj as ds, ak as tu, al as dn, am as Ga, an as ji, ao as nu, n as ru, ap as ou, I as iu, aq as su, ar as au, as as lu, at as cu, au as uu, av as du, aw as fu, ax as hu, ay as pu, az as mu, aA as gu, aB as Ja, aC as yu, aD as gi, aE as to, aF as vt, aG as vu, aH as xu, aI as bu } from "./chunks/RowDisclosure-D4RJP8O3.js";
import { C as Qv, r as ex, q as tx, aJ as nx, aK as rx, aL as ox, aM as ix, aN as sx, x as ax, y as lx, j as cx, z as ux, f as dx, e as fx, G as hx, A as px, B as mx, p as gx, o as yx, D as vx, aO as xx, M as bx, aP as wx, d as kx, c as Sx, aQ as Mx, aR as Cx, P as Nx, aS as Ex, R as Tx, aT as Rx, aU as Ax, aV as Ix, aW as Ox, aX as Fx, aY as Dx, aZ as $x, a_ as Lx, a$ as zx, b0 as Px, b1 as Bx, b2 as Kx, b3 as Hx, b4 as _x, b5 as Wx, b6 as jx, b7 as Vx, b8 as Yx, E as qx, k as Gx, b9 as Jx, F as Ux, ba as Xx, bb as Zx, bc as Qx, bd as eb, v as tb, H as nb, J as rb, K as ob, h as ib, w as sb, g as ab, be as lb, bf as cb, bg as ub, i as db, bh as fb, bi as hb, bj as pb, bk as mb, bl as gb, bm as yb, m as vb, bn as xb, bo as bb, L as wb, bp as kb, bq as Sb, br as Mb, bs as Cb, bt as Nb, bu as Eb, bv as Tb, bw as Rb, bx as Ab, by as Ib, bz as Ob, bA as Fb, bB as Db, bC as $b, bD as Lb, bE as zb, bF as Pb, bG as Bb, t as Kb, bH as Hb, bI as _b, bJ as Wb, bK as jb, bL as Vb, bM as Yb, bN as qb, bO as Gb, bP as Jb, s as Ub, bQ as Xb, bR as Zb, bS as Qb, bT as ew, bU as tw, bV as nw, bW as rw, bX as ow, bY as iw, bZ as sw, b_ as aw, l as lw, b$ as cw, c0 as uw, c1 as dw, c2 as fw } from "./chunks/RowDisclosure-D4RJP8O3.js";
import { jsx as g, jsxs as z, Fragment as xn } from "react/jsx-runtime";
import Et, { useRef as A, useState as ae, useCallback as se, useEffect as fe, useLayoutEffect as Ue, useId as Lr, useMemo as He, useImperativeHandle as Ua, useContext as wu, createContext as ku } from "react";
import * as Cr from "@radix-ui/react-dialog";
import { Check as yi, Copy as Xa, RotateCcw as fo, BookOpen as Su, X as Za, CornerDownLeft as zs, ChevronLeft as Mu, ChevronRight as Qa, ArrowUp as Cu, ArrowDown as Nu, CopyPlus as Eu, Trash2 as Tu, ChevronDown as ar, Underline as Ru, Strikethrough as Au, RemoveFormatting as Iu, Link as Ou, ChevronUp as Fu, GripVertical as Du, Search as $u, Eye as Jo, Lock as Lu, PinOff as zu, Pin as Pu, Columns3 as el } from "lucide-react";
import { o as fs, m as nr, k as Bu, v as Ku, d as Wr } from "./chunks/glide-overlay-CCv3ziiI.js";
import { G as pw, c as mw, g as gw, a as yw, s as vw } from "./chunks/glide-overlay-CCv3ziiI.js";
import { createPortal as hr } from "react-dom";
import { useFloating as Hu, autoUpdate as _u, offset as tl, flip as nl, shift as rl, computePosition as Wu } from "@floating-ui/react-dom";
import { mergeAttributes as ju, ReactNodeViewRenderer as Vu, NodeViewWrapper as Yu, useEditor as qu, EditorContent as Gu } from "@tiptap/react";
import { PluginKey as Kt, Plugin as fn, Selection as Ar, TextSelection as pt, NodeSelection as Tt, AllSelection as Ju } from "@tiptap/pm/state";
import { DecorationSet as no, Decoration as ol } from "@tiptap/pm/view";
import Uu from "@tiptap/starter-kit";
import Xu from "@tiptap/extension-placeholder";
import { TextStyle as Zu, FontFamily as Qu, FontSize as ed } from "@tiptap/extension-text-style";
import td from "@tiptap/extension-color";
import nd from "@tiptap/extension-link";
import rd from "@tiptap/extension-underline";
import od, { SuggestionPluginKey as id, exitSuggestion as sd } from "@tiptap/suggestion";
import { Mention as ad } from "@tiptap/extension-mention";
import { createRoot as ld } from "react-dom/client";
import { P as bw, y as ww, z as kw, g as Sw, c as Mw, l as Cw, A as Nw, B as Ew, C as Tw, p as Rw, r as Aw, E as Iw, u as Ow, w as Fw, q as Dw } from "./chunks/roles-CVhqGQUB.js";
import * as cd from "@radix-ui/react-dropdown-menu";
function Fy({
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
  const d = A(null), [p, m] = ae(null), x = se((N) => {
    m((M) => M && M.left === N.left && M.top === N.top && M.maxH === N.maxH && M.side === N.side ? M : N);
  }, []);
  fe(() => {
    n || m(null);
  }, [n]);
  const k = fr(), v = t ?? (n && k ? zn(k) : null);
  if (as({
    open: n,
    anchor: e,
    panelRef: d,
    layer: v,
    placement: r,
    gap: o,
    padding: i,
    maxHeight: s,
    minHeight: a,
    refreshKey: l,
    onPosition: x
  }), !n || !v) return null;
  const S = {
    position: "absolute",
    left: (p == null ? void 0 : p.left) ?? 0,
    top: (p == null ? void 0 : p.top) ?? 0,
    pointerEvents: "auto",
    visibility: p ? "visible" : "hidden",
    ...u
  };
  return hr(
    /* @__PURE__ */ g(
      "div",
      {
        ref: d,
        className: c,
        style: S,
        ...f ? { [f]: "" } : {},
        children: h
      }
    ),
    v
  );
}
const ud = typeof window < "u" ? Ue : fe, dd = { x: 0, y: 0, width: 0, height: 0 };
function fd(n, e) {
  return Math.abs(n.x - e.x) < 0.01 && Math.abs(n.y - e.y) < 0.01 && Math.abs(n.width - e.width) < 0.01 && Math.abs(n.height - e.height) < 0.01;
}
function hd(n, e = 16) {
  const t = fr(), r = n ?? (t ? zn(t) : null), [o, i] = ae(dd);
  ud(() => {
    if (!r) return;
    const a = r.ownerDocument, l = a == null ? void 0 : a.defaultView;
    if (!a || !l) return;
    let c = 0, u = !1;
    const f = (x) => typeof l.requestAnimationFrame == "function" ? l.requestAnimationFrame(x) : l.setTimeout(() => x(Date.now()), 16), h = (x) => {
      typeof l.cancelAnimationFrame == "function" ? l.cancelAnimationFrame(x) : l.clearTimeout(x);
    }, d = () => {
      if (c = 0, u) return;
      const x = nr(r).viewport;
      i((k) => fd(k, x) ? k : x);
    }, p = () => {
      u || c || (c = f(() => {
        u || d();
      }));
    };
    d();
    const m = fs(l, a, { onChange: p });
    return () => {
      u = !0, c && h(c), m();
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
  return hr(
    /* @__PURE__ */ g("div", { className: t, style: a, ...i, children: o }),
    s.layer
  );
}
const Ps = [
  "[data-modal-stack]",
  '[role="dialog"]',
  '[aria-modal="true"]',
  "dialog[open]"
].join(", "), pd = "[data-glide-overlay], [data-glide-overlay-layer]", md = 1;
function gd(n, e) {
  var r, o;
  const t = e.activeElement;
  return !t || t === e.body || t === e.documentElement || e.querySelector(Ps) || (r = t.closest) != null && r.call(t, Ps) ? !1 : n.contains(t) ? !0 : ((o = t.closest) == null ? void 0 : o.call(t, pd)) != null;
}
function $y({
  children: n,
  className: e,
  style: t,
  contentClassName: r,
  contentStyle: o,
  ...i
}) {
  var I, C;
  const s = A(null), a = A(0), l = fr(), [c, u] = ae(null);
  fe(() => {
    var B;
    const $ = ((B = s.current) == null ? void 0 : B.ownerDocument) ?? l ?? null;
    u($);
    const T = ($ == null ? void 0 : $.defaultView) ?? null;
    a.current <= 0 && T && Number.isFinite(T.innerHeight) && T.innerHeight > 0 && (a.current = T.innerHeight);
  }, [l]);
  const { viewport: f, editableActive: h } = ja({ doc: c }), d = (c == null ? void 0 : c.defaultView) ?? null, p = s.current, m = ((I = d == null ? void 0 : d.visualViewport) == null ? void 0 : I.scale) ?? 1, x = (d == null ? void 0 : d.innerHeight) ?? 0, k = (d == null ? void 0 : d.innerWidth) ?? 0;
  fe(() => {
    !d || h || Number.isFinite(x) && x > 0 && (a.current = x);
  }, [d, x, k, h]);
  const v = a.current > 0 ? a.current : x, S = c && d && h && f.height > 0 ? Bu(v, f.height, m) : 0, N = !!(c && d && p && h && gd(p, c) && S > md && Number.isFinite(v) && v > 0 && f.width > 0 && f.height > 0), M = (((C = d == null ? void 0 : d.visualViewport) == null ? void 0 : C.offsetTop) ?? 0) + f.height, b = N ? {
    ...t,
    position: "fixed",
    top: 0,
    left: 0,
    right: "auto",
    bottom: "auto",
    width: k,
    height: m > 1 ? Math.min(v, Math.max(v - S, M)) : f.height
  } : t, O = N ? { ...o, height: v, minHeight: v } : o;
  return /* @__PURE__ */ g(
    "div",
    {
      ref: s,
      className: e ? `ui-keyboard-viewport-page ${e}` : "ui-keyboard-viewport-page",
      style: b,
      "data-keyboard-viewport-page": "",
      ...N ? { "data-keyboard-viewport-active": "" } : {},
      ...i,
      children: /* @__PURE__ */ g(
        "div",
        {
          className: r ? `ui-keyboard-viewport-page-content ${r}` : "ui-keyboard-viewport-page-content",
          style: O,
          "data-keyboard-viewport-page-content": "",
          children: n
        }
      )
    }
  );
}
const yd = 0.88;
function Bs(n) {
  const e = n.replace("#", ""), t = e.length === 3 ? e.split("").map((r) => r + r).join("") : e;
  return /^[0-9a-f]{6}$/i.test(t) ? [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)] : null;
}
function vd(n, e, t) {
  const r = Bs(n), o = Bs(e);
  if (!r || !o) return e;
  const i = (s) => Math.round(r[s] * t + o[s] * (1 - t));
  return `#${[0, 1, 2].map((s) => i(s).toString(16).padStart(2, "0")).join("")}`;
}
function Ly(n) {
  const e = typeof (n == null ? void 0 : n.background) == "string" ? n.background.trim() : "", t = typeof (n == null ? void 0 : n.color) == "string" ? n.color.trim() : "", r = e || "#ffffff", o = t || "#000000";
  return {
    bgCell: r,
    bgCellMedium: vd(r, o, yd),
    textDark: o
  };
}
const xd = /^[0-9\s.()+\-*/×÷−]*$/, il = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/, bd = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)[eE][+-]?\d+$/;
function un(n) {
  return String(n ?? "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
}
function sl(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n === "-" ? "−" : "+";
}
function wo(n) {
  return /\b(?:CELL|ME)\b/i.test(String(n ?? ""));
}
function wd(n) {
  const t = String(n === 0 ? 0 : n);
  if (!/[eE]/.test(t)) return t;
  const r = t.startsWith("-"), o = r ? t.slice(1) : t, [i, s] = o.toLowerCase().split("e"), a = Number(s), [l, c = ""] = i.split("."), u = `${l}${c}`, f = l.length + a;
  let h;
  return f <= 0 ? h = `0.${"0".repeat(-f)}${u}` : f >= u.length ? h = `${u}${"0".repeat(f - u.length)}` : h = `${u.slice(0, f)}.${u.slice(f)}`, r ? `-${h}` : h;
}
function Ks(n, e) {
  const t = String(n ?? "");
  if (!wo(t)) return { ok: !0, expression: t };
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
  return /[A-Za-z_@]/.test(e) || !xd.test(e) ? !1 : /\d/.test(e) || wo(n);
}
function kd(n) {
  return il.test(un(n).trim());
}
function Sd(n) {
  return wo(n) || /[+\-*/()]/.test(n);
}
function Hs(n) {
  const e = n[0];
  if (!e) return null;
  const t = e === "×" ? "*" : e === "÷" ? "/" : e === "−" ? "-" : e === "+" || e === "-" || e === "*" || e === "/" ? e : null;
  return t ? { operator: t, rest: n.slice(1).trim() } : null;
}
function _s(n, e, t) {
  const r = un(e).trim();
  return {
    kind: "arithmetic",
    raw: n,
    expression: r,
    usesSnapshot: wo(r),
    ...t ? { explicit: !0 } : {}
  };
}
function Ws(n, e, t, r) {
  const o = un(t).trim();
  return {
    kind: "adjustment",
    raw: n,
    operator: e,
    operand: o,
    usesSnapshot: wo(o),
    ...r ? { explicit: !0 } : {}
  };
}
function Md(n) {
  if (bd.test(un(n))) return !1;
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
    const o = Hs(t);
    return o ? !o.rest || Oo(o.rest) ? Ws(t, o.operator, o.rest, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 } : { kind: "formula", raw: t, expression: t, explicit: !0 };
  }
  if (e.explicit === "arithmetic")
    return Oo(t) ? _s(t, t, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 };
  const r = Hs(t);
  if (r && r.operator !== "-")
    return e.directOperator === "literal" ? { kind: "literal", raw: t, text: t } : !r.rest || Oo(r.rest) ? Ws(t, r.operator, r.rest, !1) : { kind: "formula", raw: t, expression: un(t) };
  if (Oo(t)) {
    const o = un(t).trim();
    return kd(o) ? { kind: "literal", raw: t, text: o } : Sd(o) ? _s(t, o, !1) : { kind: "literal", raw: t, text: t };
  }
  return Md(t) ? { kind: "formula", raw: t, expression: t } : { kind: "literal", raw: t, text: t };
}
function Nd(n) {
  const e = un(String(n ?? "")).trim();
  if (!e) return { ok: !1, code: "invalid-expression", message: "Enter a number." };
  if (!il.test(e))
    return { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
}
function al(n) {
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
function Jr(n, e) {
  var o;
  const t = n.code && Ed.has(n.code) ? n.code : "host-rejected", r = ((o = n.message) == null ? void 0 : o.trim()) || e;
  return { code: t, message: r };
}
function Ti(n) {
  return n === 0 ? 0 : n;
}
function js(n, e) {
  return n.serialize ? n.serialize(e) : al(e);
}
function Vs(n) {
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
    const v = n.parseLiteral ? n.parseLiteral(e.raw) : Nd(e.raw);
    if (!v.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: Jr(v, "Enter a valid number.")
        }
      };
    if (!Number.isFinite(v.value))
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: { code: "non-finite", message: "Enter a finite number." }
        }
      };
    const S = Ti(v.value);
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
    const v = un(e.expression).trim(), S = Ks(v, t.snapshot);
    if (!S.ok)
      return {
        draft: e,
        target: { ...o, status: "invalid", error: S.error, usesSnapshot: e.usesSnapshot }
      };
    const N = Vs(S.expression);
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
    const M = n.evaluate(S.expression);
    if (!M.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: Jr(M, "Enter a valid calculation."),
          usesSnapshot: e.usesSnapshot
        }
      };
    let b = M.value;
    if (!Number.isFinite(b))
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
      const T = n.constrain(b, { kind: "arithmetic", targetKey: t.key });
      if (!T.ok)
        return {
          draft: e,
          target: {
            ...o,
            status: "invalid",
            error: Jr(T, "Enter a valid result."),
            usesSnapshot: e.usesSnapshot
          }
        };
      if (b = T.value, !Number.isFinite(b))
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
    b = Ti(b);
    const O = n.format(b), I = {
      left: v,
      right: "",
      result: O,
      text: `${v} → ${O}`
    }, C = typeof t.snapshot == "number" && Number.isFinite(t.snapshot), $ = e.usesSnapshot && C ? `This cell = ${n.format(t.snapshot)}` : void 0;
    return {
      draft: e,
      target: {
        ...o,
        status: "valid",
        computed: !0,
        value: b,
        text: js(n, b),
        display: O,
        equation: I,
        ...$ ? { detail: $ } : {},
        usesSnapshot: e.usesSnapshot
      }
    };
  }
  const i = e.operator, s = un(e.operand).trim();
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
  const a = Ks(s, t.snapshot);
  if (!a.ok)
    return {
      draft: e,
      target: { ...o, status: "invalid", operator: i, error: a.error, usesSnapshot: e.usesSnapshot }
    };
  const l = Vs(a.expression);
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
        error: Jr(u, "Enter a valid adjustment."),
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
    const v = n.constrain(h, {
      kind: "adjustment",
      operator: i,
      targetKey: t.key
    });
    if (!v.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          operator: i,
          error: Jr(v, "Enter a valid result."),
          usesSnapshot: e.usesSnapshot
        }
      };
    if (h = v.value, !Number.isFinite(h))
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
  const d = n.format(h), p = t.baseLabel ?? n.format(t.snapshot), m = `${sl(i)} ${s}`, x = {
    left: p,
    operator: i,
    right: m,
    result: d,
    text: `${p} ${m} → ${d}`
  }, k = e.usesSnapshot ? `This cell = ${n.format(t.snapshot)}` : void 0;
  return {
    draft: e,
    target: {
      ...o,
      status: "valid",
      computed: !0,
      value: h,
      text: js(n, h),
      display: d,
      equation: x,
      ...k ? { detail: k } : {},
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
function ll(n, e, t, r = {}) {
  const o = String(e ?? "").trim(), i = r.directOperator ?? n.directOperator ?? "adjustment", s = Cd(o, { ...r, directOperator: i });
  if (s.kind === "empty") return Ri(s, o, "empty");
  if (s.kind === "formula") {
    const v = Ri(s, o, "formula");
    return v.targets = t.map((S) => ({
      key: S.key,
      snapshot: S.snapshot,
      raw: o,
      kind: "formula",
      status: "formula",
      computed: !1
    })), v;
  }
  if (t.length === 0) return Ri(s, o, "empty");
  const l = t.map((v) => Ad(n, s, v, s.raw)).map((v) => v.target), c = l.find((v) => v.status === "invalid"), u = l.find((v) => v.status === "incomplete"), f = l.every((v) => v.status === "valid"), h = l[0], d = c ? "invalid" : u ? "incomplete" : f ? "valid" : "empty", p = {}, m = {};
  if (f)
    for (const v of l)
      v.value === void 0 || v.text === void 0 || (p[v.key] = v.value, m[v.key] = v.text);
  const x = c ?? u;
  return {
    ok: f,
    status: d,
    kind: s.kind,
    raw: o,
    ...s.kind === "arithmetic" || s.kind === "adjustment" ? { expression: s.kind === "arithmetic" ? s.expression : s.operand } : {},
    targets: l,
    updates: p,
    texts: m,
    ...h != null && h.display ? { display: h.display } : {},
    ...h != null && h.detail ? { detail: h.detail } : {},
    ...h != null && h.equation ? { equation: h.equation } : {},
    ...h != null && h.operator ? { operator: h.operator } : {},
    ...x != null && x.error ? { error: x.error } : {}
  };
}
function zy(n, e, t = {}) {
  const r = t.allowClear ?? !0;
  let o = 0, i;
  const s = [], a = {}, l = {};
  for (const u of e) {
    const f = String(u.raw ?? "").trim();
    if (!f) {
      if (r)
        s.push({ key: u.key, raw: f, blank: !0, status: "empty", text: "" }), l[u.key] = "";
      else {
        const m = {
          code: "incomplete-expression",
          message: "Enter a number — use 0 for zero."
        };
        o++, i || (i = m), s.push({ key: u.key, raw: f, blank: !0, status: "invalid", error: m });
      }
      continue;
    }
    const h = ll(
      n,
      f,
      [{ key: u.key, snapshot: u.snapshot, ...u.baseLabel !== void 0 ? { baseLabel: u.baseLabel } : {} }],
      t
    ), d = h.targets[0];
    if (!h.ok || !d || d.status !== "valid") {
      const m = h.error ?? (d == null ? void 0 : d.error) ?? (h.status === "formula" ? { code: "invalid-expression", message: "Formulas are not available in a plain numeric grid." } : { code: "invalid-expression", message: (d == null ? void 0 : d.status) === "incomplete" ? "Finish the calculation." : "Enter a valid number." });
      o++, i || (i = m), s.push({
        key: u.key,
        raw: f,
        blank: !1,
        status: h.status === "formula" ? "formula" : h.status === "incomplete" ? "incomplete" : "invalid",
        error: m,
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
      const r = Number(un(t));
      return Number.isFinite(r) ? { ok: !0, value: r } : { ok: !1, code: "invalid-expression", message: "Enter a valid calculation." };
    }),
    format: n.format ?? al
  };
  return n.parseLiteral && (e.parseLiteral = n.parseLiteral), n.constrain && (e.constrain = n.constrain), n.directOperator && (e.directOperator = n.directOperator), n.serialize && (e.serialize = n.serialize), e;
}
function vi({ preview: n, errorId: e, errorIsResult: t, placement: r }) {
  const o = n.error;
  return /* @__PURE__ */ z(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": o ? "true" : "false",
      className: r === "below" ? "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 text-xs leading-snug",
      children: [
        n.equation && /* @__PURE__ */ z("span", { className: "min-w-0 break-words tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
          n.equation.left,
          " ",
          n.equation.right,
          " → ",
          n.equation.result
        ] }),
        /* @__PURE__ */ g(
          "span",
          {
            "data-formula-result": !0,
            ...t ? { id: e, role: "alert" } : {},
            className: o ? "min-w-0 break-words font-semibold text-[color:var(--ui-danger-text)]" : "min-w-0 break-words font-semibold text-[color:var(--ui-text-strong)]",
            children: n.result
          }
        ),
        o && !t && /* @__PURE__ */ g("span", { id: e, role: "alert", className: "text-[color:var(--ui-danger-text)]", children: o }),
        n.detail && /* @__PURE__ */ g("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: n.detail })
      ]
    }
  );
}
function ti({ open: n, anchorRef: e, preview: t, errorId: r, errorIsResult: o }) {
  const [i, s] = ae(null), a = A(null), l = fr(), c = ls(), u = bo(), f = n && u === "next" && l ? zn(l) : null, h = u === "next" ? f : c ?? (l == null ? void 0 : l.body) ?? null, d = tn();
  fe(() => {
    n || s(null);
  }, [n]), Yc({
    anchorRef: e,
    panelRef: a,
    open: n && u === "legacy",
    maxHeight: 220,
    gap: 10,
    onPosition: s
  }), as({
    anchor: e,
    panelRef: a,
    layer: f,
    open: n && t !== null && u === "next",
    maxHeight: 220,
    gap: 10,
    onPosition: (m) => s({
      top: m.top,
      left: m.left,
      maxH: m.maxH,
      side: m.side === "top" ? "top" : "bottom",
      ready: m.ready
    })
  });
  const p = qc({
    visible: n,
    anchor: () => {
      const m = e.current;
      if (!m || !m.isConnected) return null;
      const x = m.getBoundingClientRect();
      return { left: x.left, top: x.top, width: x.width, height: x.height };
    },
    ref: a,
    cloneOnUnmount: !1
  });
  return !n || !t || !h ? null : hr(
    /* @__PURE__ */ g(
      "div",
      {
        ref: p,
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
          maxHeight: (i == null ? void 0 : i.maxH) ?? 220,
          zIndex: 10001,
          pointerEvents: "auto",
          visibility: i != null && i.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore overflow-y-auto scrollbar-custom rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] shadow-2xl",
        "data-formula-popover": !0,
        onPointerDown: (m) => m.stopPropagation(),
        onMouseDown: (m) => {
          m.preventDefault(), m.stopPropagation();
        },
        onClick: (m) => m.stopPropagation(),
        children: /* @__PURE__ */ g(vi, { preview: t, errorId: r, errorIsResult: o, placement: "popover" })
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
        result: `${o ?? (typeof r == "number" && Number.isFinite(r) ? e.format(r) : "")} ${sl(f)} …`,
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
  placeholder: m,
  bare: x = !1,
  className: k,
  inputClassName: v,
  inputStyle: S,
  previewPlacement: N = "popover",
  showLiteralPreview: M = !1,
  literalEnterMovement: b = "next-row",
  blockInvalidComputed: O = !0,
  commitOnBlur: I = !1,
  testId: C
}) {
  const $ = At(), T = A(null), B = A(!1), _ = Lr(), L = i == null ? void 0 : i.explicit, V = i == null ? void 0 : i.directOperator, U = He(
    () => ll(
      t,
      n,
      [{
        key: "field",
        snapshot: r ?? null,
        ...o !== void 0 ? { baseLabel: o } : {}
      }],
      {
        ...L !== void 0 ? { explicit: L } : {},
        ...V !== void 0 ? { directOperator: V } : {}
      }
    ),
    [t, n, r, o, L, V]
  ), { preview: Y, error: K } = Id(
    U,
    t,
    n,
    r,
    o,
    M
  ), H = !!Y && !d && !h, P = !!(Y != null && Y.error) && Y.error === Y.result, de = U.kind === "arithmetic" || U.kind === "adjustment", he = O && de && (U.status === "invalid" || U.status === "incomplete");
  Ue(() => {
    if (!u || d || h) return;
    const me = T.current;
    me && (me.focus(), f ? me.select() : me.setSelectionRange(me.value.length, me.value.length));
  }, []);
  const te = (me) => {
    if (d || h || he || B.current) return;
    B.current = !0;
    const De = U.targets[0];
    s == null || s({
      draft: n,
      kind: U.kind,
      status: U.status,
      ...(De == null ? void 0 : De.value) !== void 0 ? { value: De.value } : {},
      ...(De == null ? void 0 : De.text) !== void 0 ? { text: De.text } : {},
      computed: !!(De != null && De.computed),
      movement: me
    });
  }, je = (me) => {
    if (!(d || h) && (l == null ? void 0 : l(me)) !== !0) {
      if (me.key === "Escape") {
        me.preventDefault(), me.stopPropagation(), B.current = !0, a == null || a();
        return;
      }
      if (me.key === "Enter" && !me.shiftKey) {
        if (me.preventDefault(), me.stopPropagation(), bn(me) || he) return;
        const De = U.kind === "literal" || U.kind === "formula" || U.kind === "empty" ? b : "stay";
        te(De);
        return;
      }
      if (me.key === "Tab") {
        if (me.preventDefault(), me.stopPropagation(), he) return;
        te(me.shiftKey ? "prev-col" : "next-col");
      }
    }
  }, ve = x ? `ui-touch-editable w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${v ?? ""}` : `ui-touch-editable w-full min-w-0 tabular-nums ui-input disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default ${v ?? ""}`, Me = x ? {
    display: "block",
    height: "100%",
    minHeight: 16,
    resize: "none",
    whiteSpace: "pre",
    overflow: "hidden",
    fontSize: $.coarse ? uo : "inherit",
    lineHeight: $.coarse ? `${Math.max(20, $.input.sm.lineHeight)}px` : "16px",
    fontFamily: "inherit",
    color: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    caretColor: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    background: "transparent",
    ...S
  } : {
    fontVariantNumeric: "tabular-nums",
    resize: "none",
    overflow: "hidden",
    whiteSpace: "pre",
    ...d ? { opacity: 0.55, cursor: "not-allowed" } : {},
    ...h && !d ? { cursor: "default" } : {},
    ...S
  }, pe = /* @__PURE__ */ g(
    "textarea",
    {
      ref: T,
      rows: 1,
      wrap: "off",
      "data-numeric-entry": "",
      "data-numeric-kind": U.kind,
      "data-numeric-status": U.status,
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
      "aria-invalid": H && K ? !0 : void 0,
      "aria-describedby": H && (Y != null && Y.error) ? _ : void 0,
      placeholder: m,
      className: ve,
      style: Me,
      onChange: (me) => {
        B.current = !1, e(me.target.value);
      },
      onKeyDown: je,
      onBlur: () => {
        c == null || c(), I && !he && te("stay");
      }
    }
  );
  return x ? /* @__PURE__ */ z(xn, { children: [
    pe,
    N === "popover" && H && Y && /* @__PURE__ */ g(
      ti,
      {
        open: !0,
        anchorRef: T,
        preview: Y,
        errorId: _,
        errorIsResult: P
      }
    )
  ] }) : /* @__PURE__ */ z("div", { className: `flex min-w-0 flex-col gap-1 ${k ?? ""}`, children: [
    pe,
    N === "below" && H && Y && /* @__PURE__ */ g(
      vi,
      {
        preview: Y,
        errorId: _,
        errorIsResult: P,
        placement: "below"
      }
    ),
    N === "popover" && H && Y && /* @__PURE__ */ g(
      ti,
      {
        open: !0,
        anchorRef: T,
        preview: Y,
        errorId: _,
        errorIsResult: P
      }
    )
  ] });
}
const Od = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function Fd(n) {
  return !!n && typeof n == "object" && typeof n.has == "function";
}
function Fo(n, e) {
  const t = [];
  if (!Fd(n)) {
    if (Array.isArray(n))
      for (const r of n)
        Number.isInteger(r) && r >= 0 && r < e && t.push(r);
    return t;
  }
  for (const r of n)
    Number.isInteger(r) && r >= 0 && r < e && t.push(r);
  return t;
}
function Do(n, e, t, r) {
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
    r.push(...Do(Fo(n.rows, e), "rows", e, t)), r.push(...Do(Fo(n.columns, t), "columns", e, t));
  } else {
    const i = n, s = i.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...Do(Fo(i.rows, e), "rows", e, t)), r.push(...Do(Fo(i.columns, t), "columns", e, t));
  }
  const o = [];
  for (const i of r) {
    const s = Math.max(0, Math.trunc(i.x)), a = Math.max(0, Math.trunc(i.y)), l = Math.min(t, Math.trunc(i.x) + Math.trunc(i.width)) - s, c = Math.min(e, Math.trunc(i.y) + Math.trunc(i.height)) - a;
    l > 0 && c > 0 && o.push({ x: s, y: a, width: l, height: c });
  }
  return o;
}
function* cl(n, e) {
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
        const m = d * r + p;
        s.has(m) || s.set(m, h);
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
function $d(n, e) {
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
function ul(n, e) {
  const { bounds: t, revision: r, readCell: o, reducers: i } = n, s = t.hiddenRows instanceof Set ? t.hiddenRows : new Set(t.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Od), l = i.map((x) => x.init()), c = new Array(i.length).fill(0), u = new Array(i.length).fill(0);
  let f = 0, h = 0, d = 0, p = 0, m = null;
  return {
    addCell(x) {
      f++;
      const k = t.columns[x.colIndex];
      if (s.has(x.rowIndex) || !t.includeHiddenColumns && (k == null ? void 0 : k.hidden) === !0 || x.mergedCovered)
        return h++, { ok: !0 };
      const S = {
        rowKey: t.rowKeys[x.rowIndex],
        colKey: k.key,
        rowIndex: x.rowIndex,
        colIndex: x.colIndex
      };
      let N;
      try {
        N = o(S);
      } catch (b) {
        return m = b instanceof Error ? b.message : String(b), { ok: !1, error: m };
      }
      const M = $d(N, S);
      if (!M || M.role !== void 0 && a.has(M.role))
        return h++, { ok: !0 };
      d++, M.error !== void 0 && p++;
      for (let b = 0; b < i.length; b++) {
        const O = i[b];
        let I = !1;
        try {
          I = O.accepts(M);
        } catch {
          I = !1;
        }
        if (!I) {
          u[b]++;
          continue;
        }
        c[b]++;
        try {
          l[b] = O.add(l[b], M);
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
      if (m !== null)
        return {
          revision: r,
          status: "error",
          selectedCells: f,
          eligibleCells: 0,
          skippedCells: 0,
          errorCells: 0,
          stats: [],
          error: m
        };
      const x = i.map((k, v) => {
        const S = k.id;
        try {
          const N = k.finish(l[v]), M = c[v], b = N.status ?? (N.value === null ? M === 0 ? "empty" : "error" : "ok");
          return {
            id: S,
            value: N.value,
            ...N.unit !== void 0 ? { unit: N.unit } : {},
            contributing: M,
            skipped: u[v],
            status: b,
            ...N.error !== void 0 ? { error: N.error } : {}
          };
        } catch (N) {
          return {
            id: S,
            value: null,
            contributing: c[v],
            skipped: u[v],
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
        stats: x
      };
    }
  };
}
function Ld(n, e = {}) {
  var a, l;
  const { selection: t, bounds: r } = n, o = Math.max(1, Math.trunc(e.checkEvery ?? 512)), i = ul(n, e);
  let s = 0;
  for (const c of cl(t, r)) {
    if (s++, s % o === 0 && ((a = e.shouldCancel) != null && a.call(e))) return i.cancelled();
    if (!i.addCell(c).ok) return i.result();
    if (s % o === 0 && ((l = e.shouldCancel) != null && l.call(e))) return i.cancelled();
  }
  return i.result();
}
function ko(n, e) {
  return n.error !== void 0 || n.blank === !0 || typeof n.value != "number" || !Number.isFinite(n.value) || e.kind !== void 0 && n.kind !== e.kind || e.unit !== void 0 && n.unit !== e.unit ? !1 : e.accepts ? e.accepts(n) : !0;
}
function dl() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function fl(n, e) {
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
function zd(n = {}) {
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
    accepts: (e) => ko(e, n),
    init: dl,
    add: fl,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function Bd(n = {}) {
  return {
    id: n.id ?? "mean",
    accepts: (e) => ko(e, n),
    init: dl,
    add: fl,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function hl(n, e) {
  return {
    id: e.id ?? n,
    accepts: (t) => ko(t, e),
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
  return hl("min", n);
}
function Hd(n = {}) {
  return hl("max", n);
}
function _d(n = {}) {
  return {
    id: n.id ?? "range",
    accepts: (e) => ko(e, n),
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
    accepts: (t) => ko(t, n),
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
function Ys(n) {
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
  const e = Math.max(1, Math.trunc(n.maxDistinct ?? 5e4)), t = n.accepts ?? ((o) => o.error === void 0 && o.blank !== !0 && o.value !== null && o.value !== void 0), r = n.keyOf ?? ((o) => Ys(o.value));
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
      const a = typeof s == "string" ? s : Ys(s);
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
  return t(n.count, !0) && e.push(zd()), t(n.sum, !0) && e.push(Pd()), t(n.mean, !0) && e.push(Bd()), t(n.min, !0) && e.push(Kd()), t(n.max, !0) && e.push(Hd()), t(n.range, !0) && e.push(_d()), e;
}
function Wd(n, e = {}) {
  const t = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let o = !1;
  const i = () => {
    var l;
    return o || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = ul(n, e);
  return {
    promise: new Promise((l) => {
      if (i()) {
        l(s.cancelled());
        return;
      }
      const c = cl(n.selection, n.bounds), u = () => {
        var d, p;
        if (i()) {
          l(s.cancelled());
          return;
        }
        const f = Date.now();
        let h = 0;
        for (; h < t; ) {
          const m = c.next();
          if (m.done) {
            const k = s.result();
            if (i()) {
              l(s.cancelled());
              return;
            }
            (d = e.onDone) == null || d.call(e, k), l(k);
            return;
          }
          if (h++, !s.addCell(m.value).ok) {
            const k = s.result();
            i() || (p = e.onDone) == null || p.call(e, k), l(k);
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
function qs(n) {
  return n.status === "cancelled" ? { status: "idle", result: null } : {
    status: n.status === "error" ? "error" : n.status === "empty" ? "empty" : "ready",
    result: n,
    ...n.error !== void 0 ? { error: n.error } : {}
  };
}
function Wy(n, e = {}) {
  const t = e.enabled ?? !0, r = e.chunked ?? !0, o = e.chunkSize, [i, s] = ae({ status: "idle", result: null });
  return fe(() => {
    if (!t || !n) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = Ld(n);
      return s(qs(c)), () => {
        a = !1;
      };
    }
    const l = Wd(n, {
      ...o !== void 0 ? { chunkSize: o } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(qs(c));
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
  const { icon: f, box: h } = Va(), [d, p] = ae(null), m = A(null);
  if (fe(() => () => {
    m.current && clearTimeout(m.current);
  }, []), n.status === "idle") return null;
  const x = u ? { "data-testid": u } : {};
  if (n.status === "pending")
    return /* @__PURE__ */ g(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": t,
        "aria-busy": "true",
        "data-stats-status": "pending",
        className: `${$o} ${c}`,
        children: /* @__PURE__ */ g("span", { className: "text-[color:var(--ui-text-muted)]", children: o })
      }
    );
  if (n.status === "error" || !n.result) {
    const M = n.error ?? ((N = n.result) == null ? void 0 : N.error) ?? i;
    return /* @__PURE__ */ g(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": t,
        "data-stats-status": "error",
        className: `${$o} ${c}`,
        children: /* @__PURE__ */ g("span", { className: "text-[color:var(--ui-danger-text)]", role: "alert", children: M })
      }
    );
  }
  const k = n.result, v = n.status === "empty" ? [] : k.stats.filter((M) => M.status !== "empty" && M.contributing > 0).map((M) => {
    const b = e(M, k);
    return { stat: M, view: typeof b == "string" ? { text: b } : b };
  }).filter((M) => M.view.text.trim().length > 0);
  if (v.length === 0)
    return /* @__PURE__ */ g(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": t,
        "data-stats-status": "empty",
        className: `${$o} ${c}`,
        children: /* @__PURE__ */ g("span", { className: "text-[color:var(--ui-text-muted)]", children: r })
      }
    );
  const S = (M, b) => {
    var I;
    const O = b.copyText ?? b.text;
    try {
      a ? a(O, M) : (I = navigator.clipboard) == null || I.writeText(O).catch(() => {
      });
    } catch {
    }
    p(M.id), m.current && clearTimeout(m.current), m.current = setTimeout(() => {
      m.current = null, p(null);
    }, 1200);
  };
  return /* @__PURE__ */ g(
    "div",
    {
      ...x,
      role: "status",
      "aria-label": t,
      "data-stats-status": "ready",
      className: `${$o} flex-wrap ${c}`,
      children: v.map(({ stat: M, view: b }) => {
        const O = !l && b.copyable !== !1 && (b.copyText ?? b.text).length > 0, I = d === M.id;
        return /* @__PURE__ */ z(
          "span",
          {
            "data-stat-id": M.id,
            "data-stat-status": M.status,
            className: "inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ g(
                "span",
                {
                  "aria-label": b.ariaLabel,
                  className: M.status === "error" ? "tabular-nums text-[color:var(--ui-danger-text)]" : M.status === "mixed" ? "tabular-nums text-[color:var(--ui-warning-text)]" : "tabular-nums text-[color:var(--ui-text)]",
                  children: b.text
                }
              ),
              O && /* @__PURE__ */ g(
                "button",
                {
                  type: "button",
                  "aria-label": I ? "Copied" : s ? s(M) : `Copy ${M.id}`,
                  title: I ? "Copied" : "Copy value",
                  "data-copy-stat": M.id,
                  onMouseDown: (C) => C.preventDefault(),
                  onClick: () => S(M, b),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)]",
                  style: { width: h, height: h },
                  children: I ? /* @__PURE__ */ g(yi, { size: f, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ g(Xa, { size: f, strokeWidth: 2, "aria-hidden": !0 })
                }
              )
            ]
          },
          M.id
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
const pl = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function Yy(n) {
  return pl[n];
}
function Yd(n) {
  var a, l;
  const e = n.origin === "computed" || n.origin === "inherited" || n.origin === "default", t = n.origin === "relative", r = pl[n.origin], o = (a = n.explanation) == null ? void 0 : a.trim(), i = (l = n.rawOverride) == null ? void 0 : l.trim();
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
  const { icon: l, box: c } = Va(), u = Yd(n), f = e(n.value), h = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", d = !!t && qd(n), p = r || Gd(n), m = /* @__PURE__ */ z(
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
        /* @__PURE__ */ g("span", { className: "tabular-nums", children: f }),
        u.showExpression && o !== !1 && /* @__PURE__ */ g(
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
  return /* @__PURE__ */ z(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": n.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ g(Zn, { content: u.sourceText, children: m }) : m,
        d && /* @__PURE__ */ g(
          "button",
          {
            type: "button",
            "aria-label": p,
            title: p,
            "data-ghost-reset": !0,
            onMouseDown: (x) => x.preventDefault(),
            onClick: () => t == null ? void 0 : t(n),
            className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
            style: { width: c, height: c },
            children: /* @__PURE__ */ g(fo, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const Yt = 1900, qt = 2100;
function lr(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function cn(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function rr(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, o = Number(e[3]);
  return r < 0 || r > 11 || o < 1 || o > lr(t, r) ? null : { year: t, month: r, day: o };
}
function ml(n, e, t) {
  const r = n * 12 + e + t;
  let o = Math.floor(r / 12), i = (r % 12 + 12) % 12;
  return o < Yt && (o = Yt, i = 0), o > qt && (o = qt, i = 11), { year: o, month: i };
}
function Xn(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < Yt || r.year > qt ? null : r;
}
function Vi(n, e) {
  const t = ml(n.year, n.month, e);
  if (t.year < Yt || t.year > qt) return null;
  const r = Math.min(n.day, lr(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Ud(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Xd(n, e, t = {}) {
  const r = rr(n);
  if (!r) return n;
  let o = r;
  switch (e) {
    case "ArrowLeft":
      o = Xn(r, -1);
      break;
    case "ArrowRight":
      o = Xn(r, 1);
      break;
    case "ArrowUp":
      o = Xn(r, -7);
      break;
    case "ArrowDown":
      o = Xn(r, 7);
      break;
    case "Home":
      o = Xn(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      o = Xn(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      o = Vi(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      o = Vi(r, t.shiftKey ? 12 : 1);
      break;
  }
  return o ? cn(o.year, o.month, o.day) : n;
}
const Zd = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function gl(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Zd);
}
function Qd(n, e) {
  const t = rr(n);
  return t ? gl(t.year, t.month, t.day, e) : n;
}
function Ur(n, e, t) {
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
  const o = gl(n, e, t, r.locale);
  return r.today ? `${o}, ${ef(r.locale)}` : o;
}
const hs = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function Fe(n, e) {
  return { status: "invalid", code: n, message: e };
}
function Gs(n, e, t) {
  return n < Yt || n > qt ? Fe("out-of-range", `Date must be between ${Yt} and ${qt}.`) : e < 0 || e > 11 || t < 1 || t > lr(n, e) ? Fe("invalid", "Enter a valid date.") : { status: "valid", value: cn(n, e, t) };
}
function nf(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (r) {
    const a = Number(r[1]), l = Number(r[2]) - 1, c = Number(r[3]);
    return l < 0 || l > 11 || c < 1 || c > lr(a, l) ? Fe("invalid", "Enter a valid date.") : Gs(a, l, c);
  }
  if (!e.order)
    return /^(?:\d{1,2}[/.]\d{1,2}[/.]\d{4}|\d{4}[/.]\d{1,2}[/.]\d{1,2})$/.test(t) ? Fe("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.") : Fe("invalid", "Enter a date as YYYY-MM-DD.");
  let o, i, s;
  if (e.order === "ymd") {
    const a = /^(\d{4})[/.](\d{1,2})[/.](\d{1,2})$/.exec(t);
    if (!a) return Fe("invalid", "Enter a date as YYYY-MM-DD.");
    o = Number(a[1]), i = Number(a[2]) - 1, s = Number(a[3]);
  } else {
    const a = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t);
    if (!a) return Fe("invalid", "Enter a date as YYYY-MM-DD.");
    const l = Number(a[1]), c = Number(a[2]);
    o = Number(a[3]), s = e.order === "dmy" ? l : c, i = e.order === "dmy" ? c - 1 : l - 1;
  }
  return i < 0 || i > 11 || s < 1 || s > lr(o, i) ? Fe("invalid", "Enter a valid date.") : Gs(o, i, s);
}
function Gy(n, e = "iso") {
  const t = rr(n);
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
  if (/^\s*[+-]/.test(e)) return Fe("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(e))
    return Fe("date-time-unit", "Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.");
  const t = e.replace(/\s+and\s+/g, " ").trim(), r = /(\d+)\s*(mo|[dwy])/g;
  let o = 0, i = 0, s = 0, a = 0, l;
  for (; (l = r.exec(t)) !== null; ) {
    if (t.slice(a, l.index).trim() !== "")
      return Fe("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    s++;
    const c = Number(l[1]);
    if (!Number.isSafeInteger(c)) return Fe("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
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
  return s === 0 || t.slice(a).trim() !== "" ? Fe("invalid", "Enter a calendar offset like 1d, 2w or 1mo.") : !Number.isSafeInteger(o) || !Number.isSafeInteger(i) ? Fe("invalid", "Calendar offset is too large.") : { status: "valid", value: { months: o, days: i } };
}
function yl(n, e) {
  const t = rr(n);
  if (!t) return Fe("invalid", "Enter a valid ISO date.");
  if (t.year < Yt || t.year > qt)
    return Fe("out-of-range", `Date must be between ${Yt} and ${qt}.`);
  let r = t;
  if (e.months !== 0) {
    const o = Vi(r, e.months);
    if (!o) return Fe("out-of-range", `Date must be between ${Yt} and ${qt}.`);
    r = o;
  }
  if (e.days !== 0) {
    const o = Xn(r, e.days);
    if (!o) return Fe("out-of-range", `Date must be between ${Yt} and ${qt}.`);
    r = o;
  }
  return { status: "valid", value: cn(r.year, r.month, r.day) };
}
const of = /^([01]\d|2[0-3]):([0-5]\d)$/;
function sf(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (e.startsWith("+") || e.startsWith("-"))
    return Fe("invalid-clock", "Enter a concrete clock time like 7:30 or 19:30.");
  const t = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(e);
  if (!t) return Fe("invalid-clock", "Enter a clock time like 7:30, 730 or 19:30.");
  let r = Number(t[1]);
  const o = t[2] !== void 0 ? Number(t[2]) : 0;
  if (!Number.isInteger(r) || o > 59)
    return Fe("invalid-clock", "Enter a valid clock time.");
  const i = t[3];
  if (i) {
    if (r < 1 || r > 12) return Fe("invalid-clock", "AM/PM clock hours run 1–12.");
    i.startsWith("p") && r !== 12 && (r += 12), i.startsWith("a") && r === 12 && (r = 0);
  } else if (r > 23)
    return Fe("invalid-clock", "Enter a clock time between 00:00 and 23:59.");
  return { status: "valid", value: `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}` };
}
function vl(n) {
  const e = of.exec(String(n ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function af(n, e = "24h") {
  const t = vl(n);
  if (t === null) return String(n ?? "");
  const r = Math.floor(t / 60), o = t % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(o).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}`;
}
function lf(n, e) {
  const t = vl(n);
  if (t === null || !Number.isFinite(e)) return null;
  const r = t + e, o = Math.floor(r / 1440), i = (r % 1440 + 1440) % 1440, s = Math.floor(i / 60), a = i % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: o,
    totalMinutes: r
  };
}
function ps(n, e = {}) {
  let t = String(n ?? "").trim().toLowerCase();
  if (!t) return { status: "empty" };
  let r = 1;
  if (t.startsWith("-") || t.startsWith("+")) {
    if (!e.allowNegative) return Fe("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
    if (r = t.startsWith("-") ? -1 : 1, t = t.slice(1).trim(), !t) return Fe("invalid-duration", "Enter an elapsed duration.");
  }
  if (e.allowElapsedColon) {
    const a = /^(\d+):([0-5]\d)$/.exec(t);
    if (a) {
      const l = Number(a[1]) * 60 + Number(a[2]);
      return { status: "valid", value: r * l };
    }
  }
  if (/\d\s*(?:mo|[dwy])/.test(t))
    return Fe("invalid-duration", "Use hours (h) and minutes (m) for elapsed durations.");
  const o = t.replace(/\s+and\s+/g, " ").trim();
  if (/^\d+$/.test(o)) {
    const a = Number(o);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : Fe("invalid-duration", "Duration is too large.");
  }
  const i = /^(\d+)\s*m$/.exec(o);
  if (i) {
    const a = Number(i[1]);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : Fe("invalid-duration", "Duration is too large.");
  }
  const s = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(o);
  if (s) {
    const a = Number(s[1]), l = s[2] !== void 0 ? Number(s[2]) : 0;
    if (l > 59) return Fe("invalid-duration", "Enter minutes below 60 (use 1h 30m, not 1h 90m).");
    const c = a * 60 + l;
    return Number.isSafeInteger(c) ? { status: "valid", value: r * c } : Fe("invalid-duration", "Duration is too large.");
  }
  return Fe("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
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
function ao(n) {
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
  const i = o.value, s = e === "-" ? { months: -i.months, days: -i.days } : i, l = (r ?? yl)(n, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function pf(n, e, t) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = ps(t);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const o = e === "-" ? -r.value : r.value, i = lf(n, o);
  return i ? { ok: !0, value: i.time, dayCarry: i.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function mf(n, e, t, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = ps(t);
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
function xl(n, e, t) {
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
  const a = n.format(e), l = n.format(s.value), c = ao(o);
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
  const e = n.shift ?? yl;
  return {
    kind: "date",
    supportedOperators: hs.date,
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
    supportedOperators: hs.clock,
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
    supportedOperators: hs.duration,
    parse: n.parse ?? ps,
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
function bl(n, e) {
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
    const p = xl(d.adapter, d.value, t);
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
      const m = { code: p.code, message: p.message };
      s || (s = m), o.push({ key: d.key, base: d.value, error: m });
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
  return bl(r, t);
}
function tv(n, e) {
  return bl(n, e);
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
    const d = xl(n, e, s);
    if (d.status === "empty")
      return { kind: "math", status: "incomplete", draft: o, ...h ? { left: h } : {} };
    if (d.status === "incomplete")
      return {
        kind: "math",
        status: "incomplete",
        draft: o,
        ...h ? { left: h } : {},
        operator: d.operator,
        right: `${ao(d.operator)} `
      };
    if (d.status === "invalid")
      return {
        kind: "math",
        status: "invalid",
        draft: o,
        ...h ? { left: h } : {},
        ...d.operator ? { operator: d.operator } : {},
        ...d.operator && h ? { right: `${ao(d.operator)} ${s.slice(1).trim()}` } : {},
        error: { code: d.code, message: d.message }
      };
    const p = r.baseIsLinked === !0, m = p ? (u = n.anchor) == null ? void 0 : u.fixedOverrideNote : void 0, x = ao(d.operator);
    return {
      kind: "math",
      status: "valid",
      draft: o,
      value: d.value,
      display: n.format(d.value),
      ...h ? { left: h } : {},
      right: `${x} ${d.operandRaw}`,
      operator: d.operator,
      operandRaw: d.operandRaw,
      ...d.dayCarry !== void 0 ? { dayCarry: d.dayCarry } : {},
      ...p ? { fixedOverride: !0 } : {},
      ...m ? { note: m } : {}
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
function xf(n, e, t = {}) {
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
    const o = n.left ?? t.baseLabel ?? "", i = n.right ?? `${ao(n.operator)} ${n.operandRaw}`, s = n.display ?? e.format(n.value), a = [];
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
function bf(n, e, t) {
  var o;
  if (n.kind === "live") {
    const i = ((o = t.livePreview) == null ? void 0 : o.call(t, n.draft)) ?? null;
    return { preview: i, error: !!(i != null && i.error) };
  }
  const r = xf(n, e, {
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
  readOnly: m = !1,
  disabled: x = !1,
  ariaLabel: k = "Value",
  placeholder: v,
  bare: S = !1,
  variant: N,
  className: M,
  inputClassName: b,
  inputStyle: O,
  previewPlacement: I = "popover",
  showPreviewWhen: C = "always",
  showLiteralPreview: $ = !1,
  commitOnBlur: T = !1,
  tabBehavior: B = "native",
  enterMovement: _ = "stay",
  testId: L
}) {
  const V = At(), U = sr("md"), Y = A(null), K = A(!1), H = A(!1), [P, de] = ae(!1), he = Lr(), te = He(
    () => yf(t, r ?? null, n, {
      directOperator: o,
      ...i ? { keepsLiveExpression: i } : {},
      baseIsLinked: s
    }),
    [t, r, n, o, i, s]
  ), je = He(
    () => r == null ? void 0 : t.format(r),
    [t, r]
  ), ve = bf(te, t, {
    showLiteralPreview: $,
    ...je !== void 0 ? { baseLabel: je } : {},
    ...a ? { livePreview: a } : {}
  }), pe = te.kind === "plain" && te.status === "valid" && r !== null && r !== void 0 && Object.is(te.value, r) ? null : ve.preview, me = ve.error, De = te.status === "invalid" || te.status === "incomplete", wt = !x && !m && (C === "always" || P || De && n.trim() !== ""), Te = !!pe && wt, X = N ?? (S ? "bare" : "field"), Q = !!(pe != null && pe.error) && pe.error === pe.result, le = De;
  Ue(() => {
    if (!d || x || m) return;
    const q = Y.current;
    q && (q.focus(), p ? q.select() : q.setSelectionRange(q.value.length, q.value.length));
  }, []);
  const ke = (q) => {
    if (x || m || le || K.current) return;
    K.current = !0;
    const $e = {
      draft: n,
      kind: te.kind,
      status: te.status,
      raw: te.kind === "live" ? te.raw ?? te.draft : te.status === "empty" ? "" : te.draft,
      movement: q
    };
    te.value !== void 0 && ($e.value = te.value), te.display !== void 0 && ($e.display = te.display), te.fixedOverride && ($e.fixedOverride = !0), te.dayCarry !== void 0 && ($e.dayCarry = te.dayCarry), l == null || l($e);
  }, ze = (q) => {
    var $e;
    if (!(x || m) && (u == null ? void 0 : u(q)) !== !0) {
      if (q.key === "Escape") {
        q.preventDefault(), q.stopPropagation(), K.current = !0, H.current = !0, ($e = Y.current) == null || $e.blur(), c == null || c();
        return;
      }
      if (q.key === "Enter" && !q.shiftKey) {
        if (bn(q) || (q.preventDefault(), q.stopPropagation(), le)) return;
        ke(_);
        return;
      }
      if (q.key === "Tab" && B === "move") {
        if (q.preventDefault(), q.stopPropagation(), le) return;
        ke(q.shiftKey ? "prev" : "next");
      }
    }
  }, Ce = () => {
    if (de(!1), H.current) {
      H.current = !1, K.current = !1, f == null || f();
      return;
    }
    T && !le && ke("stay"), f == null || f();
  }, tt = Te && me ? "border-[color:var(--ui-danger-text)]" : "", Ve = V.coarse ? {
    fontSize: uo,
    lineHeight: `${Math.max(20, V.input.sm.lineHeight)}px`
  } : {}, st = X === "bare" ? `ui-touch-editable w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${b ?? ""}` : X === "inline" ? `ui-touch-editable w-full min-w-0 rounded-[var(--ui-radius-input)] border border-transparent bg-transparent px-1.5 py-0.5 text-xs leading-5 tabular-nums outline-none transition-colors hover:bg-[var(--ui-input-hover-bg)] focus:border-[color:var(--ui-input-focus-border)] focus:bg-[var(--ui-input-focus-bg)] disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${tt} ${b ?? ""}` : `${Rr("md")} w-full min-w-0 tabular-nums disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${tt} ${b ?? ""}`, w = X === "bare" ? {
    display: "block",
    width: "100%",
    height: "100%",
    minHeight: 16,
    padding: 0,
    margin: 0,
    border: 0,
    outline: "none",
    background: "transparent",
    fontSize: V.coarse ? uo : "inherit",
    lineHeight: V.coarse ? `${Math.max(20, V.input.sm.lineHeight)}px` : "16px",
    fontFamily: "inherit",
    color: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    caretColor: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    ...O
  } : {
    ...X === "field" ? U : Ve,
    fontVariantNumeric: "tabular-nums",
    ...x ? { opacity: 0.55, cursor: "not-allowed" } : {},
    ...m && !x ? { cursor: "default" } : {},
    ...O
  }, R = /* @__PURE__ */ g(
    "input",
    {
      ref: Y,
      type: "text",
      "data-datetime-entry": "",
      "data-datetime-kind": t.kind,
      "data-datetime-mode": te.kind,
      "data-datetime-status": te.status,
      "data-testid": L,
      value: n,
      readOnly: m,
      disabled: x,
      autoFocus: d && !x && !m,
      autoComplete: "off",
      autoCorrect: "off",
      spellCheck: !1,
      enterKeyHint: "done",
      "aria-label": k,
      "aria-invalid": Te && me ? !0 : void 0,
      "aria-describedby": Te && (pe != null && pe.error) ? he : void 0,
      placeholder: v,
      className: st,
      style: w,
      onChange: (q) => {
        K.current = !1, H.current = !1, e(q.target.value);
      },
      onFocus: () => {
        de(!0), h == null || h();
      },
      onKeyDown: ze,
      onBlur: Ce
    }
  ), W = Te && pe && (I === "below" && X !== "bare" ? /* @__PURE__ */ g(
    vi,
    {
      preview: pe,
      errorId: he,
      errorIsResult: Q,
      placement: "below"
    }
  ) : /* @__PURE__ */ g(
    ti,
    {
      open: !0,
      anchorRef: Y,
      preview: pe,
      errorId: he,
      errorIsResult: Q
    }
  ));
  return X === "bare" ? /* @__PURE__ */ z(xn, { children: [
    R,
    W
  ] }) : /* @__PURE__ */ z("div", { className: `flex min-w-0 flex-col gap-1 ${M ?? ""}`, children: [
    R,
    W
  ] });
}
function er(n) {
  return String(n ?? "").trim().replace(/^=/, "").trim();
}
function rv(n) {
  const e = String(n ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: er(e),
    raw: e
  };
}
function Ir(n, e) {
  return Number.isFinite(n) ? Math.max(0, Math.min(Math.trunc(n), e)) : e;
}
function wl(n, e) {
  const t = String(n ?? ""), r = Ir(e, t.length), o = t.slice(0, r), i = /[A-Za-z_][A-Za-z0-9_]*$/.exec(o), s = i ? i[0] : "";
  return { start: o.length - s.length, end: r, text: s };
}
function wf(n, e, t, r) {
  const o = String(n ?? ""), i = Ir(e, o.length);
  let s, a;
  return r ? (s = Ir(r.start, o.length), a = Math.max(s, Ir(r.end, o.length))) : (s = wl(o, i).start, a = i), { next: o.slice(0, s) + t + o.slice(a), caret: s + t.length };
}
function kf(n, e, t = {}) {
  const r = String(n ?? "");
  if (!r) return [];
  const o = t.valid !== !1, i = [];
  if (o && e) {
    const l = r.length, c = e.map((f) => ({
      decoration: f,
      start: Ir(f.start, l),
      end: Ir(f.end, l)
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
function Or(n) {
  return n.category ?? n.kind;
}
function kl(n, e) {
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
function Yi(n, e = {}) {
  const t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = Or(o), s = t.get(i);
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
    const o = r ? kl(n, r) : [...n];
    if (o.length === 0) return null;
    const i = Yi(o, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(n.map(Or)).size > 1 && i.length > 0, c = i.map((f) => ({ key: f.key, label: f.label }));
    return {
      items: o.map((f) => ({
        id: f.key,
        label: f.label,
        ...f.detail ? { detail: f.detail } : {},
        ...l ? { group: Or(f) } : {},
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
function ni(n) {
  const e = n.selectionStart ?? n.value.length, t = n.selectionEnd ?? e;
  return { start: e, end: t };
}
function ms(n) {
  return n === "forward" || n === "backward" ? n : "none";
}
function ro(n, e) {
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
  const [c, u] = ae(n), [f, h] = ae(n.length), d = A(null), p = A(c);
  p.current = c;
  const m = A(f);
  m.current = f;
  const x = A({ start: n.length, end: n.length }), k = A("none"), v = A(n.length), S = A(null), N = A(0), M = A(null), b = se((L, V) => {
    x.current = L, m.current = L.start, h(L.start), i == null || i({ start: L.start, end: L.end, draft: V });
  }, [i]), O = () => {
    const L = d.current;
    if (!L) return;
    const V = ni(L);
    k.current = ms(L.selectionDirection), x.current = V, m.current = V.start, h(V.start), i == null || i({ ...V, draft: p.current });
  }, I = se(() => {
    N.current += 1;
  }, []), C = se((L) => {
    M.current !== null && (cancelAnimationFrame(M.current), M.current = null);
    const V = N.current;
    M.current = requestAnimationFrame(() => {
      M.current = null, N.current === V && L();
    });
  }, []), $ = se((L, V, U = "none") => {
    const Y = p.current.length, K = ro({ start: L, end: V ?? L }, Y);
    v.current = K.end;
    const H = () => {
      const P = d.current;
      if (!P) return;
      const de = ro(K, P.value.length);
      P.focus({ preventScroll: !0 }), U === "none" ? P.setSelectionRange(de.start, de.end) : P.setSelectionRange(de.start, de.end, U), k.current = U, b(de, p.current);
    };
    H(), C(H);
  }, [b, C]), T = se((L, V, U = "none") => {
    if (t) return p.current;
    const Y = d.current, K = Y ? ni(Y) : { start: m.current, end: m.current }, P = ro(V ?? K, L.length);
    return p.current = L, x.current = P, k.current = U, m.current = P.start, v.current = P.end, u(L), h(P.start), a(), S.current = null, o == null || o(L), i == null || i({ start: P.start, end: P.end, draft: L }), C(() => {
      const de = d.current;
      if (!de) return;
      de.focus({ preventScroll: !0 });
      const he = ro(P, de.value.length);
      U === "none" ? de.setSelectionRange(he.start, he.end) : de.setSelectionRange(he.start, he.end, U), b(he, p.current);
    }), L;
  }, [a, b, o, i, t, C]), B = se(() => {
    const L = l ? String(e ?? "").trim() : er(e);
    p.current = L, m.current = L.length, x.current = { start: L.length, end: L.length }, k.current = "none", u(L), h(L.length), a(), S.current = null, o == null || o(L), i == null || i({ start: L.length, end: L.length, draft: L }), C(() => {
      const V = d.current;
      !V || V.ownerDocument.activeElement !== V || V.setSelectionRange(L.length, L.length);
    });
  }, [a, o, i, l, C, e]), _ = se((L = "stay") => {
    if (s.current) return;
    const V = l ? p.current.trim() : er(p.current), U = V !== e;
    S.current = p.current, U && (p.current = V, u(V), o == null || o(V)), r(V, { changed: U, movement: L });
  }, [s, r, o, l, e]);
  return {
    draft: c,
    setDraft: u,
    caret: f,
    setCaret: h,
    draftRef: p,
    caretRef: m,
    selectionRef: x,
    selectionDirRef: k,
    savedBrowserCaretRef: v,
    lastCommittedDraftRef: S,
    inputRef: d,
    emitSelection: b,
    syncCaret: O,
    focusAt: $,
    noteFocusChange: I,
    applyDraft: T,
    resetDraft: B,
    commitDraft: _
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
  return /* @__PURE__ */ g(
    "div",
    {
      ref: e,
      "aria-hidden": "true",
      "data-formula-decorations": !0,
      className: r,
      style: o,
      children: /* @__PURE__ */ g("div", { ref: t, style: i, children: n.map((s) => s.kind === "reference" && s.decoration ? /* @__PURE__ */ g(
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
      ) : /* @__PURE__ */ g("span", { children: s.text }, `${s.start}:${s.end}`)) })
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
  const m = {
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
  return /* @__PURE__ */ z("div", { ref: n, className: "relative inline-flex w-full items-center gap-1", children: [
    t,
    /* @__PURE__ */ z("div", { ref: e, className: `relative min-w-0 ${t ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ g(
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
      r ? /* @__PURE__ */ g(
        "textarea",
        {
          ...m,
          ref: u,
          rows: 1,
          wrap: "soft",
          "data-formula-inline": o ? "" : void 0,
          className: `${i} relative z-[1] block w-full resize-none overflow-hidden ${s}`,
          style: a
        }
      ) : /* @__PURE__ */ g(
        "input",
        {
          ...m,
          ref: u,
          type: "text",
          "data-formula-inline": o ? "" : void 0,
          className: `${i} relative z-[1] w-full ${s}`,
          style: a
        }
      ),
      h && /* @__PURE__ */ g(
        Ya,
        {
          disabled: d,
          "aria-label": "Formula browser",
          title: "Formula browser (F1)",
          "aria-keyshortcuts": "F1",
          "data-formula-book": !0,
          onMouseDown: (x) => {
            d || (x.preventDefault(), x.stopPropagation());
          },
          onClick: (x) => {
            d || (x.preventDefault(), x.stopPropagation(), p());
          },
          className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
          style: { width: f.box, height: f.box },
          children: /* @__PURE__ */ g(Su, { size: f.icon, strokeWidth: 2, "aria-hidden": "true" })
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
  const [h, d] = ae(!1), [p, m] = ae(0), x = A(!1), k = A(null), v = n && h;
  return Ue(() => {
    if (!n) return;
    const S = o.current;
    if (!S || typeof ResizeObserver > "u") return;
    let N = S.getBoundingClientRect().width;
    const M = new ResizeObserver((b) => {
      var I;
      const O = ((I = b[0]) == null ? void 0 : I.contentRect.width) ?? S.getBoundingClientRect().width;
      Math.abs(O - N) <= 0.5 || (N = O, m((C) => C + 1));
    });
    return M.observe(S), () => M.disconnect();
  }, [n, o]), Ue(() => {
    if (!n) return;
    const S = r.current;
    if (!S) return;
    const N = () => {
      s.current = ni(S), a.current = ms(S.selectionDirection);
    };
    if (S instanceof HTMLTextAreaElement) {
      const M = getComputedStyle(S), b = parseFloat(M.lineHeight) || 16, O = (parseFloat(M.paddingTop) || 0) + (parseFloat(M.paddingBottom) || 0), I = S.style.height, C = S.style.overflowY;
      S.style.height = "auto";
      const $ = S.scrollHeight;
      S.style.height = I, S.style.overflowY = C, $ <= b + O + 1 && (N(), x.current = !0, d(!1));
    } else S.scrollWidth > S.clientWidth + 1 && (N(), x.current = !0, d(!0));
  }, [n, t, v, p, e, l, c, u, r, s, a]), Ue(() => {
    if (!n) return;
    const S = r.current;
    if (!(S instanceof HTMLTextAreaElement)) return;
    S.style.height = "auto";
    const N = getComputedStyle(S), M = parseFloat(N.lineHeight) || 16, b = (parseFloat(N.paddingTop) || 0) + (parseFloat(N.paddingBottom) || 0), O = M * Math.max(1, e) + b, I = S.scrollHeight, C = Math.min(O, Math.max(M + b, I));
    S.style.height = `${C}px`, S.style.overflowY = I > O ? "auto" : "hidden", f();
    const $ = requestAnimationFrame(f);
    return () => cancelAnimationFrame($);
  }, [n, v, t, e, l, c, u, f, r]), Ue(() => {
    const S = r.current, N = S instanceof HTMLTextAreaElement ? "textarea" : "input", M = k.current;
    if (k.current = N, !n) {
      x.current = !1;
      return;
    }
    if (M === N) return;
    const b = x.current;
    if (x.current = !1, !b || !S || !i.current) return;
    const O = ro(s.current, S.value.length);
    S.focus();
    const I = a.current;
    I === "none" ? S.setSelectionRange(O.start, O.end) : S.setSelectionRange(O.start, O.end, I);
  }, [n, v, t, r, i, s, a]), {
    useTextarea: v,
    isSwapping: () => x.current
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
  const f = r.query ?? "", h = hi(tn());
  return /* @__PURE__ */ g(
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
        const p = r.items.find((m) => m.id === d.id);
        p && c(p);
      },
      renderItem: l ? (d) => {
        const p = r.items.find((m) => m.id === d.id);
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
  clearDecorationsOnBlur: m = !0,
  blockCommitOnError: x = !0,
  commitOnTab: k = !1,
  containEscape: v = !1,
  wrap: S = !1,
  maxLines: N = 6,
  bare: M = !1,
  leading: b,
  inputStyle: O,
  readOnly: I = !1,
  preserveEntryPrefix: C = !1,
  ariaLabel: $,
  placeholder: T,
  autoFocus: B = !1,
  className: _ = "",
  inputClassName: L = "",
  panelWidth: V = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: U = 280,
  onKeyDown: Y,
  onSelectionChange: K,
  onEditingDraftChange: H,
  testId: P
}) {
  const de = C ? String(e ?? "").trim() : er(e), [he, te] = ae(!1), [je, ve] = ae(!1), [Me, pe] = ae(null), [, me] = ae(0), De = se(() => pe(null), []), wt = A(null), Te = A(null), X = A(null), Q = A(null), le = A(null), ke = A(!1), ze = A(a === !0), Ce = A(!1), tt = A(a === !0), Ve = A("stay"), st = A(!1);
  st.current = he;
  const w = A(!1), R = A(null), W = A(H);
  W.current = H;
  const q = Lr(), $e = pi(), Jt = $e.iconButton, nn = sr("md"), wn = M && $e.coarse ? { fontSize: uo, lineHeight: "20px" } : {}, {
    draft: we,
    setDraft: _t,
    caret: rn,
    setCaret: hn,
    draftRef: kt,
    caretRef: $t,
    selectionRef: Be,
    selectionDirRef: Wt,
    savedBrowserCaretRef: mr,
    lastCommittedDraftRef: St,
    inputRef: xe,
    emitSelection: Vr,
    syncCaret: dt,
    focusAt: Qe,
    noteFocusChange: Mt,
    applyDraft: lt,
    resetDraft: jt,
    commitDraft: kn
  } = Cf({
    initial: de,
    value: e,
    readOnly: I,
    onCommit: t,
    onDraftChange: r,
    onSelectionChange: K,
    cancelRef: ke,
    clearDismissedDraft: De,
    preserveEntryPrefix: C
  }), Yr = se((D) => {
    xe.current = D;
  }, [xe]), { onFocus: qr } = mi(xe);
  fe(() => {
    if (!he && !a) {
      const D = C ? String(e ?? "").trim() : er(e);
      _t(D), hn(D.length), Be.current = { start: D.length, end: D.length }, Wt.current = "none";
    }
  }, [e, he, C]), fe(() => {
    if (I) {
      te(!1), st.current = !1;
      const D = C ? String(e ?? "").trim() : er(e);
      _t(D), hn(D.length), Be.current = { start: D.length, end: D.length }, Wt.current = "none";
    }
  }, [I, C]), fe(() => {
    if (B && !I) {
      const D = xe.current;
      if (!D) return;
      D.focus({ preventScroll: !0 }), D.setSelectionRange(we.length, we.length);
    }
  }, []), fe(() => {
    const D = a === !0;
    ze.current = D, tt.current && !D && (pe(null), te(!0), me((ge) => ge + 1)), tt.current && !D && Ce.current && (Ce.current = !1, requestAnimationFrame(() => {
      const ge = xe.current;
      if (!ge || !ge.isConnected) return;
      ge.focus({ preventScroll: !0 });
      const Se = Math.min(mr.current, ge.value.length);
      ge.setSelectionRange(Se, Se), Be.current = { start: Se, end: Se }, Wt.current = "none", $t.current = Se, hn(Se), K == null || K({ start: Se, end: Se, draft: kt.current });
    })), tt.current = D;
  }, [a]), fe(() => {
    var ge;
    const D = !I && he ? we : null;
    R.current !== D && (R.current = D, (ge = W.current) == null || ge.call(W, D));
  }, [we, he, I]), fe(() => () => {
    var D;
    R.current !== null && (R.current = null, (D = W.current) == null || D.call(W, null));
  }, []);
  const gr = se(() => {
    I || !s || (mr.current = $t.current, ze.current = !0, Ce.current = !0, s());
  }, [s, I]), Ct = se((D, ge) => {
    if (I) return kt.current;
    const Se = kt.current, Ye = xe.current, Ot = Ye && Ye.ownerDocument.activeElement === Ye ? Ye.selectionStart ?? $t.current : $t.current, Ie = wf(Se, Ot, D, ge ?? null);
    return kt.current = Ie.next, $t.current = Ie.caret, Be.current = { start: Ie.caret, end: Ie.caret }, Wt.current = "none", mr.current = Ie.caret, _t(Ie.next), hn(Ie.caret), pe(null), St.current = null, r == null || r(Ie.next), K == null || K({ start: Ie.caret, end: Ie.caret, draft: Ie.next }), requestAnimationFrame(() => {
      const ft = xe.current;
      if (!ft) return;
      ft.focus({ preventScroll: !0 });
      const be = Math.min(Ie.caret, ft.value.length);
      ft.setSelectionRange(be, be), Vr({ start: be, end: be }, Ie.next);
    }), Ie.next;
  }, [Vr, r, K, I]);
  Ua(n, () => ({
    insert(D, ge) {
      Ct(D, ge ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const D = xe.current;
        if (!D || !D.isConnected) return;
        D.focus({ preventScroll: !0 });
        const ge = Math.min($t.current, D.value.length);
        D.setSelectionRange(ge, ge);
      });
    },
    getDraft: () => kt.current,
    getCaret: () => $t.current,
    getSelection: () => ({ ...Be.current }),
    setDraft(D, ge, Se) {
      lt(D, ge, Se ?? "none");
    },
    focusAt(D, ge, Se) {
      Qe(D, ge, Se ?? "none");
    },
    dismissSuggestions() {
      pe(kt.current);
    },
    moveHighlight(D) {
      var ge;
      (ge = le.current) == null || ge.moveHighlight(D);
    },
    activateHighlighted() {
      var D;
      return ((D = le.current) == null ? void 0 : D.activateHighlighted()) ?? !1;
    }
  }), [lt, Ct, Qe]);
  const on = (D) => {
    if (I) return;
    const ge = Ct(D.insert, D.replaceRange ?? null);
    c == null || c(D, ge);
  }, Bn = wl(we, rn), nt = !I && he && !a && !ze.current && !je && Me !== we && l ? l({ draft: we, caret: rn, fragment: Bn, empty: we.length === 0 }) : null, Sn = He(
    () => ((nt == null ? void 0 : nt.items) ?? []).map(Mf),
    [nt]
  ), Mn = He(
    () => ((nt == null ? void 0 : nt.groups) ?? []).map((D) => ({
      key: D.key,
      label: D.label,
      ...D.count !== void 0 ? { count: D.count } : {}
    })),
    [nt]
  ), at = !!nt && Sn.length > 0, Hn = (nt == null ? void 0 : nt.query) ?? "", yr = `${(nt == null ? void 0 : nt.key) ?? ""}:${Hn}:${Sn.map((D) => D.id).join("|")}`, mt = !I && (he || a) && f ? f(we) : null, Lt = mt == null ? void 0 : mt.error, sn = He(() => !h || I || Lt || !we ? [] : m && !he && !a ? [] : kf(we, h(we), { valid: !0 }), [a, m, h, we, he, Lt, I]), _n = sn.some((D) => D.kind === "reference"), Wn = !!(mt != null && mt.error) && mt.error === mt.result, Cn = !!mt && (d || !!mt.error), Nn = p === "popover" && Cn && !at && !a, En = !!Lt && (p === "below" ? Cn : Nn), jn = se(() => {
    const D = xe.current, ge = Q.current, Se = X.current;
    if (!D || !ge || !Se) return;
    const Ye = D.scrollLeft || 0, Ot = D.scrollTop || 0;
    if (ge.style.transform = `translate(${-Ye}px, ${-Ot}px)`, D instanceof HTMLTextAreaElement) {
      const Ie = getComputedStyle(Se), ft = (parseFloat(Ie.paddingLeft) || 0) + (parseFloat(Ie.paddingRight) || 0), be = Math.max(0, D.clientWidth - ft);
      be > 0 && (ge.style.width = `${be}px`);
    }
  }, []), Tn = Tf({
    wrap: S,
    maxLines: N,
    draft: we,
    inputRef: xe,
    fieldBoxRef: Te,
    focusedRef: st,
    selectionRef: Be,
    selectionDirRef: Wt,
    inputClassName: L,
    bare: M,
    hasBrowserButton: !!s,
    syncMirrorScroll: jn
  }), It = Tn.useTextarea;
  Ue(() => {
    if (!_n) return;
    jn();
    const D = requestAnimationFrame(jn);
    return () => cancelAnimationFrame(D);
  }, [_n, we, It, S, he, jn]);
  const Mi = (D) => {
    if (I) return;
    const ge = D.target, Se = S ? ge.value.replace(/[\r\n]+/g, " ") : ge.value, Ye = Math.min(ge.selectionStart ?? Se.length, Se.length), Ot = Math.min(ge.selectionEnd ?? Ye, Se.length);
    let Ie = Ye;
    if (pe(null), St.current = null, !C && Se.startsWith("=")) {
      const be = Se.slice(1), zt = Math.max(0, Math.min(be.length, Ie - 1));
      kt.current = be, $t.current = zt, Be.current = { start: zt, end: zt }, Wt.current = "none", _t(be), hn(zt), r == null || r(be), K == null || K({ start: zt, end: zt, draft: be }), i == null || i(), requestAnimationFrame(() => {
        const Gr = xe.current;
        if (!Gr) return;
        const To = Math.min(zt, Gr.value.length);
        Gr.setSelectionRange(To, To);
      });
      return;
    }
    Ie = Math.max(0, Math.min(Se.length, Ie));
    const ft = Math.max(Ie, Math.min(Se.length, Ot));
    kt.current = Se, $t.current = Ie, Be.current = { start: Ie, end: ft }, Wt.current = ms(ge.selectionDirection), _t(Se), hn(Ie), r == null || r(Se), K == null || K({ start: Ie, end: ft, draft: Se });
  }, vr = (D) => {
    var ge, Se, Ye;
    if (I) {
      D.key === "Escape" && v && D.stopPropagation();
      return;
    }
    if (!(bn(D.nativeEvent) || je || w.current)) {
      if (Y) {
        const Ot = ni(D.currentTarget), Ie = {
          draft: kt.current,
          selection: Ot,
          suggestionsOpen: at,
          setDraft: (ft, be, zt) => {
            lt(ft, be, zt ?? "none");
          },
          focusAt: (ft, be, zt) => {
            Qe(ft, be, zt ?? "none");
          },
          dismissSuggestions: () => {
            pe(kt.current);
          }
        };
        if (Y(D, Ie) === !0) return;
      }
      if (D.key === "F1" && s) {
        D.preventDefault(), D.stopPropagation(), gr();
        return;
      }
      if (at) {
        if (D.key === "ArrowDown" || D.key === "ArrowUp") {
          D.preventDefault(), D.stopPropagation(), (ge = le.current) == null || ge.moveHighlight(D.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((D.key === "Enter" || D.key === "Tab") && !D.shiftKey && (Se = le.current) != null && Se.activateHighlighted()) {
          D.preventDefault(), D.stopPropagation();
          return;
        }
        if (D.key === "Escape") {
          D.preventDefault(), D.stopPropagation(), pe(we);
          return;
        }
      }
      if (D.key === "Enter") {
        if (S && D.shiftKey) {
          D.preventDefault();
          return;
        }
        if (D.preventDefault(), D.stopPropagation(), Lt && x) return;
        kn("stay");
        return;
      }
      if (D.key === "Tab") {
        const Ot = D.shiftKey ? "shift-tab" : "tab";
        if (Lt && x) {
          D.preventDefault();
          return;
        }
        k ? (D.preventDefault(), D.stopPropagation(), kn(Ot)) : Ve.current = Ot;
        return;
      }
      D.key === "Escape" && (D.preventDefault(), v && D.stopPropagation(), ke.current = !0, St.current = null, jt(), o == null || o(), (Ye = xe.current) == null || Ye.blur());
    }
  }, Co = () => {
    if (Tn.isSwapping() || (Mt(), ze.current || a === !0)) return;
    if (st.current = !1, te(!1), pe(null), I) {
      jt();
      return;
    }
    if (ke.current) {
      ke.current = !1;
      const Ye = C ? String(e ?? "").trim() : er(e);
      kt.current = Ye, $t.current = Ye.length, Be.current = { start: Ye.length, end: Ye.length }, Wt.current = "none", _t(Ye), hn(Ye.length);
      return;
    }
    if (St.current === kt.current) return;
    const ge = Ve.current;
    Ve.current = "stay";
    const Se = f ? f(kt.current) : null;
    Se != null && Se.error && x || kn(ge);
  }, Vn = M ? "ui-touch-editable w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Rr("md"), xr = s ? { paddingRight: `${Jt.box + 8}px` } : {}, No = _n ? {
    color: "transparent",
    caretColor: (O == null ? void 0 : O.caretColor) ?? (O == null ? void 0 : O.color) ?? "var(--ui-input-text)"
  } : {}, Yn = {
    ...M ? wn : nn,
    ...O,
    ...xr,
    ...No,
    ...It ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, Ut = {
    ...M ? wn : nn,
    ...O,
    ...xr,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, qn = It ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, Eo = _n ? {
    segments: sn,
    boxRef: X,
    innerRef: Q,
    boxClassName: `${Vn} ${L} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${It ? "whitespace-pre-wrap" : ""}`,
    boxStyle: Ut,
    innerStyle: qn
  } : null;
  return /* @__PURE__ */ z(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...P ? { "data-testid": P } : {},
      className: `relative inline-flex flex-col gap-1 ${_}`,
      onMouseDown: (D) => {
        D.target !== xe.current && D.preventDefault();
      },
      children: [
        /* @__PURE__ */ g(
          Ef,
          {
            anchorRef: wt,
            fieldBoxRef: Te,
            leading: b,
            useTextarea: It,
            bare: M,
            fieldChrome: Vn,
            inputClassName: L,
            fieldInlineStyle: Yn,
            mirror: Eo,
            input: {
              value: we,
              readOnly: I,
              ariaLabel: $,
              placeholder: T,
              suggestionsOpen: at,
              previewError: Lt,
              previewDescribesError: En,
              errorId: q,
              onChange: Mi,
              onKeyDown: vr,
              onKeyUp: dt,
              onClick: dt,
              onSelect: dt,
              onScroll: jn,
              onCompositionStart: () => {
                w.current = !0, ve(!0), pe(null);
              },
              onCompositionEnd: () => {
                w.current = !1, ve(!1), dt();
              },
              onFocus: () => {
                Mt(), !I && (st.current = !0, te(!0), pe(null), St.current = null, ke.current = !1, a !== !0 && (ze.current = !1), dt(), qr());
              },
              onBlur: Co
            },
            setInputNode: Yr,
            icon: Jt,
            showBookButton: !!s,
            readOnly: I,
            onBookClick: gr
          }
        ),
        p === "below" && Cn && mt && /* @__PURE__ */ g(
          vi,
          {
            preview: mt,
            errorId: q,
            errorIsResult: Wn,
            placement: "below"
          }
        ),
        /* @__PURE__ */ g(
          ti,
          {
            open: Nn,
            anchorRef: wt,
            preview: mt,
            errorId: q,
            errorIsResult: Wn
          }
        ),
        at && nt && /* @__PURE__ */ g(
          Rf,
          {
            menuKey: yr,
            menuRef: le,
            anchorRef: wt,
            suggestionResult: nt,
            searchItems: Sn,
            searchGroups: Mn,
            panelWidth: V,
            menuMaxHeight: U,
            renderSuggestion: u,
            onSelectSuggestion: on,
            onDismiss: () => pe(we)
          }
        )
      ]
    }
  );
}
const Af = { x: 0, y: 0, width: 0, height: 0 };
function Js(n, e) {
  return Math.abs(n.x - e.x) < 0.01 && Math.abs(n.y - e.y) < 0.01 && Math.abs(n.width - e.width) < 0.01 && Math.abs(n.height - e.height) < 0.01;
}
function gn(n, e) {
  const t = n.getBoundingClientRect();
  return Wr(
    { left: t.left, top: t.top, width: t.width, height: t.height },
    e.origin,
    e.scale
  );
}
function If(n, e) {
  return gn(n, nr(e));
}
function Ai(n, e, t) {
  const r = n.createElement("div");
  return r.setAttribute("aria-hidden", "true"), r.style.cssText = `position:fixed;left:0;top:0;margin:0;border:0;padding:0;box-sizing:border-box;display:block;pointer-events:none;visibility:hidden;${t}`, e.appendChild(r), r;
}
function Xr(n, e) {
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
    }, p = { x: u.left, y: u.top }, m = Wr(
      { left: h.x, top: h.y, width: h.width, height: h.height },
      p,
      d
    );
    return { origin: p, scale: d, viewport: m };
  } catch {
    return null;
  } finally {
    for (const i of o)
      i.parentNode && i.parentNode.removeChild(i);
  }
}
function On(n, e, t = 8) {
  return {
    left: Math.max(n.x + t, Math.min(n.x + (n.width - e.width) / 2, n.x + n.width - e.width - t)),
    top: Math.max(n.y + t, Math.min(n.y + (n.height - e.height) / 2, n.y + n.height - e.height - t))
  };
}
function oo(n, e, t, r, o = 8) {
  return {
    left: Math.max(n.x + o, Math.min(t, n.x + n.width - e.width - o)),
    top: Math.max(n.y + o, Math.min(r, n.y + n.height - e.height - o))
  };
}
const Of = 180;
function Ff(n) {
  const e = Math.max(0, Math.min(1, n));
  return 0.5 - Math.cos(Math.PI * e) / 2;
}
function Df(n, e, t) {
  const r = Ff(t);
  return {
    left: n.left + (e.left - n.left) * r,
    top: n.top + (e.top - n.top) * r,
    width: n.width + (e.width - n.width) * r,
    height: n.height + (e.height - n.height) * r
  };
}
function Us(n, e, t) {
  return t < e ? e : Math.max(e, Math.min(n, t));
}
function $f(n, e, t = 8) {
  const r = Math.min(n.width, Math.max(0, e.width - t * 2)), o = Math.min(n.height, Math.max(0, e.height - t * 2)), i = n.dragged ? oo(e, { width: r, height: o }, n.left, n.top, t) : On(e, { width: r, height: o }, t);
  return { left: i.left, top: i.top, width: r, height: o };
}
function Ii(n, e, t = 0.5) {
  return Math.abs(n.left - e.left) <= t && Math.abs(n.top - e.top) <= t && Math.abs(n.width - e.width) <= t && Math.abs(n.height - e.height) <= t;
}
function Xs(n, e = 8) {
  const t = On(n.viewport, { width: n.width, height: n.height }, e), r = n.dragged ? Us(n.left, n.viewport.x + e, n.viewport.x + n.viewport.width - n.width - e) : t.left, o = n.dragged ? Us(n.top, n.viewport.y + e, n.viewport.y + n.viewport.height - n.height - e) : t.top;
  return { left: r, top: o, width: n.width, height: n.height };
}
function Lf(n) {
  return { left: n.x, top: n.y, width: n.width, height: n.height };
}
function zf(n, e) {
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
const Mr = /* @__PURE__ */ new WeakMap(), Zr = /* @__PURE__ */ new WeakMap(), Pf = 'input, textarea, select, [contenteditable="true"], [contenteditable=""]';
function Bf(n, e, t) {
  let r = n;
  for (; r && r !== e.body && r !== e.documentElement; ) {
    const i = t.getComputedStyle(r).overflowY;
    if ((i === "auto" || i === "scroll" || i === "overlay") && r.scrollHeight > r.clientHeight + 1) return r;
    r = r.parentElement;
  }
  return null;
}
function Zs(n, e) {
  const t = n.defaultView, r = n.scrollingElement ?? n.documentElement;
  if (!(!t || !r) && (r.scrollLeft !== e.scrollX && (r.scrollLeft = e.scrollX), r.scrollTop !== e.scrollY && (r.scrollTop = e.scrollY), t.scrollX !== e.scrollX || t.scrollY !== e.scrollY))
    try {
      t.scrollTo({ left: e.scrollX, top: e.scrollY, behavior: "instant" });
    } catch {
      t.scrollTo(e.scrollX, e.scrollY);
    }
}
function Qs(n) {
  const e = n.defaultView, t = n.documentElement, r = n.scrollingElement ?? t;
  if (!e || !t || !r) return () => {
  };
  let o = Mr.get(n);
  if (!o) {
    const a = (u) => {
      if (u.touches.length !== 1) return;
      const f = u.target;
      f instanceof Element && f.closest(Pf) || Bf(f, n, e) || u.preventDefault();
    }, l = (Zr.get(n) ?? 0) + 1;
    Zr.set(n, l);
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
      u.target !== n && u.target !== r && u.target !== t || Mr.get(n) !== c || Zr.get(n) !== c.generation || Fn(((f = e.visualViewport) == null ? void 0 : f.scale) ?? 1) || Zs(n, c);
    }, o = c, Mr.set(n, o);
  }
  const i = o;
  i.count += 1, i.count === 1 && (t.style.overflow = "hidden", t.style.overscrollBehavior = "none", n.addEventListener("touchmove", i.onTouchMove, { passive: !1 }), n.addEventListener("scroll", i.onScroll, { passive: !0, capture: !0 }));
  let s = !1;
  return () => {
    if (s || (s = !0, Mr.get(n) !== i || Zr.get(n) !== i.generation) || (i.count -= 1, i.count > 0)) return;
    Mr.delete(n), n.removeEventListener("touchmove", i.onTouchMove), n.removeEventListener("scroll", i.onScroll, !0), t.style.overflow = i.htmlOverflow, t.style.overscrollBehavior = i.htmlOverscrollBehavior;
    const a = () => {
      Mr.has(n) || Zr.get(n) !== i.generation || Zs(n, i);
    };
    a(), e.queueMicrotask(a);
  };
}
function Kf(n, e) {
  return Wr(n, e.origin, e.scale);
}
function Fn(n) {
  return Number.isFinite(n) && Math.abs(n - 1) > 0.01;
}
function Hf(n, e, t, r) {
  if (!n) return !1;
  const o = Math.abs(e.x - n.x) > 0.01 || Math.abs(e.y - n.y) > 0.01 || Math.abs(e.width - n.width) > 0.01 || Math.abs(e.height - n.height) > 0.01, i = Math.abs(r - t) > 1e-3;
  return !o && !i ? !1 : i || Fn(r) || Fn(t);
}
function _f(n, e, t) {
  const r = A(null);
  let o = null;
  n && t && (e || r.current) && (o = zn(t), r.current = o);
  const [i, s] = ae(Af), a = n && e && o ? o : null, l = A(null);
  if (a && l.current !== a) {
    l.current = a;
    const h = nr(a).viewport;
    Js(i, h) || s(h);
  } else a || (l.current = null);
  Ue(() => {
    if (!a) return;
    const h = a.ownerDocument, d = h == null ? void 0 : h.defaultView;
    if (!h || !d) return;
    let p = 0, m = !1;
    const x = (b) => typeof d.requestAnimationFrame == "function" ? d.requestAnimationFrame(b) : d.setTimeout(() => b(Date.now()), 16), k = (b) => {
      typeof d.cancelAnimationFrame == "function" ? d.cancelAnimationFrame(b) : d.clearTimeout(b);
    }, v = () => {
      if (p = 0, m || h.visibilityState === "hidden") return;
      const b = nr(a).viewport;
      s((O) => Js(O, b) ? O : b);
    }, S = () => {
      m || p || (p = x(v));
    }, N = () => {
      h.visibilityState !== "hidden" && S();
    };
    v();
    const M = fs(d, h, { onChange: S });
    return d.addEventListener("orientationchange", S), d.addEventListener("pageshow", S), h.addEventListener("visibilitychange", N), () => {
      m = !0, p && k(p), M(), d.removeEventListener("orientationchange", S), d.removeEventListener("pageshow", S), h.removeEventListener("visibilitychange", N);
    };
  }, [a]);
  const c = se(() => {
    const h = r.current;
    return !h || !h.isConnected ? null : nr(h);
  }, []), u = se((h) => {
    const d = c();
    return d ? gn(h, d) : null;
  }, [c]), f = se((h) => {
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
function ea(n) {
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
function ta(n, e, t, r, o) {
  const i = ++n.current, s = r(), a = e.ownerDocument.defaultView ?? (typeof window < "u" ? window : null);
  if (!s || !a) {
    o == null || o();
    return;
  }
  const l = gn(e, s), c = {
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
  e.style.transition = "none", e.style.transform = qa(c, u), e.style.transformOrigin = "0 0", e.getBoundingClientRect(), f(() => {
    f(() => {
      n.current === i && (e.style.transition = `transform ${Vt}ms ${Qn}, opacity 180ms ease`, e.style.transform = "none", a.setTimeout(() => {
        n.current === i && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", o == null || o());
      }, Vt + 80));
    });
  });
}
const J = 8, zo = [120, 350, 650], Wf = 40, Oi = 8, Sl = "[data-modal-stack]", Uo = 0.94, jf = 14, Vf = 4;
function na({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ g(
    Cr.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "ui-focus-fill cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] focus-visible:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ g(Za, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function Jn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Qr(n) {
  const e = n;
  return !e || e.nodeType !== 1 || typeof e.closest != "function" ? !1 : !!e.closest(
    'textarea, [contenteditable="true"], [contenteditable=""], input:not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="reset"]):not([type="file"]):not([type="image"]):not([type="range"]):not([type="color"]):not([type="hidden"])'
  );
}
function mn(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function Yf(n, e, t, r) {
  const o = ++n.current, i = r ?? (typeof window < "u" ? window : null), s = (l) => i && typeof i.requestAnimationFrame == "function" ? i.requestAnimationFrame(l) : requestAnimationFrame(l), a = (l, c) => {
    i && typeof i.setTimeout == "function" ? i.setTimeout(l, c) : window.setTimeout(l, c);
  };
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${Uo})`, e.getBoundingClientRect(), s(() => {
    s(() => {
      n.current === o && (e.style.transition = `transform ${Vt}ms ${Qn}`, e.style.transform = "none", a(() => {
        n.current === o && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Vt + 60));
    });
  });
}
function ra(n, e, t, r, o) {
  const i = ++n.current, s = o ?? (typeof window < "u" ? window : null), a = (d) => s && typeof s.requestAnimationFrame == "function" ? s.requestAnimationFrame(d) : requestAnimationFrame(d), l = (d, p) => {
    s && typeof s.setTimeout == "function" ? s.setTimeout(d, p) : window.setTimeout(d, p);
  }, c = r ? r(e) : null, u = c ? { left: c.x, top: c.y, width: c.width, height: c.height } : e.getBoundingClientRect(), f = 1 - Uo, h = { left: u.left + u.width * f / 2, top: u.top + u.height * f / 2, width: u.width * Uo, height: u.height * Uo };
  e.style.transition = `transform ${Vt}ms ${Qn}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = qa(u, h), e.style.opacity = "0", l(() => {
    n.current === i && (e.style.visibility = "hidden", t(), a(() => {
      n.current !== i || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Vt + 60);
}
function Fi(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => ds(t) && t !== n && t.matches(Sl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Po(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => ds(t) && t !== n && t.matches(Sl) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
const eo = /* @__PURE__ */ new WeakMap();
function ri({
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
  accent: m
}) {
  var Fs;
  const x = tn(), k = Jc(
    { mode: d, accent: m, surface: p, context: "surface" },
    x
  ), v = k.mode, S = k.surface, N = k.accent, b = bo() === "next", O = fr(), I = _f(b, n, O), C = I.viewport, [$, T] = ae(null), [B, _] = ae(null), L = $ ?? C, V = b ? `${L.x}|${L.y}|${L.width}|${L.height}` : "", U = A(b);
  U.current = b;
  const Y = A(I.measure);
  Y.current = I.measure;
  const K = A(I.localRect);
  K.current = I.localRect;
  const H = A(I.layer);
  I.layer && (H.current = I.layer);
  const P = A(null), de = A(null), he = A(null), te = cs(), je = ct(20, 24, te), ve = ct(10, 12, te), Me = ct(12, 14, te), pe = ct(14, 16, te), me = ct(20, 24, te), De = ct(20, 24, te), wt = ct(20, 24, te), Te = ct(14, 16, te), X = ct(16, 20, te), Q = ct(36, 44, te), le = -(Q - Math.round(Me * 1.42)) / 2, ke = -(Q - Math.round(pe * 1.42)) / 2, ze = -(Q - Te) / 2, Ce = -(Q - X) / 2, tt = ct(10, 12, te), Ve = ct(12, 14, te), st = ct(8, 10, te), w = ct(4, 6, te), R = { padding: `${ve}px ${je}px` }, W = { fontSize: Me }, q = { padding: `${De}px ${me}px 16px ${me}px` }, $e = { fontSize: pe }, Jt = { padding: `0 ${me}px 16px` }, nn = { padding: `${wt}px ${me}px` }, wn = { fontSize: tt, padding: `${w}px ${st}px` }, [we, _t] = ae(!1), rn = A(null), hn = se((y) => {
    P.current = y, y && (rn.current = y), _t(y !== null);
  }, []), kt = ls(), $t = us(), Be = A($t);
  Be.current = $t;
  const Wt = A(null), mr = A(!1), [St, xe] = ae(null), Vr = A(St);
  Vr.current = St;
  const dt = A(null), Qe = A(!1), Mt = A(!1), lt = A(0), jt = A({ w: 0, h: 0 }), kn = A(1), Yr = A(1), qr = A(null), gr = A(() => {
  }), Ct = A($);
  Ct.current = $;
  const on = A(B);
  on.current = B;
  const Bn = A(null), Kn = A(!1), [nt, Sn] = ae(!1), Mn = A(0), at = A(!1), [Hn, yr] = ae(!1), mt = A(l);
  mt.current = l;
  const Lt = A(!1), sn = A(null), _n = A({ touchAction: "manipulation" }), Wn = A(null), Cn = A(!1), Nn = A(!1), En = A(!1), jn = () => {
    const y = P.current;
    if (!y || !y.isConnected) return;
    const E = y.querySelector("[autofocus]"), F = y.querySelector(
      'textarea:not(:disabled), [contenteditable="true"]:not([contenteditable="false"]), input:not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="reset"]):not([type="file"]):not([type="image"]):not([type="range"]):not([type="color"]):not([type="hidden"]):not(:disabled)'
    ), G = y.querySelector(
      'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]'
    ), oe = [E, F, G].find((Z) => !!Z && Z.isConnected && tu(Z));
    try {
      (oe ?? y).focus({ preventScroll: !0 });
    } catch {
      try {
        (oe ?? y).focus();
      } catch {
      }
    }
  }, Tn = () => {
    Nn.current = !0, Sn(!0);
  }, It = () => {
    var y, E;
    if (Nn.current = !1, Sn(!1), En.current) {
      En.current = !1;
      const F = (y = P.current) == null ? void 0 : y.ownerDocument, G = F == null ? void 0 : F.activeElement, oe = P.current;
      !!G && (G !== oe && !!(oe != null && oe.contains(G)) || !!((E = G.closest) != null && E.call(G, '[role="menu"], [data-radix-popper-content-wrapper]'))) || jn();
    }
  };
  fe(() => {
    n ? (Lt.current = !1, at.current = !1, yr(!1)) : (xe(null), Kn.current = !1, Qe.current = !1, En.current = !1, Bn.current = null, _(null), Nn.current = !1, Sn(!1), at.current = !1, yr(!1), U.current && (Ct.current = null, T(null)));
  }, [n]), Ue(() => {
    var E;
    if (!n) return;
    const y = O ?? ((E = Be.current) == null ? void 0 : E.document) ?? null;
    if (y)
      return Qs(y);
  }, [n, O]), fe(() => {
    if (!(!b || !n || !I.layer))
      return ea(I.layer);
  }, [b, n, I.layer]), Ue(() => {
    if (n && !mr.current) {
      const y = Be.current ?? (typeof window < "u" ? window : null), E = (y == null ? void 0 : y.document) ?? (typeof document < "u" ? document : null);
      E && (rn.current = null, Wt.current = Uc(E, P.current));
    }
    mr.current = n;
  }, [n]);
  const Mi = se((y) => {
    y.preventDefault();
    const E = Wt.current;
    if (!E) return;
    const F = rn.current;
    F && (F.isConnected || (Wt.current = null, Xc(E, F)));
  }, []);
  Ue(() => {
    var oe, Z;
    if (!n || Kn.current || !we || !P.current) return;
    if (b) {
      const ce = P.current, ee = Y.current();
      if (!ee || ee.viewport.width <= 0 || ee.viewport.height <= 0) return;
      const ne = K.current(ce);
      if (!ne) return;
      Kn.current = !0;
      const ie = ee.viewport, ye = Math.max(ie.x + J, Math.min(ie.x + (ie.width - ne.width) / 2, ie.x + ie.width - ne.width - J)), Re = Math.max(ie.y + J, Math.min(ie.y + (ie.height - ne.height) / 2, ie.y + ie.height - ne.height - J));
      ce.style.left = `${ye}px`, ce.style.top = `${Re}px`, xe({ left: ye, top: Re });
      return;
    }
    if (Fn(((Z = (oe = O == null ? void 0 : O.defaultView) == null ? void 0 : oe.visualViewport) == null ? void 0 : Z.scale) ?? 1)) {
      const ce = P.current, ee = Xr(ce.ownerDocument);
      if (ee) {
        Kn.current = !0;
        const ne = gn(ce, ee), ie = On(ee.viewport, ne, J);
        ce.style.left = `${ie.left}px`, ce.style.top = `${ie.top}px`, xe(ie);
        return;
      }
    }
    Kn.current = !0;
    const y = P.current.getBoundingClientRect(), E = Be.current ?? null, F = (E == null ? void 0 : E.innerWidth) ?? 0, G = mn(E);
    xe({
      left: Math.max(J, Math.min((F - y.width) / 2, F - y.width - J)),
      top: Math.max(G.top + J, Math.min(G.top + (G.height - y.height) / 2, G.bottom - y.height - J))
    });
  }, [n, we, V]), Ue(() => {
    var ce, ee;
    if (!b) return;
    const y = ((ee = (ce = O == null ? void 0 : O.defaultView) == null ? void 0 : ce.visualViewport) == null ? void 0 : ee.scale) ?? 1;
    if (!n || !we || !Kn.current || !be) {
      qr.current = null, Yr.current = y;
      return;
    }
    const E = be, F = qr.current, G = Yr.current;
    if (qr.current = { x: E.x, y: E.y, width: E.width, height: E.height }, Yr.current = y, !F || !Hf(F, E, G, y) || at.current || dt.current || !P.current) return;
    const oe = K.current(P.current);
    if (!oe) return;
    if (Qe.current) {
      const ne = oo(E, oe, oe.x, oe.y, J);
      (Math.abs(ne.left - oe.x) > 0.5 || Math.abs(ne.top - oe.y) > 0.5) && xe(ne);
      return;
    }
    if (Mt.current && Math.abs(y - G) <= 1e-3) return;
    const Z = On(E, oe, J);
    (Math.abs(Z.left - oe.x) > 0.5 || Math.abs(Z.top - oe.y) > 0.5) && xe(Z);
  }, [b, n, we, V]), Ue(() => {
    if (!n || !we || !l || Jn() || !P.current || b && St === null) return;
    const y = P.current, E = Fi(y), F = E[E.length - 1];
    if (En.current = !0, Tn(), F)
      if (b) {
        const G = K.current(F);
        G ? ta(Mn, y, G, Y.current, It) : It();
      } else
        Ls(Mn, y, F.getBoundingClientRect(), It);
    else
      Yf(Mn, y, It, b ? y.ownerDocument.defaultView : null);
  }, [n, we, b ? St === null ? "pending" : "ready" : ""]);
  const vr = se((y) => {
    var rt;
    const E = y.ownerDocument;
    (rt = eo.get(E)) == null || rt.cancel();
    const F = y.cloneNode(!0);
    F.removeAttribute("data-modal-stack"), F.removeAttribute("data-state"), F.removeAttribute("role"), F.removeAttribute("data-aria-hidden"), F.removeAttribute("tabindex"), F.removeAttribute("id"), F.removeAttribute("autofocus");
    for (const Pe of Array.from(F.querySelectorAll("[id], [autofocus]")))
      Pe.removeAttribute("id"), Pe.removeAttribute("autofocus");
    F.setAttribute("aria-hidden", "true"), F.setAttribute("inert", ""), F.style.pointerEvents = "none";
    const G = E.createElement("div");
    G.className = "ui-modal-overlay fixed inset-0 z-[9999]", G.setAttribute("aria-hidden", "true"), Object.assign(G.style, _n.current, { pointerEvents: "none" });
    const oe = Qs(E), Z = { current: 0 };
    let ce = !1, ee = null, ne = () => {
    };
    const ie = () => {
      var Pe;
      ce || (ce = !0, F.isConnected && F.remove(), G.isConnected && G.remove(), ee == null || ee(), ee = null, oe(), ((Pe = eo.get(E)) == null ? void 0 : Pe.el) === G && eo.delete(E), sn.current === ne && (sn.current = null));
    };
    ne = () => {
      Z.current += 1, ie();
    }, eo.set(E, { el: G, cancel: ne });
    const ye = U.current;
    let Re;
    if (ye) {
      const Pe = H.current && H.current.ownerDocument === E ? H.current : zn(E);
      F.style.position = "absolute", ee = ea(Pe), Re = Pe;
    } else
      Re = E.body;
    Re.appendChild(G), Re.appendChild(F);
    const Ne = [y, ...Array.from(y.querySelectorAll("*"))], Ee = [F, ...Array.from(F.querySelectorAll("*"))], Ke = Math.min(Ne.length, Ee.length);
    for (let Pe = 0; Pe < Ke; Pe += 1) {
      const Oe = Ne[Pe], gt = Ee[Pe];
      typeof Oe.scrollTop == "number" && (Oe.scrollTop !== 0 && (gt.scrollTop = Oe.scrollTop), Oe.scrollLeft !== 0 && (gt.scrollLeft = Oe.scrollLeft));
    }
    if (G.offsetWidth, G.classList.add("ui-modal-overlay-closing"), ye) {
      const Pe = Re;
      ra(Z, F, ie, (gt) => If(gt, Pe), E.defaultView);
    } else
      ra(Z, F, ie);
    return ne;
  }, []), Co = se(() => {
    if (!f || at.current) return;
    const y = P.current, E = !!y && Fi(y).length > 0;
    if (!y || !l || Jn() || E) {
      e();
      return;
    }
    at.current = !0, yr(!0), Lt.current = !0, Tn(), sn.current = vr(y), e();
  }, [l, e, f, vr]), Vn = se(() => {
    const y = P.current;
    return !y || Lt.current || !mt.current || Jn() || Fi(y).length > 0 ? null : (Lt.current = !0, vr(y));
  }, [vr]), xr = A(null);
  Ue(() => {
    const y = xr.current;
    return y && (xr.current = null, y(), Lt.current = !1), () => {
      const E = Vn();
      xr.current = E;
    };
  }, [Vn]), Ue(() => {
    var F;
    if (!n) return;
    const y = ((F = P.current) == null ? void 0 : F.ownerDocument) ?? O;
    if (!y) return;
    const E = eo.get(y);
    E != null && E.el.isConnected && E.el.remove();
  }, [n, we, O]), fe(() => {
    var F;
    if (!Hn) return;
    const y = ((F = P.current) == null ? void 0 : F.ownerDocument.defaultView) ?? (typeof window < "u" ? window : null);
    if (!y) return;
    const E = y.requestAnimationFrame(() => {
      var G, oe;
      !at.current || !((G = P.current) != null && G.isConnected) || ((oe = sn.current) == null || oe.call(sn), sn.current = null, at.current = !1, Lt.current = !1, yr(!1));
    });
    return () => y.cancelAnimationFrame(E);
  }, [Hn]);
  const No = A(n);
  Ue(() => {
    const y = No.current;
    No.current = n, y && !n && Vn();
  }, [n, we, Vn]), fe(() => {
    if (!n || !we || !l || !P.current) return;
    const y = P.current, E = y.parentNode;
    if (!E) return;
    let F = 0, G = null, oe = !1;
    const Z = () => {
      F = 0;
      const ee = Po(y);
      if (ee.length > 0) {
        y.style.opacity = "", y.style.pointerEvents = "";
        const ne = ee[ee.length - 1];
        G = b ? K.current(ne) ?? ne.getBoundingClientRect() : ne.getBoundingClientRect(), oe = !0, F = requestAnimationFrame(Z);
      } else if (oe) {
        oe = !1, G && !Jn() && (Tn(), b ? ta(Mn, y, G, Y.current, It) : Ls(Mn, y, G, It)), G = null;
        const ne = Be.current ?? null;
        ne == null || ne.setTimeout(() => {
          !y || !y.isConnected || getComputedStyle(y).opacity !== "1" && (y.style.opacity = "1", y.style.pointerEvents = "");
        }, 240);
      }
    }, ce = new MutationObserver(() => {
      !F && Po(y).length > 0 && (F = requestAnimationFrame(Z));
    });
    return ce.observe(E, { childList: !0 }), () => {
      ce.disconnect(), F && cancelAnimationFrame(F);
    };
  }, [n, we, b]), fe(() => {
    if (!we || !l || Jn() || !P.current) return;
    const y = P.current, E = () => {
      if (b) {
        const Z = K.current(y);
        if (Z) return Math.round(Z.height);
      }
      return Math.round(y.getBoundingClientRect().height);
    };
    let F = E(), G = !1;
    const oe = new ResizeObserver(() => {
      var Ne, Ee;
      if (!y.isConnected || !b && Fn(((Ee = (Ne = y.ownerDocument.defaultView) == null ? void 0 : Ne.visualViewport) == null ? void 0 : Ee.scale) ?? 1)) return;
      const Z = E();
      if (!G) {
        G = !0, F = Z;
        return;
      }
      if (Math.abs(Z - F) < 1) return;
      if (dt.current || at.current || Po(y).length > 0) {
        F = Z;
        return;
      }
      if (Nn.current) return;
      if (on.current || !b && Mt.current || b && Ct.current) {
        F = Z;
        return;
      }
      const ce = F;
      if (F = Z, b) {
        const Ke = Y.current(), rt = K.current(y);
        if (!Ke || !rt) return;
        const Pe = Ke.viewport, Oe = !Qe.current && !Mt.current, gt = Oe ? Pe.y + (Pe.height - ce) / 2 : rt.y, Xt = Oe ? Pe.y + (Pe.height - Z) / 2 : rt.y;
        Tn(), y.style.transition = "none", y.style.height = `${ce}px`, Oe && (y.style.top = `${gt}px`), de.current && (de.current.style.overflow = "hidden"), y.getBoundingClientRect();
        const qe = y.ownerDocument.defaultView ?? window, et = (Rn) => typeof qe.requestAnimationFrame == "function" ? qe.requestAnimationFrame(Rn) : qe.setTimeout(() => Rn(Date.now()), 16);
        et(() => {
          et(() => {
            y.style.height === `${ce}px` && (y.style.transition = `height ${Vt}ms ${Qn}${Oe ? `, top ${Vt}ms ${Qn}` : ""}`, y.style.height = `${Z}px`, Oe && (y.style.top = `${Xt}px`), qe.setTimeout(() => {
              y.style.height === `${Z}px` && (y.style.transition = "", y.style.height = "", de.current && (de.current.style.overflow = ""), Oe && xe({ left: rt.x, top: Xt }), It());
            }, Vt + 60));
          });
        });
        return;
      }
      Tn();
      const ee = y.getBoundingClientRect(), ne = mn(Be.current ?? null), ie = !Qe.current && !Mt.current, ye = ie ? ne.top + (ne.height - ce) / 2 : ee.top, Re = ie ? ne.top + (ne.height - Z) / 2 : ee.top;
      y.style.transition = "none", y.style.height = `${ce}px`, ie && (y.style.top = `${ye}px`), de.current && (de.current.style.overflow = "hidden"), y.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          y.style.height === `${ce}px` && (y.style.transition = `height ${Vt}ms ${Qn}${ie ? `, top ${Vt}ms ${Qn}` : ""}`, y.style.height = `${Z}px`, ie && (y.style.top = `${Re}px`), window.setTimeout(() => {
            y.style.height === `${Z}px` && (y.style.transition = "", y.style.height = "", de.current && (de.current.style.overflow = ""), ie && xe({ left: ee.left, top: Re }), It());
          }, Vt + 60));
        });
      });
    });
    return oe.observe(y), () => oe.disconnect();
  }, [we, b]), fe(() => {
    if (!we || !P.current || l && !Jn()) return;
    const y = P.current, E = new ResizeObserver(() => {
      var ne, ie;
      if (!y.isConnected || dt.current || at.current || Mt.current || on.current || b && Ct.current || Po(y).length > 0 || !b && Fn(((ie = (ne = y.ownerDocument.defaultView) == null ? void 0 : ne.visualViewport) == null ? void 0 : ie.scale) ?? 1)) return;
      if (b) {
        const ye = Y.current(), Re = K.current(y);
        if (!ye || !Re) return;
        const Ne = ye.viewport, Ee = Math.max(Ne.y + J, Math.min(Re.y, Ne.y + Ne.height - Re.height - J)), Ke = Math.max(Ne.x + J, Math.min(Re.x, Ne.x + Ne.width - Re.width - J));
        (Math.abs(Ee - Re.y) > 0.5 || Math.abs(Ke - Re.x) > 0.5) && xe({ left: Ke, top: Ee });
        return;
      }
      const F = Be.current ?? null, G = mn(F), oe = (F == null ? void 0 : F.innerWidth) ?? 0, Z = y.getBoundingClientRect(), ce = Math.max(G.top + J, Math.min(Z.top, G.bottom - Z.height - J)), ee = Math.max(J, Math.min(Z.left, oe - Z.width - J));
      (Math.abs(ce - Z.top) > 0.5 || Math.abs(ee - Z.left) > 0.5) && xe({ left: ee, top: ce });
    });
    return E.observe(y), () => E.disconnect();
  }, [we, l, b]);
  const Yn = se(() => {
    const y = P.current;
    if (!y) return null;
    if (b) {
      const F = K.current(y);
      return F ? { left: F.x, top: F.y, width: F.width, height: F.height } : null;
    }
    const E = y.getBoundingClientRect();
    return { left: E.left, top: E.top, width: E.width, height: E.height };
  }, [b]), Ut = se((y, E) => {
    if (b) {
      const ne = Y.current(), ie = Yn();
      if (!ne) return { left: y, top: E };
      const ye = ne.viewport, Re = ie ? ie.width : Math.min(Math.max(0, ye.width - J * 2), 576), Ne = ie ? ie.height : Math.min(Math.max(0, ye.height - J * 2), 400);
      return {
        left: Math.max(ye.x + J, Math.min(y, ye.x + ye.width - Re - J)),
        top: Math.max(ye.y + J, Math.min(E, ye.y + ye.height - Ne - J))
      };
    }
    const F = Be.current ?? null, G = (F == null ? void 0 : F.innerWidth) ?? 0, oe = mn(F), Z = Yn(), ce = Z ? Z.width : Math.min(G - J * 2, 576), ee = Z ? Z.height : Math.min(oe.height - J * 2, 400);
    return {
      left: Math.max(J, Math.min(y, G - ce - J)),
      top: Math.max(oe.top + J, Math.min(E, oe.bottom - ee - J))
    };
  }, [Yn, b]);
  fe(() => {
    var ee;
    if (!n) return;
    const y = Be.current ?? null, E = (y == null ? void 0 : y.visualViewport) ?? null;
    if (!y || !E) return;
    const F = 120;
    Mt.current = !1, jt.current = { w: y.innerWidth, h: y.innerHeight }, kn.current = ((ee = y.visualViewport) == null ? void 0 : ee.scale) ?? 1;
    let G = 0, oe = [];
    const Z = () => {
      var Pe;
      if (at.current || dt.current) return;
      const ne = (y == null ? void 0 : y.innerHeight) ?? 0, ie = (y == null ? void 0 : y.innerWidth) ?? 0, ye = mn(y), Re = ((Pe = y == null ? void 0 : y.visualViewport) == null ? void 0 : Pe.scale) ?? 1, Ne = Fn(Re), Ee = Math.abs(Re - kn.current) > 1e-3, Ke = !Ne && ye.height < ne - F, rt = !Ne && ne < jt.current.h - F && ie === jt.current.w;
      if (b ? (Ne || Ee) && (Mt.current = !1, lt.current && (clearTimeout(lt.current), lt.current = 0), gr.current()) : Ne || Ee ? (Mt.current = !1, lt.current && (clearTimeout(lt.current), lt.current = 0)) : Ke || rt ? (Mt.current = !0, lt.current && (clearTimeout(lt.current), lt.current = 0)) : lt.current || (lt.current = (y == null ? void 0 : y.setTimeout(() => {
        Mt.current = !1, lt.current = 0;
      }, 600)) ?? 0), !b && (Ne || Ee)) {
        for (const Oe of oe) y == null || y.clearTimeout(Oe);
        oe = zo.map((Oe) => (y == null ? void 0 : y.setTimeout(() => {
          if (at.current || dt.current) return;
          const gt = P.current;
          if (!gt) return;
          const Xt = Xr(gt.ownerDocument);
          if (!Xt) return;
          const qe = gn(gt, Xt), et = Qe.current ? oo(Xt.viewport, qe, qe.x, qe.y, J) : On(Xt.viewport, qe, J);
          (Qe.current || Math.abs(et.left - qe.x) > 0.5 || Math.abs(et.top - qe.y) > 0.5) && xe(et);
        }, Oe)) ?? 0);
      }
      G || (G = requestAnimationFrame(() => {
        var wr, kr;
        G = 0;
        const Oe = P.current;
        if (!Oe) return;
        const gt = ((wr = y == null ? void 0 : y.visualViewport) == null ? void 0 : wr.scale) ?? 1, Xt = Math.abs(gt - kn.current) > 1e-3 || Fn(gt);
        if (kn.current = gt, Xt) {
          if (b) {
            const Nt = Y.current(), Le = K.current(Oe);
            if (!Nt || !Le) return;
            xe(Qe.current ? Ut(Le.x, Le.y) : On(Nt.viewport, Le, J));
          } else {
            const Nt = Xr(Oe.ownerDocument);
            if (Nt) {
              const Le = gn(Oe, Nt), Ge = Qe.current ? oo(Nt.viewport, Le, Le.x, Le.y, J) : On(Nt.viewport, Le, J);
              (Qe.current || Math.abs(Ge.left - Le.x) > 0.5 || Math.abs(Ge.top - Le.y) > 0.5) && xe(Ge);
            }
          }
          return;
        }
        if (b) {
          if (Ct.current) return;
          const Nt = Y.current(), Le = K.current(Oe);
          if (!Nt || !Le) return;
          const Ge = Nt.viewport, Ni = mn(y), Sr = (y == null ? void 0 : y.innerHeight) ?? 0, Io = Ni.height < Sr - F || Sr < jt.current.h - F && (y == null ? void 0 : y.innerWidth) === jt.current.w;
          jt.current = { w: (y == null ? void 0 : y.innerWidth) ?? 0, h: Sr };
          const pn = Le.y >= Ge.y + J && Le.y + Le.height <= Ge.y + Ge.height - J && Le.x >= Ge.x + J && Le.x + Le.width <= Ge.x + Ge.width - J, an = () => {
            xe({
              left: Math.max(Ge.x + J, Math.min(Ge.x + (Ge.width - Le.width) / 2, Ge.x + Ge.width - Le.width - J)),
              top: Math.max(Ge.y + J, Math.min(Ge.y + (Ge.height - Le.height) / 2, Ge.y + Ge.height - Le.height - J))
            });
          };
          if (Io && !ei) {
            if (Qe.current) {
              pn || xe(Ut(Le.x, Le.y));
              return;
            }
            if (pn) return;
            an();
            return;
          }
          if (Mt.current) return;
          if (Qe.current) {
            pn || xe(Ut(Le.x, Le.y));
            return;
          }
          if (pn) return;
          an();
          return;
        }
        const qe = mn(Be.current ?? null), et = Oe.getBoundingClientRect(), Rn = ((kr = Be.current) == null ? void 0 : kr.innerWidth) ?? 0, br = (y == null ? void 0 : y.innerHeight) ?? 0, Ao = qe.height < br - F || br < jt.current.h - F && (y == null ? void 0 : y.innerWidth) === jt.current.w;
        jt.current = { w: (y == null ? void 0 : y.innerWidth) ?? 0, h: br };
        const Gn = et.top >= qe.top + J && et.bottom <= qe.bottom - J, Ci = () => {
          xe({
            left: Math.max(J, Math.min((Rn - et.width) / 2, Rn - et.width - J)),
            top: Math.max(qe.top + J, Math.min(qe.top + (qe.height - et.height) / 2, qe.bottom - et.height - J))
          });
        };
        if (!(Ao && !ei) && !Mt.current) {
          if (Qe.current) {
            Gn || xe(Ut(et.left, et.top));
            return;
          }
          Gn || Ci();
        }
      }));
    };
    E.addEventListener("resize", Z), E.addEventListener("scroll", Z);
    const ce = () => {
      at.current || dt.current || G || (G = requestAnimationFrame(() => {
        G = 0;
        const ne = P.current;
        if (!ne) return;
        if (b) {
          if (Ct.current) return;
          const Ee = Y.current(), Ke = K.current(ne);
          if (!Ee || !Ke) return;
          const rt = Ee.viewport;
          if (Qe.current) {
            xe(oo(rt, Ke, Ke.x, Ke.y, J));
            return;
          }
          xe(On(rt, Ke, J));
          return;
        }
        const ie = Be.current ?? null, ye = mn(ie), Re = (ie == null ? void 0 : ie.innerWidth) ?? 0, Ne = ne.getBoundingClientRect();
        if (Qe.current) {
          xe(Ut(Ne.left, Ne.top));
          return;
        }
        xe({
          left: Math.max(J, Math.min((Re - Ne.width) / 2, Re - Ne.width - J)),
          top: Math.max(ye.top + J, Math.min(ye.top + (ye.height - Ne.height) / 2, ye.bottom - Ne.height - J))
        });
      }));
    };
    return y.addEventListener("orientationchange", ce), () => {
      E.removeEventListener("resize", Z), E.removeEventListener("scroll", Z), y.removeEventListener("orientationchange", ce), G && cancelAnimationFrame(G);
      for (const ne of oe) y == null || y.clearTimeout(ne);
      lt.current && clearTimeout(lt.current);
    };
  }, [n, Ut]);
  const qn = se(() => {
    const y = P.current, E = de.current, F = Bn.current;
    if (!y || !E || !F || !y.contains(F) || !E.contains(F)) return;
    const G = U.current ? Y.current() : Xr(y.ownerDocument);
    if (!G) return;
    const oe = G.viewport, Z = gn(E, G), ce = gn(F, G), ee = Math.max(Z.y, oe.y) + Oi, ne = Math.min(Z.y + Z.height, oe.y + oe.height) - Oi;
    if (ne <= ee) return;
    let ie = 0;
    if (ce.y < ee)
      ie = ce.y - ee;
    else if (ce.y + ce.height > ne) {
      const Ne = Math.max(ee, ne - ce.height);
      ie = ce.y - Ne;
    }
    if (Math.abs(ie) < 0.5) return;
    const ye = Math.max(0, E.scrollHeight - E.clientHeight), Re = Math.max(0, Math.min(ye, E.scrollTop + ie));
    Math.abs(Re - E.scrollTop) >= 0.5 && (E.scrollTop = Re);
  }, []);
  fe(() => {
    var $s;
    if (!n) return;
    const y = O, E = y == null ? void 0 : y.defaultView;
    if (!y || !E) return;
    const F = E.visualViewport;
    let G = 0, oe = 0, Z = [], ce = 0, ee = 0, ne = null, ie = null, ye = "keyboard", Re = 0, Ne = on.current, Ee = null, Ke = null, rt = !1;
    const Pe = (ue) => typeof E.requestAnimationFrame == "function" ? E.requestAnimationFrame(ue) : E.setTimeout(() => ue(Date.now()), 16), Oe = (ue) => {
      typeof E.cancelAnimationFrame == "function" ? E.cancelAnimationFrame(ue) : E.clearTimeout(ue);
    }, gt = () => {
      var ue;
      return typeof ((ue = E.performance) == null ? void 0 : ue.now) == "function" ? E.performance.now() : Date.now();
    }, Xt = () => typeof E.matchMedia == "function" && E.matchMedia("(prefers-reduced-motion: reduce)").matches, qe = () => {
      var Ae;
      const ue = y.activeElement;
      return !!(ue && ((Ae = P.current) != null && Ae.contains(ue)) && Qr(ue));
    }, et = () => U.current ? Y.current() : P.current ? Xr(P.current.ownerDocument) : null, Rn = (ue, Ae) => {
      var ln;
      if (!ds(ue)) return Lf(gn(ue, Ae));
      const Je = ue.getBoundingClientRect(), Zt = ((ln = ue.ownerDocument.defaultView) == null ? void 0 : ln.getComputedStyle(ue)) ?? getComputedStyle(ue), Pt = zf(
        { left: Je.left, top: Je.top, width: Je.width, height: Je.height },
        { transform: Zt.transform, transformOrigin: Zt.transformOrigin }
      ), Ft = Wr(Pt, Ae.origin, Ae.scale);
      return { left: Ft.x, top: Ft.y, width: Ft.width, height: Ft.height };
    };
    Ke = (($s = et()) == null ? void 0 : $s.viewport) ?? null;
    const br = () => {
      for (const ue of Z) E.clearTimeout(ue);
      Z = [], ce = 0;
    }, Ao = () => {
      oe && (Oe(oe), oe = 0);
    }, Gn = () => {
      G && (Oe(G), G = 0);
    }, Ci = () => {
      oe || (oe = Pe(() => {
        oe = 0, qn();
      }));
    }, wr = (ue) => {
      Ne = null, _(null), xe({ left: ue.left, top: ue.top }), U.current && Ke && (Ct.current = Ke, T(Ke)), qe() || (Ee = null, Bn.current = null);
      const Ae = de.current;
      if (Ae) {
        const Je = Math.max(0, Ae.scrollHeight - Ae.clientHeight);
        Ae.scrollTop > Je && (Ae.scrollTop = Je);
      }
    }, kr = (ue, Ae) => {
      if (Ae === "base" && !on.current && !Ne || ie && ye === Ae && Ii(ie, ue)) return;
      if (G && ye === Ae) {
        ie = ue;
        return;
      }
      const Je = Ne ?? (() => {
        const Pt = P.current, Ft = et();
        return Pt && Ft ? Rn(Pt, Ft) : null;
      })();
      if (!Je || Ae === "keyboard" && Ii(Je, ue) && !on.current && !G) return;
      if (Ae === "base" && Ii(Je, ue)) {
        Gn(), ne = null, ie = null, wr(ue);
        return;
      }
      if (Xt()) {
        Gn(), ne = null, ie = null, Ae === "base" ? wr(ue) : (Ne = ue, _(ue));
        return;
      }
      ne = Je, ie = ue, ye = Ae, Re = gt();
      const Zt = (Pt) => {
        if (G = 0, !ne || !ie) return;
        const Ft = Pt - Re, ln = Math.max(0, Math.min(1, Ft / Of)), An = Df(ne, ie, ln);
        if (ln >= 1) {
          const Ei = ie, Vc = ye;
          ne = null, ie = null, Vc === "base" ? wr(Ei) : (Ne = Ei, _(Ei));
          return;
        }
        Ne = An, _(An), G = Pe(Zt);
      };
      G = Pe(Zt);
    }, Nt = () => {
      if (!Ee || rt) return;
      const ue = et();
      if (!ue) return;
      const Ae = ue.viewport, Je = Math.max(0, Ee.viewport.y + Ee.viewport.height - (Ae.y + Ae.height)), Zt = Math.max(0, Ee.viewport.height - Ae.height);
      if (Math.max(Je, Zt) <= Wf) {
        kr(Xs(Ee, J), "base");
        return;
      }
      const Pt = $f(Ee, Ae, J);
      kr(Pt, "keyboard");
    }, Le = () => {
      Ee && (rt = !0, kr(Xs(Ee, J), "base"));
    }, Ge = () => {
      ce || (ce = Date.now(), Z = zo.map((ue) => E.setTimeout(() => {
        y.visibilityState === "hidden" || !Ee || (Nt(), ue === zo[zo.length - 1] && (ce = 0, Z = []));
      }, ue)));
    }, Ni = () => {
      ee && Oe(ee), ee = Pe(() => {
        ee = 0, !qe() && Le();
      });
    }, Sr = (ue) => {
      if (y.visibilityState === "hidden") return;
      const Ae = P.current, Je = ue.target;
      if (!Ae || !Qr(Je) || !Ae.contains(Je)) return;
      ee && (Oe(ee), ee = 0), rt = !1;
      const Zt = et();
      if (Zt) {
        if (!Ee || !Ne && !G && !rt) {
          const Pt = Ke ?? Zt.viewport, Ft = Rn(Ae, Zt), ln = Vr.current;
          if (Ee = {
            viewport: { x: Pt.x, y: Pt.y, width: Pt.width, height: Pt.height },
            left: ln ? ln.left : Ft.left,
            top: ln ? ln.top : Ft.top,
            width: Ft.width,
            height: Ft.height,
            dragged: Qe.current
          }, Ke = Ee.viewport, U.current) {
            const An = Ct.current;
            (!An || An.x !== Ee.viewport.x || An.y !== Ee.viewport.y || An.width !== Ee.viewport.width || An.height !== Ee.viewport.height) && (Ct.current = Ee.viewport, T(Ee.viewport));
          }
        }
        Bn.current = Je, Nt(), on.current && qn(), Ci();
      }
    }, Io = (ue) => {
      if (y.visibilityState === "hidden") return;
      const Ae = P.current;
      if (!Ae || !Qr(ue.target) || !Ae.contains(ue.target)) return;
      const Je = ue.relatedTarget;
      Je && Qr(Je) && Ae.contains(Je) || Ni();
    }, pn = () => {
      y.visibilityState === "hidden" || !Ee || rt || (Nt(), Ge());
    }, an = () => {
      if (y.visibilityState === "hidden") return;
      if (Ee && !rt) {
        Nt();
        return;
      }
      if (on.current) return;
      const ue = et();
      Ke = (ue == null ? void 0 : ue.viewport) ?? null, U.current && (Ct.current = null, T(null));
    }, Ds = () => {
      y.visibilityState !== "hidden" && an();
    };
    return gr.current = () => {
      Gn(), br(), Ao(), ee && Oe(ee), ee = 0, Ee = null, rt = !1, Ne = null, Bn.current = null, _(null), Ct.current = null, T(null), Ke = null;
    }, F == null || F.addEventListener("resize", pn), F == null || F.addEventListener("scroll", pn), E.addEventListener("resize", an), E.addEventListener("orientationchange", an), E.addEventListener("pageshow", an), y.addEventListener("visibilitychange", Ds), y.addEventListener("focusin", Sr, !0), y.addEventListener("focusout", Io, !0), () => {
      F == null || F.removeEventListener("resize", pn), F == null || F.removeEventListener("scroll", pn), E.removeEventListener("resize", an), E.removeEventListener("orientationchange", an), E.removeEventListener("pageshow", an), y.removeEventListener("visibilitychange", Ds), y.removeEventListener("focusin", Sr, !0), y.removeEventListener("focusout", Io, !0), Gn(), br(), Ao(), ee && Oe(ee), gr.current = () => {
      };
    };
  }, [n, O, qn]), Ue(() => {
    if (!n) return;
    if (B) {
      qn();
      return;
    }
    const y = de.current;
    if (y) {
      const E = Math.max(0, y.scrollHeight - y.clientHeight);
      y.scrollTop > E && (y.scrollTop = E);
    }
  }, [n, B, qn]);
  const Eo = se((y) => {
    if (y.target.closest("button")) return;
    const E = Yn();
    if (E) {
      if (b) {
        const F = Y.current();
        dt.current = {
          startX: y.clientX,
          startY: y.clientY,
          posX: E.left,
          posY: E.top,
          active: !1,
          scaleX: (F == null ? void 0 : F.scale.x) ?? 1,
          scaleY: (F == null ? void 0 : F.scale.y) ?? 1
        };
      } else
        dt.current = { startX: y.clientX, startY: y.clientY, posX: E.left, posY: E.top, active: !1 };
      y.target.setPointerCapture(y.pointerId);
    }
  }, [Yn, b]), D = se((y) => {
    const E = dt.current;
    if (E) {
      if (!E.active) {
        if (Math.hypot(y.clientX - E.startX, y.clientY - E.startY) <= Vf) return;
        E.active = !0, Qe.current = !0;
      }
      if (y.preventDefault(), b) {
        const F = E.scaleX ?? 1, G = E.scaleY ?? 1;
        xe(Ut(E.posX + (y.clientX - E.startX) / F, E.posY + (y.clientY - E.startY) / G));
        return;
      }
      xe(Ut(E.posX + y.clientX - E.startX, E.posY + y.clientY - E.startY));
    }
  }, [Ut, b]), ge = se(() => {
    dt.current = null;
  }, []), Se = dt.current !== null, Ye = se(() => {
    if (Qe.current = !1, b) {
      const Z = Y.current(), ce = P.current;
      if (!Z) return;
      const ee = ce ? K.current(ce) : null, ne = (ee == null ? void 0 : ee.width) ?? 0, ie = (ee == null ? void 0 : ee.height) ?? 0, ye = Z.viewport;
      xe({
        left: Math.max(ye.x + J, Math.min(ye.x + (ye.width - ne) / 2, ye.x + ye.width - ne - J)),
        top: Math.max(ye.y + J, Math.min(ye.y + (ye.height - ie) / 2, ye.y + ye.height - ie - J))
      });
      return;
    }
    const y = Be.current ?? null, E = mn(y), F = (y == null ? void 0 : y.innerWidth) ?? 0, G = P.current, oe = G ? G.getBoundingClientRect() : { width: 0, height: 0 };
    xe({
      left: Math.max(J, Math.min((F - oe.width) / 2, F - oe.width - J)),
      top: Math.max(E.top + J, Math.min(E.top + (E.height - oe.height) / 2, E.bottom - oe.height - J))
    });
  }, [b]), Ot = A(0), Ie = se(() => {
    const y = Date.now();
    y - Ot.current < 300 ? (Ot.current = 0, Ye()) : Ot.current = y;
  }, [Ye]), ft = St !== null, be = b ? L.width > 0 && L.height > 0 ? L : ((Fs = I.measure()) == null ? void 0 : Fs.viewport) ?? L : null, zt = b || ft ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", Gr = `${o ? `${o} w-full` : "max-w-xl w-full"}`, [To, Ts] = ae(null);
  fe(() => {
    if (!n || u !== "visible-if-needed") {
      Ts(null);
      return;
    }
    if (b) return;
    const y = Be.current ?? null;
    if (y)
      return Zc(y, (E) => {
        Ts((F) => {
          const G = Math.max(0, Math.floor(E.usable.height - J * 2));
          return F === G ? F : G;
        });
      });
  }, [n, u, b]);
  const Ro = u === "visible-if-needed", Rs = Ro ? b ? Math.max(0, Math.floor(((be == null ? void 0 : be.height) ?? 0) - J * 2)) : To ?? (() => {
    const y = Be.current ?? null;
    return y ? Math.max(0, Math.floor(Qc(y).usable.height - J * 2)) : 0;
  })() : null, As = B ? {
    left: B.left,
    top: B.top,
    width: `${B.width}px`,
    height: `${B.height}px`,
    maxHeight: `${B.height}px`
  } : null, Is = b ? {
    position: "absolute",
    ...As ?? {
      ...ft ? { left: St.left, top: St.top } : {},
      width: `${Math.max(0, ((be == null ? void 0 : be.width) ?? 0) - J * 2)}px`,
      maxHeight: `${Rs ?? Math.max(0, Math.floor(((be == null ? void 0 : be.height) ?? 0) - J * 2))}px`
    },
    ...Ro ? { overflowY: "auto" } : {}
  } : As ?? {
    ...ft ? { left: St.left, top: St.top } : {},
    width: `min(100%, calc(100dvw - ${J * 2}px))`,
    /* Hold the same max-height through keyboard transitions (no abrupt
       inline clamp toggle / content height jump); fit opt-ins still cap
       to the shared usable frame. */
    ...Ro ? { maxHeight: `${Rs}px`, overflowY: "auto" } : { maxHeight: `calc(100dvh - ${J * 2}px)` }
  }, Kc = B ? { ...c ? Jt : {}, scrollPaddingBottom: `${Oi}px`, overscrollBehavior: "contain" } : c ? Jt : void 0, Hc = se((y) => {
    if (!En.current || !Qr(y.target)) return;
    const E = P.current;
    Mn.current += 1, E && (E.style.transition = "", E.style.transform = "", E.style.transformOrigin = ""), En.current = !1, Nn.current = !1, Sn(!1);
  }, []), _c = se((y) => {
    !l || Jn() || y.preventDefault();
  }, [l]), Wc = se((y) => {
    var ne;
    if (y.key !== "Enter" || y.shiftKey || y.metaKey || y.ctrlKey || y.altKey) return;
    const E = y.target, F = he.current;
    if (!(!!E.closest("[data-modal-close]") || !!F && F.contains(E) && !!E.closest('button, a, [role="button"]')) && E.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || (b ? ((ne = P.current) == null ? void 0 : ne.ownerDocument) ?? document : document).querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !F) return;
    const Z = Array.from(F.querySelectorAll("button[data-modal-confirm]")), ce = Z.length > 0 ? Z : Array.from(F.querySelectorAll("button")), ee = ce[ce.length - 1];
    !ee || ee.disabled || (y.preventDefault(), ee.click());
  }, [b]), jc = b ? I.layer ?? void 0 : kt ?? void 0, Os = b ? {
    touchAction: "manipulation",
    position: "absolute",
    left: (be == null ? void 0 : be.x) ?? 0,
    top: (be == null ? void 0 : be.y) ?? 0,
    width: (be == null ? void 0 : be.width) ?? 0,
    height: (be == null ? void 0 : be.height) ?? 0,
    right: "auto",
    bottom: "auto"
  } : { touchAction: "manipulation" };
  return _n.current = Os, /* @__PURE__ */ g(eu, { theme: k, children: /* @__PURE__ */ g(Cr.Root, { open: n, onOpenChange: (y) => {
    y || Co();
  }, children: /* @__PURE__ */ z(Cr.Portal, { container: jc, children: [
    n && /* @__PURE__ */ g(
      "div",
      {
        "data-state": "open",
        className: `ui-modal-overlay fixed inset-0 z-[9999]${Hn ? " ui-modal-overlay-closing" : ""}`,
        style: { ...Os, pointerEvents: Hn ? "none" : "auto" },
        onTouchStart: (y) => {
          Cn.current = !1;
          const E = y.touches.length === 1 ? y.touches[0] : null;
          Wn.current = E ? { x: E.clientX, y: E.clientY } : null;
        },
        onTouchCancel: () => {
          Wn.current = null;
        },
        onTouchEnd: (y) => {
          const E = Wn.current;
          Wn.current = null;
          const F = y.changedTouches[0];
          if (E && F && Math.hypot(F.clientX - E.x, F.clientY - E.y) > jf) {
            Cn.current = !0;
            return;
          }
          at.current || (b ? O ?? document : document).querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (y.preventDefault(), h && Co());
        }
      }
    ),
    /* @__PURE__ */ z(
      Cr.Content,
      {
        ref: hn,
        "aria-modal": "true",
        onFocusCapture: Hc,
        onOpenAutoFocus: _c,
        onCloseAutoFocus: Mi,
        onKeyDown: Wc,
        onInteractOutside: (y) => {
          if (!h) {
            y.preventDefault();
            return;
          }
          Cn.current && (Cn.current = !1, y.preventDefault());
        },
        "data-modal-stack": !0,
        "data-fit": Ro ? "visible-if-needed" : void 0,
        "data-mode": v,
        "data-accent": N,
        "data-surface": S,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${zt} ${Gr}`,
        style: { touchAction: "manipulation", colorScheme: v, ...Hn ? { pointerEvents: "none" } : {}, ...Object.keys(Is).length > 0 ? Is : {} },
        children: [
          c ? /* @__PURE__ */ z(
            "div",
            {
              style: q,
              className: `flex items-center justify-between ${Se ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (y) => {
                nt || Eo(y);
              },
              onPointerMove: D,
              onPointerUp: ge,
              onClick: Ie,
              children: [
                /* @__PURE__ */ g(Cr.Title, { style: $e, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                f && /* @__PURE__ */ g(
                  na,
                  {
                    iconSize: X,
                    boxSize: Q,
                    marginY: ke,
                    marginRight: Ce
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ z(
            "div",
            {
              style: R,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Se ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (y) => {
                nt || Eo(y);
              },
              onPointerMove: D,
              onPointerUp: ge,
              onClick: Ie,
              children: [
                /* @__PURE__ */ z("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ g("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ g(Cr.Title, { style: W, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ z("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ z("button", { onClick: a, style: wn, className: "ui-focus-fill cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] focus-visible:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] focus-visible:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ g(fo, { style: { width: Ve, height: Ve } }),
                    "Reset"
                  ] }),
                  f && /* @__PURE__ */ g(
                    na,
                    {
                      iconSize: Te,
                      boxSize: Q,
                      marginY: le,
                      marginRight: ze
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ g("div", { ref: de, "data-testid": "modal-body", style: Kc, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          i && /* @__PURE__ */ g("div", { ref: he, style: c ? nn : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ g("div", { className: "flex items-center justify-end gap-2", children: i }) : i })
        ]
      }
    )
  ] }) }) });
}
function qi({ children: n }) {
  const e = cs(), t = ct(20, 24, e), r = ct(8, 12, e);
  return /* @__PURE__ */ g("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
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
function Dn({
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
  const { modalFooter: u } = pi(), f = { padding: `${u.py}px ${u.px}px`, fontSize: u.fs }, h = dn(() => {
  }, !!o);
  return /* @__PURE__ */ g(
    "button",
    {
      type: r,
      style: f,
      disabled: o,
      className: `${qf} ${n === "hero" ? Gf[e] : Jf[n]} ${t}`,
      onPointerDown: (d) => {
        ei && !o && d.pointerType === "touch" && d.cancelable && d.preventDefault(), h.onPointerDown(d), s == null || s(d);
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
function Bo({
  disabled: n,
  onPointerDown: e,
  onPointerUp: t,
  onPointerCancel: r,
  type: o = "button",
  children: i,
  ...s
}) {
  const a = dn(() => {
  }, !!n);
  return /* @__PURE__ */ g(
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
  onReferenceLine: m,
  onCopy: x,
  entryAction: k,
  readOnly: v = !1
}) {
  const [S, N] = ae(""), [M, b] = ae("all"), [O, I] = ae(null), [C, $] = ae(null), T = A(null), { onFocus: B } = mi(T, { enabled: n }), { formulaBrowser: _ } = pi(), L = sr("md"), V = sr("sm"), U = A(null), Y = A(null), K = Lr().replace(/[^a-zA-Z0-9_-]/g, ""), H = He(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), P = He(() => kl(t, S), [t, S]), de = He(() => Yi(P, H), [H, P]), he = He(() => Yi(t, H), [t, H]), te = He(
    () => [
      { key: "all", label: d },
      ...he.map((w) => ({ key: w.key, label: w.label }))
    ],
    [he, d]
  ), je = He(() => {
    const w = { all: P.length };
    for (const R of P) {
      const W = Or(R);
      w[W] = (w[W] ?? 0) + 1;
    }
    return w;
  }, [P]), ve = He(
    () => M === "all" ? P : P.filter((w) => Or(w) === M),
    [M, P]
  ), Me = He(
    () => ve.find((w) => w.key === O) ?? ve[0] ?? null,
    [O, ve]
  ), pe = Me ? ve.findIndex((w) => w.key === Me.key) : -1, me = p && !!m;
  if (fe(() => {
    n && (N(""), b("all"), I(null), $(null));
  }, [n]), fe(() => {
    h === "book" && (!O && ve.length > 0 || O && ve.length > 0 && !ve.some((w) => w.key === O)) && I(ve[0].key);
  }, [O, h, ve]), fe(() => {
    var R, W;
    if (h !== "book" || pe < 0) return;
    const w = (R = U.current) == null ? void 0 : R.querySelector(`[data-formula-browser-index="${pe}"]`);
    (W = w == null ? void 0 : w.scrollIntoView) == null || W.call(w, { block: "nearest" });
  }, [M, S, pe, h]), fe(() => () => {
    Y.current && window.clearTimeout(Y.current);
  }, []), !n) return null;
  const De = (w) => {
    w.disabled || r(w) === !1 || o && e();
  };
  if (h === "simple")
    return /* @__PURE__ */ g(
      ri,
      {
        open: !0,
        onClose: e,
        title: i,
        icon: s,
        width: f,
        footer: /* @__PURE__ */ g(qi, { children: /* @__PURE__ */ g(Dn, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ z("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ g(
            "input",
            {
              type: "text",
              value: S,
              onChange: (w) => N(w.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              style: L,
              className: `w-full ${Rr("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          de.length === 0 ? /* @__PURE__ */ g("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ g("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: de.map((w) => /* @__PURE__ */ z("section", { "data-formula-browser-group": w.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ g("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: w.label }),
            /* @__PURE__ */ g("ul", { role: "list", className: "flex flex-col gap-0.5", children: w.entries.map((R) => /* @__PURE__ */ g("li", { children: /* @__PURE__ */ g(
              Bo,
              {
                disabled: R.disabled,
                "data-formula-browser-entry": R.key,
                onClick: () => De(R),
                style: { padding: `${_.simpleRowPadY}px ${_.simpleRowPadX}px` },
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ z("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ g("span", { className: "block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]", children: R.label }),
                  R.detail && /* @__PURE__ */ g("span", { className: "block text-xs text-[color:var(--ui-text-muted)]", children: R.detail }),
                  R.example && /* @__PURE__ */ g("code", { className: "mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]", children: R.example })
                ] })
              }
            ) }, R.key)) })
          ] }, w.key)) })
        ] })
      }
    );
  const wt = (w) => k ? w.disabled ? "none" : k(w) : Sf(w, { showInsert: p, canReferenceLine: me }), Te = (w) => {
    if (!w) return null;
    const R = wt(w);
    if (R === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ g(zs, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (R === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ g(zs, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (R === "copy") {
      const W = C === w.key;
      return {
        kind: "copy",
        label: W ? "Copied" : "Copy syntax",
        icon: W ? /* @__PURE__ */ g(yi, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ g(Xa, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, X = (w, R = Te(w)) => {
    var W;
    if (!(!w || !R)) {
      if (R.kind === "insert") {
        if (v || r(w) === !1) return;
        o && e();
        return;
      }
      if (R.kind === "reference") {
        if (v) return;
        m == null || m(), o && e();
        return;
      }
      if (R.kind === "copy") {
        const q = w.copyText ?? w.insert ?? w.key;
        x ? x(q, w) : typeof navigator < "u" && ((W = navigator.clipboard) != null && W.writeText) && navigator.clipboard.writeText(q).catch(() => {
        }), $(w.key), Y.current && window.clearTimeout(Y.current), Y.current = window.setTimeout(() => $(null), 1500);
      }
    }
  }, Q = () => {
    var w;
    (w = T.current) == null || w.focus({ preventScroll: !0 });
  }, le = (w) => {
    I(w.key), Q();
  }, ke = (w) => {
    if (ve.length === 0) return;
    const R = pe >= 0 ? pe : 0, W = Math.max(0, Math.min(ve.length - 1, R + w));
    I(ve[W].key);
  }, ze = (w) => {
    if (!bn(w)) {
      if (w.key === "ArrowDown") {
        w.preventDefault(), ke(1);
        return;
      }
      if (w.key === "ArrowUp") {
        w.preventDefault(), ke(-1);
        return;
      }
      if (w.key === "Home" && w.target === T.current) {
        w.preventDefault(), ve.length > 0 && I(ve[0].key);
        return;
      }
      if (w.key === "End" && w.target === T.current) {
        w.preventDefault(), ve.length > 0 && I(ve[ve.length - 1].key);
        return;
      }
      if (w.key === "Enter") {
        if (w.target.tagName === "BUTTON") return;
        w.preventDefault(), X(Me);
      }
    }
  }, Ce = (w) => `${K}-row-${w}`, tt = (w) => {
    var W;
    const R = Or(w);
    return ((W = te.find((q) => q.key === R)) == null ? void 0 : W.label) ?? R;
  }, Ve = Te(Me), st = Me ? /* @__PURE__ */ z(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ g("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: tt(Me) }),
        /* @__PURE__ */ g("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: Me.label }),
        Me.result && /* @__PURE__ */ g(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${Xf(Me.result.tone)}`,
            "data-formula-browser-result": !0,
            children: Me.result.text
          }
        ),
        Me.detail && /* @__PURE__ */ g("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: Me.detail }),
        Me.example && /* @__PURE__ */ z(
          "div",
          {
            className: "mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2",
            "data-formula-browser-example": !0,
            children: [
              /* @__PURE__ */ g("div", { className: "text-[9.5px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Example" }),
              /* @__PURE__ */ g("code", { className: "mt-1 block whitespace-pre-wrap break-words font-mono text-[11.5px] leading-snug text-[color:var(--ui-text-strong)]", children: Me.example })
            ]
          }
        )
      ]
    }
  ) : /* @__PURE__ */ g(
    "div",
    {
      className: "flex min-h-0 flex-col items-center justify-center overflow-y-auto border-t border-[color:var(--ui-border)] p-4 text-center md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: /* @__PURE__ */ g("p", { className: "text-[11.5px] text-[color:var(--ui-text-faint)]", children: "Select an entry to see details." })
    }
  );
  return /* @__PURE__ */ g(
    ri,
    {
      open: !0,
      onClose: e,
      title: i,
      icon: s,
      width: f,
      footer: /* @__PURE__ */ g(qi, { children: /* @__PURE__ */ z("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
        /* @__PURE__ */ z("div", { className: "hidden min-w-0 flex-1 items-center gap-3 text-[10.5px] text-[color:var(--ui-text-faint)] sm:flex", children: [
          /* @__PURE__ */ z("span", { children: [
            /* @__PURE__ */ g("kbd", { className: "font-sans", children: "↑↓" }),
            " Select"
          ] }),
          /* @__PURE__ */ z("span", { children: [
            /* @__PURE__ */ g("kbd", { className: "font-sans", children: "↵" }),
            " ",
            p ? "Insert" : "Copy"
          ] }),
          /* @__PURE__ */ z("span", { children: [
            /* @__PURE__ */ g("kbd", { className: "font-sans", children: "Esc" }),
            " Close"
          ] })
        ] }),
        /* @__PURE__ */ z("div", { className: "ml-auto flex items-center gap-2", children: [
          /* @__PURE__ */ g(Dn, { variant: "ghost", onClick: e, children: "Close" }),
          Ve && /* @__PURE__ */ z(
            Dn,
            {
              variant: "hero",
              onClick: () => X(Me, Ve),
              disabled: v && Ve.kind !== "copy",
              "data-formula-browser-action": Ve.kind,
              children: [
                Ve.icon,
                " ",
                Ve.label
              ]
            }
          )
        ] })
      ] }) }),
      children: /* @__PURE__ */ z(
        "div",
        {
          className: "flex h-[min(560px,72dvh)] min-h-0 flex-col outline-none",
          "data-formula-browser": !0,
          "data-formula-browser-variant": "book",
          onKeyDown: ze,
          children: [
            /* @__PURE__ */ z("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ g(
                "input",
                {
                  ref: T,
                  style: L,
                  className: `${Rr("md")} w-full`,
                  value: S,
                  onChange: (w) => {
                    N(w.target.value), b("all"), I(null), $(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${K}-listbox`,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": pe >= 0 ? Ce(pe) : void 0,
                  autoFocus: !0,
                  onFocus: B,
                  spellCheck: !1,
                  "data-formula-browser-search": !0
                }
              ),
              /* @__PURE__ */ g("div", { className: "mt-2 md:hidden", children: /* @__PURE__ */ g(
                "select",
                {
                  value: M,
                  onChange: (w) => b(w.target.value),
                  "aria-label": "Formula browser category",
                  style: V,
                  className: `${Rr("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: te.map((w) => /* @__PURE__ */ z("option", { value: w.key, children: [
                    w.label,
                    " (",
                    je[w.key] ?? 0,
                    ")"
                  ] }, w.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ z("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              ve.length,
              " ",
              ve.length === 1 ? "result" : "results",
              S.trim() ? ` for ${S.trim()}` : ""
            ] }),
            /* @__PURE__ */ z("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ g(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: te.map((w) => {
                    const R = M === w.key;
                    return /* @__PURE__ */ z(
                      Bo,
                      {
                        onClick: () => b(w.key),
                        "aria-pressed": R,
                        "data-formula-browser-category": w.key,
                        style: { height: _.categoryHeight },
                        className: `flex shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left text-[11.5px] ${R ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                        children: [
                          /* @__PURE__ */ g("span", { className: "truncate", children: w.label }),
                          /* @__PURE__ */ g("span", { className: "shrink-0 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: je[w.key] ?? 0 })
                        ]
                      },
                      w.key
                    );
                  })
                }
              ),
              /* @__PURE__ */ g(
                "div",
                {
                  ref: U,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${K}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: ve.length === 0 ? /* @__PURE__ */ z("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ g("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: S.trim() ? `No matches for “${S.trim()}”.` : l }),
                    S.trim() && /* @__PURE__ */ g(
                      Bo,
                      {
                        onClick: () => {
                          N(""), b("all"), I(null), $(null), Q();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : ve.map((w, R) => {
                    var Jt, nn;
                    const W = (Me == null ? void 0 : Me.key) === w.key, q = w.summary ?? ((Jt = w.result) == null ? void 0 : Jt.text) ?? "", $e = w.summaryTone ?? ((nn = w.result) == null ? void 0 : nn.tone) ?? "normal";
                    return /* @__PURE__ */ z(
                      Bo,
                      {
                        id: Ce(R),
                        role: "option",
                        "aria-selected": W,
                        disabled: w.disabled,
                        "data-formula-browser-row": w.key,
                        "data-formula-browser-index": R,
                        "data-formula-browser-entry": w.key,
                        onClick: () => le(w),
                        onDoubleClick: () => X(w),
                        style: { height: _.rowHeight },
                        className: `flex w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${W ? "bg-[var(--ui-item-hover-bg)]" : "hover:bg-[var(--ui-item-hover-bg)]"}`,
                        children: [
                          /* @__PURE__ */ g(
                            "span",
                            {
                              className: "min-w-0 flex-1 truncate font-mono text-[12px] text-[color:var(--ui-text-strong)]",
                              title: w.label,
                              children: w.label
                            }
                          ),
                          q && /* @__PURE__ */ g(
                            "span",
                            {
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${Uf($e)}`,
                              title: q,
                              children: q
                            }
                          )
                        ]
                      },
                      w.key
                    );
                  })
                }
              ),
              st
            ] })
          ]
        }
      )
    }
  );
}
const Ml = ku(null);
function av() {
  const n = wu(Ml);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function lv({ children: n, theme: e, accent: t, surface: r }) {
  const [o, i] = ae(null), [s, a] = ae(!1), l = A(null), c = cs(), u = ct(16, 20, c), f = ct(12, 14, c), h = sr(), d = A(o);
  d.current = o;
  const p = se(() => {
    const M = d.current;
    M && (M.kind === "confirm" ? M.resolve(!1) : M.kind === "prompt" ? M.resolve(null) : M.resolve());
  }, []), m = se((M) => {
    if (M.suppressKey) {
      const b = localStorage.getItem(M.suppressKey);
      if (b && Date.now() < parseInt(b, 10))
        return Promise.resolve(!0);
    }
    return new Promise((b) => {
      p(), a(!1), i({ kind: "confirm", options: M, resolve: b });
    });
  }, [p]), x = se((M) => new Promise((b) => {
    p(), i({ kind: "prompt", options: M, resolve: b });
  }), [p]), k = se((M) => new Promise((b) => {
    p(), i({ kind: "alert", options: M, resolve: b });
  }), [p]);
  fe(() => {
    if (o) {
      const M = setTimeout(() => {
        var b;
        return (b = l.current) == null ? void 0 : b.focus({ preventScroll: !0 });
      }, 50);
      return () => clearTimeout(M);
    }
  }, [o]);
  const v = se(() => {
    var M, b;
    if (o) {
      if (o.kind === "confirm") {
        const O = o.options;
        O.suppressKey && s && localStorage.setItem(O.suppressKey, String(Date.now() + 864e5)), o.resolve(!0);
      } else o.kind === "prompt" ? o.resolve(((b = (M = l.current) == null ? void 0 : M.value) == null ? void 0 : b.trim()) || null) : o.resolve();
      i(null);
    }
  }, [o, s]), S = o !== null;
  fe(() => {
    if (!S) return;
    const M = (b) => {
      b.key !== "Enter" || b.shiftKey || b.metaKey || b.ctrlKey || b.altKey || (b.preventDefault(), b.stopImmediatePropagation(), !bn(b) && v());
    };
    return document.addEventListener("keydown", M, !0), () => document.removeEventListener("keydown", M, !0);
  }, [S, v]);
  const N = se(() => {
    o && (o.kind === "confirm" ? o.resolve(!1) : o.kind === "prompt" ? o.resolve(null) : o.resolve(), i(null));
  }, [o]);
  return /* @__PURE__ */ z(Ml.Provider, { value: { confirm: m, prompt: x, alert: k }, children: [
    n,
    S && /* @__PURE__ */ g(
      ri,
      {
        open: !0,
        onClose: N,
        closable: (o == null ? void 0 : o.kind) !== "alert",
        dismissOnBackdrop: (o == null ? void 0 : o.kind) !== "alert",
        title: (o == null ? void 0 : o.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: o && /* @__PURE__ */ z(xn, { children: [
          o.kind !== "alert" && /* @__PURE__ */ g(Dn, { variant: "ghost", onClick: N, children: "Cancel" }),
          o.kind === "alert" ? /* @__PURE__ */ g(Dn, { onClick: v, children: "OK" }) : o.kind === "confirm" ? /* @__PURE__ */ g(
            Dn,
            {
              "data-modal-confirm": !0,
              variant: o.options.danger ? "danger-solid" : "hero",
              onClick: v,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ g(Dn, { "data-modal-confirm": !0, onClick: v, children: "Save" })
        ] }),
        children: /* @__PURE__ */ z("div", { className: "flex flex-col", style: { gap: u }, children: [
          (o == null ? void 0 : o.options.message) && /* @__PURE__ */ g("p", { style: { fontSize: f }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: o.options.message }),
          (o == null ? void 0 : o.kind) === "confirm" && o.options.suppressKey && /* @__PURE__ */ g(
            Ga,
            {
              block: !0,
              checked: s,
              onChange: a,
              tone: "danger",
              label: "Don't ask again (24 hours)"
            }
          ),
          (o == null ? void 0 : o.kind) === "prompt" && /* @__PURE__ */ g(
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
const Zf = 500, Qf = 250, eh = 5, yt = 88, oa = 4;
function Cl(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const o = performance.now(), i = (s) => {
    const a = s - o, l = Math.min(a / e, 1);
    t.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(i);
  };
  requestAnimationFrame(i);
}
function Nl({ svgRef: n }) {
  return /* @__PURE__ */ z("svg", { ref: n, width: yt, height: yt, viewBox: `0 0 ${yt} ${yt}`, children: [
    /* @__PURE__ */ g(
      "circle",
      {
        cx: yt / 2,
        cy: yt / 2,
        r: 40,
        fill: "none",
        stroke: "rgba(0,0,0,0.45)",
        strokeWidth: oa + 2,
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ g(
      "circle",
      {
        cx: yt / 2,
        cy: yt / 2,
        r: 40,
        fill: "none",
        stroke: "rgba(255,255,255,0.85)",
        strokeWidth: oa,
        strokeLinecap: "round",
        style: { transform: "rotate(-90deg)", transformOrigin: "center" }
      }
    )
  ] });
}
function th({ x: n, y: e, ms: t }) {
  const r = A(null), o = ls(), i = nu(o), s = ru(
    { x: n - yt / 2, y: e - yt / 2 },
    i.origin,
    i.scale
  );
  return fe(() => {
    r.current && Cl(r.current, t);
  }, [t]), hr(
    /* @__PURE__ */ g(
      "div",
      {
        style: {
          position: "fixed",
          left: s.x,
          top: s.y,
          width: yt,
          height: yt,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ g(Nl, { svgRef: r })
      }
    ),
    o ?? document.body
  );
}
function nh({ x: n, y: e, ms: t }) {
  const r = A(null), o = fr(), i = o ? zn(o) : null, [s, a] = ae(null);
  return Ue(() => {
    if (!i) return;
    const l = nr(i), c = Wr(
      { left: n, top: e, width: 0, height: 0 },
      l.origin,
      l.scale
    );
    a({ x: c.x - yt / 2, y: c.y - yt / 2 });
  }, [i, n, e]), fe(() => {
    r.current && Cl(r.current, t);
  }, [t]), i ? hr(
    /* @__PURE__ */ g(
      "div",
      {
        style: {
          position: "absolute",
          left: (s == null ? void 0 : s.x) ?? 0,
          top: (s == null ? void 0 : s.y) ?? 0,
          width: yt,
          height: yt,
          zIndex: 99999,
          pointerEvents: "none",
          visibility: s ? "visible" : "hidden"
        },
        children: /* @__PURE__ */ g(Nl, { svgRef: r })
      }
    ),
    i
  ) : null;
}
function rh(n) {
  return bo() === "next" ? /* @__PURE__ */ g(nh, { ...n }) : /* @__PURE__ */ g(th, { ...n });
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
  const [s, a] = ae(null), l = fr(), c = A(null), u = A(null), f = A({ x: 0, y: 0, target: null }), h = A(!1), d = Math.min(Qf, t * 0.5), p = A(o);
  p.current = o;
  const m = A(i);
  return m.current = i, fe(() => {
    if (!ei || !l) return;
    const x = (N) => {
      if (!ji(N.pointerType) || N.button !== 0) return;
      const M = N.target;
      if (!M.closest(r) || (p.current ? !p.current(M) : oh(M))) return;
      const b = N.clientX, O = N.clientY;
      f.current = { x: b, y: O, target: N.target }, h.current = !0, e && (u.current = setTimeout(() => a({ x: b, y: O }), d)), c.current = setTimeout(() => {
        if (!h.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const I = f.current.target;
        if (!I) return;
        const C = m.current;
        if (C) {
          C(I, b, O);
          return;
        }
        const $ = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: b,
          clientY: O,
          button: 2,
          view: window
        });
        I.dispatchEvent($);
      }, t);
    }, k = (N) => {
      if (!h.current || c.current === null) return;
      const M = N.clientX - f.current.x, b = N.clientY - f.current.y;
      Math.sqrt(M * M + b * b) > eh && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), h.current = !1, a(null));
    }, v = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), h.current = !1, a(null);
    }, S = (N) => {
      ji(N.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), h.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", x), l.addEventListener("pointermove", k), l.addEventListener("pointerup", v), l.addEventListener("pointercancel", v), l.addEventListener("pointerleave", S), () => {
      l.removeEventListener("pointerdown", x), l.removeEventListener("pointermove", k), l.removeEventListener("pointerup", v), l == null || l.removeEventListener("pointercancel", v), l == null || l.removeEventListener("pointerleave", S), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, t, d, r]), /* @__PURE__ */ z(xn, { children: [
    n,
    e && s && /* @__PURE__ */ g(rh, { x: s.x, y: s.y, ms: t - d })
  ] });
}
function dv() {
  const n = ou();
  return iu ? n === null || ji(n) : !1;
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
function fv({
  active: n = !1,
  warn: e = !1,
  style: t,
  className: r = "",
  type: o = "button",
  children: i,
  ...s
}) {
  return /* @__PURE__ */ g(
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
function Un({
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
  const c = dn(() => {
  }, !!e);
  return /* @__PURE__ */ g(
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
function hv({ selected: n, onChange: e, theme: t, showChips: r = !0, className: o = "", initialView: i }) {
  const s = tn(), a = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!i) return l;
    const w = /* @__PURE__ */ new Date(i + "T00:00:00");
    return isNaN(w.getTime()) ? l : w;
  })(), u = cn(l.getFullYear(), l.getMonth(), l.getDate()), [f, h] = ae(c.getFullYear()), [d, p] = ae(c.getMonth()), [m, x] = ae("days"), [k, v] = ae(null), [S, N] = ae(() => cn(c.getFullYear(), c.getMonth(), c.getDate())), M = A(/* @__PURE__ */ new Map()), b = A(/* @__PURE__ */ new Map()), O = A(/* @__PURE__ */ new Map()), I = A(null), C = A(null), $ = A(null), T = A(null), { onFocus: B } = mi(I), _ = He(() => new Set(n), [n]), L = (w) => {
    _.has(w) ? e(n.filter((R) => R !== w)) : e([...n, w]);
  }, V = (w) => {
    const R = n.indexOf(w);
    T.current = { index: Math.max(R, 0), removedKey: w }, L(w);
  }, U = He(() => {
    const w = lr(f, d), R = new Date(f, d, 1).getDay(), W = [];
    for (let q = 0; q < R; q++) W.push({ key: `pad-${q}`, day: 0, empty: !0 });
    for (let q = 1; q <= w; q++) W.push({ key: cn(f, d, q), day: q, empty: !1 });
    return W;
  }, [f, d]), Y = `${f}-${String(d + 1).padStart(2, "0")}-`, K = (w) => w.startsWith(Y), H = n.find(K), P = K(S) ? S : K(u) ? u : H ?? cn(f, d, 1), de = (w) => {
    const R = M.current.get(w);
    return R ? (R.focus({ preventScroll: !0 }), !0) : !1;
  };
  fe(() => {
    if (m !== "days") return;
    const w = C.current;
    if (!w) return;
    const R = M.current.get(w);
    R && (C.current = null, R.focus({ preventScroll: !0 }));
  }, [m, f, d, U]), fe(() => {
    if (m !== "months") return;
    const w = $.current;
    if (w == null) return;
    const R = b.current.get(w);
    R && ($.current = null, R.focus({ preventScroll: !0 }));
  }, [m, f, d]), fe(() => {
    const w = T.current;
    if (!w || n.includes(w.removedKey)) return;
    T.current = null;
    const R = n[Math.min(w.index, n.length - 1)], W = R != null ? O.current.get(R) : void 0;
    if (W) {
      W.focus({ preventScroll: !0 });
      return;
    }
    if (m === "days") {
      const q = K(w.removedKey) ? w.removedKey : P;
      q !== S && N(q);
      const $e = M.current.get(q);
      $e && $e.focus({ preventScroll: !0 });
    } else {
      const q = b.current.get(d);
      q && q.focus({ preventScroll: !0 });
    }
  }, [n, m, f, d, S, P]);
  const he = (w) => h((R) => Math.max(Yt, Math.min(qt, R + w))), te = (w) => {
    const R = ml(f, d, w);
    if (R.year === f && R.month === d) return;
    const W = rr(P), q = Math.min((W == null ? void 0 : W.day) ?? 1, lr(R.year, R.month));
    h(R.year), p(R.month), N(cn(R.year, R.month, q));
  }, je = () => {
    if (k === null) return;
    const w = parseInt(k, 10);
    !isNaN(w) && w >= Yt && w <= qt && h(w), v(null);
  }, ve = () => {
    $.current = d, x("months");
  }, Me = (w) => {
    p(w), x("days");
    const R = `${f}-${String(w + 1).padStart(2, "0")}-`;
    let q = n.find(($e) => $e.startsWith(R)) ?? (f === l.getFullYear() && w === l.getMonth() ? u : cn(f, w, 1));
    rr(q) || (q = cn(f, w, 1)), N(q), C.current = q;
  }, pe = () => {
    h(l.getFullYear()), p(l.getMonth()), x("days"), N(u), C.current = u;
  }, me = (w) => {
    const R = rr(w);
    R && (N(w), R.year !== f || R.month !== d ? (C.current = w, h(R.year), p(R.month)) : de(w));
  }, De = (w, R) => {
    if (w.altKey || w.ctrlKey || w.metaKey || !Ud(w.key)) return;
    w.preventDefault();
    const W = Xd(R, w.key, { shiftKey: w.shiftKey });
    W !== R && me(W);
  }, wt = (w) => n.some((R) => R.startsWith(`${f}-${String(w + 1).padStart(2, "0")}`)), { datePicker: Te } = At(), X = { padding: Te.navPad }, Q = { width: Te.navIcon, height: Te.navIcon }, le = { fontSize: Te.dayHeaderFs, paddingTop: Te.dayHeaderPy, paddingBottom: Te.dayHeaderPy }, ke = { fontSize: Te.cellFs, paddingTop: Te.cellPy, paddingBottom: Te.cellPy }, ze = { fontSize: Te.monthCellFs, paddingTop: Te.monthCellPy, paddingBottom: Te.monthCellPy }, Ce = { fontSize: Te.chipFs, padding: `${Te.chipPy}px ${Te.chipPx}px` }, tt = Te.yearW, Ve = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", st = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ z("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${o}`, children: [
    /* @__PURE__ */ z("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ g(
        Un,
        {
          onClick: () => m === "months" ? he(-1) : te(-1),
          style: X,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": m === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ g(Mu, { style: Q })
        }
      ),
      m === "days" ? /* @__PURE__ */ g(
        Un,
        {
          onClick: ve,
          "aria-label": `${Ur(f, d)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: Ur(f, d)
        }
      ) : /* @__PURE__ */ g(
        "input",
        {
          ref: I,
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: k ?? String(f),
          onChange: (w) => v(w.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (w) => {
            w.target.select(), B();
          },
          onBlur: je,
          onKeyDown: (w) => {
            w.key === "Enter" && (w.preventDefault(), je()), w.key === "Escape" && v(null);
          },
          style: { width: tt },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ g(
        Un,
        {
          onClick: () => m === "months" ? he(1) : te(1),
          style: X,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": m === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ g(Qa, { style: Q })
        }
      )
    ] }),
    /* @__PURE__ */ g("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: Ur(f, d) }),
    m === "months" ? /* @__PURE__ */ z("div", { children: [
      /* @__PURE__ */ g("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: ch.map((w, R) => /* @__PURE__ */ z(
        Un,
        {
          btnRef: (W) => {
            W ? b.current.set(R, W) : b.current.delete(R);
          },
          onClick: () => Me(R),
          "aria-label": Ur(f, R),
          "aria-current": R === d ? "true" : void 0,
          style: ze,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${R === d ? Ve : st}`,
          children: [
            w,
            wt(R) && /* @__PURE__ */ g("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${R === d ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        w
      )) }),
      /* @__PURE__ */ g("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ g(
        Un,
        {
          onClick: pe,
          style: ke,
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ z(
      "div",
      {
        role: "group",
        "aria-label": Ur(f, d),
        className: "grid grid-cols-7 text-center",
        children: [
          lh.map((w) => /* @__PURE__ */ g("div", { "aria-hidden": "true", style: le, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: w }, w)),
          U.map((w) => w.empty ? /* @__PURE__ */ g("div", {}, w.key) : /* @__PURE__ */ g(
            Un,
            {
              btnRef: (R) => {
                R ? M.current.set(w.key, R) : M.current.delete(w.key);
              },
              onClick: () => L(w.key),
              onFocus: () => N(w.key),
              onKeyDown: (R) => De(R, w.key),
              tabIndex: w.key === P ? 0 : -1,
              "aria-pressed": _.has(w.key),
              "aria-current": w.key === u ? "date" : void 0,
              "aria-label": tf(f, d, w.day, { today: w.key === u }),
              style: ke,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${_.has(w.key) ? Ve : st}`,
              children: w.day
            },
            w.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ z("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ z("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ g("div", { className: "flex flex-wrap gap-1", children: n.map((w) => {
        const R = /* @__PURE__ */ new Date(w + "T00:00:00"), W = R.getFullYear() === l.getFullYear() ? R.toLocaleString("default", { month: "short", day: "numeric" }) : R.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ z(
          Un,
          {
            btnRef: (q) => {
              q ? O.current.set(w, q) : O.current.delete(w);
            },
            onClick: () => V(w),
            "aria-label": `Remove ${W} — ${Qd(w)}`,
            style: Ce,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              W,
              /* @__PURE__ */ g("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          w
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
  const a = dn(() => {
  }, e);
  return /* @__PURE__ */ g(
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
function pv({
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
  const d = (M) => e instanceof Set ? e.has(M) : e.includes(M), { check: p } = At(), m = p.checklistPadX, x = p.checklistPadY, k = p.checklistFs, v = p.checkDim, S = dn(() => {
  }, c), N = r != null || o != null;
  return /* @__PURE__ */ z("div", { className: h, ...f ? { "data-theme": f } : {}, children: [
    N && /* @__PURE__ */ z("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ g("span", { className: "ui-checklist-title", children: r }),
      o != null && /* @__PURE__ */ g(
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
    /* @__PURE__ */ z(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((M) => {
            const b = d(M.id), O = /* @__PURE__ */ g(su, { checked: b, size: v });
            return /* @__PURE__ */ z(
              uh,
              {
                disabled: c,
                checked: b,
                onToggle: () => t(M.id),
                className: `ui-checklist-item ${b ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${x}px ${m}px`, fontSize: k },
                dataProps: M.dataProps,
                children: [
                  u === "leading" && O,
                  M.leading != null && /* @__PURE__ */ g("span", { className: "ui-checklist-leading", children: M.leading }),
                  /* @__PURE__ */ g("span", { className: "ui-checklist-label", children: M.label }),
                  M.secondary != null && /* @__PURE__ */ g("span", { className: "ui-checklist-secondary", children: M.secondary }),
                  u === "trailing" && /* @__PURE__ */ g("span", { className: "ml-auto flex shrink-0", children: O })
                ]
              },
              M.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ g("div", { className: "ui-checklist-empty", children: a })
        ]
      }
    )
  ] });
}
function mv({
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
  const { check: h } = At({ compact: l }), d = h.radioPadX, p = h.radioPadY, m = h.radioFs, x = h.radioCircle, k = Lr(), v = Lr(), S = i ?? (r != null ? v : void 0);
  return /* @__PURE__ */ z("div", { className: f, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ g("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ g("span", { id: v, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ z(
      "div",
      {
        role: "radiogroup",
        "aria-label": S ? void 0 : o,
        "aria-labelledby": S,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((N) => {
            const M = e === N.id;
            return /* @__PURE__ */ z(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${M ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${p}px ${d}px`, fontSize: m },
                children: [
                  /* @__PURE__ */ g(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: k,
                      value: String(N.id),
                      checked: M,
                      disabled: c,
                      onChange: () => t(N.id)
                    }
                  ),
                  /* @__PURE__ */ g("span", { className: "ui-radio-circle", style: { width: x, height: x }, "aria-hidden": !0, children: M && /* @__PURE__ */ g("span", { className: "ui-radio-dot" }) }),
                  N.leading != null && /* @__PURE__ */ g("span", { className: "ui-checklist-leading", children: N.leading }),
                  /* @__PURE__ */ g("span", { className: "ui-checklist-label", children: N.label }),
                  N.secondary != null && /* @__PURE__ */ g("span", { className: "ui-checklist-secondary", children: N.secondary })
                ]
              },
              N.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ g("div", { className: "ui-checklist-empty", children: s })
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
  const s = us(), { refs: a, floatingStyles: l } = Hu({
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
          var v;
          if (o !== "visible") return {};
          const u = (v = c.elements.floating.ownerDocument) == null ? void 0 : v.defaultView;
          if (!u) return {};
          const f = c.rects.reference, h = Math.max(f.x, 0), d = Math.max(f.y, 0), p = Math.min(f.x + f.width, u.innerWidth), m = Math.min(f.y + f.height, u.innerHeight);
          if (p <= h || m <= d) return {};
          const x = r === "left" ? p - (f.x + f.width) : r === "right" ? h - f.x : 0, k = r === "top" ? d - f.y : r === "bottom" ? m - (f.y + f.height) : 0;
          return { x: c.x + x, y: c.y + k };
        }
      },
      tl(i),
      nl({ padding: 8 }),
      rl({ padding: 8 }),
      // Final hard clamp into the viewport. Floating UI's shift measures the
      // panel's *current* DOM rect (one update behind), so a large scroll jump
      // can leave it off-screen next to a scrolled-out reference — this clamp
      // uses the freshly computed coords + measured size and always wins.
      {
        name: "viewportClamp",
        fn: (c) => {
          var m;
          const u = (m = c.elements.floating.ownerDocument) == null ? void 0 : m.defaultView;
          if (!u) return {};
          const f = c.rects.floating.width, h = c.rects.floating.height, d = Math.max(8, Math.min(c.x, u.innerWidth - f - 8)), p = Math.max(8, Math.min(c.y, u.innerHeight - h - 8));
          return { x: d, y: p };
        }
      }
    ],
    whileElementsMounted: _u
  });
  return Ue(() => {
    t && a.setReference(t);
  }, [t, a]), /* @__PURE__ */ z(xn, { children: [
    !t && /* @__PURE__ */ g("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && hr(
      /* @__PURE__ */ g(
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
  const s = us(), a = s ? zn(s.document) : null, l = A(null), c = A(null), [u, f] = ae(null);
  return Ue(() => {
    if (!a || !a.isConnected) return;
    const h = t ?? l.current, d = c.current;
    if (!h || !d || !h.isConnected || !d.isConnected) return;
    const p = a.ownerDocument, m = p.defaultView;
    if (!m) return;
    let x = !1, k = 0, v = 0;
    const S = ($) => typeof m.requestAnimationFrame == "function" ? m.requestAnimationFrame($) : m.setTimeout(() => $(Date.now()), 16), N = ($) => {
      typeof m.cancelAnimationFrame == "function" ? m.cancelAnimationFrame($) : m.clearTimeout($);
    }, M = () => {
      if (x || !d.isConnected || !h.isConnected) return;
      const $ = nr(a), T = $.viewport, B = h.getBoundingClientRect(), _ = Wr(
        { left: B.left, top: B.top, width: B.width, height: B.height },
        $.origin,
        $.scale
      );
      if (![_.x, _.y, _.width, _.height].every(Number.isFinite) || ![T.x, T.y, T.width, T.height].every(Number.isFinite)) return;
      const L = {
        getBoundingClientRect: () => ({
          x: _.x,
          y: _.y,
          left: _.x,
          top: _.y,
          right: _.x + _.width,
          bottom: _.y + _.height,
          width: _.width,
          height: _.height
        }),
        contextElement: h
      }, V = au($, _), U = ++v;
      Wu(L, d, {
        strategy: "absolute",
        placement: r,
        platform: V,
        middleware: [
          {
            name: "visibleAnchor",
            fn: (Y) => {
              if (o !== "visible") return {};
              const K = Y.rects.reference, H = Math.max(K.x, T.x), P = Math.max(K.y, T.y), de = Math.min(K.x + K.width, T.x + T.width), he = Math.min(K.y + K.height, T.y + T.height);
              if (de <= H || he <= P) return {};
              const te = r === "left" ? de - (K.x + K.width) : r === "right" ? H - K.x : 0, je = r === "top" ? P - K.y : r === "bottom" ? he - (K.y + K.height) : 0;
              return { x: Y.x + te, y: Y.y + je };
            }
          },
          tl(i),
          nl({ padding: 8 }),
          rl({ padding: 8 }),
          {
            name: "viewportClamp",
            fn: (Y) => {
              const K = Y.rects.floating.width, H = Y.rects.floating.height, P = Math.max(T.x + 8, Math.min(Y.x, T.x + T.width - K - 8)), de = Math.max(T.y + 8, Math.min(Y.y, T.y + T.height - H - 8));
              return { x: P, y: de };
            }
          }
        ]
      }).then(({ x: Y, y: K }) => {
        x || U !== v || !Number.isFinite(Y) || !Number.isFinite(K) || f((H) => H && H.left === Y && H.top === K ? H : { left: Y, top: K });
      }).catch(() => {
      });
    }, b = () => {
      x || k || (k = S(() => {
        k = 0, x || M();
      }));
    };
    M();
    const O = fs(m, p, {
      onChange: b,
      ignoreScrollTarget: ($) => {
        const T = $;
        return !!(T && (T === d || d.contains(T)));
      }
    }), I = m.ResizeObserver ?? (typeof ResizeObserver < "u" ? ResizeObserver : void 0);
    let C = null;
    return I && (C = new I(b), C.observe(h), C.observe(d)), () => {
      x = !0, v += 1, k && N(k), O(), C == null || C.disconnect();
    };
  }, [a, t, r, o, i]), /* @__PURE__ */ z(xn, { children: [
    !t && /* @__PURE__ */ g("div", { ref: l, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && a && hr(
      /* @__PURE__ */ g(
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
}, gv = (n) => bo() === "next" ? /* @__PURE__ */ g(fh, { ...n }) : /* @__PURE__ */ g(dh, { ...n }), hh = 250;
function ph(n, e, t) {
  const [r, o] = Et.useState(null), [i, s] = Et.useState(!1), a = Et.useRef(null), l = Et.useRef(t);
  l.current = t;
  const c = Et.useCallback(() => {
    var h;
    const f = (h = e.current) == null ? void 0 : h[l.current];
    f && o({ left: f.offsetLeft, width: f.offsetWidth });
  }, [e]);
  Et.useLayoutEffect(() => {
    c();
  }, [t, c]), Et.useLayoutEffect(() => {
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
  const u = Et.useMemo(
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
function xi() {
  const n = At(), { toolbar: e } = n;
  return {
    toggle: { width: e.toggle, height: e.toggle },
    control: { height: e.controlHeight, padding: `0 ${e.controlPx}px`, fontSize: e.controlFs, gap: e.btnGap },
    input: {
      height: e.controlHeight,
      padding: `0 ${e.inputPx}px`,
      fontSize: n.coarse ? uo : `${e.inputFs}px`,
      gap: e.btnGap
    }
  };
}
const yv = "ui-tb-row-label font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0", mh = "ui-tb-btn font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center transition-colors", Ko = "ui-tb-btn-icon font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center transition-colors", gh = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", vv = "ui-tb-toggle rounded border flex items-center justify-center disabled:opacity-25 transition-colors", xv = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", bv = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", yh = "ui-tb-input h-7 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", wv = "ui-tb-num bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", El = "ui-tb-divider w-px bg-[var(--ui-sep)]", vh = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", xh = "ui-tb-picker rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Ho = ({ onClick: n, disabled: e, title: t, className: r = mh, children: o }) => {
  const i = xi(), s = dn(() => {
  }, !!e);
  return /* @__PURE__ */ g(Zn, { content: t, children: /* @__PURE__ */ g(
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
function ia({ onActivate: n, disabled: e, style: t, className: r, btnRef: o, children: i, ...s }) {
  const a = dn(() => {
  }, !!e);
  return /* @__PURE__ */ g(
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
const _o = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, kv = ({ value: n, options: e, onChange: t, disabled: r, active: o, stretch: i, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: f = !0, ariaLabel: h }) => {
  const d = tn(), p = l ?? lu(d), m = l === "blue" || l === "emerald" ? l : (d == null ? void 0 : d.accent) ?? "zinc", x = { "data-mode": p === "dark" ? "dark" : "light", "data-accent": m }, k = xi(), { seg: v } = At(), S = s ? v.chromeDenseHeight : v.chromeHeight, N = s ? v.trackDenseHeight : v.trackHeight, M = {
    padding: `0 ${v.trackPaddingX}px`,
    fontSize: v.trackFs,
    height: s ? v.trackDenseSegmentHeight : v.trackSegmentHeight
  }, b = (T) => o ? o(T) : n === T, O = Et.useRef(null), I = Et.useRef([]), C = Math.max(0, e.findIndex((T) => b(T.v))), $ = ph(O, I, C);
  return a === "track" ? /* @__PURE__ */ z(
    "div",
    {
      ref: O,
      role: c ? "tablist" : "group",
      "aria-label": h,
      ...x,
      style: { height: N },
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${i ? "w-full" : ""} ${_o.wrap}`,
      children: [
        $.style && /* @__PURE__ */ g(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${_o.pill} ${$.motionClass}`,
            style: { ...$.style, top: 2, bottom: 2 }
          }
        ),
        e.map((T, B) => {
          const _ = b(T.v), L = u && !!T.icon;
          return /* @__PURE__ */ g(
            ia,
            {
              btnRef: (V) => {
                I.current[B] = V;
              },
              ...T.dataProps,
              disabled: r,
              onActivate: () => t(T.v),
              title: T.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? _ : void 0,
              "aria-pressed": c ? void 0 : _,
              "aria-label": T.ariaLabel ?? (T.l ? void 0 : T.title),
              style: { ...M, gap: L ? 0 : v.trackGap },
              className: `ui-focus-fill relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${L ? "group" : ""} ${i ? "flex-1" : ""} ${_ ? _o.active : `${_o.idle} focus-visible:bg-[var(--ui-accent-hover-bg)]`}`,
              children: /* @__PURE__ */ g(
                cu,
                {
                  icon: T.icon,
                  collapse: L,
                  iconWithLabel: f,
                  active: _,
                  gap: v.trackGap,
                  children: T.l
                }
              )
            },
            T.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ z("div", { ref: O, ...x, className: `relative ${vh} bg-[var(--ui-seg-track-bg)]${i ? " w-full" : ""}`, children: [
      $.style && /* @__PURE__ */ g(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${$.motionClass}`,
          style: { ...$.style, top: 0, bottom: 0 }
        }
      ),
      e.map((T, B) => {
        const _ = b(T.v);
        return /* @__PURE__ */ z(
          ia,
          {
            btnRef: (L) => {
              I.current[B] = L;
            },
            ...T.dataProps,
            disabled: r,
            onActivate: () => t(T.v),
            title: T.title,
            style: { ...k.control, height: S },
            className: `ui-focus-fill relative z-10 font-medium transition-colors disabled:opacity-30 ${i ? "flex-1" : ""} ${_ ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)] focus-visible:bg-[var(--ui-accent-hover-bg)]"} ${T.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              T.icon,
              T.l
            ]
          },
          T.v
        );
      })
    ] })
  );
}, Sv = ({ children: n }) => {
  const { toolbar: e } = At();
  return /* @__PURE__ */ z("div", { className: "flex items-center gap-2 min-w-max", children: [
    /* @__PURE__ */ g("span", { className: "font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", style: { fontSize: e.sectionHeaderFs }, children: n }),
    /* @__PURE__ */ g("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
  ] });
}, bh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", wh = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Mv = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ z("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ g("span", { className: t ? bh : wh, children: n }),
  e
] }), Cv = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ z("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ g("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Nv = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r }) => {
  const { toolbar: o } = At(), i = { width: o.icon, height: o.icon }, s = { height: o.dividerH, marginLeft: o.dividerMargin, marginRight: o.dividerMargin };
  return (
    // One unbreakable cluster: when a header's trailing wraps, the move pair and
    // the duplicate/delete pair stay together (no orphaned icons on a line).
    /* @__PURE__ */ z("div", { className: "flex items-center gap-1 shrink-0", children: [
      /* @__PURE__ */ g(Ho, { onClick: () => r(-1), disabled: n, title: "Move up", className: Ko, children: /* @__PURE__ */ g(Cu, { className: "w-2.5 h-2.5", style: i }) }),
      /* @__PURE__ */ g(Ho, { onClick: () => r(1), disabled: n, title: "Move down", className: Ko, children: /* @__PURE__ */ g(Nu, { className: "w-2.5 h-2.5", style: i }) }),
      /* @__PURE__ */ g(Ho, { onClick: e, disabled: n, title: "Duplicate", className: Ko, children: /* @__PURE__ */ g(Eu, { className: "w-2.5 h-2.5", style: i }) }),
      /* @__PURE__ */ g("div", { className: El, style: s }),
      /* @__PURE__ */ g(Ho, { onClick: t, disabled: n, title: "Delete", className: `${Ko} ${gh}`, children: /* @__PURE__ */ g(Tu, { className: "w-2.5 h-2.5", style: i }) })
    ] })
  );
};
var sa = Object.defineProperty, kh = (n, e) => {
  let t = {};
  for (var r in n) sa(t, r, {
    get: n[r],
    enumerable: !0
  });
  return sa(t, Symbol.toStringTag, { value: "Module" }), t;
};
function ht(n) {
  this.content = n;
}
ht.prototype = {
  constructor: ht,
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
    return o == -1 ? i.push(t || n, e) : (i[o + 1] = e, t && (i[o] = t)), new ht(i);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new ht(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new ht([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new ht(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), o = r.content.slice(), i = r.find(n);
    return o.splice(i == -1 ? o.length : i, 0, e, t), new ht(o);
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
    return n = ht.from(n), n.size ? new ht(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = ht.from(n), n.size ? new ht(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = ht.from(n);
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
ht.from = function(n) {
  if (n instanceof ht) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new ht(e);
};
function Tl(n, e, t) {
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
      return l && l < s.length && l < a.length && Il(s.charCodeAt(l - 1)) && Al(s.charCodeAt(l)) && t--, t;
    }
    if (o.content.size || i.content.size) {
      let s = Tl(o.content, i.content, t + 1);
      if (s != null)
        return s;
    }
    t += o.nodeSize;
  }
}
function Rl(n, e, t, r) {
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
      return f && h && f < c.length && Il(c.charCodeAt(f - 1)) && Al(c.charCodeAt(f)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = Rl(s.content, a.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= l, r -= l;
  }
}
function Al(n) {
  return n >= 56320 && n < 57344;
}
function Il(n) {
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
    return Tl(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return Rl(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Wo(0, e);
    if (e == this.size)
      return Wo(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let o = this.child(t), i = r + o.nodeSize;
      if (i >= e)
        return i == e ? Wo(t + 1, i) : Wo(t, r);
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
function Wo(n, e) {
  return Di.index = n, Di.offset = e, Di;
}
function oi(n, e) {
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
      if (!oi(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !oi(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let _e = class Gi {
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
    return this == e || this.type == e.type && oi(this.attrs, e.attrs);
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
      return Gi.none;
    if (e instanceof Gi)
      return [e];
    let t = e.slice();
    return t.sort((r, o) => r.type.rank - o.type.rank), t;
  }
};
_e.none = [];
class ho extends Error {
}
class re {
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
    let r = Fl(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new re(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new re(Ol(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return re.empty;
    let r = t.openStart || 0, o = t.openEnd || 0;
    if (typeof r != "number" || typeof o != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new re(j.fromJSON(e, t.content), r, o);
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
    return new re(e, r, o);
  }
}
re.empty = new re(j.empty, 0, 0);
function Ol(n, e, t) {
  let { index: r, offset: o } = n.findIndex(e), i = n.maybeChild(r), { index: s, offset: a } = n.findIndex(t);
  if (o == e || i.isText) {
    if (a != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, i.copy(Ol(i.content, e - o - 1, t - o - 1)));
}
function Fl(n, e, t, r, o, i) {
  let { index: s, offset: a } = n.findIndex(e), l = n.maybeChild(s);
  if (a == e || l.isText)
    return i && r <= 0 && o <= 0 && !i.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = Fl(l.content, e - a - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? o - 1 : 0, l);
  return c && n.replaceChild(s, l.copy(c));
}
function Sh(n, e, t) {
  if (t.openStart > n.depth)
    throw new ho("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new ho("Inconsistent open depths");
  return Dl(n, e, t, 0);
}
function Dl(n, e, t, r) {
  let o = n.index(r), i = n.node(r);
  if (o == e.index(r) && r < n.depth - t.openStart) {
    let s = Dl(n, e, t, r + 1);
    return i.copy(i.content.replaceChild(o, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, a = s.content;
      return ir(s, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = Mh(t, n);
      return ir(i, Ll(n, s, a, e, r));
    }
  else return ir(i, ii(n, e, r));
}
function $l(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new ho("Cannot join " + e.type.name + " onto " + n.type.name);
}
function Ji(n, e, t) {
  let r = n.node(t);
  return $l(r, e.node(t)), r;
}
function or(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function lo(n, e, t, r) {
  let o = (e || n).node(t), i = 0, s = e ? e.index(t) : o.childCount;
  n && (i = n.index(t), n.depth > t ? i++ : n.textOffset && (or(n.nodeAfter, r), i++));
  for (let a = i; a < s; a++)
    or(o.child(a), r);
  e && e.depth == t && e.textOffset && or(e.nodeBefore, r);
}
function ir(n, e) {
  if (!n.type.validContent(e))
    throw new ho("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Ll(n, e, t, r, o) {
  let i = n.depth > o && Ji(n, e, o + 1), s = r.depth > o && Ji(t, r, o + 1), a = [];
  return lo(null, n, o, a), i && s && e.index(o) == t.index(o) ? ($l(i, s), or(ir(i, Ll(n, e, t, r, o + 1)), a)) : (i && or(ir(i, ii(n, e, o + 1)), a), lo(e, t, o, a), s && or(ir(s, ii(t, r, o + 1)), a)), lo(r, null, o, a), new j(a);
}
function ii(n, e, t) {
  let r = [];
  if (lo(null, n, t, r), n.depth > t) {
    let o = Ji(n, e, t + 1);
    or(ir(o, ii(n, e, t + 1)), r);
  }
  return lo(e, null, t, r), new j(r);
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
class po {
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
      return _e.none;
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
        return new si(this, e, r);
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
    return new po(t, r, i);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = aa.get(e);
    if (r)
      for (let i = 0; i < r.elts.length; i++) {
        let s = r.elts[i];
        if (s.pos == t)
          return s;
      }
    else
      aa.set(e, r = new Ch());
    let o = r.elts[r.i] = po.resolve(e, t);
    return r.i = (r.i + 1) % Nh, o;
  }
}
class Ch {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Nh = 12, aa = /* @__PURE__ */ new WeakMap();
class si {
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
let Fr = class Ui {
  /**
  @internal
  */
  constructor(e, t, r, o = _e.none) {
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
    return this.type == e && oi(this.attrs, t || e.defaultAttrs || Eh) && _e.sameSet(this.marks, r || _e.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Ui(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Ui(this.type, this.attrs, this.content, e);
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
      return re.empty;
    let o = this.resolve(e), i = this.resolve(t), s = r ? 0 : o.sharedDepth(t), a = o.start(s), c = o.node(s).content.cut(o.pos - a, i.pos - a);
    return new re(c, o.depth - s, i.depth - s);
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
    return po.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return po.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), zl(this.marks, e);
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
    this.type.checkContent(this.content), la(this.type.attrs, this.attrs, "node", this.type.name);
    let e = _e.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      la(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!_e.sameSet(e, this.marks))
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
Fr.prototype.text = void 0;
class ai extends Fr {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    if (super(e, t, null, o), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : zl(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new ai(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new ai(this.type, this.attrs, e, this.marks);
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
function zl(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function la(n, e, t, r) {
  for (let o in e)
    if (!(o in n))
      throw new RangeError(`Unsupported attribute ${o} for ${t} of type ${r}`);
  for (let o in n)
    n[o].validate && n[o].validate(e[o]);
}
class cr {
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
      return cr.empty;
    let o = Pl(r);
    r.next && r.err("Unexpected trailing text");
    let i = $h(Dh(o));
    return Lh(i, r), i;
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
cr.empty = new cr(!0);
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
function Pl(n) {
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
  let e = Fh(n);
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
function ca(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Ih(n, e) {
  let t = ca(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = ca(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function Oh(n, e) {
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
function Fh(n) {
  if (n.eat("(")) {
    let e = Pl(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Oh(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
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
function Bl(n, e) {
  return e - n;
}
function ua(n, e) {
  let t = [];
  return r(e), t.sort(Bl);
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
function $h(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(ua(n, 0));
  function t(r) {
    let o = [];
    r.forEach((s) => {
      n[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < o.length; u++)
          o[u][0] == a && (c = o[u][1]);
        ua(n, l).forEach((u) => {
          c || o.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let i = e[r.join(",")] = new cr(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < o.length; s++) {
      let a = o[s][1].sort(Bl);
      i.next.push({ type: o[s][0], next: e[a.join(",")] || t(a) });
    }
    return i;
  }
}
function Lh(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let o = r[t], i = !o.validEnd, s = [];
    for (let a = 0; a < o.next.length; a++) {
      let { type: l, next: c } = o.next[a];
      s.push(l.name), i && !(l.isText || l.hasRequiredAttrs()) && (i = !1), r.indexOf(c) == -1 && r.push(c);
    }
    i && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Kl(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Hl(n, e) {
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
function _l(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new Ph(n, r, e[r]);
  return t;
}
class li {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = _l(e, r.attrs), this.defaultAttrs = Kl(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == cr.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Hl(this.attrs, e);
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
    return new Fr(this, this.computeAttrs(e), j.from(t), _e.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = j.from(t), this.checkContent(t), new Fr(this, this.computeAttrs(e), t, _e.setFrom(r));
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
    return i ? new Fr(this, e, t.append(i), _e.setFrom(r)) : null;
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
    return t ? t.length ? t : _e.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((i, s) => r[i] = new li(i, t, s));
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
function zh(n, e, t) {
  let r = t.split("|");
  return (o) => {
    let i = o === null ? "null" : typeof o;
    if (r.indexOf(i) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${i}`);
  };
}
class Ph {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? zh(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class bi {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    this.name = e, this.rank = t, this.schema = r, this.spec = o, this.attrs = _l(e, o.attrs), this.excluded = null;
    let i = Kl(this.attrs);
    this.instance = i ? new _e(this, i) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new _e(this, Hl(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), o = 0;
    return e.forEach((i, s) => r[i] = new bi(i, o++, t, s)), r;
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
    t.nodes = ht.from(e.nodes), t.marks = ht.from(e.marks || {}), this.nodes = li.compile(this.spec.nodes, this), this.marks = bi.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in this.nodes) {
      if (o in this.marks)
        throw new RangeError(o + " can not be both a node and a mark");
      let i = this.nodes[o], s = i.spec.content || "", a = i.spec.marks;
      if (i.contentMatch = r[s] || (r[s] = cr.parse(s, this.nodes)), i.inlineContent = i.contentMatch.inlineContent, i.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!i.isInline || !i.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = i;
      }
      i.markSet = a == "_" ? null : a ? da(this, a.split(" ")) : a == "" || !i.inlineContent ? [] : null;
    }
    for (let o in this.marks) {
      let i = this.marks[o], s = i.spec.excludes;
      i.excluded = s == null ? [i] : s == "" ? [] : da(this, s.split(" "));
    }
    this.nodeFromJSON = (o) => Fr.fromJSON(this, o), this.markFromJSON = (o) => _e.fromJSON(this, o), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof li) {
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
    return new ai(r, r.defaultAttrs, e, _e.setFrom(t));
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
function da(n, e) {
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
class Dr {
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
    let r = new ha(this, t, !1);
    return r.addAll(e, _e.none, t.from, t.to), r.finish();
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
    let r = new ha(this, t, !0);
    return r.addAll(e, _e.none, t.from, t.to), re.maxOpen(r.finish());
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
        r(s = pa(s)), s.mark || s.ignore || s.clearMark || (s.mark = o);
      });
    }
    for (let o in e.nodes) {
      let i = e.nodes[o].spec.parseDOM;
      i && i.forEach((s) => {
        r(s = pa(s)), s.node || s.ignore || s.mark || (s.node = o);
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
    return e.cached.domParser || (e.cached.domParser = new Dr(e, Dr.schemaRules(e)));
  }
}
const Wl = {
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
}, jl = { ol: !0, ul: !0 }, mo = 1, Xi = 2, co = 4;
function fa(n, e, t) {
  return e != null ? (e ? mo : 0) | (e === "full" ? Xi : 0) : n && n.whitespace == "pre" ? mo | Xi : t & ~co;
}
class jo {
  constructor(e, t, r, o, i, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = o, this.options = s, this.content = [], this.activeMarks = _e.none, this.match = i || (s & co ? null : e.contentMatch);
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
    if (!(this.options & mo)) {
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Wl.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class ha {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let o = t.topNode, i, s = fa(null, t.preserveWhitespace, 0) | (r ? co : 0);
    o ? i = new jo(o.type, o.attrs, _e.none, !0, t.topMatch || o.type.contentMatch, s) : r ? i = new jo(null, null, _e.none, !0, null, s) : i = new jo(e.schema.topNodeType, null, _e.none, !0, null, s), this.nodes = [i], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, o = this.top, i = o.options & Xi ? "full" : this.localPreserveWS || (o.options & mo) > 0, { schema: s } = this.parser;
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
    jl.hasOwnProperty(s) && this.parser.normalizeLists && Wh(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : _h.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (Wl.hasOwnProperty(s))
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
      let s = _e.none;
      for (let a of o.concat(e.marks))
        (i.type ? i.type.allowsMarkType(a.type) : ma(a.type, e.type)) && (s = a.addToSet(s));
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
    let a = fa(e, i, s.options);
    s.options & co && s.content.length == 0 && (a |= co);
    let l = _e.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : ma(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new jo(e, t, l, o, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= mo);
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
    r && jl.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function jh(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function pa(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function ma(n, e) {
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
const Vl = 65535, Yl = Math.pow(2, 16);
function Vh(n, e) {
  return n + e * Yl;
}
function ga(n) {
  return n & Vl;
}
function Yh(n) {
  return (n - (n & Vl)) / Yl;
}
const ql = 1, Gl = 2, Xo = 4, Jl = 8;
class Zi {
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
    return (this.delInfo & Jl) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (ql | Xo)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Gl | Xo)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Xo) > 0;
  }
}
class Bt {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && Bt.empty)
      return Bt.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = ga(e);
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
        let p = e == (t < 0 ? l : f) ? null : Vh(a / 3, e - l), m = e == l ? Gl : e == f ? ql : Xo;
        return (t < 0 ? e != l : e != f) && (m |= Jl), new Zi(d, m, p);
      }
      o += u - c;
    }
    return r ? e + o : new Zi(e + o, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, o = ga(t), i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    return new Bt(this.ranges, !this.inverted);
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
    return e == 0 ? Bt.empty : new Bt(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
Bt.empty = new Bt([]);
class ci {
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
    return new ci(this._maps, this.mirror, e, t);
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
    let e = new ci();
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
    return r ? e : new Zi(e, o, null);
  }
}
const $i = /* @__PURE__ */ Object.create(null);
class bt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return Bt.empty;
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
    let r = $i[t.stepType];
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
    if (e in $i)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return $i[e] = t, t.prototype.jsonID = e, t;
  }
}
class it {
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
    return new it(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new it(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, o) {
    try {
      return it.ok(e.replace(t, r, o));
    } catch (i) {
      if (i instanceof ho)
        return it.fail(i.message);
      throw i;
    }
  }
}
function gs(n, e, t) {
  let r = [];
  for (let o = 0; o < n.childCount; o++) {
    let i = n.child(o);
    i.content.size && (i = i.copy(gs(i.content, e, i))), i.isInline && (i = e(i, t, o)), r.push(i);
  }
  return j.fromArray(r);
}
class $n extends bt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), o = r.node(r.sharedDepth(this.to)), i = new re(gs(t.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), o), t.openStart, t.openEnd);
    return it.fromReplace(e, this.from, this.to, i);
  }
  invert() {
    return new Qt(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new $n(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof $n && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new $n(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new $n(t.from, t.to, e.markFromJSON(t.mark));
  }
}
bt.jsonID("addMark", $n);
class Qt extends bt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new re(gs(t.content, (o) => o.mark(this.mark.removeFromSet(o.marks)), e), t.openStart, t.openEnd);
    return it.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new $n(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Qt(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Qt && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Qt(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Qt(t.from, t.to, e.markFromJSON(t.mark));
  }
}
bt.jsonID("removeMark", Qt);
class Ln extends bt {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return it.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return it.fromReplace(e, this.pos, this.pos + 1, new re(j.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let o = 0; o < t.marks.length; o++)
          if (!t.marks[o].isInSet(r))
            return new Ln(this.pos, t.marks[o]);
        return new Ln(this.pos, this.mark);
      }
    }
    return new ur(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Ln(t.pos, this.mark);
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
    return new Ln(t.pos, e.markFromJSON(t.mark));
  }
}
bt.jsonID("addNodeMark", Ln);
class ur extends bt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return it.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return it.fromReplace(e, this.pos, this.pos + 1, new re(j.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Ln(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new ur(t.pos, this.mark);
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
    return new ur(t.pos, e.markFromJSON(t.mark));
  }
}
bt.jsonID("removeNodeMark", ur);
class ot extends bt {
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
    return this.structure && Qi(e, this.from, this.to) ? it.fail("Structure replace would overwrite content") : it.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Bt([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new ot(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && ot.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new ot(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof ot) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? re.empty : new re(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new ot(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? re.empty : new re(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new ot(e.from, this.to, t, this.structure);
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
    return new ot(t.from, t.to, re.fromJSON(e, t.slice), !!t.structure);
  }
}
ot.MAP_BIAS = 1;
bt.jsonID("replace", ot);
class ut extends bt {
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
    if (this.structure && (Qi(e, this.from, this.gapFrom) || Qi(e, this.gapTo, this.to)))
      return it.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return it.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? it.fromReplace(e, this.from, this.to, r) : it.fail("Content does not fit in gap");
  }
  getMap() {
    return new Bt([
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
    return new ut(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), o = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), i = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || o < t.pos || i > r.pos ? null : new ut(t.pos, r.pos, o, i, this.slice, this.insert, this.structure);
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
    return new ut(t.from, t.to, t.gapFrom, t.gapTo, re.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
bt.jsonID("replaceAround", ut);
function Qi(n, e, t) {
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
      for (let m = 0; m < f.length; m++)
        f[m].isInSet(p) || (s && s.to == h && s.mark.eq(f[m]) ? s.to = d : o.push(s = new Qt(h, d, f[m])));
      a && a.to == h ? a.to = d : i.push(a = new $n(h, d, r));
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
    if (r instanceof bi) {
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
  }), o.forEach((s) => n.step(new Qt(s.from, s.to, s.style)));
}
function ys(n, e, t, r = t.contentMatch, o = !0) {
  let i = n.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < i.childCount; l++) {
    let c = i.child(l), u = a + c.nodeSize, f = r.matchType(c.type);
    if (!f)
      s.push(new ot(a, u, re.empty));
    else {
      r = f;
      for (let h = 0; h < c.marks.length; h++)
        t.allowsMarkType(c.marks[h].type) || n.step(new Qt(a, u, c.marks[h]));
      if (o && c.isText && t.whitespace != "pre") {
        let h, d = /\r?\n|\r/g, p;
        for (; h = d.exec(c.text); )
          p || (p = new re(j.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), s.push(new ot(a + h.index, a + h.index + h[0].length, p));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(j.empty, !0);
    n.replace(a, a, new re(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    n.step(s[l]);
}
function Jh(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function jr(n) {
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
  for (let p = i, m = !1; p > t; p--)
    m || r.index(p) > 0 ? (m = !0, u = j.from(r.node(p).copy(u)), f++) : l--;
  let h = j.empty, d = 0;
  for (let p = i, m = !1; p > t; p--)
    m || o.after(p + 1) < o.end(p) ? (m = !0, h = j.from(o.node(p).copy(h)), d++) : c++;
  n.step(new ut(l, c, s, a, new re(u.append(h), f, d), u.size - f, !0));
}
function Ul(n, e, t = null, r = n) {
  let o = Xh(n, e), i = o && Zh(r, e);
  return i ? o.map(ya).concat({ type: e, attrs: t }).concat(i.map(ya)) : null;
}
function ya(n) {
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
  n.step(new ut(o, i, o, i, new re(r, 0, 0), t.length, !0));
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
      c === !1 && Zl(n, s, a, i), ys(n, n.mapping.slice(i).map(a, 1), r, void 0, c === null);
      let u = n.mapping.slice(i), f = u.map(a, 1), h = u.map(a + s.nodeSize, 1);
      return n.step(new ut(f, h, f + 1, h - 1, new re(j.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && Xl(n, s, a, i), !1;
    }
  });
}
function Xl(n, e, t, r) {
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
function Zl(n, e, t, r) {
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
  n.step(new ut(e, e + i.nodeSize, e + 1, e + i.nodeSize - 1, new re(j.from(s), 0, 0), 1, !0));
}
function vn(n, e, t = 1, r) {
  let o = n.resolve(e), i = o.depth - t, s = r && r[r.length - 1] || o.parent;
  if (i < 0 || o.parent.type.spec.isolating || !o.parent.canReplace(o.index(), o.parent.childCount) || !s.type.validContent(o.parent.content.cutByIndex(o.index(), o.parent.childCount)))
    return !1;
  for (let c = o.depth - 1, u = t - 2; c > i; c--, u--) {
    let f = o.node(c), h = o.index(c);
    if (f.type.spec.isolating)
      return !1;
    let d = f.content.cutByIndex(h, f.childCount), p = r && r[u + 1];
    p && (d = d.replaceChild(0, p.type.create(p.attrs)));
    let m = r && r[u] || f;
    if (!f.canReplace(h + 1, f.childCount) || !m.type.validContent(d))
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
  n.step(new ot(e, e, new re(i.append(s), t, t), !0));
}
function pr(n, e) {
  let t = n.resolve(e), r = t.index();
  return Ql(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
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
function Ql(n, e) {
  return !!(n && e && !n.isLeaf && op(n, e));
}
function wi(n, e, t = -1) {
  let r = n.resolve(e);
  for (let o = r.depth; ; o--) {
    let i, s, a = r.index(o);
    if (o == r.depth ? (i = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (i = r.node(o + 1), a++, s = r.node(o).maybeChild(a)) : (i = r.node(o).maybeChild(a - 1), s = r.node(o + 1)), i && !i.isTextblock && Ql(i, s) && r.node(o).canReplace(a, a + 1))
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
    Zl(n, u.node(), u.before(), a);
  }
  s.inlineContent && ys(n, e + t - 1, s, i.node().contentMatchAt(i.index()), r == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new ot(c, l.map(e + t, -1), re.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    Xl(n, u.node(), u.before(), n.steps.length);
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
function ki(n, e, t = e, r = re.empty) {
  if (e == t && !r.size)
    return null;
  let o = n.resolve(e), i = n.resolve(t);
  return ec(o, i, r) ? new ot(e, t, r) : new ap(o, i, r).fit();
}
function ec(n, e, t) {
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
    let l = new re(i, s, a);
    return e > -1 ? new ut(r.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || r.pos != this.$to.pos ? new ot(r.pos, o.pos, l) : null;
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
        r ? (i = Li(this.unplaced.content, r - 1).firstChild, o = i.content) : o = this.unplaced.content;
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
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = Li(e, t);
    return !o.childCount || o.firstChild.isLeaf ? !1 : (this.unplaced = new re(e, t + 1, Math.max(r, o.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = Li(e, t);
    if (o.childCount <= 1 && t > 0) {
      let i = e.size - t <= t + o.size;
      this.unplaced = new re(io(e, t - 1, 1), t - 1, i ? t - 1 : r);
    } else
      this.unplaced = new re(io(e, t, 1), t, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: r, inject: o, wrap: i }) {
    for (; this.depth > t; )
      this.closeFrontierNode();
    if (i)
      for (let m = 0; m < i.length; m++)
        this.openFrontierNode(i[m]);
    let s = this.unplaced, a = r ? r.content : s.content, l = s.openStart - e, c = 0, u = [], { match: f, type: h } = this.frontier[t];
    if (o) {
      for (let m = 0; m < o.childCount; m++)
        u.push(o.child(m));
      f = f.matchFragment(o);
    }
    let d = a.size + e - (s.content.size - s.openEnd);
    for (; c < a.childCount; ) {
      let m = a.child(c), x = f.matchType(m.type);
      if (!x)
        break;
      c++, (c > 1 || l == 0 || m.content.size) && (f = x, u.push(tc(m.mark(h.allowedMarks(m.marks)), c == 1 ? l : 0, c == a.childCount ? d : -1)));
    }
    let p = c == a.childCount;
    p || (d = -1), this.placed = so(this.placed, t, j.from(u)), this.frontier[t].match = f, p && d < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let m = 0, x = a; m < d; m++) {
      let k = x.lastChild;
      this.frontier.push({ type: k.type, match: k.contentMatchAt(k.childCount) }), x = k.content;
    }
    this.unplaced = p ? e == 0 ? re.empty : new re(io(s.content, e - 1, 1), e - 1, d < 0 ? s.openEnd : e - 1) : new re(io(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !zi(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, o = this.$to.after(r);
    for (; r > 1 && o == this.$to.end(--r); )
      ++o;
    return o;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: o } = this.frontier[t], i = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = zi(e, t, o, r, i);
      if (s) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = zi(e, a, c, l, !0);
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
    t.fit.childCount && (this.placed = so(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let o = e.node(r), i = o.type.contentMatch.fillBefore(o.content, !0, e.index(r));
      this.openFrontierNode(o.type, o.attrs, i);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let o = this.frontier[this.depth];
    o.match = o.match.matchType(e), this.placed = so(this.placed, this.depth, j.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(j.empty, !0);
    t.childCount && (this.placed = so(this.placed, this.frontier.length, t));
  }
}
function io(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(io(n.firstChild.content, e - 1, t)));
}
function so(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(so(n.lastChild.content, e - 1, t)));
}
function Li(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function tc(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, tc(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(j.empty, !0)))), n.copy(r);
}
function zi(n, e, t, r, o) {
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
  if (ec(o, i, r))
    return n.step(new ot(e, t, r));
  let s = rc(o, i);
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
      for (let m = 0; m < s.length; m++) {
        let x = s[(m + l) % s.length], k = !0;
        x < 0 && (k = !1, x = -x);
        let v = o.node(x - 1), S = o.index(x - 1);
        if (v.canReplaceWith(S, S, p.type, p.marks))
          return n.replace(o.before(x), k ? i.after(x) : t, new re(nc(r.content, 0, r.openStart, d), d, r.openEnd));
      }
  }
  let f = n.steps.length;
  for (let h = s.length - 1; h >= 0 && (n.replace(e, t, r), !(n.steps.length > f)); h--) {
    let d = s[h];
    d < 0 || (e = o.before(d), t = i.after(d));
  }
}
function nc(n, e, t, r, o) {
  if (e < t) {
    let i = n.firstChild;
    n = n.replaceChild(0, i.copy(nc(i.content, e + 1, t, r, i)));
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
  n.replaceRange(e, t, new re(j.from(r), 0, 0));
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
  let i = rc(r, o);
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
function rc(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let o = r; o >= 0; o--) {
    let i = n.start(o);
    if (i < n.pos - (n.depth - o) || e.end(o) > e.pos + (e.depth - o) || n.node(o).type.spec.isolating || e.node(o).type.spec.isolating)
      break;
    (i == e.start(o) || o == n.depth && o == e.depth && n.parent.inlineContent && e.parent.inlineContent && o && e.start(o - 1) == i - 1) && t.push(o);
  }
  return t;
}
class $r extends bt {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return it.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in t.attrs)
      r[i] = t.attrs[i];
    r[this.attr] = this.value;
    let o = t.type.create(r, null, t.marks);
    return it.fromReplace(e, this.pos, this.pos + 1, new re(j.from(o), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return Bt.empty;
  }
  invert(e) {
    return new $r(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new $r(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new $r(t.pos, t.attr, t.value);
  }
}
bt.jsonID("attr", $r);
class go extends bt {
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
    return it.ok(r);
  }
  getMap() {
    return Bt.empty;
  }
  invert(e) {
    return new go(this.attr, e.attrs[this.attr]);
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
    return new go(t.attr, t.value);
  }
}
bt.jsonID("docAttr", go);
let zr = class extends Error {
};
zr = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
zr.prototype = Object.create(Error.prototype);
zr.prototype.constructor = zr;
zr.prototype.name = "TransformError";
class hp {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new ci();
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
      throw new zr(t.failed);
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
  replace(e, t = e, r = re.empty) {
    let o = ki(this.doc, e, t, r);
    return o && this.step(o), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new re(j.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, re.empty);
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
    return this.step(new $r(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new go(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Ln(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof _e)
      t.isInSet(r.marks) && this.step(new ur(e, t));
    else {
      let o = r.marks, i, s = [];
      for (; i = t.isInSet(o); )
        s.push(new ur(e, i)), o = i.removeFromSet(o);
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
    return ys(this, e, t, r), this;
  }
}
const Pi = /* @__PURE__ */ Object.create(null);
class Xe {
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
  replace(e, t = re.empty) {
    let r = t.content.lastChild, o = null;
    for (let a = 0; a < t.openEnd; a++)
      o = r, r = r.lastChild;
    let i = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(i);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? re.empty : t), a == 0 && ba(e, i, (r ? r.isInline : o && o.isTextblock) ? -1 : 1);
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
      i ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, t), ba(e, r, t.isInline ? -1 : 1));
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
    let o = e.parent.inlineContent ? new Dt(e) : Nr(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (o)
      return o;
    for (let i = e.depth - 1; i >= 0; i--) {
      let s = t < 0 ? Nr(e.node(0), e.node(i), e.before(i + 1), e.index(i), t, r) : Nr(e.node(0), e.node(i), e.after(i + 1), e.index(i) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new en(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return Nr(e, e, 0, 0, 1) || new en(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return Nr(e, e, e.content.size, e.childCount, -1) || new en(e);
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
Xe.prototype.visible = !0;
class pp {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let va = !1;
function xa(n) {
  !va && !n.parent.inlineContent && (va = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class Dt extends Xe {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    xa(e), xa(t), super(e, t);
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
      return Xe.near(r);
    let o = e.resolve(t.map(this.anchor));
    return new Dt(o.parent.inlineContent ? o : r, r);
  }
  replace(e, t = re.empty) {
    if (super.replace(e, t), t == re.empty) {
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
      let i = Xe.findFrom(t, r, !0) || Xe.findFrom(t, -r, !0);
      if (i)
        t = i.$head;
      else
        return Xe.near(t, r);
    }
    return e.parent.inlineContent || (o == 0 ? e = t : (e = (Xe.findFrom(e, -r, !0) || Xe.findFrom(e, r, !0)).$anchor, e.pos < t.pos != o < 0 && (e = t))), new Dt(e, t);
  }
}
Xe.jsonID("text", Dt);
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
class We extends Xe {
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
    return r ? Xe.near(i) : new We(i);
  }
  content() {
    return new re(j.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof We && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new vs(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new We(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new We(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
We.prototype.visible = !1;
Xe.jsonID("node", We);
class vs {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Si(r, r) : new vs(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && We.isSelectable(r) ? new We(t) : Xe.near(t);
  }
}
class en extends Xe {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = re.empty) {
    if (t == re.empty) {
      e.delete(0, e.doc.content.size);
      let r = Xe.atStart(e.doc);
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
    return new en(e);
  }
  map(e) {
    return new en(e);
  }
  eq(e) {
    return e instanceof en;
  }
  getBookmark() {
    return mp;
  }
}
Xe.jsonID("all", en);
const mp = {
  map() {
    return this;
  },
  resolve(n) {
    return new en(n);
  }
};
function Nr(n, e, t, r, o, i = !1) {
  if (e.inlineContent)
    return Dt.create(n, t);
  for (let s = r - (o > 0 ? 0 : 1); o > 0 ? s < e.childCount : s >= 0; s += o) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!i && We.isSelectable(a))
        return We.create(n, t - (o < 0 ? a.nodeSize : 0));
    } else {
      let l = Nr(n, a, t + o, o < 0 ? a.childCount : 0, o, i);
      if (l)
        return l;
    }
    t += a.nodeSize * o;
  }
  return null;
}
function ba(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let o = n.steps[r];
  if (!(o instanceof ot || o instanceof ut))
    return;
  let i = n.mapping.maps[r], s;
  i.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), n.setSelection(Xe.near(n.doc.resolve(s), t));
}
function wa(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Vo {
  constructor(e, t, r) {
    this.name = e, this.init = wa(t.init, r), this.apply = wa(t.apply, r);
  }
}
new Vo("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Vo("selection", {
  init(n, e) {
    return n.selection || Xe.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Vo("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Vo("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const oc = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function ic(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const sc = (n, e, t) => {
  let r = ic(n, t);
  if (!r)
    return !1;
  let o = xs(r);
  if (!o) {
    let s = r.blockRange(), a = s && jr(s);
    return a == null ? !1 : (e && e(n.tr.lift(s, a).scrollIntoView()), !0);
  }
  let i = o.nodeBefore;
  if (mc(n, o, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (Pr(i, "end") || We.isSelectable(i)))
    for (let s = r.depth; ; s--) {
      let a = ki(n.doc, r.before(s), r.after(s), re.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(Pr(i, "end") ? Xe.findFrom(l.doc.resolve(l.mapping.map(o.pos, -1)), -1) : We.create(l.doc, o.pos - i.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos - i.nodeSize, o.pos).scrollIntoView()), !0) : !1;
}, gp = (n, e, t) => {
  let r = ic(n, t);
  if (!r)
    return !1;
  let o = xs(r);
  return o ? ac(n, o, e) : !1;
}, yp = (n, e, t) => {
  let r = cc(n, t);
  if (!r)
    return !1;
  let o = bs(r);
  return o ? ac(n, o, e) : !1;
};
function ac(n, e, t) {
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
  let c = ki(n.doc, i, l, re.empty);
  if (!c || c.from != i || c instanceof ot && c.slice.size >= l - i)
    return !1;
  if (t) {
    let u = n.tr.step(c);
    u.setSelection(Dt.create(u.doc, i)), t(u.scrollIntoView());
  }
  return !0;
}
function Pr(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const lc = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    i = xs(r);
  }
  let s = i && i.nodeBefore;
  return !s || !We.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(We.create(n.doc, i.pos - s.nodeSize)).scrollIntoView()), !0);
};
function xs(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function cc(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const uc = (n, e, t) => {
  let r = cc(n, t);
  if (!r)
    return !1;
  let o = bs(r);
  if (!o)
    return !1;
  let i = o.nodeAfter;
  if (mc(n, o, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (Pr(i, "start") || We.isSelectable(i))) {
    let s = ki(n.doc, r.before(), r.after(), re.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = n.tr.step(s);
        a.setSelection(Pr(i, "start") ? Xe.findFrom(a.doc.resolve(a.mapping.map(o.pos)), 1) : We.create(a.doc, a.mapping.map(o.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos, o.pos + i.nodeSize).scrollIntoView()), !0) : !1;
}, dc = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    i = bs(r);
  }
  let s = i && i.nodeAfter;
  return !s || !We.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(We.create(n.doc, i.pos)).scrollIntoView()), !0);
};
function bs(n) {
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
  let t = n.selection, r = t instanceof We, o;
  if (r) {
    if (t.node.isTextblock || !pr(n.doc, t.from))
      return !1;
    o = t.from;
  } else if (o = wi(n.doc, t.from, -1), o == null)
    return !1;
  if (e) {
    let i = n.tr.join(o);
    r && i.setSelection(We.create(i.doc, o - n.doc.resolve(o).nodeBefore.nodeSize)), e(i.scrollIntoView());
  }
  return !0;
}, xp = (n, e) => {
  let t = n.selection, r;
  if (t instanceof We) {
    if (t.node.isTextblock || !pr(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = wi(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, bp = (n, e) => {
  let { $from: t, $to: r } = n.selection, o = t.blockRange(r), i = o && jr(o);
  return i == null ? !1 : (e && e(n.tr.lift(o, i).scrollIntoView()), !0);
}, fc = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function ws(n) {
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
  let o = t.node(-1), i = t.indexAfter(-1), s = ws(o.contentMatchAt(i));
  if (!s || !o.canReplaceWith(i, i, s))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Xe.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, hc = (n, e) => {
  let t = n.selection, { $from: r, $to: o } = t;
  if (t instanceof en || r.parent.inlineContent || o.parent.inlineContent)
    return !1;
  let i = ws(o.parent.contentMatchAt(o.indexAfter()));
  if (!i || !i.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && o.index() < o.parent.childCount ? r : o).pos, a = n.tr.insert(s, i.createAndFill());
    a.setSelection(Dt.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, pc = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let i = t.before();
    if (vn(n.doc, i))
      return e && e(n.tr.split(i).scrollIntoView()), !0;
  }
  let r = t.blockRange(), o = r && jr(r);
  return o == null ? !1 : (e && e(n.tr.lift(r, o).scrollIntoView()), !0);
};
function kp(n) {
  return (e, t) => {
    if (e.selection instanceof We && e.selection.node.isBlock) {
      let { $from: d } = e.selection;
      return !d.parentOffset || !vn(e.doc, d.pos) ? !1 : (t && t(e.tr.split(d.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof Dt || e.selection instanceof en) && r.deleteSelection();
    let { $from: o } = r.selection, i = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let d = o.depth; ; d--)
      if (o.node(d).isBlock) {
        c = o.end(d) == o.pos + (o.depth - d), u = o.start(d) == o.pos - (o.depth - d), l = ws(o.node(d - 1).contentMatchAt(o.indexAfter(d - 1))), s.unshift(c && l ? { type: l } : null), a = d;
        break;
      } else {
        if (d == 1)
          return !1;
        s.unshift(null);
      }
    let f = o.pos, h = vn(r.doc, f, s.length, s);
    if (h || (s[0] = l ? { type: l } : null, h = vn(r.doc, f, s.length, s)), !h)
      return !1;
    if (r.split(f, s.length, s), !c && u && o.node(a).type != l) {
      let d = r.mapping.slice(i), p = d.map(o.before(a)), m = r.doc.resolve(p);
      l && o.node(a - 1).canReplaceWith(m.index(), m.index() + 1, l) && r.setNodeMarkup(d.map(o.before(a)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Sp = kp(), Mp = (n, e) => {
  let { $from: t, to: r } = n.selection, o, i = t.sharedDepth(r);
  return i == 0 ? !1 : (o = t.before(i), e && e(n.tr.setSelection(We.create(n.doc, o))), !0);
};
function Cp(n, e, t) {
  let r = e.nodeBefore, o = e.nodeAfter, i = e.index();
  return !r || !o || !r.type.compatibleContent(o.type) ? !1 : !r.content.size && e.parent.canReplace(i - 1, i) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(i, i + 1) || !(o.isTextblock || pr(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function mc(n, e, t, r) {
  let o = e.nodeBefore, i = e.nodeAfter, s, a, l = o.type.spec.isolating || i.type.spec.isolating;
  if (!l && Cp(n, e, t))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = o.contentMatchAt(o.childCount)).findWrapping(i.type)) && a.matchType(s[0] || i.type).validEnd) {
    if (t) {
      let d = e.pos + i.nodeSize, p = j.empty;
      for (let k = s.length - 1; k >= 0; k--)
        p = j.from(s[k].create(null, p));
      p = j.from(o.copy(p));
      let m = n.tr.step(new ut(e.pos - 1, d, e.pos, d, new re(p, 1, 0), s.length, !0)), x = m.doc.resolve(d + 2 * s.length);
      x.nodeAfter && x.nodeAfter.type == o.type && pr(m.doc, x.pos) && m.join(x.pos), t(m.scrollIntoView());
    }
    return !0;
  }
  let u = i.type.spec.isolating || r > 0 && l ? null : Xe.findFrom(e, 1), f = u && u.$from.blockRange(u.$to), h = f && jr(f);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(f, h).scrollIntoView()), !0;
  if (c && Pr(i, "start", !0) && Pr(o, "end")) {
    let d = o, p = [];
    for (; p.push(d), !d.isTextblock; )
      d = d.lastChild;
    let m = i, x = 1;
    for (; !m.isTextblock; m = m.firstChild)
      x++;
    if (d.canReplace(d.childCount, d.childCount, m.content)) {
      if (t) {
        let k = j.empty;
        for (let S = p.length - 1; S >= 0; S--)
          k = j.from(p[S].copy(k));
        let v = n.tr.step(new ut(e.pos - p.length, e.pos + i.nodeSize, e.pos + x, e.pos + i.nodeSize - x, new re(k, p.length, 0), 0, !0));
        t(v.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function gc(n) {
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
const Np = gc(-1), Ep = gc(1);
function Tp(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i), a = s && Ul(s, n, e);
    return a ? (r && r(t.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function ka(n, e = null) {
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
function ks(...n) {
  return function(e, t, r) {
    for (let o = 0; o < n.length; o++)
      if (n[o](e, t, r))
        return !0;
    return !1;
  };
}
ks(oc, sc, lc);
ks(oc, uc, dc);
ks(fc, hc, pc, Sp);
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
    i = new si(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new si(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), o = !0;
  }
  let a = Ul(i, t, r, e);
  return a ? (n && Ip(n, e, a, o, t), !0) : !1;
}
function Ip(n, e, t, r, o) {
  let i = j.empty;
  for (let u = t.length - 1; u >= 0; u--)
    i = j.from(t[u].type.create(t[u].attrs, i));
  n.step(new ut(e.start - (r ? 2 : 0), e.end, e.start, e.end, new re(i, 0, 0), t.length, !0));
  let s = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == o && (s = u + 1);
  let a = t.length - s, l = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, f = e.endIndex, h = !0; u < f; u++, h = !1)
    !h && vn(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return n;
}
function Op(n) {
  return function(e, t) {
    let { $from: r, $to: o } = e.selection, i = r.blockRange(o, (s) => s.childCount > 0 && s.firstChild.type == n);
    return i ? t ? r.node(i.depth - 1).type == n ? Fp(e, t, n, i) : Dp(e, t, i) : !0 : !1;
  };
}
function Fp(n, e, t, r) {
  let o = n.tr, i = r.end, s = r.$to.end(r.depth);
  i < s && (o.step(new ut(i - 1, s, i, s, new re(j.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new si(o.doc.resolve(r.$from.pos), o.doc.resolve(s), r.depth));
  const a = jr(r);
  if (a == null)
    return !1;
  o.lift(r, a);
  let l = o.doc.resolve(o.mapping.map(i, -1) - 1);
  return pr(o.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && o.join(l.pos), e(o.scrollIntoView()), !0;
}
function Dp(n, e, t) {
  let r = n.tr, o = t.parent;
  for (let d = t.end, p = t.endIndex - 1, m = t.startIndex; p > m; p--)
    d -= o.child(p).nodeSize, r.delete(d - 1, d + 1);
  let i = r.doc.resolve(t.start), s = i.nodeAfter;
  if (r.mapping.map(t.end) != t.start + i.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == o.childCount, c = i.node(-1), u = i.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? j.empty : j.from(o))))
    return !1;
  let f = i.pos, h = f + s.nodeSize;
  return r.step(new ut(f - (a ? 1 : 0), h + (l ? 1 : 0), f + 1, h - 1, new re((a ? j.empty : j.from(o.copy(j.empty))).append(l ? j.empty : j.from(o.copy(j.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function $p(n) {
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
      let c = l.lastChild && l.lastChild.type == a.type, u = j.from(c ? n.create() : null), f = new re(j.from(n.create(null, j.from(a.type.create(null, u)))), c ? 3 : 1, 0), h = i.start, d = i.end;
      t(e.tr.step(new ut(h - (c ? 3 : 1), d, h, d, f, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function yc(n) {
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
var Lp = class vc {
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
      ...Object.fromEntries(Object.entries(r).map(([h, d]) => [h, (...m) => {
        const x = this.buildProps(c, t), k = d(...m)(x);
        return a.push(k), f;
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
    const e = vc.createFakeChain();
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
      state: yc({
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
const zp = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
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
      const p = jr(d);
      if (a.type.isTextblock) {
        const { defaultType: m } = f.parent.contentMatchAt(f.index());
        e.setNodeMarkup(d.start, m);
      }
      (p || p === 0) && e.lift(d, p);
    });
  }), !0;
}, Kp = (n) => (e) => n(e), Hp = () => ({ state: n, dispatch: e }) => hc(n, e), _p = (n, e) => ({ editor: t, tr: r }) => {
  const { state: o } = t, i = o.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, i.content), r.setSelection(new pt(r.doc.resolve(Math.max(s - 1, 0)))), !0;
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
function xt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const jp = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const o = xt(n, t.schema), i = e.selection.$anchor;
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
}, Yp = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Sa = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Yp(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, qp = (n, e, t) => ({
  from: Sa(n, t, "left"),
  to: Sa(e, t, "right")
}), Gp = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, o = t.steps.length;
    r.forEach((i) => {
      const s = t.mapping.slice(o), a = t.doc.resolve(s.map(i.$from.pos)), l = t.doc.resolve(s.map(i.$to.pos)), { from: c, to: u } = qp(a, l, n.schema);
      t.deleteRange(c, u);
    }), t.selection.empty || t.setSelection(pt.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Jp = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Up = () => ({ state: n, dispatch: e }) => wp(n, e);
function Xp(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function ui(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((o) => t.strict ? e[o] === n[o] : Xp(e[o]) ? e[o].test(n[o]) : e[o] === n[o]) : !0;
}
function xc(n, e, t = {}) {
  return n.find((r) => r.type === e && ui(Object.fromEntries(Object.keys(t).map((o) => [o, r.attrs[o]])), t));
}
function Ma(n, e, t = {}) {
  return !!xc(n, e, t);
}
function bc(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!xc([...r.node.marks], e, t)) return;
  let o = r.index, i = n.start() + r.offset, s = o + 1, a = i + r.node.nodeSize;
  for (; o > 0 && Ma([...n.parent.child(o - 1).marks], e, t); )
    o -= 1, i -= n.parent.child(o).nodeSize;
  for (; s < n.parent.childCount && Ma([...n.parent.child(s).marks], e, t); )
    a += n.parent.child(s).nodeSize, s += 1;
  return {
    from: i,
    to: a
  };
}
function Pn(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Zp = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const i = Pn(n, r.schema), { doc: s, selection: a } = t, { $from: l, from: c, to: u } = a;
  if (o) {
    const f = bc(l, i, e);
    if (f && f.from <= c && f.to >= u) {
      const h = pt.create(s, f.from, f.to);
      t.setSelection(h);
    }
  }
  return !0;
}, Qp = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function wc(n) {
  return n instanceof pt;
}
function tr(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function em(n, e = null) {
  if (!e) return null;
  const t = Ar.atStart(n), r = Ar.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const o = t.from, i = r.to;
  return e === "all" ? pt.create(n, tr(0, o, i), tr(n.content.size, o, i)) : pt.create(n, tr(e, o, i), tr(e, o, i));
}
function Ca() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function di() {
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
    (di() || Ca()) && r.dom.focus(), tm() && !di() && !Ca() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (i && n === null && !wc(t.state.selection))
    return s(), !0;
  const a = em(o.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return i && (l || o.setSelection(a), l && o.storedMarks && o.setStoredMarks(o.storedMarks), s()), !0;
}, rm = (n, e) => (t) => n.every((r, o) => e(r, {
  ...t,
  index: o
})), om = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), kc = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && kc(r);
  }
  return n;
};
function Yo(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return kc(t);
}
function Sc(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Br(n, e, t) {
  if (Sc(n)) return n;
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
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", i), Br("", e, t);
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
      if (t.slice ? Dr.fromSchema(l).parseSlice(Yo(n), t.parseOptions) : Dr.fromSchema(l).parse(Yo(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const i = Dr.fromSchema(e);
    return t.slice ? i.parseSlice(Yo(n), t.parseOptions).content : i.parse(Yo(n), t.parseOptions);
  }
  return Br("", e, t);
}
function Mc(n) {
  return !("type" in n);
}
function Cc(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const o = n.steps[r];
  if (!(o instanceof ot || o instanceof ut)) return;
  const i = n.mapping.maps[r];
  let s = 0;
  i.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), n.setSelection(Ar.near(n.doc.resolve(s), t));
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
    const l = (x) => {
      i.emit("contentError", {
        editor: i,
        error: x,
        disableCollaboration: () => {
          "collaboration" in i.storage && typeof i.storage.collaboration == "object" && i.storage.collaboration && (i.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !i.options.enableContentCheck && i.options.emitContentError) try {
      Br(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (x) {
      l(x);
    }
    try {
      var s;
      a = Br(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : i.options.enableContentCheck
      });
    } catch (x) {
      return l(x), !1;
    }
    let { from: u, to: f } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, h = !0, d = !0;
    const p = Mc(a) ? a.content : [a];
    if (p.forEach((x) => {
      x.check(), h = h ? x.isText && x.marks.length === 0 : !1, d = d ? x.isBlock : !1;
    }), u === f && d) {
      const { parent: x } = r.doc.resolve(u);
      x.isTextblock && !x.type.spec.code && !x.childCount && (u -= 1, f += 1);
    }
    let m;
    if (h)
      Array.isArray(e) ? m = e.map((x) => x.text || "").join("") : Sc(e) ? m = p.map((x) => {
        var k;
        return (k = x.text) !== null && k !== void 0 ? k : "";
      }).join("") : typeof e == "object" && e && e.text ? m = e.text : m = e, r.insertText(m, u, f);
    else {
      m = j.from(p);
      const x = r.doc.resolve(u), k = x.node(), v = x.parentOffset === 0, S = k.isText || k.isTextblock, N = k.content.size > 0;
      v && S && N && d && (u = Math.max(0, u - 1)), r.replaceWith(u, f, p);
    }
    t.updateSelection && Cc(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: m
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: m
    });
  }
  return !0;
};
function Nc(n) {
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
  const c = Nc(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), f = i ? Object.fromEntries(Object.entries(i).filter(([d]) => u.includes(d))) : {};
  let h;
  if (s) {
    const d = Br(s, r.schema);
    h = c.createAndFill(f, d);
  } else h = c.createAndFill(f);
  return h ? (t && (e.insert(l.pos, h), a && Cc(e, e.steps.length - 1, -1)), !0) : !1;
}, am = () => ({ state: n, dispatch: e }) => vp(n, e), lm = () => ({ state: n, dispatch: e }) => xp(n, e), cm = () => ({ state: n, dispatch: e }) => sc(n, e), um = () => ({ state: n, dispatch: e }) => uc(n, e), dm = () => ({ state: n, dispatch: e, tr: t }) => {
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
function Ec() {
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
      di() || Ec() ? s = !0 : o = !0;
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
function Ss(n, e, t = {}) {
  const { from: r, to: o, empty: i } = n.selection, s = e ? xt(e, n.schema) : null, a = [];
  n.doc.nodesBetween(r, o, (u, f) => {
    if (u.isText) return;
    const h = Math.max(r, f), d = Math.min(o, f + u.nodeSize);
    a.push({
      node: u,
      from: h,
      to: d
    });
  });
  const l = o - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => ui(u.node.attrs, t, { strict: !1 }));
  return i ? !!c.length : c.reduce((u, f) => u + f.to - f.from, 0) >= l;
}
const ym = (n, e = {}) => ({ state: t, dispatch: r }) => Ss(t, xt(n, t.schema), e) ? bp(t, r) : !1, vm = () => ({ state: n, dispatch: e }) => pc(n, e), xm = (n) => ({ state: e, dispatch: t }) => {
  const r = xt(n, e.schema);
  return Op(r)(e, t);
}, bm = () => ({ state: n, dispatch: e }) => fc(n, e);
function Tc(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Na(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, o) => (t.includes(o) || (r[o] = n[o]), r), {});
}
const wm = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = Tc(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = xt(n, r.schema)), a === "mark" && (s = Pn(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, f) => {
      i && i === u.type && (l = !0, o && t.setNodeMarkup(f, void 0, Na(u.attrs, e))), s && u.marks.length && u.marks.forEach((h) => {
        s === h.type && (l = !0, o && t.addMark(f, f + u.nodeSize, s.create(Na(h.attrs, e))));
      });
    });
  }), l;
}, km = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Sm = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Ju(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Mm = () => ({ state: n, dispatch: e }) => lc(n, e), Cm = () => ({ state: n, dispatch: e }) => dc(n, e), Nm = () => ({ state: n, dispatch: e }) => Mp(n, e), Em = () => ({ state: n, dispatch: e }) => Ep(n, e), Tm = () => ({ state: n, dispatch: e }) => Np(n, e);
function Rm(n, e, t = {}, r = {}) {
  return Br(n, e, {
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
      const u = Mc(c) ? c.content : [c];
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
  const t = Pn(e, n.schema), { from: r, to: o, empty: i } = n.selection, s = [];
  i ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, o, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function Om(n, e) {
  const t = new hp(n);
  return e.forEach((r) => {
    r.steps.forEach((o) => {
      t.step(o);
    });
  }), t;
}
function Fm(n, e) {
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
function Ms(n) {
  return (e) => Fm(e.$from, n);
}
function yo(n, e, t) {
  return n.config[e] === void 0 && n.parent ? yo(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? yo(n.parent, e, t) : null
  }) : n.config[e];
}
function Dm(n) {
  return typeof n == "function";
}
function es(n, e = void 0, ...t) {
  return Dm(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Rc(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function $m(n, e, t) {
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
function Lm(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function zm(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const o = e(r);
    return Object.prototype.hasOwnProperty.call(t, o) ? !1 : t[o] = !0;
  });
}
function Pm(n) {
  const e = zm(n);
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
function Zo(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const o = n.find((i) => i.type === e && i.name === r);
    return o ? o.attribute.keepOnSplit : !1;
  }));
}
function Km(n, e, t = {}) {
  const { empty: r, ranges: o } = n.selection, i = e ? Pn(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => i ? i.name === u.type.name : !0).find((u) => ui(u.attrs, t, { strict: !1 }));
  let s = 0;
  const a = [];
  if (o.forEach(({ $from: u, $to: f }) => {
    const h = u.pos, d = f.pos;
    n.doc.nodesBetween(h, d, (p, m) => {
      if (i && p.inlineContent && !p.type.allowsMarkType(i)) return !1;
      if (!p.isText && !p.marks.length) return;
      const x = Math.max(h, m), k = Math.min(d, m + p.nodeSize), v = k - x;
      s += v, a.push(...p.marks.map((S) => ({
        mark: S,
        from: x,
        to: k
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => i ? i.name === u.mark.type.name : !0).filter((u) => ui(u.mark.attrs, t, { strict: !1 })).reduce((u, f) => u + f.to - f.from, 0), c = a.filter((u) => i ? u.mark.type !== i && u.mark.type.excludes(i) : !0).reduce((u, f) => u + f.to - f.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function Bi(n, e) {
  const { nodeExtensions: t } = Rc(e), r = t.find((i) => i.name === n);
  if (!r) return !1;
  const o = es(yo(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof o != "string" ? !1 : o.split(" ").includes("list");
}
function Ac(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      o !== !1 && (Ac(i, {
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
  if (wc(r) && (o = r.$cursor), o) {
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
        const d = !h || h.type.allowsMarkType(t), p = !!t.isInSet(u.marks) || !u.marks.some((m) => m.type.excludes(t));
        c = d && p;
      }
      return !c;
    }), c;
  });
}
const _m = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = t, { empty: s, ranges: a } = i, l = Pn(n, r.schema);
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
        const p = Math.max(d, u), m = Math.min(d + h.nodeSize, f);
        h.marks.find((x) => x.type === l) ? h.marks.forEach((x) => {
          l === x.type && t.addMark(p, m, l.create({
            ...x.attrs,
            ...e
          }));
        }) : t.addMark(p, m, l.create(e));
      });
    });
  return Hm(r, t, l);
}, Wm = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), jm = (n, e = {}) => ({ state: t, dispatch: r, chain: o }) => {
  const i = xt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), i.isTextblock ? o().command(({ commands: a }) => ka(i, {
    ...s,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => ka(i, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Vm = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, o = tr(n, 0, r.content.size), i = Tt.create(r, o);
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
    } : n, s = pt.atStart(r).from, a = pt.atEnd(r).to, l = tr(o, s, a), c = tr(i, s, a), u = pt.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, Gm = (n) => ({ state: e, dispatch: t }) => {
  const r = xt(n, e.schema);
  return $p(r)(e, t);
};
function Ea(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((o) => e == null ? void 0 : e.includes(o.type.name));
    n.tr.ensureMarks(r);
  }
}
const Jm = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: o }) => {
  const { selection: i, doc: s } = e, { $from: a, $to: l } = i, c = o.extensionManager.attributes, u = Zo(c, a.node().type.name, a.node().attrs);
  if (i instanceof Tt && i.node.isBlock)
    return !a.parentOffset || !vn(s, a.pos) ? !1 : (r && (n && Ea(t, o.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const f = l.parentOffset === l.parent.content.size, h = a.depth === 0 ? void 0 : Nc(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let d = f && h ? [{
    type: h,
    attrs: u
  }] : void 0, p = vn(e.doc, e.mapping.map(a.pos), 1, d);
  if (!d && !p && vn(e.doc, e.mapping.map(a.pos), 1, h ? [{ type: h }] : void 0) && (p = !0, d = h ? [{
    type: h,
    attrs: u
  }] : void 0), r) {
    if (p && (i instanceof pt && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, d), h && !f && !a.parentOffset && a.parent.type !== h)) {
      const m = e.mapping.map(a.before()), x = e.doc.resolve(m);
      a.node(-1).canReplaceWith(x.index(), x.index() + 1, h) && e.setNodeMarkup(e.mapping.map(a.before()), h);
    }
    n && Ea(t, o.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return p;
}, Um = (n, e = {}) => ({ tr: t, state: r, dispatch: o, editor: i }) => {
  const s = xt(n, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const f = i.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (o) {
      var h;
      let k = j.empty;
      const v = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let I = a.depth - v; I >= a.depth - 3; I -= 1) k = j.from(a.node(I).copy(k));
      const S = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, N = {
        ...Zo(f, a.node().type.name, a.node().attrs),
        ...e
      }, M = ((h = s.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(N)) || void 0;
      k = k.append(j.from(s.createAndFill(null, M) || void 0));
      const b = a.before(a.depth - (v - 1));
      t.replace(b, a.after(-S), new re(k, 4 - v, 0));
      let O = -1;
      t.doc.nodesBetween(b, t.doc.content.size, (I, C) => {
        if (O > -1) return !1;
        I.isTextblock && I.content.size === 0 && (O = C + 1);
      }), O > -1 && t.setSelection(pt.near(t.doc.resolve(O))), t.scrollIntoView();
    }
    return !0;
  }
  const d = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, p = {
    ...Zo(f, u.type.name, u.attrs),
    ...e
  }, m = {
    ...Zo(f, a.node().type.name, a.node().attrs),
    ...e
  };
  t.delete(a.pos, l.pos);
  const x = d ? [{
    type: s,
    attrs: p
  }, {
    type: d,
    attrs: m
  }] : [{
    type: s,
    attrs: p
  }];
  if (!vn(t.doc, a.pos, 2)) return !1;
  if (o) {
    const { selection: k, storedMarks: v } = r, { splittableMarks: S } = i.extensionManager, N = v || k.$to.parentOffset && k.$from.marks();
    if (t.split(a.pos, 2, x).scrollIntoView(), !N || !o) return !0;
    const M = N.filter((b) => S.includes(b.type.name));
    t.ensureMarks(M);
  }
  return !0;
};
function Ta(n) {
  return !n || n === "1" ? null : n;
}
function Ic(n, e) {
  return Ta(n) === Ta(e);
}
const Ki = (n, e) => {
  const t = Ms((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && pr(n.doc, t.pos)) || !Ic(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(t.pos), !0;
}, Hi = (n, e) => {
  const t = Ms((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && pr(n.doc, r)) || !Ic(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(r), !0;
};
function Xm(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), o = e.resolve(t.nodeSize - 1);
  return pt.between(r, o);
}
const Zm = (n, e, t, r = {}) => ({ editor: o, tr: i, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: f, splittableMarks: h } = o.extensionManager, d = xt(n, s.schema), p = xt(e, s.schema), { selection: m, storedMarks: x } = s, { $from: k, $to: v } = m, S = k.blockRange(v), N = x || m.$to.parentOffset && m.$from.marks();
  if (!S) return !1;
  const M = Ms((_) => Bi(_.type.name, f))(m), b = m.from === 0 && m.to === s.doc.content.size, O = s.doc.content.content, I = O.length === 1 ? O[0] : null, C = b && I && Bi(I.type.name, f) ? {
    node: I,
    pos: 0
  } : null, $ = M ?? C, T = !!M && S.depth >= 1 && S.depth - M.depth <= 1, B = !!C;
  if ((T || B) && $) {
    if ($.node.type === d)
      return b && B ? l().command(({ tr: _, dispatch: L }) => {
        const V = Xm(_);
        return V ? (_.setSelection(V), L && L(_), !0) : !1;
      }).liftListItem(p).run() : c.liftListItem(p);
    if (Bi($.node.type.name, f) && d.validContent($.node.content)) return l().command(() => (i.setNodeMarkup($.pos, d), !0)).command(() => Ki(i, d)).command(() => Hi(i, d)).run();
  }
  return !t || !N || !a ? l().command(() => u().wrapInList(d, r) ? !0 : c.clearNodes()).wrapInList(d, r).command(() => Ki(i, d)).command(() => Hi(i, d)).run() : l().command(() => {
    const _ = u().wrapInList(d, r), L = N.filter((V) => h.includes(V.type.name));
    return i.ensureMarks(L), _ ? !0 : c.clearNodes();
  }).wrapInList(d, r).command(() => Ki(i, d)).command(() => Hi(i, d)).run();
}, Qm = (n, e = {}, t = {}) => ({ state: r, commands: o }) => {
  const { extendEmptyMarkRange: i = !1 } = t, s = Pn(n, r.schema);
  return Km(r, s, e) ? o.unsetMark(s, { extendEmptyMarkRange: i }) : o.setMark(s, e);
}, eg = (n, e, t = {}) => ({ state: r, commands: o }) => {
  const i = xt(n, r.schema), s = xt(e, r.schema), a = Ss(r, i, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? o.setNode(s, l) : o.setNode(i, {
    ...l,
    ...t
  });
}, tg = (n, e = {}) => ({ state: t, commands: r }) => {
  const o = xt(n, t.schema);
  return Ss(t, o, e) ? r.lift(o) : r.wrapIn(o, e);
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
  const { extendEmptyMarkRange: i = !1 } = e, { selection: s } = t, a = Pn(n, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!o) return !0;
  if (c && i) {
    var f;
    let { from: h, to: d } = s;
    const p = bc(l, a, (f = l.marks().find((m) => m.type === a)) === null || f === void 0 ? void 0 : f.attrs);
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
  const a = Tc(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = xt(n, r.schema)), a === "mark" && (s = Pn(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    const u = c.$from.pos, f = c.$to.pos;
    let h, d, p, m;
    t.selection.empty ? r.doc.nodesBetween(u, f, (x, k) => {
      i && i === x.type && (l = !0, p = Math.max(k, u), m = Math.min(k + x.nodeSize, f), h = k, d = x);
    }) : r.doc.nodesBetween(u, f, (x, k) => {
      k < u && i && i === x.type && (l = !0, p = Math.max(k, u), m = Math.min(k + x.nodeSize, f), h = k, d = x), k >= u && k <= f && (i && i === x.type && (l = !0, o && t.setNodeMarkup(k, void 0, {
        ...x.attrs,
        ...e
      })), s && x.marks.length && x.marks.forEach((v) => {
        if (s === v.type && (l = !0, o)) {
          const S = Math.max(k, u), N = Math.min(k + x.nodeSize, f);
          t.addMark(S, N, s.create({
            ...v.attrs,
            ...e
          }));
        }
      }));
    }), d && (h !== void 0 && o && t.setNodeMarkup(h, void 0, {
      ...d.attrs,
      ...e
    }), s && d.marks.length && d.marks.forEach((x) => {
      s === x.type && o && t.addMark(p, m, s.create({
        ...x.attrs,
        ...e
      }));
    }));
  }), l;
}, ag = new Kt("__tiptap_decorations__"), lg = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(ag, {
  type: "force",
  name: n
}), !0), cg = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = xt(n, t.schema);
  return Tp(o, e)(t, r);
}, ug = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = xt(n, t.schema);
  return Rp(o, e)(t, r);
};
var dg = /* @__PURE__ */ kh({
  blur: () => zp,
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
  liftListItem: () => xm,
  newlineInCode: () => bm,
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
function qo(n) {
  return fg(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Oc(n, e) {
  const t = { ...n };
  return qo(n) && qo(e) && Object.keys(e).forEach((r) => {
    qo(e[r]) && qo(n[r]) ? t[r] = Oc(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Fc = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...es(yo(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...es(yo(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Oc(this.options, n)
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
}, hg = class Dc extends Fc {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Dc(t);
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
}, Ht = class $c extends Fc {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new $c(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
Ht.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new fn({
      key: new Kt("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: o } = e, i = Lm(t), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: i
        };
        return [...o.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => $m(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
Ht.create({
  name: "commands",
  addCommands() {
    return { ...dg };
  }
});
Ht.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const o = () => {
      var i, s, a;
      if ((i = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, n)) !== null && i !== void 0 ? i : n.getMeta("y-sync$")) return;
      const l = Om(n.before, [n, ...e]);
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
        if (u instanceof Qt) {
          var h, d;
          const p = c.slice(f).map(u.from, -1), m = c.slice(f).map(u.to), x = c.invert().map(p, -1), k = c.invert().map(m), v = p > 0 ? (h = l.doc.nodeAt(p - 1)) === null || h === void 0 ? void 0 : h.marks.some((N) => N.eq(u.mark)) : !1, S = (d = l.doc.nodeAt(m)) === null || d === void 0 ? void 0 : d.marks.some((N) => N.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: x,
              to: k
            },
            newRange: {
              from: p,
              to: m
            },
            partial: !!(S || v),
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
Ht.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new fn({
      key: new Kt("tiptapDrop"),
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
Ht.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new fn({
      key: new Kt("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const pg = new Kt("focusEvents");
Ht.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new fn({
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
Ht.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: f } = l, { pos: h, parent: d } = f, p = f.parent.isTextblock && h > 0 ? a.doc.resolve(h - 1) : f, m = p.parent.type.spec.isolating, x = f.pos - f.parentOffset, k = m && p.parent.childCount === 1 ? x === f.pos : Ar.atStart(c).from === h;
        return !u || !d.type.isTextblock || d.textContent.length || !k || k && f.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return di() || Ec() ? i : o;
  },
  addProseMirrorPlugins() {
    return [new fn({
      key: new Kt("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((d) => d.getMeta("composition"))) return;
        const r = n.some((d) => d.docChanged) && !e.doc.eq(t.doc), o = n.some((d) => d.getMeta("preventClearDocument"));
        if (!r || o) return;
        const { empty: i, from: s, to: a } = e.selection, l = Ar.atStart(e.doc).from, c = Ar.atEnd(e.doc).to;
        if (i || !(s === l && a === c) || !Ac(t.doc)) return;
        const u = t.tr, f = yc({
          state: t,
          transaction: u
        }), { commands: h } = new Lp({
          editor: this.editor,
          state: f
        });
        if (h.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
Ht.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new fn({
      key: new Kt("tiptapPaste"),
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
Ht.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new fn({
      key: new Kt("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
Ht.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = Rc(this.extensions);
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
    return [new fn({
      key: new Kt("textDirection"),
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
function ts(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(ts(l));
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
  for (const a of Array.from(e.childNodes)) o.appendChild(ts(a));
  return o;
}
function Lc(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function xg(n) {
  const e = Lc(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(ts(s));
  const o = document.createElement("div");
  return o.appendChild(r), o.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Ev(n) {
  const e = Lc(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Tv(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function bg(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Ra(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const wg = { text: "#52525b" }, kg = ({ node: n, selected: e, extension: t, editor: r, view: o, getPos: i }) => {
  var h;
  const s = n.attrs.field ?? "", a = t.options, l = ((h = a.resolve) == null ? void 0 : h.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? wg, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, f = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ g(
    Yu,
    {
      as: "span",
      "data-type": "token",
      className: `rt-token inline-block ${e ? "rt-token-selected" : ""}`,
      style: {
        background: c.text,
        color: "#fff",
        borderRadius: 10,
        padding: "0 6px",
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
        const m = d.currentTarget.getBoundingClientRect();
        if (o.state.selection instanceof Tt && o.state.selection.from === p) {
          const M = r.commands.activateTokenPart;
          if (M != null && M(p)) {
            (S = a.onTokenClick) == null || S.call(a, s, m, p);
            return;
          }
        }
        const k = o.state.doc.resolve(p), v = k.nodeAfter;
        v && Tt.isSelectable(v) && o.dispatch(o.state.tr.setSelection(new Tt(k))), (N = a.onTokenClick) == null || N.call(a, s, m, p);
      },
      children: f ? /* @__PURE__ */ g("span", { className: "rt-token-nested", children: u }) : u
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
function Ze(n) {
  var e;
  return !!n && ((e = n.type) == null ? void 0 : e.name) === "token";
}
function vo(n) {
  var e;
  return Ze(n) ? String(((e = n.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function Mg(n, e) {
  const t = n.resolve(e);
  if (!Ze(t.nodeAfter)) return null;
  const r = t.parent;
  let o = t.parentOffset, i = 0;
  for (; i < r.childCount && o !== 0; ) {
    const a = r.child(i);
    if (o < a.nodeSize) return null;
    o -= a.nodeSize, i++;
  }
  if (o !== 0) return null;
  const s = r.maybeChild(i);
  return Ze(s) ? { parent: r, index: i, node: s } : null;
}
function dr(n, e, t) {
  return Ze(n) && Ze(e) && t(vo(n), vo(e));
}
function yn(n, e, t) {
  const r = Mg(n, e);
  if (!r) return null;
  const { parent: o, index: i } = r;
  let s = i, a = i;
  for (; s > 0; ) {
    const d = o.maybeChild(s - 1), p = o.maybeChild(s);
    if (!dr(d, p, t)) break;
    s--;
  }
  for (; a + 1 < o.childCount; ) {
    const d = o.maybeChild(a), p = o.maybeChild(a + 1);
    if (!dr(d, p, t)) break;
    a++;
  }
  let l = e;
  for (let d = i - 1; d >= s; d--) l -= o.child(d).nodeSize;
  let c = e + o.child(i).nodeSize;
  for (let d = i + 1; d <= a; d++) c += o.child(d).nodeSize;
  const u = [], f = [];
  let h = l;
  for (let d = s; d <= a; d++)
    u.push(h), f.push(vo(o.child(d))), h += o.child(d).nodeSize;
  return { start: l, end: c, positions: u, keys: f };
}
function Er(n, e, t) {
  const r = n.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : dr(r.nodeBefore, r.nodeAfter, t);
}
function Tr(n, e, t) {
  const r = n.resolve(e), o = r.nodeBefore, i = r.nodeAfter;
  return dr(o, i, t) ? yn(n, e - o.nodeSize, t) : Ze(i) ? yn(n, e, t) : Ze(o) ? yn(n, e - o.nodeSize, t) : null;
}
function ns(n, e, t) {
  const r = n.resolve(e), o = r.nodeAfter, i = r.nodeBefore;
  return !Ze(o) || !dr(i, o, t) ? null : vo(i);
}
function Cg(n, e) {
  const t = /* @__PURE__ */ new Map();
  return n.descendants((r, o, i, s) => {
    if (r.type.name !== "token") return;
    const a = i == null ? void 0 : i.maybeChild(s - 1), l = i == null ? void 0 : i.maybeChild(s + 1);
    return t.set(o, {
      linkedPrev: dr(a, r, e),
      linkedNext: dr(r, l, e)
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
    if (!Ze(h)) return null;
    const d = yn(n, e.pos, o);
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
      if (Er(n, h, o))
        d = ((l = Tr(n, h, o)) == null ? void 0 : l.start) ?? null;
      else {
        const p = n.resolve(h).nodeBefore;
        if (Ze(p)) {
          const m = yn(n, h - p.nodeSize, o);
          m && m.positions.length > 1 && m.end === h && (d = m.start);
        }
      }
    else if (Er(n, h, o))
      d = ((c = Tr(n, h, o)) == null ? void 0 : c.end) ?? null;
    else {
      const p = n.resolve(h).nodeAfter;
      if (Ze(p)) {
        const m = yn(n, h, o);
        m && m.positions.length > 1 && m.start === h && (d = m.end);
      }
    }
    return d == null ? null : { kind: "text", anchor: d, head: d };
  }
  let a = null;
  if (t === "ArrowLeft")
    if (Er(n, s, o))
      a = ((u = Tr(n, s, o)) == null ? void 0 : u.start) ?? null;
    else {
      const h = n.resolve(s).nodeBefore;
      if (Ze(h)) {
        const d = yn(n, s - h.nodeSize, o);
        d && d.positions.length > 1 && d.end === s && (a = d.start);
      }
    }
  else if (Er(n, s, o))
    a = ((f = Tr(n, s, o)) == null ? void 0 : f.end) ?? null;
  else {
    const h = n.resolve(s).nodeAfter;
    if (Ze(h)) {
      const d = yn(n, s, o);
      d && d.positions.length > 1 && d.start === s && (a = d.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: i, head: a };
}
function Aa(n, e, t) {
  if (e.kind === "node") {
    const a = n.nodeAt(e.pos);
    return Ze(a) && ns(n, e.pos, t) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: o } = e;
  if (r >= o) return null;
  const i = n.nodeAt(r);
  if (!Ze(i)) return null;
  if (r + i.nodeSize === o)
    return ns(n, r, t) != null ? r : null;
  const s = yn(n, r, t);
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
const In = new Kt("tokenCompounds"), _i = { activePos: null, savedSelection: null, savedDoc: null };
function Ia() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function rs(n) {
  var t, r;
  const e = n;
  return !e || e.nodeType !== 1 ? null : (t = e.classList) != null && t.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function Go(n) {
  return n instanceof Tt && Ze(n.node) ? { kind: "node", pos: n.from } : n instanceof pt ? {
    kind: "text",
    anchor: n.anchor,
    head: n.head,
    from: n.from,
    to: n.to,
    empty: n.empty
  } : null;
}
function Oa(n, e, t) {
  const r = n.nodeAt(e);
  if (!Ze(r)) return null;
  const o = ns(n, e, t);
  return o == null ? null : { key: vo(r), parentKey: o };
}
function Rg(n, e) {
  const t = Cg(n.state.doc, e);
  for (const [r, o] of t) {
    const i = rs(n.nodeDOM(r));
    i && (o.linkedPrev ? i.dataset.linkedPrev = "true" : delete i.dataset.linkedPrev, o.linkedNext ? i.dataset.linkedNext = "true" : delete i.dataset.linkedNext);
  }
}
const Ag = Ht.create({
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
      const a = rs(n.view.nodeDOM(o));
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
          const u = Go(i.selection);
          l = u ? Aa(i.doc, u, t) : null;
        }
        if (l == null) return !1;
        const c = Oa(i.doc, l, t);
        return c ? (a && (s.setMeta(In, {
          type: "activate",
          pos: l,
          selection: i.selection,
          doc: i.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: o, tr: i, dispatch: s }) => {
        var l;
        const a = In.getState(o);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === o.doc && a.savedSelection)
            i.setSelection(a.savedSelection);
          else {
            const c = o.doc.nodeAt(a.activePos);
            Ze(c) && Tt.isSelectable(c) && i.setSelection(Tt.create(o.doc, a.activePos));
          }
          i.setMeta(In, { type: "cancel" }), s(i), n.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (o, i) => ({ state: s, tr: a, dispatch: l }) => {
        var h, d;
        const c = ((h = In.getState(s)) == null ? void 0 : h.activePos) ?? null;
        let u = i ?? c;
        if (u == null && s.selection instanceof Tt && Ze(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const f = s.doc.nodeAt(u);
        if (!Ze(f)) return !1;
        if (String(((d = f.attrs) == null ? void 0 : d.field) ?? "") !== o) {
          a.setNodeMarkup(u, void 0, { ...f.attrs, field: o });
          const p = a.doc.resolve(u);
          Ze(p.nodeAfter) && Tt.isSelectable(p.nodeAfter) && a.setSelection(Tt.create(a.doc, u));
        }
        return a.setMeta(In, { type: "clear" }), l && l(a), !0;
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
      !t || typeof u.clientX != "number" || !(f instanceof Node) || !t.dom.contains(f) || (r = { x: u.clientX, at: Ia() });
    }, i = () => r && Ia() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, f) => {
      const h = s(c.nodeDOM(u.positions[0])), d = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return Ng(u, f, h, d);
    }, l = (c, u) => {
      var d;
      const f = Oa(c.state.doc, u, e);
      if (!f) return !1;
      c.dispatch(
        c.state.tr.setMeta(In, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const h = rs(c.nodeDOM(u));
      return (d = n.onActivate) == null || d.call(n, {
        pos: u,
        key: f.key,
        parentKey: f.parentKey,
        anchor: h,
        rect: (h == null ? void 0 : h.getBoundingClientRect()) ?? null
      }), !0;
    };
    return [
      new fn({
        key: In,
        state: {
          init: () => _i,
          apply(c, u) {
            const f = c.getMeta(In);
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
            const f = Go(c.selection), h = Tg(c.doc, f, u);
            return h.length === 0 ? null : no.create(
              c.doc,
              h.map((d) => ol.inline(d.from, d.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || bn(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const f = Go(c.state.selection);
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
                if (!Ze(p) || !Tt.isSelectable(p)) return !1;
                d.setSelection(Tt.create(c.state.doc, h.pos));
              } else
                d.setSelection(pt.create(c.state.doc, h.anchor, h.head));
              return c.dispatch(d), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const f = Go(c.state.selection);
              if (!f) return !1;
              const h = Aa(c.state.doc, f, e);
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
              if (!d || !Er(c.state.doc, d.pos, e)) return !1;
              const p = Tr(c.state.doc, d.pos, e);
              if (!p) return !1;
              f.preventDefault(), f.stopPropagation();
              const m = a(c, p, f.clientX);
              return c.focus(), c.dispatch(
                c.state.tr.setSelection(pt.create(c.state.doc, m, m))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, f) {
          if (!t || t.composing || !t.editable || !c.some((m) => m.selectionSet || m.docChanged)) return null;
          const h = f.selection;
          if (!(h instanceof pt) || !h.empty || !Er(f.doc, h.from, e)) return null;
          const d = Tr(f.doc, h.from, e);
          if (!d) return null;
          const p = a(t, d, i());
          return p === h.from ? null : f.tr.setSelection(pt.create(f.doc, p, p));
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
}), Wi = 240, Fa = 280, Ig = ({ props: n, engineMode: e, doc: t, revision: r, onApi: o }) => {
  var v;
  const i = e === "next", s = uu(i ? t : null), a = A(null), l = A(n);
  l.current = n;
  const [c, u] = ae(null), f = i && n.items.length > 0 && s !== null, h = se(() => {
    var O;
    const S = l.current, N = (O = S.clientRect) == null ? void 0 : O.call(S);
    if (!N) return null;
    const b = (S.placement ?? "bottom-start").endsWith("-end") ? 0 : N.width;
    return { x: N.left + b, y: N.top, width: N.width, height: N.height };
  }, []);
  as({
    open: f,
    anchor: h,
    panelRef: a,
    layer: i ? s : null,
    placement: n.placement ?? "bottom-start",
    gap: ((v = n.offset) == null ? void 0 : v.mainAxis) ?? 4,
    maxHeight: Wi,
    refreshKey: r,
    onPosition: u
  }), fe(() => {
    f || u((S) => S === null ? S : null);
  }, [f]);
  const d = du();
  fu(t);
  const p = A(o);
  p.current = o, fe(() => {
    p.current(d);
  }, [d]);
  const m = A(null);
  fe(() => {
    var S;
    d.pointerDriven || hu((S = m.current) == null ? void 0 : S.querySelector(".ui-item-highlighted"));
  }, [d.highlightedIndex, d.pointerDriven]), fe(() => {
    n.items.length > 0 && d.highlightedIndex === -1 && d.setHighlighted(0, "keyboard");
  }, [n.items.length, d.highlightedIndex, d]);
  const x = Ja(), k = i ? {
    position: "absolute",
    left: (c == null ? void 0 : c.left) ?? 0,
    top: (c == null ? void 0 : c.top) ?? 0,
    visibility: c ? "visible" : "hidden",
    pointerEvents: "auto",
    width: Fa,
    maxHeight: (c == null ? void 0 : c.maxH) ?? Wi
  } : { width: Fa, maxHeight: Wi };
  return /* @__PURE__ */ g(pu.Provider, { value: d, children: /* @__PURE__ */ g(
    "div",
    {
      ref: a,
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: k,
      onMouseDown: (S) => S.preventDefault(),
      children: /* @__PURE__ */ g("div", { ref: m, children: n.items.map((S) => /* @__PURE__ */ g(
        Og,
        {
          item: S,
          d: x,
          command: () => n.command({ field: S.key })
        },
        S.key
      )) })
    }
  ) });
}, Og = ({ item: n, d: e, command: t }) => {
  const r = A(t);
  r.current = t;
  const { highlighted: o, pointerMove: i } = mu({
    label: () => n.label,
    activate: () => r.current()
  }), s = gu();
  return /* @__PURE__ */ z(
    "div",
    {
      role: "option",
      "aria-selected": o,
      style: s,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${o ? "ui-item-highlighted" : ""}`,
      onPointerMove: i,
      onClick: t,
      children: [
        /* @__PURE__ */ g("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ g("span", { className: "block w-2 h-2 rounded-full", style: { background: n.color.text } }) }),
        /* @__PURE__ */ g("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ g("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: n.color.text }, children: n.group })
      ]
    }
  );
};
function Fg(n = {}) {
  const e = n.engineMode ?? (() => "legacy"), t = n.popoutDocument ?? (() => null), r = n.pluginKey ?? id;
  let o = null;
  const i = (l) => {
    var c, u, f;
    return t() ?? ((f = (u = (c = l.editor) == null ? void 0 : c.view) == null ? void 0 : u.dom) == null ? void 0 : f.ownerDocument) ?? (typeof document < "u" ? document : null);
  }, s = (l) => {
    o && (o.props = l, o.revision += 1, o.holder.style.display = l.items.length > 0 ? "" : "none", o.root.render(
      /* @__PURE__ */ g(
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
        var m, x;
        if (!o || o.engineMode !== "legacy") return;
        const d = (x = (m = o.props) == null ? void 0 : m.clientRect) == null ? void 0 : x.call(m), p = d && !f.endsWith("-end") ? d.width : 0;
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
        const d = zn(u);
        if (!d) {
          o = null;
          return;
        }
        d.appendChild(f);
        const p = (h = l.editor) == null ? void 0 : h.view, m = (x) => {
          const k = x.target;
          !p || !k || typeof k.nodeType != "number" || f.contains(k) || p.dom.contains(k) || sd(p, r);
        };
        u.addEventListener("pointerdown", m, !0), o.cleanup = () => u.removeEventListener("pointerdown", m, !0);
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
        if (h === "Enter" && bn(l)) return !1;
        l.preventDefault();
        const d = f.highlightedIndex, p = d >= 0 ? d : 0, m = f.items[p];
        return m ? m.activate() : c[p] && u({ field: c[p].key }), !0;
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
}), Qo = new Kt("retainedSelectionHighlight"), $g = Ht.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new fn({
        key: Qo,
        state: {
          init: () => ({ held: !1, decorations: no.empty }),
          apply(n, e) {
            const t = n.getMeta(Qo), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: no.empty };
            const { from: o, to: i, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? no.empty : no.create(n.doc, [ol.inline(o, i, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = Qo.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Rv = {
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
function zc(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function Lg(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", o = r.lastIndexOf(".");
  if (o < 0) return null;
  const i = e.pos - r.length + o, s = zc(n, i);
  return s == null ? null : { chipKey: s, dotPos: i };
}
const zg = Et.forwardRef(({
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
  onTokenPartCancel: m,
  markBoundarySpaces: x
}, k) => {
  const v = tn(), S = (v == null ? void 0 : v.mode) ?? "dark", N = (v == null ? void 0 : v.accent) ?? "zinc", M = A(l);
  M.current = l;
  const b = A(c);
  b.current = c;
  const O = A(u);
  O.current = u;
  const I = A(f);
  I.current = f;
  const C = A(h);
  C.current = h;
  const $ = A(d);
  $.current = d;
  const T = A(p);
  T.current = p;
  const B = A(m);
  B.current = m;
  const _ = A(x);
  _.current = x;
  const L = A(null), V = A(null), U = A(e);
  U.current = e;
  const Y = A(r);
  Y.current = r;
  const K = A(a);
  K.current = a;
  const H = A(null), P = bo(), de = A(P);
  de.current = P;
  const he = yu(), te = A((he == null ? void 0 : he.document) ?? null);
  te.current = (he == null ? void 0 : he.document) ?? null;
  const { viewport: je, revealElement: ve } = ja(), Me = (Q) => {
    var q;
    const le = Q.getAttributes("textStyle"), ke = Q.getAttributes("reportTextStyle"), { from: ze, to: Ce, empty: tt } = Q.state.selection;
    let Ve = !1, st = !1, w = !1;
    if (!tt) {
      const $e = /* @__PURE__ */ new Set(), Jt = /* @__PURE__ */ new Set(), nn = /* @__PURE__ */ new Set();
      Q.state.doc.nodesBetween(ze, Ce, (wn) => {
        if (!wn.isText) return;
        const we = wn.marks.find((rn) => rn.type.name === "textStyle");
        $e.add((we == null ? void 0 : we.attrs.fontFamily) || ""), Jt.add((we == null ? void 0 : we.attrs.fontSize) || "");
        const _t = wn.marks.find((rn) => rn.type.name === "reportTextStyle");
        nn.add((_t == null ? void 0 : _t.attrs.styleId) || "");
      }), Ve = $e.size > 1, st = Jt.size > 1, w = nn.size > 1;
    }
    const R = {
      bold: Q.isActive("bold"),
      italic: Q.isActive("italic"),
      underline: Q.isActive("underline"),
      strike: Q.isActive("strike"),
      link: Q.isActive("link"),
      color: le.color || "",
      fontFamily: le.fontFamily || "",
      fontSize: le.fontSize || "",
      textStyle: ke.styleId || "",
      hasSelection: !tt,
      fontFamilyMixed: Ve,
      fontSizeMixed: st,
      textStyleMixed: w
    }, W = H.current;
    W && W.bold === R.bold && W.italic === R.italic && W.underline === R.underline && W.strike === R.strike && W.link === R.link && W.color === R.color && W.fontFamily === R.fontFamily && W.fontSize === R.fontSize && W.textStyle === R.textStyle && W.hasSelection === R.hasSelection && W.fontFamilyMixed === R.fontFamilyMixed && W.fontSizeMixed === R.fontSizeMixed && W.textStyleMixed === R.textStyleMixed || (H.current = R, (q = K.current) == null || q.call(K, R));
  }, pe = (Q) => {
    var tt;
    const le = Q.state.selection;
    let ke = null;
    le instanceof Tt && le.node.type.name === "token" ? (ke = { key: le.node.attrs.field ?? "", pos: le.from }, L.current = le.from) : L.current != null && (L.current = Q.state.tr.mapping.map(L.current));
    const ze = V.current, Ce = ze && ke && ze.key === ke.key && ze.pos === ke.pos;
    !ze && !ke || Ce || (V.current = ke, (tt = C.current) == null || tt.call(C, ke));
  }, me = (Q) => {
    const le = xg(bg(Q));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(le) ? "" : le;
  }, De = Et.useMemo(() => {
    const Q = new Kt("tokenSuggestion"), le = new Kt("tokenAttributeSuggestion"), ke = (R) => () => Fg({
      engineMode: () => de.current,
      popoutDocument: () => te.current,
      pluginKey: R
    }), ze = ke(Q), Ce = ke(le), tt = {
      pluginKey: Q,
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: R }) => {
        var W;
        return ((W = b.current) == null ? void 0 : W.call(b, R)) ?? [];
      },
      command: ({ editor: R, range: W, props: q }) => {
        R.chain().focus(void 0, { scrollIntoView: !1 }).insertContentAt(W, { type: "token", attrs: { field: q.field } }).run();
      },
      render: ze
    }, Ve = Sg.configure({
      resolve: M.current ?? null,
      suggestion: tt,
      onTokenClick: (R, W, q) => {
        var $e;
        L.current = q, ($e = I.current) == null || $e.call(I, R, W, q);
      }
    }), st = Ht.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          od({
            pluginKey: le,
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: R, range: W }) => zc(R, W.from) != null,
            items: ({ editor: R, query: W }) => {
              var $e;
              const q = Lg(R);
              return q ? (($e = O.current) == null ? void 0 : $e.call(O, q.chipKey, W)) ?? [] : [];
            },
            command: ({ editor: R, range: W, props: q }) => {
              R.chain().focus().insertContentAt(W, { type: "token", attrs: { field: q.field } }).run();
            },
            render: Ce
          })
        ];
      }
    }), w = Ag.configure({
      related: (R, W) => {
        var q;
        return ((q = $.current) == null ? void 0 : q.call($, R, W)) ?? !1;
      },
      onActivate: (R) => {
        var W;
        return (W = T.current) == null ? void 0 : W.call(T, R);
      },
      onCancel: () => {
        var R;
        return (R = B.current) == null ? void 0 : R.call(B);
      },
      spaceMarkers: () => _.current === !0
    });
    return [Ve, st, w];
  }, []), wt = Et.useMemo(() => {
    if (!(!i && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": i ?? "" }
      };
  }, [i, s]), Te = Et.useMemo(
    () => wt ? { attributes: wt } : void 0,
    [wt]
  ), X = qu({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...Te ? { editorProps: Te } : {},
    extensions: [
      // StarterKit v3 bundles Link and Underline; we configure both below so
      // they stay listed here disabled to avoid duplicate-extension warnings.
      Uu.configure({ link: !1, underline: !1 }),
      Xu.configure({ placeholder: t }),
      Zu,
      Qu,
      ed,
      Dg,
      $g,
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
      ...De
    ],
    content: Ra(n || ""),
    editable: !r,
    onUpdate: ({ editor: Q }) => {
      U.current(me(Q.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: Q }) => {
      Me(Q), pe(Q);
    }
  });
  return fe(() => {
    if (!X) return;
    const Q = () => ve(X.view.dom);
    return X.on("focus", Q), () => {
      X.off("focus", Q);
    };
  }, [X, ve]), fe(() => {
    if (!X) return;
    const Q = X.view.dom;
    (X.isFocused || Q.contains(Q.ownerDocument.activeElement)) && ve(Q);
  }, [X, je, ve]), fe(() => {
    if (!X || X.isFocused) return;
    me(X.getHTML()) !== n && (H.current = null, X.commands.setContent(Ra(n || ""), { emitUpdate: !1 }), Me(X));
  }, [n, X]), fe(() => {
    X && X.setEditable(!r);
  }, [r, X]), fe(() => {
    X && (H.current = null, Me(X), pe(X));
  }, [X]), Ua(k, () => ({
    exec: (Q, le, ke) => {
      if (!X || Y.current) return;
      const ze = X.chain(), Ce = (ke == null ? void 0 : ke.focus) === !1 ? ze : ze.focus(void 0, { scrollIntoView: !1 });
      switch (Q) {
        case "bold":
          Ce.toggleBold().run();
          break;
        case "italic":
          Ce.toggleItalic().run();
          break;
        case "underline":
          Ce.toggleUnderline().run();
          break;
        case "strikeThrough":
          Ce.toggleStrike().run();
          break;
        case "foreColor":
          le && Ce.setColor(le).run();
          break;
        case "unsetColor":
          Ce.unsetColor().run();
          break;
        case "fontFamily":
          le && Ce.setFontFamily(le).run();
          break;
        case "unsetFontFamily":
          Ce.unsetFontFamily().run();
          break;
        case "fontSize":
          le && Ce.setFontSize(le).run();
          break;
        case "unsetFontSize":
          Ce.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          le && Ce.setMark("reportTextStyle", { styleId: le }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          Ce.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          Ce.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          le && Ce.extendMarkRange("link").setLink({ href: le }).run();
          break;
        case "unlink":
          Ce.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (Q) => X == null ? void 0 : X.commands.focus(Q, { scrollIntoView: !1 }),
    insertToken: (Q) => {
      !X || Y.current || X.chain().focus(void 0, { scrollIntoView: !1 }).insertContent({ type: "token", attrs: { field: Q } }).run();
    },
    replaceToken: (Q) => {
      if (!X || Y.current) return;
      const le = L.current;
      le != null && X.commands.command(({ tr: ke }) => {
        const ze = ke.doc.nodeAt(le);
        if (!ze || ze.type.name !== "token") return !1;
        ke.setNodeMarkup(le, void 0, { field: Q });
        const Ce = ke.doc.resolve(le);
        return Ce.nodeAfter && Ce.nodeAfter.type.name === "token" && ke.setSelection(new Tt(Ce)), !0;
      });
    },
    holdSelectionHighlight: (Q) => {
      !X || X.isDestroyed || X.view.dispatch(X.state.tr.setMeta(Qo, { held: Q }));
    },
    activateTokenPart: (Q) => !X || X.isDestroyed || Y.current ? !1 : X.commands.activateTokenPart(Q),
    cancelTokenActivation: () => {
      !X || X.isDestroyed || Y.current || X.commands.cancelTokenActivation();
    },
    replaceTokenPart: (Q, le) => !X || X.isDestroyed || Y.current ? !1 : X.commands.replaceTokenPart(Q, le)
  }), [X]), /* @__PURE__ */ g("div", { "data-mode": S, "data-accent": N, className: "contents", children: /* @__PURE__ */ g(Gu, { editor: X, className: `richtext-editor ${o || ""}` }) });
});
zg.displayName = "RichTextEditor";
function is({
  disabled: n,
  onClick: e,
  onPointerDown: t,
  onPointerUp: r,
  onPointerCancel: o,
  type: i = "button",
  children: s,
  ...a
}) {
  const l = dn(() => {
  }, !!n);
  return /* @__PURE__ */ g(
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
const Pg = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Bg = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Da = ({ className: n = "w-3 h-3", style: e }) => /* @__PURE__ */ g("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, style: e, children: /* @__PURE__ */ g("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Kg = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [o, i] = ae(!1), s = tn();
  s == null || s.mode;
  const a = hi(s), { toolbar: l } = At();
  return /* @__PURE__ */ g(
    gi,
    {
      open: o,
      onOpenChange: i,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ z(
        is,
        {
          disabled: e,
          className: `${xh} w-28 justify-between`,
          style: { height: l.pickerHeight, padding: `0 ${l.pickerPx}px`, fontSize: l.pickerFs, gap: l.pickerGap },
          children: [
            r ? /* @__PURE__ */ g("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ g("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
            /* @__PURE__ */ g(ar, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0", style: { width: l.glyph, height: l.glyph } })
          ]
        }
      ),
      children: Pg.map((c) => /* @__PURE__ */ g(to, { onClick: () => {
        t(c), i(!1);
      }, icon: !r && c === n ? /* @__PURE__ */ g(yi, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ g("span", { style: { fontFamily: c }, children: c }) }, c))
    }
  );
}, Hg = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, o] = ae(!1), i = xi(), { toolbar: s } = At(), a = tn(), l = (a == null ? void 0 : a.mode) ?? "dark", c = hi(a), [u, f] = ae(""), h = () => {
    var p;
    const d = u.trim();
    d && ((p = n.current) == null || p.exec("link", d), o(!1));
  };
  return /* @__PURE__ */ g(
    gi,
    {
      open: r,
      onOpenChange: o,
      theme: c,
      width: "w-64",
      trigger: /* @__PURE__ */ g(
        vt,
        {
          theme: l,
          active: t,
          disabled: e,
          onMouseDown: (d) => d.preventDefault(),
          style: { ...i.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ g(Ou, { className: "w-3 h-3", style: { width: s.glyph, height: s.glyph } })
        }
      ),
      children: /* @__PURE__ */ z("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ g(
          "input",
          {
            value: u,
            onChange: (d) => f(d.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (d) => {
              if (d.key === "Enter") {
                if (d.preventDefault(), bn(d)) return;
                h();
              }
            },
            style: i.input,
            className: yh + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ z("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ g(vt, { theme: l, onClick: h, style: i.control, disabled: !u.trim(), children: "Apply" }),
          /* @__PURE__ */ g(
            vt,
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
}, Av = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: o, font: i, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = ae(!1), f = (C, $) => {
    var T;
    return (T = n.current) == null ? void 0 : T.exec(C, $);
  }, h = xi(), d = At(), { toolbar: p, formatSwatch: m, formatSwatchGlyph: x } = d, k = tn(), v = (k == null ? void 0 : k.mode) ?? "dark", S = hi(k), N = (C) => !!(r != null && r[C]), M = "flex items-center gap-1 shrink-0", b = { width: p.glyph, height: p.glyph }, O = { height: p.dividerH, marginLeft: p.dividerMargin, marginRight: p.dividerMargin }, I = l ? /* @__PURE__ */ g("div", { className: El, style: O }) : null;
  return /* @__PURE__ */ z("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ z("div", { className: M, children: [
      /* @__PURE__ */ g(Zn, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ g(vt, { theme: v, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || N("bold"), disabled: e || N("bold"), onMouseDown: (C) => C.preventDefault(), onClick: () => f("bold"), style: { ...h.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ g(Zn, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ g(vt, { theme: v, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || N("italic"), disabled: e || N("italic"), onMouseDown: (C) => C.preventDefault(), onClick: () => f("italic"), style: { ...h.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ g(Zn, { content: "Underline", children: /* @__PURE__ */ g(vt, { theme: v, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => f("underline"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ g(Ru, { className: "w-3 h-3", style: b }) }) }),
      /* @__PURE__ */ g(Zn, { content: "Strikethrough", children: /* @__PURE__ */ g(vt, { theme: v, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (C) => C.preventDefault(), onClick: () => f("strikeThrough"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ g(Au, { className: "w-3 h-3", style: b }) }) })
    ] }),
    I,
    /* @__PURE__ */ g("div", { className: M, children: /* @__PURE__ */ g(Hg, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    I,
    /* @__PURE__ */ g("div", { className: M, children: /* @__PURE__ */ g(
      gi,
      {
        open: c,
        onOpenChange: u,
        theme: S,
        width: "w-36",
        trigger: /* @__PURE__ */ z(vt, { theme: v, disabled: e, style: h.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ g("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { ...b, background: t.color } }) : /* @__PURE__ */ g(Da, { style: b }),
          /* @__PURE__ */ g(ar, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]", style: b })
        ] }),
        children: /* @__PURE__ */ z("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ g(
            is,
            {
              onClick: () => {
                f("unsetColor"), u(!1);
              },
              className: `rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              style: { width: m, height: m },
              title: "Default (black ink)",
              children: /* @__PURE__ */ g(Da, { className: "", style: { width: x, height: x } })
            }
          ),
          Bg.map((C) => /* @__PURE__ */ g(
            is,
            {
              onClick: () => {
                f("foreColor", C), u(!1);
              },
              className: `rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${C === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { width: m, height: m, background: C },
              title: C
            },
            C
          ))
        ] })
      }
    ) }),
    (i || s || a) && /* @__PURE__ */ z(xn, { children: [
      I,
      /* @__PURE__ */ z("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        i && /* @__PURE__ */ g(Kg, { value: i.value || "Helvetica", mixed: i.mixed, disabled: e, onChange: i.onChange }),
        /* @__PURE__ */ z("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ g(Zn, { content: "Clear formatting", children: /* @__PURE__ */ g(
            vt,
            {
              theme: v,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (C) => C.preventDefault(),
              onClick: () => f("clearFormatting"),
              style: { ...h.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ g(Iu, { className: "w-3 h-3", style: b })
            }
          ) })
        ] })
      ] })
    ] }),
    o && /* @__PURE__ */ z(xn, { children: [
      I,
      /* @__PURE__ */ g("div", { className: M, children: o })
    ] })
  ] });
};
function Cs(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function _g(n, e, t, r, o) {
  return Cs(n + e * o, t, r);
}
const Wg = 2;
function jg(n, e, t, r, o) {
  return Cs(n + Math.trunc(e / Wg) * o, t, r);
}
const Vg = 3;
function $a({
  disabled: n,
  className: e,
  children: t,
  onPointerDown: r,
  onPointerUp: o,
  onPointerCancel: i,
  ...s
}) {
  const a = dn(() => {
  }, !!n);
  return /* @__PURE__ */ g(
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
function Iv({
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
  const [d, p] = ae(null), [m, x] = ae(!1), k = A(!1), v = A(null), S = A(null), N = A(null), { numberInput: M } = At(), b = sr(), O = c === void 0, { onFocus: I } = mi(N);
  fe(() => () => {
    var H;
    return (H = v.current) == null ? void 0 : H.call(v);
  }, []), Ue(() => {
    const H = N.current, P = S.current;
    !O && H && P && (P.style.color = getComputedStyle(H).color);
  }, [O, c]), fe(() => {
    k.current || p(null);
  }, [n]);
  const C = n ?? r, $ = d !== null ? d : n != null ? String(n) : f ? "" : String(r), T = (H) => Cs(H, e, t), B = (H) => {
    const P = _g(C, H, e, t, i);
    P !== C && (k.current && p(String(P)), o(P));
  }, _ = (H) => {
    if (a || s || H.pointerType !== "mouse" || H.button !== 0) return;
    const P = H.currentTarget, de = H.clientY, he = C;
    let te = he, je = !1;
    const ve = (pe) => {
      const me = de - pe.clientY;
      if (!je) {
        if (Math.abs(me) < Vg) return;
        je = !0, P.blur(), P.style.userSelect = "none";
      }
      const De = jg(he, me, e, t, i);
      De !== te && (te = De, o(De));
    }, Me = () => {
      v.current = null, window.removeEventListener("pointermove", ve), window.removeEventListener("pointerup", Me), window.removeEventListener("pointercancel", Me), P.style.userSelect = "", je && P.blur();
    };
    v.current = Me, window.addEventListener("pointermove", ve), window.addEventListener("pointerup", Me), window.addEventListener("pointercancel", Me);
  }, L = (H) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": H === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (H === 1 ? C >= t : C <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (P) => P.preventDefault(),
    onClick: () => B(H)
  }), V = O ? M.stepperW : M.bareStepperW, U = O ? M.chevron : M.bareChevron, Y = Math.max(0, Math.ceil((24 - (V - 2)) / 2)), K = M.stepOverhang;
  return /* @__PURE__ */ z(
    "span",
    {
      ref: S,
      className: `ui-number ${O ? "ui-number-box" : ""}`,
      ...h ? { "data-theme": h } : {},
      children: [
        /* @__PURE__ */ g(
          "input",
          {
            ref: N,
            type: "number",
            "aria-label": l,
            title: u,
            placeholder: f,
            value: $,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...O ? { ...b, minHeight: M.minHeight } : {},
              paddingRight: V + 2,
              cursor: a || s ? void 0 : m ? "text" : "ns-resize"
            },
            onFocus: () => {
              k.current = !0, x(!0), I();
            },
            onChange: (H) => {
              const P = H.target.value;
              p(P);
              const de = parseInt(P, 10);
              P !== "" && !Number.isNaN(de) && o(T(de));
            },
            onBlur: () => {
              if (k.current = !1, x(!1), d === null) return;
              const H = parseInt(d, 10);
              Number.isNaN(H) || o(T(H)), p(null);
            },
            onKeyDown: (H) => {
              if (H.key === "Enter") {
                if (bn(H)) return;
                H.target.blur();
              }
              H.key === "Escape" && (p(null), H.target.blur()), !s && !a && (H.key === "ArrowUp" || H.key === "ArrowDown") && (H.preventDefault(), B(H.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: _
          }
        ),
        /* @__PURE__ */ z(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: V,
              "--ui-number-step-hit-x": `${Y}px`,
              "--ui-number-step-overhang": `${K}px`
            },
            children: [
              /* @__PURE__ */ g($a, { ...L(1), className: "ui-number-step", children: /* @__PURE__ */ g(Fu, { style: { width: U, height: U } }) }),
              /* @__PURE__ */ g($a, { ...L(-1), className: "ui-number-step", children: /* @__PURE__ */ g(ar, { style: { width: U, height: U } }) })
            ]
          }
        )
      ]
    }
  );
}
function Ov({ title: n, icon: e, count: t, tone: r = "default", collapsed: o, onToggle: i, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const { cardSection: f } = At(), h = { padding: `${f.headPy}px ${f.headPx}px`, fontSize: f.headFs }, d = { width: f.chevron, height: f.chevron }, p = f.countFs, m = dn(() => {
  }, !1);
  return /* @__PURE__ */ z("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: h, children: [
      /* @__PURE__ */ z(
        "button",
        {
          type: "button",
          onClick: i,
          onPointerDown: m.onPointerDown,
          onPointerUp: m.onPointerUp,
          onPointerCancel: m.onPointerCancel,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            o ? /* @__PURE__ */ g(Qa, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: d }) : /* @__PURE__ */ g(ar, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: d }),
            e && /* @__PURE__ */ g("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ g("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ g("span", { className: "ui-card-count shrink-0", style: { fontSize: p }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ g("div", { className: "shrink-0", children: s })
    ] }),
    !o && u && /* @__PURE__ */ g("div", { className: a || "ui-card-band border-t p-1.5 space-y-1", children: u })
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
  const { dragGrip: a } = At(), l = { width: a.icon, height: a.icon };
  return /* @__PURE__ */ g(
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
      children: /* @__PURE__ */ g(Du, { className: "w-3.5 h-3.5", style: l, "aria-hidden": !0 })
    }
  );
}
const Pc = 4;
function qg(n, e, t = Pc) {
  return Math.hypot(n, e) >= t;
}
function La(n, e, t) {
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
  const r = A(n);
  r.current = n;
  const o = A(e);
  o.current = e;
  const i = A(t);
  i.current = t;
  const s = A(null), [a, l] = ae(null), c = se((h) => {
    const d = h.grip.ownerDocument.defaultView ?? window;
    d.removeEventListener("pointermove", h.onMove, !0), d.removeEventListener("pointerup", h.onUp, !0), d.removeEventListener("pointercancel", h.onCancel, !0), d.removeEventListener("keydown", h.onKey, !0), h.grip.removeEventListener("lostpointercapture", h.onLost), h.activated && h.doc && (h.doc.body.style.userSelect = h.prevUserSelect);
    try {
      h.grip.hasPointerCapture(h.pointerId) && h.grip.releasePointerCapture(h.pointerId);
    } catch {
    }
    s.current === h && (s.current = null), l(null);
  }, []);
  fe(() => () => {
    const h = s.current;
    h && c(h);
  }, [c]);
  const u = se((h) => ({
    onPointerDown: (d) => {
      if (s.current || !d.isPrimary || d.pointerType === "mouse" && d.button !== 0) return;
      const p = r.current.find((S) => S.key === h);
      if (!p || p.draggable === !1) return;
      const m = d.currentTarget, x = m.ownerDocument, k = x.defaultView ?? window;
      try {
        m.focus({ preventScroll: !0 });
      } catch {
      }
      const v = {
        pointerId: d.pointerId,
        key: h,
        grip: m,
        startX: d.clientX,
        startY: d.clientY,
        rows: r.current,
        activated: !1,
        geometry: null,
        doc: null,
        prevUserSelect: ""
      };
      v.onMove = (S) => {
        if (s.current !== v || S.pointerId !== v.pointerId) return;
        const N = S.clientX - v.startX, M = S.clientY - v.startY;
        if (!v.activated) {
          if (!qg(N, M, Pc)) return;
          const $ = v.rows.map((B) => {
            var V;
            if (!(B.draggable !== !1)) return { key: B.key, zone: B.zone, draggable: !1, top: 0, height: 0 };
            const L = (V = o.current(B.key)) == null ? void 0 : V.getBoundingClientRect();
            return {
              key: B.key,
              zone: B.zone,
              draggable: !0,
              top: (L == null ? void 0 : L.top) ?? 0,
              height: (L == null ? void 0 : L.height) ?? 0
            };
          }), T = $.find((B) => B.key === v.key);
          if (!T || T.height <= 0) {
            c(v);
            return;
          }
          v.activated = !0, v.geometry = $, v.doc = x, v.prevUserSelect = x.body.style.userSelect, x.body.style.userSelect = "none";
        }
        S.preventDefault();
        const b = v.geometry, O = b.find(($) => $.key === v.key), I = O.top + O.height / 2 + (S.clientY - v.startY), C = La(b, v.key, I) ?? v.key;
        l({ key: v.key, overKey: C, deltaY: S.clientY - v.startY, geometry: b });
      }, v.onUp = (S) => {
        if (s.current !== v || S.pointerId !== v.pointerId) return;
        if (!v.activated) {
          c(v);
          return;
        }
        S.preventDefault();
        const N = v.geometry, M = N.find((I) => I.key === v.key), b = M ? La(N, v.key, M.top + M.height / 2 + (S.clientY - v.startY)) ?? v.key : v.key, O = v.key;
        c(v), b !== O && i.current(O, b);
      }, v.onCancel = (S) => {
        s.current !== v || S.pointerId !== v.pointerId || c(v);
      }, v.onKey = (S) => {
        S.key !== "Escape" || s.current !== v || (S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation(), c(v));
      }, v.onLost = () => {
        s.current === v && c(v);
      }, s.current = v, k.addEventListener("pointermove", v.onMove, !0), k.addEventListener("pointerup", v.onUp, !0), k.addEventListener("pointercancel", v.onCancel, !0), k.addEventListener("keydown", v.onKey, !0), m.addEventListener("lostpointercapture", v.onLost);
      try {
        m.setPointerCapture(d.pointerId);
      } catch {
      }
    }
  }), [c]), f = se((h) => {
    if (!a) return;
    const d = a.geometry.find((x) => x.key === a.key);
    if (!d) return;
    if (h === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const m = Gg(
      a.geometry,
      a.key,
      a.overKey,
      a.deltaY,
      d.height
    ).get(h);
    if (!(!m || m.kind !== "shifted"))
      return {
        transform: `translateY(${Math.round(m.translateY)}px)`,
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
const Rt = "all", Kr = "All columns", Ns = 1, Ug = "glide-column-view:v1";
function Es(n) {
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
function Hr(n) {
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
function fi(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function za(n) {
  const e = Es(n);
  if (!e.some((o) => o.defaultVisible === !1 && !o.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((o) => o.locked || o.defaultVisible !== !1).map((o) => o.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((o) => o.key), visible: r, frozen: [] };
}
function Gt(n, e, t) {
  const r = Es(n), o = new Map(r.map((C) => [C.key, C])), i = r.map((C) => C.key), s = new Set(i), a = r.filter((C) => C.locked).map((C) => C.key), l = new Set(a), c = new Set(r.filter((C) => C.identity && !C.locked).map((C) => C.key)), u = e ?? (t == null ? void 0 : t.defaultLayout) ?? za(r), f = (C, $, T, B, _) => {
    const L = i.filter((H) => !l.has(H)), V = L.filter((H) => B.includes(H) && c.has(H)), U = L.filter((H) => !V.includes(H)), Y = [...a, ...V, ...U], K = [...Y];
    return Pa(
      r,
      o,
      a,
      c,
      K,
      Y,
      V,
      { mode: C, order: [], visible: null, frozen: V, ..._ ? { widths: _ } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const C = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((T) => typeof T == "string") : [], $ = Hr(u == null ? void 0 : u.widths);
    return f("all", [], null, C, $);
  }
  const h = Array.isArray(u.order) ? u.order.filter((C) => typeof C == "string") : [], d = Array.isArray(u.visible) ? u.visible.filter((C) => typeof C == "string") : [], p = Array.isArray(u.frozen) ? u.frozen.filter((C) => typeof C == "string") : [], m = Hr(u.widths), x = /* @__PURE__ */ new Set([...h, ...d]), k = [], v = /* @__PURE__ */ new Set();
  for (const C of h)
    s.has(C) && !v.has(C) && (k.push(C), v.add(C));
  for (const C of d)
    s.has(C) && !v.has(C) && (k.push(C), v.add(C));
  for (const C of i)
    v.has(C) || (k.push(C), v.add(C), x.has(C) || x.add(C));
  const S = /* @__PURE__ */ new Set();
  for (const C of d) s.has(C) && S.add(C);
  for (const C of a) S.add(C);
  if (S.size === 0)
    return Gt(r, za(r));
  const N = /* @__PURE__ */ new Set();
  for (const C of p)
    c.has(C) && S.has(C) && N.add(C);
  const M = Xg(k, a, S, N, c), b = M.filter((C) => S.has(C)), O = M.filter((C) => N.has(C) && S.has(C) && !l.has(C)), I = M;
  return Pa(
    r,
    o,
    a,
    c,
    b,
    I,
    O,
    {
      mode: "custom",
      order: I,
      visible: b,
      frozen: O,
      ...m ? { widths: m } : {}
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
function Pa(n, e, t, r, o, i, s, a) {
  const l = new Set(o), c = new Set(s), u = new Set(t), f = i.map((k, v) => {
    const S = e.get(k);
    return S ? {
      spec: S,
      visible: l.has(k),
      frozen: c.has(k) && !u.has(k),
      orderIndex: v
    } : null;
  }).filter((k) => k != null), h = f.filter((k) => k.visible), d = f.filter((k) => !k.visible), p = t.filter((k) => l.has(k)), m = s.filter((k) => l.has(k)), x = [...p, ...m];
  return {
    specs: n,
    ordered: f,
    visible: h,
    visibleKeys: h.map((k) => k.spec.key),
    hidden: d,
    hiddenKeys: d.map((k) => k.spec.key),
    hiddenCount: d.length,
    lockedKeys: p,
    frozenKeys: m,
    pinnedKeys: x,
    pinnedCount: x.length,
    layout: a
  };
}
function Fv(n, e) {
  const t = Hr(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function So(n, e, t, r, o) {
  return Gt(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...o ? { widths: o } : {}
  }).layout;
}
function Mo(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function Dv(n, e, t, r) {
  const o = Gt(e, n), i = o.ordered.find((u) => u.spec.key === t);
  if (!i) return o.layout;
  if (i.spec.locked && r !== !0) return n ?? o.layout;
  const s = r ?? !i.visible;
  if (s === i.visible || !s && o.visibleKeys.length <= 1) return n ?? o.layout;
  const a = new Set(o.visibleKeys);
  s ? a.add(t) : a.delete(t);
  const l = Mo(o), c = l.filter((u) => a.has(u));
  return So(e, l, c, o.frozenKeys, n == null ? void 0 : n.widths);
}
function $v(n, e, t) {
  const r = Gt(e, n), o = new Set(t), i = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && o.has(c.spec.key) && (i.add(c.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const a = Mo(r), l = a.filter((c) => i.has(c));
  return So(e, a, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Zg(n, e) {
  const t = Gt(e, n);
  return Gt(e, {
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
function xo(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function _r(n, e) {
  const t = xo(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), o = new Set(n.frozenKeys), i = Mo(n);
  return t === "frozen" ? i.filter((s) => o.has(s)) : i.filter((s) => !r.has(s) && !o.has(s));
}
function ey(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = xo(n, e), o = xo(n, t);
  if (!r || r !== o || r === "locked") return -1;
  const i = _r(n, e), s = i.indexOf(e), a = i.indexOf(t);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function ty(n, e, t) {
  const r = _r(n, e), o = r.indexOf(e);
  return o < 0 || t < 0 || t >= r.length || o === t ? 0 : t > o ? 1 : -1;
}
function ny(n, e, t, r) {
  const o = Gt(e, n);
  if (!t || !r || t === r) return n ?? o.layout;
  const i = xo(o, t), s = xo(o, r);
  if (!i || i !== s || i === "locked") return n ?? o.layout;
  const a = _r(o, t), l = a.indexOf(t), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return n ?? o.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, t);
  const f = new Set(o.lockedKeys), h = new Set(o.frozenKeys);
  let d = 0;
  const p = Mo(o).map((k) => (i === "frozen" ? h.has(k) : !f.has(k) && !h.has(k)) ? u[d++] : k), m = new Set(o.visibleKeys), x = p.filter((k) => m.has(k));
  return So(e, p, x, o.frozenKeys, n == null ? void 0 : n.widths);
}
function Lv(n, e, t, r) {
  const o = Gt(e, n), i = o.ordered.find((c) => c.spec.key === t);
  if (!i || i.spec.locked) return n ?? o.layout;
  const s = _r(o, t), a = s.indexOf(t), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? n ?? o.layout : ny(n, e, t, s[l]);
}
function zv(n, e, t, r) {
  const o = Gt(e, n), i = o.ordered.find((l) => l.spec.key === t);
  if (!i || !i.spec.identity || i.spec.locked || !i.visible || i.frozen === r) return n ?? o.layout;
  const s = new Set(o.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const a = Mo(o);
  return So(e, a, o.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function Pv(n, e) {
  const t = Gt(e, n), r = Es(e).map((s) => s.key), o = new Set(t.visibleKeys), i = r.filter((s) => o.has(s));
  return So(e, r, i, t.frozenKeys, n == null ? void 0 : n.widths);
}
function ry() {
  return {
    id: Rt,
    name: Kr,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function oy(n) {
  return [ry(), ...n.presets.map((e) => ({ ...e, layout: fi(e.layout) }))];
}
function iy(n) {
  return oy({ presets: [...n] });
}
let Ba = 0;
function sy(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Ba += 1, t = `preset-${Date.now().toString(36)}-${Ba.toString(36)}`;
  while (e.has(t));
  return t;
}
function ay(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const o = r.toLowerCase();
  if (o === Kr.toLowerCase())
    return `“${Kr}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const i = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === o);
    if (i) return `A preset named “${i.name}” already exists.`;
  }
  return null;
}
function Bv(n, e, t, r) {
  const o = e.trim();
  if (!o || o.toLowerCase() === Kr.toLowerCase())
    return { store: n, preset: null };
  const i = o.toLowerCase(), s = n.presets.find((u) => u.name.trim().toLowerCase() === i), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== Rt && !n.presets.some((u) => u.id === r) ? r : sy(n)),
    name: o,
    layout: fi(t)
  }, c = s ? n.presets.map((u) => u.id === s.id ? l : u) : [...n.presets, l];
  return { store: { ...n, presets: c }, preset: l };
}
function Kv(n, e, t) {
  const r = t.trim();
  if (!r || e === Rt || r.toLowerCase() === Kr.toLowerCase()) return n;
  const o = n.presets.find((s) => s.id === e);
  if (!o) return n;
  const i = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === i) || o.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function Hv(n, e) {
  return e === Rt || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function _v(n, e, t) {
  if (e === Rt) {
    const i = Zg(n.layout, t);
    return { ...n, layout: Ka(i), activePresetId: Rt };
  }
  const r = n.presets.find((i) => i.id === e);
  if (!r) return n;
  const o = Gt(t, r.layout).layout;
  return { ...n, layout: Ka(o), activePresetId: e };
}
function Ka(n) {
  const { widths: e, ...t } = n;
  return t;
}
function ly(n) {
  if (!n || n.builtin) return;
  const e = Hr(n.layout.widths);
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
function Ha(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function Wv(n, e, t, r) {
  const o = n.layout;
  if (o.mode === "all") return Rt;
  const i = Ha(o), s = Hr(r);
  for (const a of e) {
    if (a.builtin || a.id === Rt) continue;
    const l = Gt(t, a.layout).layout;
    if (l.mode === "custom" && Ha(l) === i && cy(ly(a), s))
      return a.id;
  }
  return null;
}
function uy(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function jv(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = ((r = o.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(i);
    s || (s = { group: i, columns: [] }, t.set(i, s), e.push(s)), s.columns.push(o);
  }
  return e;
}
const ss = () => ({
  version: Ns,
  layout: null,
  activePresetId: null,
  presets: []
});
function Vv() {
  return ss();
}
function _a(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], o = t === "all" ? [] : r(e.order), i = t === "all" ? null : r(e.visible), s = r(e.frozen), a = Hr(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: o,
    visible: i,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function Yv(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return ss();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return ss();
  const t = e, r = _a(t.layout), o = [], i = /* @__PURE__ */ new Set([Rt]);
  if (Array.isArray(t.presets))
    for (const l of t.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || i.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === Kr.toLowerCase()) continue;
      const u = _a(c.layout);
      u && (i.add(c.id), o.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = t.activePresetId, a = typeof s == "string" && (s === Rt || o.some((l) => l.id === s)) ? s : null;
  return { version: Ns, layout: r, activePresetId: a, presets: o };
}
function qv(n) {
  const e = {
    version: Ns,
    layout: n.layout ? fi(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: fi(t.layout) }))
  };
  return JSON.stringify(e);
}
function Gv(n) {
  var i, s;
  const e = (a) => encodeURIComponent(a || ""), t = e(((i = n.userId) == null ? void 0 : i.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), o = e(n.gridKey.trim());
  return `${Ug}:${t}:${r}:${o}`;
}
function Jv(n, e, t) {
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
  const { resolved: r, moveColumn: o, reorderColumn: i } = n, s = sr("sm"), a = A(null), l = He(() => new Set(r.lockedKeys), [r.lockedKeys]), c = He(() => new Set(r.frozenKeys), [r.frozenKeys]), u = r.visibleKeys.length, f = r.hiddenCount, h = He(() => Qg(r), [r]), d = He(() => {
    if (!e.trim()) return h;
    const $ = new Set(
      uy(r.ordered.map((T) => T.spec), e).map((T) => T.key)
    );
    return h.map((T) => ({ ...T, columns: T.columns.filter((B) => $.has(B.spec.key)) })).filter((T) => T.columns.length > 0);
  }, [h, r.ordered, e]), p = se((C, $) => {
    if (l.has(C)) return !1;
    const T = _r(r, C), B = T.indexOf(C), _ = B + $;
    return B >= 0 && _ >= 0 && _ < T.length;
  }, [l, r]), m = A(/* @__PURE__ */ new Map()), x = A(/* @__PURE__ */ new Map()), k = se((C) => m.current.get(C) ?? null, []), [v, S] = ae(null), N = se((C, $) => {
    if (i) {
      i(C, $);
      return;
    }
    const T = ey(r, C, $);
    T < 0 || S({ key: C, targetIndex: T, lastLayout: null, lastIndex: null });
  }, [i, r]);
  fe(() => {
    if (!v || v.lastLayout === r.layout) return;
    const $ = _r(r, v.key).indexOf(v.key);
    if ($ < 0) {
      S(null);
      return;
    }
    if (v.lastIndex !== null && $ === v.lastIndex) {
      S(null);
      return;
    }
    const T = ty(r, v.key, v.targetIndex);
    if (T === 0) {
      S(null);
      return;
    }
    S({ ...v, lastLayout: r.layout, lastIndex: $ }), o(v.key, T);
  }, [v, r, o]);
  const [M, b] = ae(null);
  fe(() => {
    if (!M) return;
    const C = x.current.get(M);
    if (!C) {
      b(null);
      return;
    }
    C.focus({ preventScroll: !0 }), b(null);
  }, [M, r.visibleKeys]);
  const O = He(() => d.flatMap(
    (C) => C.columns.map(($) => ({
      key: $.spec.key,
      zone: C.zone,
      draggable: !l.has($.spec.key)
    }))
  ), [d, l]), I = Jg({
    rows: O,
    rowElement: k,
    onReorder: N
  });
  return /* @__PURE__ */ z("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ z("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ g($u, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ g(
          "input",
          {
            ref: a,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (C) => t(C.target.value),
            placeholder: "Search columns, groups…",
            "aria-label": "Search columns",
            style: { ...s, paddingLeft: 32, paddingRight: 32 },
            className: `w-full pl-8 pr-8 ${Rr("sm")}`,
            "data-glide-column-search": !0
          }
        ),
        e && /* @__PURE__ */ g(
          Ya,
          {
            "aria-label": "Clear column search",
            title: "Clear search",
            onClick: () => {
              var C;
              t(""), (C = a.current) == null || C.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ g(Za, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ g(
          vt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: f === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ g(Jo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ g(
          vt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ g(fo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ g(
          vt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ g(fo, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset widths"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ g(
      "div",
      {
        className: "max-h-[min(46vh,440px)] overflow-y-auto rounded-[var(--ui-radius-input)] border border-[color:var(--ui-border)] divide-y divide-[color:var(--ui-border)]",
        "data-glide-column-list": !0,
        children: d.length === 0 ? /* @__PURE__ */ g("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : d.map((C) => /* @__PURE__ */ z(Et.Fragment, { children: [
          /* @__PURE__ */ g(
            "div",
            {
              "data-glide-zone": C.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: C.label
            }
          ),
          C.columns.map(($) => {
            const T = $.spec.key, B = $.spec.label, _ = $.visible, L = l.has(T), V = c.has(T), U = _ && u <= 1, Y = I.draggingKey === T;
            return /* @__PURE__ */ z(
              "div",
              {
                ref: (K) => {
                  K ? m.current.set(T, K) : m.current.delete(T);
                },
                "data-glide-order-row": T,
                "data-glide-column-row": T,
                "data-column-zone": C.zone,
                "data-column-visible": _ ? "true" : "false",
                "data-dragging": Y ? "true" : void 0,
                "data-drop-target": I.draggingKey && I.overKey === T ? "true" : void 0,
                style: I.rowStyle(T),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${Y ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : _ ? "" : "opacity-60"}`,
                children: [
                  L ? /* @__PURE__ */ g("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ g(
                    Yg,
                    {
                      ref: (K) => {
                        K ? x.current.set(T, K) : x.current.delete(T);
                      },
                      label: B,
                      ...I.gripProps(T),
                      onKeyDown: (K) => {
                        if (K.key !== "ArrowUp" && K.key !== "ArrowDown") return;
                        K.preventDefault(), K.stopPropagation();
                        const H = K.key === "ArrowUp" ? -1 : 1;
                        p(T, H) && (o(T, H), b(T));
                      }
                    }
                  ),
                  L ? /* @__PURE__ */ z("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ g("span", { className: "truncate", title: B, children: B }),
                    $.spec.group && /* @__PURE__ */ g("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: $.spec.group })
                  ] }) : /* @__PURE__ */ g(
                    Ga,
                    {
                      variant: "plain",
                      checked: _,
                      disabled: U,
                      onChange: (K) => n.toggleColumn(T, K),
                      label: /* @__PURE__ */ z("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ g("span", { className: `truncate ${_ ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: B, children: B }),
                        $.spec.group && /* @__PURE__ */ g("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: $.spec.group }),
                        !_ && /* @__PURE__ */ g("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  L ? /* @__PURE__ */ z("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ g(Lu, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : $.spec.identity && /* @__PURE__ */ g(
                    vt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: V,
                      disabled: !_,
                      onClick: () => n.setFrozen(T, !V),
                      "aria-label": V ? `Unfreeze ${B}` : `Freeze ${B}`,
                      title: V ? `Unfreeze ${B}` : `Freeze ${B}`,
                      children: V ? /* @__PURE__ */ g(zu, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ g(Pu, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              T
            );
          })
        ] }, C.zone))
      }
    )
  ] });
}
function Bc(n) {
  const e = iy(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === Rt && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = Rt);
  const o = r ? e.find((i) => i.id === r) ?? null : null;
  return o ? { presets: e, activeId: o.id, label: o.name } : { presets: e, activeId: null, label: "Custom" };
}
function fy(n, e, t) {
  const r = n.trim(), o = r.toLowerCase(), i = e.find((s) => s.builtin && s.name.trim().toLowerCase() === o);
  return i && i.id !== Rt ? `“${i.name}” is reserved for the built-in view.` : ay(r, e, { excludeId: t });
}
function hy({ open: n, onClose: e, model: t, theme: r }) {
  const o = tn(), i = r ?? (o == null ? void 0 : o.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = t, [f, h] = ae(""), [d, p] = ae(!1), m = A(null), x = A(0), k = He(
    () => Bc(t),
    [t.resolved, t.presets, t.activePresetId]
  ), v = a.hiddenCount, S = a.visibleKeys.length, N = He(
    () => k.presets.map((B) => ({
      id: B.id,
      name: B.name,
      builtin: !!B.builtin
    })),
    [k.presets]
  );
  fe(() => {
    n && (h(""), p(!1), m.current = null);
  }, [n]);
  const M = se((B) => {
    p(B), B || (m.current = null);
  }, []), b = se((B) => {
    t.applyPreset(B);
  }, [t]), O = se(() => {
    x.current += 1;
    const B = `draft-view-${Date.now().toString(36)}-${x.current}`;
    return m.current = B, B;
  }, []), I = se((B, _) => {
    const L = k.presets.find((Y) => Y.id === B);
    if (L && (L.builtin || L.id === Rt))
      return "Built-in views cannot be renamed.";
    const V = B === m.current && !L, U = fy(_, k.presets, V ? null : B);
    if (U) return U;
    V ? (m.current = null, t.savePreset(_.trim())) : t.renamePreset(B, _.trim());
  }, [k.presets, t]), C = se((B) => {
    const _ = k.presets.find((L) => L.id === B);
    !_ || _.builtin || B === Rt || t.deletePreset(B);
  }, [k.presets, t]), $ = /* @__PURE__ */ z(qi, { children: [
    /* @__PURE__ */ g(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": v,
        children: v > 0 ? `${v} hidden · ${S} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ g(Dn, { variant: "hero", onClick: e, children: "Done" })
  ] }), T = /* @__PURE__ */ z(
    vt,
    {
      variant: "subtle",
      size: "minimal",
      theme: i,
      "data-glide-current-view-trigger": !0,
      "data-glide-current-view": k.activeId ?? "custom",
      "aria-label": `Current view: ${k.label}`,
      title: "Column views",
      children: [
        /* @__PURE__ */ g("span", { className: "max-w-[220px] truncate", children: k.label }),
        /* @__PURE__ */ g(ar, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ g(
    ri,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ g(el, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: $,
      children: /* @__PURE__ */ z("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ g("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ g(
            vu,
            {
              open: d,
              onClose: M,
              items: N,
              activeId: k.activeId ?? "",
              onSelect: b,
              onRename: I,
              onDelete: C,
              onCreate: O,
              closeOnSelect: !0,
              theme: i,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: T
            }
          )
        ] }),
        /* @__PURE__ */ g(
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
function Wa() {
  const n = Ja(bu());
  return /* @__PURE__ */ g(cd.Separator, { className: n.separator });
}
function Uv({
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
  const u = tn(), f = pi(), h = f.menu.icon.glyph, d = o ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), p = d === "dark" ? "dark" : "light", [m, x] = ae(!1), [k, v] = ae(!1), S = A(null), { resolved: N, canResetWidths: M } = n, b = N.hiddenCount, O = He(
    () => Bc(n),
    [n.resolved, n.presets, n.activePresetId]
  ), I = O.presets, C = O.activeId, $ = b > 0 ? /* @__PURE__ */ g(
    "span",
    {
      "data-glide-hidden-count": !0,
      style: { fontSize: f.menu.group.fs },
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: b
    }
  ) : null, T = b > 0 ? `${l} — ${b} hidden` : l, B = se(() => {
    x(!1), v(!0);
  }, []), _ = se(() => {
    var U;
    const V = (U = S.current) == null ? void 0 : U.querySelector('button, [role="button"]');
    V == null || V.focus(), B();
  }, [B]), L = t ? /* @__PURE__ */ z(
    vt,
    {
      theme: p,
      variant: "subtle",
      title: T,
      "aria-label": T,
      icon: /* @__PURE__ */ g(Jo, { width: h, height: h, className: "shrink-0" }),
      collapse: b === 0,
      revealOnHover: b === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        $,
        /* @__PURE__ */ g(ar, { style: { width: h - 2, height: h - 2 }, className: "shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ z(
    vt,
    {
      theme: p,
      variant: "subtle",
      size: "minimal",
      title: T,
      "aria-label": T,
      icon: /* @__PURE__ */ g(Jo, { width: h, height: h, className: "shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        $,
        /* @__PURE__ */ g(ar, { style: { width: h - 2, height: h - 2 }, className: "shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ z("span", { ref: S, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ z(
      gi,
      {
        open: m,
        onOpenChange: x,
        width: "w-64",
        theme: d,
        align: i,
        trigger: L,
        children: [
          /* @__PURE__ */ g(
            to,
            {
              onClick: _,
              icon: /* @__PURE__ */ g(el, { width: h, height: h, className: "shrink-0" }),
              trailing: b > 0 ? /* @__PURE__ */ z("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                b,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ g(
            to,
            {
              onClick: () => {
                n.showAll(), x(!1);
              },
              disabled: b === 0 && N.layout.mode === "all",
              icon: /* @__PURE__ */ g(Jo, { width: h, height: h, className: "shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ g(
            to,
            {
              onClick: () => {
                n.resetOrder(), M && n.resetWidths(), x(!1);
              },
              icon: /* @__PURE__ */ g(fo, { width: h, height: h, className: "shrink-0" }),
              children: M ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ g(Wa, {}),
          /* @__PURE__ */ g(xu, { id: "glide-column-views", label: "Column views", width: "w-64", children: I.map((V) => {
            const U = C === V.id;
            return /* @__PURE__ */ g(
              to,
              {
                selected: U,
                onClick: () => {
                  n.applyPreset(V.id), x(!1);
                },
                trailing: U ? /* @__PURE__ */ g(yi, { width: h, height: h, className: "shrink-0" }) : void 0,
                children: V.name
              },
              V.id
            );
          }) }),
          e ? /* @__PURE__ */ z(xn, { children: [
            /* @__PURE__ */ g(Wa, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ g(
      hy,
      {
        open: k,
        onClose: () => v(!1),
        model: n,
        theme: p
      }
    )
  ] });
}
export {
  Rt as ALL_COLUMNS_PRESET_ID,
  Kr as ALL_COLUMNS_PRESET_NAME,
  vt as Button,
  Ov as CardSection,
  su as CheckMark,
  Ga as Checkbox,
  pv as Checklist,
  Cv as ChromeHeader,
  Mv as ContentRow,
  Qv as ContextMenu,
  ex as ContextMenuDivider,
  tx as ContextMenuItem,
  nx as ContextMenuSub,
  hs as DATE_TIME_SUPPORTED_OPERATORS,
  Od as DEFAULT_STAT_EXCLUDED_ROLES,
  Pc as DRAG_ACTIVATION_DISTANCE,
  rx as DROPDOWN_MAX_HEIGHT,
  hv as DatePicker,
  nv as DateTimeEntryField,
  lv as DialogProvider,
  Yg as DragGrip,
  to as DropdownItem,
  gi as DropdownMenu,
  xu as DropdownSubmenu,
  ox as DropdownThemeContext,
  ix as FLOATING_ENGINE_STORAGE_KEY,
  Pg as FONTS,
  gv as FloatingChrome,
  sx as FloatingEngineProvider,
  Fy as FloatingSurface,
  fv as FloatingToggle,
  Kg as FontMenu,
  Av as FormatToolbar,
  sv as FormulaBrowserDialog,
  iv as FormulaInput,
  vi as FormulaPreviewContent,
  ti as FormulaPreviewPopover,
  ax as GLIDE_ANNOTATION_FILL_GUARD,
  lx as GLIDE_ANNOTATION_KINDS,
  cx as GLIDE_ANNOTATION_LANE,
  ux as GLIDE_ANNOTATION_SEVERITIES,
  Ug as GLIDE_COLUMN_STORE_PREFIX,
  Ns as GLIDE_COLUMN_STORE_VERSION,
  dx as GLIDE_DEFAULT_FONT_SIZE,
  fx as GLIDE_DEFAULT_HEADER_HEIGHT,
  hx as GLIDE_DEFAULT_ROW_HEIGHT,
  px as GLIDE_FOCUS_QUIET_FILL,
  pw as GLIDE_KEYBOARD_MARGIN_PX,
  qy as GhostValueText,
  mx as GlideAnnotationIcon,
  gx as GlideAnnotationSummaryView,
  hy as GlideColumnManagerDialog,
  yx as GlidePeekOverlay,
  vx as GlideTableSection,
  Uv as GlideViewMenu,
  ei as IS_COARSE,
  iu as IS_TOUCH_CAPABLE,
  vu as ItemManagerDropdown,
  $y as KeyboardViewportPage,
  uv as LongPressMenuProvider,
  Qn as MORPH_EASE,
  Vt as MORPH_MS,
  xx as MORPH_OPACITY_MS,
  bx as MenuDensityProvider,
  pu as MenuHighlightContext,
  wx as MenuSearchContext,
  ri as Modal,
  qi as ModalFooter,
  Dn as ModalFooterButton,
  kx as MorphActionField,
  Sx as MorphSearchField,
  Mx as NO_SELECTION_IDS,
  Iv as NumberInput,
  By as NumericEntryField,
  Cx as OVERLAY_PROBE_SIZE,
  bw as PENDING_DRAFT_ROW_FLAG,
  ww as PENDING_DRAFT_ROW_KEY,
  Nx as PickerField,
  Ex as PopoutWindowContext,
  Rv as RICH_TEXT_STATE_IDLE,
  mv as RadioList,
  zg as RichTextEditor,
  Tx as RowDisclosureButton,
  Wg as SCRUB_PX_PER_STEP,
  Gc as SearchMenu,
  Sv as SectionHeader,
  kv as Seg,
  Rx as SelectionCheck,
  Ax as SelectionContext,
  Ix as SelectionFooter,
  jy as SelectionStatsBar,
  Nv as StructureControls,
  Ox as SubmenuContext,
  Fx as TAB_PILL,
  mh as TB_BTN,
  Ko as TB_BTN_ICON,
  gh as TB_DANGER,
  El as TB_DIVIDER,
  yh as TB_INPUT,
  wv as TB_NUM,
  xh as TB_PICKER,
  yv as TB_ROW_LABEL,
  vh as TB_SEG,
  vv as TB_TOGGLE,
  bv as TB_TOGGLE_OFF,
  xv as TB_TOGGLE_ON,
  uo as TOUCH_EDITABLE_FONT,
  cu as TabFace,
  Dx as ThemeProvider,
  $x as ThemeScope,
  Sg as Token,
  kg as TokenChipView,
  Ag as TokenCompounds,
  Ho as ToolButton,
  Zn as Tooltip,
  Dy as ViewportFrame,
  Lx as ZOOM_FROM,
  Wv as activeGlideColumnPresetId,
  lf as addClockMinutes,
  yl as applyCalendarOffset,
  _v as applyGlideColumnPreset,
  zx as buildEditCommitBatch,
  Px as buildSearchMenuRows,
  ry as builtInAllColumnsPreset,
  Bx as buttonCloudOf,
  Kx as canEditRecordItem,
  Cs as clampNumber,
  Cd as classifyNumericDraft,
  Wr as clientRectToLocal,
  Hx as clientRectsAreVisualRelative,
  vl as clockMinutes,
  _x as cloneOverlayClose,
  ct as coarsePx,
  Wx as commitEditOperation,
  jx as composeEditedMultiText,
  kw as composePendingDraftRows,
  Ld as computeSelectionStats,
  Wd as computeSelectionStatsChunked,
  Vx as countHidden,
  zd as countReducer,
  ov as createCatalogSuggestionProvider,
  Uy as createClockAdapter,
  Jy as createDateAdapter,
  Xy as createDurationAdapter,
  Yx as createEditSession,
  mw as createGlideOverlayBridge,
  au as createLocalPlatform,
  Py as createNumericAdapter,
  qx as createPendingDraftRows,
  xf as dateTimeFieldPreview,
  za as defaultGlideColumnLayout,
  _y as defaultSelectionStatReducers,
  jd as defaultSelectionStatView,
  Hv as deleteGlideColumnPreset,
  Gx as drawGlideAnnotationLane,
  Jx as editCellKey,
  Vv as emptyGlideColumnStore,
  Aa as enterTarget,
  Tv as escapeHtml,
  af as formatClockTime,
  ao as formatDateTimeOperator,
  Gy as formatDateValue,
  cf as formatDurationValue,
  Ux as formatGlideAnnotationCount,
  sl as formatNumericOperator,
  Xx as formatPickerValues,
  Or as formulaCatalogCategory,
  Yi as formulaCatalogGroups,
  kf as formulaDecorationSegments,
  wl as formulaFragmentAt,
  Zx as frameFromParts,
  Qx as getCoarseScale,
  Ja as getDropdownClasses,
  zn as getFloatingLayer,
  eb as getHardwareKeyboard,
  tb as getLastPointerType,
  qd as ghostCanReset,
  Yy as ghostOriginLabel,
  Yd as ghostPresentation,
  Gd as ghostResetLabel,
  Vd as ghostValue,
  Vy as ghostValueFromLayer,
  nb as glideAnnotationColor,
  rb as glideAnnotationLaneGeometry,
  ob as glideAnnotationSeverity,
  Sw as glideCellActionLabels,
  oy as glideColumnPresetList,
  ey as glideColumnReorderTargetIndex,
  Gv as glideColumnStoreKey,
  _r as glideColumnZoneKeys,
  xo as glideColumnZoneOfKey,
  Qg as glideColumnZones,
  ib as glideFocusQuietFill,
  Mw as glideHeaderChrome,
  gw as glideKeyboardBand,
  yw as glideKeyboardRevealDelta,
  ay as glidePresetNameError,
  ly as glidePresetWidths,
  sb as glideRowCap,
  Ly as glideRowTheme,
  ab as glideVerticalMetrics,
  jv as groupGlideColumns,
  lb as groupSelectionState,
  wo as hasNumericSnapshotToken,
  cb as hasPickerMatch,
  Rr as inputCls,
  wf as insertFormulaText,
  qg as isDragActivated,
  ub as isEditableElement,
  Cw as isGlideCellSelectable,
  db as isGlideFocusQuietRow,
  bn as isImeConfirm,
  oh as isInteractiveElement,
  Er as isLinkedBoundary,
  Nw as isPendingDraftRow,
  fb as isPhoneViewport,
  ji as isTouchLike,
  cl as iterateSelectionCells,
  hb as lastPickerSegment,
  ns as linkedParentOf,
  ru as localOverlayPoint,
  pb as localOverlayViewportBox,
  mb as matchSearchItem,
  Hd as maxReducer,
  Bd as meanReducer,
  nr as measureFloatingSpace,
  gb as measureKeyboardViewport,
  Ky as medianReducer,
  yb as menuAttributesOf,
  hi as menuThemeOf,
  Kd as minReducer,
  vb as mountGlideEditorLayer,
  Lv as moveGlideColumn,
  Ng as nearestChainEdge,
  La as nearestDragTarget,
  xb as nearestOverlayOrigin,
  ty as nextGlideColumnMove,
  bb as normalizeEditOperation,
  wb as normalizeGlideAnnotationCount,
  Es as normalizeGlideColumnSpecs,
  un as normalizeNumericExpression,
  Ew as normalizePendingDraftValidation,
  Lc as normalizeSpaces,
  Zc as observeFrame,
  kb as orderByCatalogue,
  Sb as overlayLocalPoint,
  Mb as overlayMorphEnabled,
  Cb as overlayOriginFromRect,
  Nb as overlaySpaceFromRect,
  Eb as overlayViewportPoint,
  rf as parseCalendarOffset,
  sf as parseClockInput,
  nf as parseDateInput,
  ps as parseDurationInput,
  Yv as parseGlideColumnStore,
  Tb as parseSearchTags,
  df as parseTypedMathInput,
  Tw as pendingDraftKeyOf,
  Rw as pendingDraftRowPalette,
  Rb as pickerCommittedKeys,
  Ab as pickerItemKey,
  Ib as pickerItemLabel,
  Ob as pickerSegments,
  Zy as planDateTimeEntry,
  yf as planDateTimeFieldEntry,
  ev as planDateTimeMath,
  tv as planDateTimeMathAcrossTargets,
  Qy as planDateTimePaste,
  Fb as planEditOperation,
  ll as planNumericEntry,
  zy as planNumericPaste,
  Db as playOverlayClose,
  $b as playOverlayOpen,
  Ra as preprocessTokenHtml,
  iy as presetListFor,
  xl as previewTypedMath,
  _d as rangeReducer,
  Lb as readFixedOrigin,
  Qc as readFrame,
  zb as readOverlayOrigin,
  Pb as readOverlaySpace,
  Jv as remapGlideSpan,
  Kv as renameGlideColumnPreset,
  ny as reorderGlideColumn,
  Pv as resetGlideColumnOrder,
  Bb as resolveCoarseTokens,
  Eg as resolveCompoundArrow,
  Sf as resolveFormulaBrowserAction,
  Aw as resolveGlideActionKey,
  Gt as resolveGlideColumns,
  Kb as resolveGlideFocusRow,
  Hb as resolvePickerSegment,
  _b as resolvePickerText,
  Wb as resolveRecordEdit,
  jb as revealElementInViewport,
  $v as revealGlideColumns,
  hu as revealRowInScroller,
  Vb as safeAreaInsets,
  Yb as sameSelection,
  xg as sanitizeRichText,
  Bv as saveGlideColumnPreset,
  vw as scrollPageToReveal,
  jg as scrubbedValue,
  kl as searchFormulaCatalog,
  uy as searchGlideColumns,
  qb as searchMenuContent,
  lu as segModeOf,
  Dd as selectionStatsRanges,
  qv as serializeGlideColumnStore,
  Gb as setCoarseScale,
  zv as setGlideColumnFrozen,
  Jb as setSelected,
  Zg as showAllGlideColumns,
  Fv as snapshotGlideColumnLayout,
  rv as splitFormulaEntry,
  _g as steppedValue,
  er as stripFormulaEntryPrefix,
  Ev as stripRichText,
  bg as stripTokenWrappers,
  Ks as substituteNumericSnapshotTokens,
  Pd as sumReducer,
  Ub as summarizeGlideAnnotations,
  Iw as summarizePendingDraftIssues,
  Dv as toggleGlideColumn,
  Xb as toggleSelected,
  yn as tokenChainAt,
  Tr as tokenChainAtBoundary,
  Mg as tokenIndexAt,
  vo as tokenKey,
  Cg as tokenLinkFlags,
  Tg as tokenSpaceMarkerRanges,
  Hy as uniqueCountReducer,
  Zb as unknownPickerValues,
  Qb as useAccordionItemIndent,
  ew as useCoarse,
  dn as useCoarseItemTap,
  cs as useCoarseScale,
  tw as useCoarseSize,
  At as useCoarseTokens,
  fr as useCurrentDocument,
  us as useCurrentWindow,
  av as useDialog,
  Yc as useDropdownPosition,
  bu as useDropdownTheme,
  bo as useFloatingEngineMode,
  uu as useFloatingLayer,
  as as useFloatingSurface,
  Ow as useGlideCellActionFocus,
  Wy as useGlideSelectionStats,
  nw as useHardwareKeyboard,
  sr as useInputSize,
  gu as useItemSize,
  mi as useKeyboardReveal,
  ja as useKeyboardViewport,
  tn as useKitTheme,
  ou as useLastPointerType,
  cv as useLongPressOptOut,
  rw as useMenuDensity,
  ow as useMenuGroupSize,
  iw as useMenuHeaderSize,
  sw as useMenuHighlight,
  aw as useMenuSearch,
  pi as useMenuTokens,
  qc as useOverlayMorph,
  lw as useOverlayOrigin,
  nu as useOverlaySpace,
  yu as usePopoutWindow,
  ls as usePortalTarget,
  cw as useRevealRowOnOpen,
  uw as useSelection,
  dw as useSelectionContext,
  ph as useSlidingPill,
  xi as useToolbarChrome,
  dv as useTouchMode,
  Jg as useVerticalDragReorder,
  hd as useViewportFrame,
  Gg as verticalDragTransforms,
  Ku as visibleViewportClientRect,
  fw as visualViewportBox,
  Fw as withGlideActionFocus,
  Dw as withGlideCellSelectable
};
