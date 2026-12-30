"use client";
import { a as es, c as Jr, u as wt, z as Ya, A as qa, B as $t, D as et, E as Po, F as kt, H as Fo, J as G, K as Cn, L as Gr, S as Va, N as Ja, O as Ga, Q as Ua, T as ti, U as tn, V as $r, W as Xa, X as Za, Y as Qa, Z as ts, _ as el, $ as Lo, a0 as ns, a1 as rs, a2 as wo, a3 as tl, I as nl, a4 as rl, a5 as ol, a6 as il, a7 as sl, a8 as al, a9 as ll, aa as cl, ab as ul, ac as is, ad as Ur, ae as _n, af as rt, ag as dl, ah as fl, ai as hl } from "./chunks/RowDisclosure-BDM0-f5H.js";
import { C as yg, j as vg, h as xg, aj as bg, ak as wg, al as kg, l as Sg, m as Cg, G as Ng, n as Mg, o as Eg, p as Tg, f as Ag, e as Rg, am as Ig, an as Og, b as Dg, M as zg, ao as $g, P as Pg, ap as Fg, R as Lg, aq as Bg, ar as Kg, as as jg, at as Wg, au as _g, av as Hg, aw as Yg, ax as qg, ay as Vg, az as Jg, aA as Gg, aB as Ug, aC as Xg, aD as Zg, aE as Qg, aF as ey, aG as ty, q as ny, d as ry, aH as oy, t as iy, aI as sy, aJ as ay, aK as ly, aL as cy, k as uy, v as dy, w as fy, x as hy, g as py, aM as my, aN as gy, i as yy, aO as vy, aP as xy, aQ as by, aR as wy, aS as ky, aT as Sy, y as Cy, aU as Ny, aV as My, aW as Ey, aX as Ty, aY as Ay, aZ as Ry, a_ as Iy, a$ as Oy, b0 as Dy, b1 as zy, r as $y, b2 as Py, b3 as Fy, b4 as Ly, b5 as By, b6 as Ky, b7 as jy, b8 as Wy, b9 as _y, s as Hy, ba as Yy, bb as qy, bc as Vy, bd as Jy, be as Gy, bf as Uy, bg as Xy, bh as Zy, bi as Qy, bj as ev, bk as tv, bl as nv, bm as rv } from "./chunks/RowDisclosure-BDM0-f5H.js";
import { jsxs as z, jsx as m, Fragment as qt } from "react/jsx-runtime";
import qe, { useState as oe, useRef as O, useEffect as le, useId as sn, useMemo as Ie, useLayoutEffect as dt, useCallback as ae, useImperativeHandle as ss, useContext as pl, createContext as ml } from "react";
import * as Ut from "@radix-ui/react-dialog";
import { Check as Xr, Copy as as, RotateCcw as Xn, BookOpen as gl, X as ls, CornerDownLeft as ni, ChevronLeft as yl, ChevronRight as cs, ArrowUp as vl, ArrowDown as xl, CopyPlus as bl, Trash2 as wl, ChevronDown as an, Underline as kl, Strikethrough as Sl, RemoveFormatting as Cl, Link as Nl, ChevronUp as Ml, GripVertical as El, Search as Tl, Eye as Rr, Lock as Al, PinOff as Rl, Pin as Il, Columns3 as us } from "lucide-react";
import { createPortal as Zr } from "react-dom";
import { useFloating as Ol, autoUpdate as Dl, offset as zl, flip as $l, shift as Pl } from "@floating-ui/react-dom";
import { mergeAttributes as Fl, ReactNodeViewRenderer as Ll, NodeViewWrapper as Bl, useEditor as Kl, EditorContent as jl } from "@tiptap/react";
import { PluginKey as St, Plugin as At, Selection as Nn, TextSelection as Qe, NodeSelection as st, AllSelection as Wl } from "@tiptap/pm/state";
import { DecorationSet as Hn, Decoration as ds } from "@tiptap/pm/view";
import _l from "@tiptap/starter-kit";
import Hl from "@tiptap/extension-placeholder";
import { TextStyle as Yl, FontFamily as ql, FontSize as Vl } from "@tiptap/extension-text-style";
import Jl from "@tiptap/extension-color";
import Gl from "@tiptap/extension-link";
import Ul from "@tiptap/extension-underline";
import Xl from "@tiptap/suggestion";
import { Mention as Zl } from "@tiptap/extension-mention";
import { createRoot as Ql } from "react-dom/client";
import { P as iv, m as sv, o as av, j as lv, q as cv, s as uv, t as dv, p as fv, u as hv, k as pv } from "./chunks/roles-D7gkMzdR.js";
import * as ec from "@radix-ui/react-dropdown-menu";
const tc = 0.88;
function ri(n) {
  const e = n.replace("#", ""), t = e.length === 3 ? e.split("").map((r) => r + r).join("") : e;
  return /^[0-9a-f]{6}$/i.test(t) ? [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)] : null;
}
function nc(n, e, t) {
  const r = ri(n), o = ri(e);
  if (!r || !o) return e;
  const i = (s) => Math.round(r[s] * t + o[s] * (1 - t));
  return `#${[0, 1, 2].map((s) => i(s).toString(16).padStart(2, "0")).join("")}`;
}
function em(n) {
  const e = typeof (n == null ? void 0 : n.background) == "string" ? n.background.trim() : "", t = typeof (n == null ? void 0 : n.color) == "string" ? n.color.trim() : "", r = e || "#ffffff", o = t || "#000000";
  return {
    bgCell: r,
    bgCellMedium: nc(r, o, tc),
    textDark: o
  };
}
const rc = /^[0-9\s.()+\-*/×÷−]*$/, fs = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/, oc = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)[eE][+-]?\d+$/;
function Tt(n) {
  return String(n ?? "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
}
function hs(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n === "-" ? "−" : "+";
}
function ir(n) {
  return /\b(?:CELL|ME)\b/i.test(String(n ?? ""));
}
function ic(n) {
  const t = String(n === 0 ? 0 : n);
  if (!/[eE]/.test(t)) return t;
  const r = t.startsWith("-"), o = r ? t.slice(1) : t, [i, s] = o.toLowerCase().split("e"), a = Number(s), [l, c = ""] = i.split("."), u = `${l}${c}`, d = l.length + a;
  let h;
  return d <= 0 ? h = `0.${"0".repeat(-d)}${u}` : d >= u.length ? h = `${u}${"0".repeat(d - u.length)}` : h = `${u.slice(0, d)}.${u.slice(d)}`, r ? `-${h}` : h;
}
function oi(n, e) {
  const t = String(n ?? "");
  if (!ir(t)) return { ok: !0, expression: t };
  if (typeof e != "number" || !Number.isFinite(e))
    return {
      ok: !1,
      error: { code: "missing-snapshot", message: "No current value is available for this cell." }
    };
  const r = ic(e);
  return { ok: !0, expression: t.replace(/\b(?:CELL|ME)\b/gi, `(${r})`) };
}
function gr(n) {
  const e = n.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e) || !rc.test(e) ? !1 : /\d/.test(e) || ir(n);
}
function sc(n) {
  return fs.test(Tt(n).trim());
}
function ac(n) {
  return ir(n) || /[+\-*/()]/.test(n);
}
function ii(n) {
  const e = n[0];
  if (!e) return null;
  const t = e === "×" ? "*" : e === "÷" ? "/" : e === "−" ? "-" : e === "+" || e === "-" || e === "*" || e === "/" ? e : null;
  return t ? { operator: t, rest: n.slice(1).trim() } : null;
}
function si(n, e, t) {
  const r = Tt(e).trim();
  return {
    kind: "arithmetic",
    raw: n,
    expression: r,
    usesSnapshot: ir(r),
    ...t ? { explicit: !0 } : {}
  };
}
function ai(n, e, t, r) {
  const o = Tt(t).trim();
  return {
    kind: "adjustment",
    raw: n,
    operator: e,
    operand: o,
    usesSnapshot: ir(o),
    ...r ? { explicit: !0 } : {}
  };
}
function lc(n) {
  if (oc.test(Tt(n))) return !1;
  const e = n.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e);
}
function cc(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { kind: "empty", raw: t };
  if (e.explicit === "formula")
    return { kind: "formula", raw: t, expression: t.replace(/^=\s*/, "").trim(), explicit: !0 };
  if (e.explicit === void 0 && t.startsWith("="))
    return { kind: "formula", raw: t, expression: t.replace(/^=\s*/, "").trim() };
  if (e.explicit === "adjustment") {
    const o = ii(t);
    return o ? !o.rest || gr(o.rest) ? ai(t, o.operator, o.rest, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 } : { kind: "formula", raw: t, expression: t, explicit: !0 };
  }
  if (e.explicit === "arithmetic")
    return gr(t) ? si(t, t, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 };
  const r = ii(t);
  if (r && r.operator !== "-")
    return e.directOperator === "literal" ? { kind: "literal", raw: t, text: t } : !r.rest || gr(r.rest) ? ai(t, r.operator, r.rest, !1) : { kind: "formula", raw: t, expression: Tt(t) };
  if (gr(t)) {
    const o = Tt(t).trim();
    return sc(o) ? { kind: "literal", raw: t, text: o } : ac(o) ? si(t, o, !1) : { kind: "literal", raw: t, text: t };
  }
  return lc(t) ? { kind: "formula", raw: t, expression: t } : { kind: "literal", raw: t, text: t };
}
function uc(n) {
  const e = Tt(String(n ?? "")).trim();
  if (!e) return { ok: !1, code: "invalid-expression", message: "Enter a number." };
  if (!fs.test(e))
    return { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
}
function ps(n) {
  if (!Number.isFinite(n)) return String(n);
  const e = Math.round(n * 1e8) / 1e8;
  return String(Object.is(e, -0) ? 0 : e);
}
const dc = /* @__PURE__ */ new Set([
  "invalid-expression",
  "incomplete-expression",
  "division-by-zero",
  "non-finite",
  "missing-snapshot",
  "out-of-range",
  "host-rejected"
]);
function jn(n, e) {
  var o;
  const t = n.code && dc.has(n.code) ? n.code : "host-rejected", r = ((o = n.message) == null ? void 0 : o.trim()) || e;
  return { code: t, message: r };
}
function lo(n) {
  return n === 0 ? 0 : n;
}
function li(n, e) {
  return n.serialize ? n.serialize(e) : ps(e);
}
function ci(n) {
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
function fc(n) {
  return n === "*" ? "Type a number to multiply by." : n === "/" ? "Type a number to divide by." : n === "-" ? "Type an amount to subtract." : "Type an amount to add.";
}
function hc(n, e, t) {
  const r = e === "+" ? n + t : e === "-" ? n - t : e === "*" ? n * t : n / t;
  return Number.isFinite(r) ? r : null;
}
function pc(n, e, t, r) {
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
    const y = n.parseLiteral ? n.parseLiteral(e.raw) : uc(e.raw);
    if (!y.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: jn(y, "Enter a valid number.")
        }
      };
    if (!Number.isFinite(y.value))
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: { code: "non-finite", message: "Enter a finite number." }
        }
      };
    const b = lo(y.value);
    return {
      draft: e,
      target: {
        ...o,
        status: "valid",
        value: b,
        text: e.raw,
        display: n.format(b)
      }
    };
  }
  if (e.kind === "arithmetic") {
    const y = Tt(e.expression).trim(), b = oi(y, t.snapshot);
    if (!b.ok)
      return {
        draft: e,
        target: { ...o, status: "invalid", error: b.error, usesSnapshot: e.usesSnapshot }
      };
    const S = ci(b.expression);
    if (S)
      return {
        draft: e,
        target: {
          ...o,
          status: S.status,
          error: S.error,
          usesSnapshot: e.usesSnapshot
        }
      };
    const w = n.evaluate(b.expression);
    if (!w.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: jn(w, "Enter a valid calculation."),
          usesSnapshot: e.usesSnapshot
        }
      };
    let C = w.value;
    if (!Number.isFinite(C))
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
      const $ = n.constrain(C, { kind: "arithmetic", targetKey: t.key });
      if (!$.ok)
        return {
          draft: e,
          target: {
            ...o,
            status: "invalid",
            error: jn($, "Enter a valid result."),
            usesSnapshot: e.usesSnapshot
          }
        };
      if (C = $.value, !Number.isFinite(C))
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
    C = lo(C);
    const R = n.format(C), k = {
      left: y,
      right: "",
      result: R,
      text: `${y} → ${R}`
    }, N = typeof t.snapshot == "number" && Number.isFinite(t.snapshot), D = e.usesSnapshot && N ? `This cell = ${n.format(t.snapshot)}` : void 0;
    return {
      draft: e,
      target: {
        ...o,
        status: "valid",
        computed: !0,
        value: C,
        text: li(n, C),
        display: R,
        equation: k,
        ...D ? { detail: D } : {},
        usesSnapshot: e.usesSnapshot
      }
    };
  }
  const i = e.operator, s = Tt(e.operand).trim();
  if (!s)
    return {
      draft: e,
      target: {
        ...o,
        status: "incomplete",
        operator: i,
        error: { code: "incomplete-expression", message: fc(i) },
        usesSnapshot: e.usesSnapshot
      }
    };
  const a = oi(s, t.snapshot);
  if (!a.ok)
    return {
      draft: e,
      target: { ...o, status: "invalid", operator: i, error: a.error, usesSnapshot: e.usesSnapshot }
    };
  const l = ci(a.expression);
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
        error: jn(u, "Enter a valid adjustment."),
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
  const d = hc(t.snapshot, i, u.value);
  if (d === null)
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
  let h = d;
  if (n.constrain) {
    const y = n.constrain(h, {
      kind: "adjustment",
      operator: i,
      targetKey: t.key
    });
    if (!y.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          operator: i,
          error: jn(y, "Enter a valid result."),
          usesSnapshot: e.usesSnapshot
        }
      };
    if (h = y.value, !Number.isFinite(h))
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
  h = lo(h);
  const f = n.format(h), p = t.baseLabel ?? n.format(t.snapshot), g = `${hs(i)} ${s}`, v = {
    left: p,
    operator: i,
    right: g,
    result: f,
    text: `${p} ${g} → ${f}`
  }, x = e.usesSnapshot ? `This cell = ${n.format(t.snapshot)}` : void 0;
  return {
    draft: e,
    target: {
      ...o,
      status: "valid",
      computed: !0,
      value: h,
      text: li(n, h),
      display: f,
      equation: v,
      ...x ? { detail: x } : {},
      operator: i,
      usesSnapshot: e.usesSnapshot
    }
  };
}
function co(n, e, t) {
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
function ms(n, e, t, r = {}) {
  const o = String(e ?? "").trim(), i = r.directOperator ?? n.directOperator ?? "adjustment", s = cc(o, { ...r, directOperator: i });
  if (s.kind === "empty") return co(s, o, "empty");
  if (s.kind === "formula") {
    const y = co(s, o, "formula");
    return y.targets = t.map((b) => ({
      key: b.key,
      snapshot: b.snapshot,
      raw: o,
      kind: "formula",
      status: "formula",
      computed: !1
    })), y;
  }
  if (t.length === 0) return co(s, o, "empty");
  const l = t.map((y) => pc(n, s, y, s.raw)).map((y) => y.target), c = l.find((y) => y.status === "invalid"), u = l.find((y) => y.status === "incomplete"), d = l.every((y) => y.status === "valid"), h = l[0], f = c ? "invalid" : u ? "incomplete" : d ? "valid" : "empty", p = {}, g = {};
  if (d)
    for (const y of l)
      y.value === void 0 || y.text === void 0 || (p[y.key] = y.value, g[y.key] = y.text);
  const v = c ?? u;
  return {
    ok: d,
    status: f,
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
    ...v != null && v.error ? { error: v.error } : {}
  };
}
function tm(n, e, t = {}) {
  const r = t.allowClear ?? !0;
  let o = 0, i;
  const s = [], a = {}, l = {};
  for (const u of e) {
    const d = String(u.raw ?? "").trim();
    if (!d) {
      if (r)
        s.push({ key: u.key, raw: d, blank: !0, status: "empty", text: "" }), l[u.key] = "";
      else {
        const g = {
          code: "incomplete-expression",
          message: "Enter a number — use 0 for zero."
        };
        o++, i || (i = g), s.push({ key: u.key, raw: d, blank: !0, status: "invalid", error: g });
      }
      continue;
    }
    const h = ms(
      n,
      d,
      [{ key: u.key, snapshot: u.snapshot, ...u.baseLabel !== void 0 ? { baseLabel: u.baseLabel } : {} }],
      t
    ), f = h.targets[0];
    if (!h.ok || !f || f.status !== "valid") {
      const g = h.error ?? (f == null ? void 0 : f.error) ?? (h.status === "formula" ? { code: "invalid-expression", message: "Formulas are not available in a plain numeric grid." } : { code: "invalid-expression", message: (f == null ? void 0 : f.status) === "incomplete" ? "Finish the calculation." : "Enter a valid number." });
      o++, i || (i = g), s.push({
        key: u.key,
        raw: d,
        blank: !1,
        status: h.status === "formula" ? "formula" : h.status === "incomplete" ? "incomplete" : "invalid",
        error: g,
        ...f != null && f.operator ? { operator: f.operator } : {}
      });
      continue;
    }
    const p = {
      key: u.key,
      raw: d,
      blank: !1,
      status: "valid",
      ...f.value !== void 0 ? { value: f.value } : {},
      ...f.text !== void 0 ? { text: f.text } : {},
      ...f.display !== void 0 ? { display: f.display } : {},
      ...f.equation ? { equation: f.equation } : {}
    };
    s.push(p), f.value !== void 0 && (a[u.key] = f.value), f.text !== void 0 && (l[u.key] = f.text);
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
function nm(n = {}) {
  const e = {
    evaluate: n.evaluate ?? ((t) => {
      const r = Number(Tt(t));
      return Number.isFinite(r) ? { ok: !0, value: r } : { ok: !1, code: "invalid-expression", message: "Enter a valid calculation." };
    }),
    format: n.format ?? ps
  };
  return n.parseLiteral && (e.parseLiteral = n.parseLiteral), n.constrain && (e.constrain = n.constrain), n.directOperator && (e.directOperator = n.directOperator), n.serialize && (e.serialize = n.serialize), e;
}
function Qr({ preview: n, errorId: e, errorIsResult: t, placement: r }) {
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
function Pr({ open: n, anchorRef: e, preview: t, errorId: r, errorIsResult: o }) {
  const [i, s] = oe(null), a = O(null), l = es(), u = Jr() ?? (l == null ? void 0 : l.body) ?? null, d = wt();
  le(() => {
    n || s(null);
  }, [n]), Ya({
    anchorRef: e,
    panelRef: a,
    open: n,
    maxHeight: 220,
    gap: 10,
    onPosition: s
  });
  const h = qa({
    visible: n,
    anchor: () => {
      var f;
      return ((f = e.current) == null ? void 0 : f.getBoundingClientRect()) ?? null;
    },
    ref: a,
    cloneOnUnmount: !1
  });
  return !n || !t || !u ? null : Zr(
    /* @__PURE__ */ m(
      "div",
      {
        ref: h,
        "data-mode": t.error ? d == null ? void 0 : d.mode : "dark",
        "data-accent": t.error ? d == null ? void 0 : d.accent : "zinc",
        "data-surface": t.error ? d == null ? void 0 : d.surface : void 0,
        "data-context": d == null ? void 0 : d.context,
        style: {
          position: "fixed",
          top: (i == null ? void 0 : i.top) ?? 0,
          left: Math.max(8, (i == null ? void 0 : i.left) ?? 8),
          width: "max-content",
          maxWidth: "min(320px, calc(100vw - 16px))",
          maxHeight: (i == null ? void 0 : i.maxH) ?? 220,
          zIndex: 10001,
          pointerEvents: "auto",
          visibility: i != null && i.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore overflow-y-auto scrollbar-custom rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] shadow-2xl",
        "data-formula-popover": !0,
        onPointerDown: (f) => f.stopPropagation(),
        onMouseDown: (f) => {
          f.preventDefault(), f.stopPropagation();
        },
        onClick: (f) => f.stopPropagation(),
        children: /* @__PURE__ */ m(Qr, { preview: t, errorId: r, errorIsResult: o, placement: "popover" })
      }
    ),
    u
  );
}
function mc(n, e, t, r, o, i) {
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
    const u = ((c = n.error) == null ? void 0 : c.message) ?? "Finish the calculation.", d = (s == null ? void 0 : s.operator) ?? n.operator;
    return d ? {
      preview: {
        result: `${o ?? (typeof r == "number" && Number.isFinite(r) ? e.format(r) : "")} ${hs(d)} …`,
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
function rm({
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
  selectAllOnOpen: d = !1,
  readOnly: h = !1,
  disabled: f = !1,
  ariaLabel: p = "Numeric value",
  placeholder: g,
  bare: v = !1,
  className: x,
  inputClassName: y,
  inputStyle: b,
  previewPlacement: S = "popover",
  showLiteralPreview: w = !1,
  literalEnterMovement: C = "next-row",
  blockInvalidComputed: R = !0,
  commitOnBlur: k = !1,
  testId: N
}) {
  const D = O(null), $ = O(!1), j = sn(), H = i == null ? void 0 : i.explicit, I = i == null ? void 0 : i.directOperator, B = Ie(
    () => ms(
      t,
      n,
      [{
        key: "field",
        snapshot: r ?? null,
        ...o !== void 0 ? { baseLabel: o } : {}
      }],
      {
        ...H !== void 0 ? { explicit: H } : {},
        ...I !== void 0 ? { directOperator: I } : {}
      }
    ),
    [t, n, r, o, H, I]
  ), { preview: K, error: U } = mc(
    B,
    t,
    n,
    r,
    o,
    w
  ), P = !!K && !f && !h, Q = !!(K != null && K.error) && K.error === K.result, se = B.kind === "arithmetic" || B.kind === "adjustment", W = R && se && (B.status === "invalid" || B.status === "incomplete");
  dt(() => {
    if (!u || f || h) return;
    const F = D.current;
    F && (F.focus(), d ? F.select() : F.setSelectionRange(F.value.length, F.value.length));
  }, []);
  const X = (F) => {
    if (f || h || W || $.current) return;
    $.current = !0;
    const q = B.targets[0];
    s == null || s({
      draft: n,
      kind: B.kind,
      status: B.status,
      ...(q == null ? void 0 : q.value) !== void 0 ? { value: q.value } : {},
      ...(q == null ? void 0 : q.text) !== void 0 ? { text: q.text } : {},
      computed: !!(q != null && q.computed),
      movement: F
    });
  }, Me = (F) => {
    if (!(f || h) && (l == null ? void 0 : l(F)) !== !0) {
      if (F.key === "Escape") {
        F.preventDefault(), F.stopPropagation(), $.current = !0, a == null || a();
        return;
      }
      if (F.key === "Enter" && !F.shiftKey) {
        if (F.preventDefault(), F.stopPropagation(), $t(F) || W) return;
        const q = B.kind === "literal" || B.kind === "formula" || B.kind === "empty" ? C : "stay";
        X(q);
        return;
      }
      if (F.key === "Tab") {
        if (F.preventDefault(), F.stopPropagation(), W) return;
        X(F.shiftKey ? "prev-col" : "next-col");
      }
    }
  }, Ye = v ? `w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${y ?? ""}` : `w-full min-w-0 tabular-nums ui-input disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default ${et ? "ui-touch-editable" : ""} ${y ?? ""}`, ve = v ? {
    display: "block",
    height: "100%",
    minHeight: 16,
    resize: "none",
    whiteSpace: "pre",
    overflow: "hidden",
    fontSize: "inherit",
    lineHeight: "16px",
    fontFamily: "inherit",
    color: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    caretColor: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    background: "transparent",
    ...b
  } : {
    fontVariantNumeric: "tabular-nums",
    resize: "none",
    overflow: "hidden",
    whiteSpace: "pre",
    ...f ? { opacity: 0.55, cursor: "not-allowed" } : {},
    ...h && !f ? { cursor: "default" } : {},
    ...b
  }, ee = /* @__PURE__ */ m(
    "textarea",
    {
      ref: D,
      rows: 1,
      wrap: "off",
      "data-numeric-entry": "",
      "data-numeric-kind": B.kind,
      "data-numeric-status": B.status,
      "data-testid": N,
      value: n,
      readOnly: h,
      disabled: f,
      autoFocus: u && !f && !h,
      autoComplete: "off",
      autoCorrect: "off",
      spellCheck: !1,
      inputMode: "decimal",
      "aria-label": p,
      "aria-invalid": P && U ? !0 : void 0,
      "aria-describedby": P && (K != null && K.error) ? j : void 0,
      placeholder: g,
      className: Ye,
      style: ve,
      onChange: (F) => {
        $.current = !1, e(F.target.value);
      },
      onKeyDown: Me,
      onBlur: () => {
        c == null || c(), k && !W && X("stay");
      }
    }
  );
  return v ? /* @__PURE__ */ z(qt, { children: [
    ee,
    S === "popover" && P && K && /* @__PURE__ */ m(
      Pr,
      {
        open: !0,
        anchorRef: D,
        preview: K,
        errorId: j,
        errorIsResult: Q
      }
    )
  ] }) : /* @__PURE__ */ z("div", { className: `flex min-w-0 flex-col gap-1 ${x ?? ""}`, children: [
    ee,
    S === "below" && P && K && /* @__PURE__ */ m(
      Qr,
      {
        preview: K,
        errorId: j,
        errorIsResult: Q,
        placement: "below"
      }
    ),
    S === "popover" && P && K && /* @__PURE__ */ m(
      Pr,
      {
        open: !0,
        anchorRef: D,
        preview: K,
        errorId: j,
        errorIsResult: Q
      }
    )
  ] });
}
const gc = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function yc(n) {
  return !!n && typeof n == "object" && typeof n.has == "function";
}
function yr(n, e) {
  const t = [];
  if (!yc(n)) {
    if (Array.isArray(n))
      for (const r of n)
        Number.isInteger(r) && r >= 0 && r < e && t.push(r);
    return t;
  }
  for (const r of n)
    Number.isInteger(r) && r >= 0 && r < e && t.push(r);
  return t;
}
function vr(n, e, t, r) {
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
function vc(n, e, t) {
  if (!n || e <= 0 || t <= 0) return [];
  const r = [];
  if ("ranges" in n) {
    for (const i of n.ranges ?? []) r.push(i);
    r.push(...vr(yr(n.rows, e), "rows", e, t)), r.push(...vr(yr(n.columns, t), "columns", e, t));
  } else {
    const i = n, s = i.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...vr(yr(i.rows, e), "rows", e, t)), r.push(...vr(yr(i.columns, t), "columns", e, t));
  }
  const o = [];
  for (const i of r) {
    const s = Math.max(0, Math.trunc(i.x)), a = Math.max(0, Math.trunc(i.y)), l = Math.min(t, Math.trunc(i.x) + Math.trunc(i.width)) - s, c = Math.min(e, Math.trunc(i.y) + Math.trunc(i.height)) - a;
    l > 0 && c > 0 && o.push({ x: s, y: a, width: l, height: c });
  }
  return o;
}
function* gs(n, e) {
  const t = e.rowKeys.length, r = e.columns.length, o = vc(n, t, r);
  if (o.length === 0) return;
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  for (const a of e.merged ?? []) {
    const l = Math.max(0, Math.trunc(a.x)), c = Math.max(0, Math.trunc(a.y)), u = Math.trunc(a.width), d = Math.trunc(a.height);
    if (u <= 0 || d <= 0 || l >= r || c >= t) continue;
    const h = c * r + l;
    for (let f = c; f < Math.min(t, c + d); f++)
      for (let p = l; p < Math.min(r, l + u); p++) {
        if (f === c && p === l) continue;
        const g = f * r + p;
        s.has(g) || s.set(g, h);
      }
  }
  for (const a of o) {
    const l = Math.min(t, a.y + a.height), c = Math.min(r, a.x + a.width);
    for (let u = a.y; u < l; u++)
      for (let d = a.x; d < c; d++) {
        const h = u * r + d;
        i.has(h) || (i.add(h), yield { rowIndex: u, colIndex: d, mergedCovered: s.has(h) });
      }
  }
}
function xc(n, e) {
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
function ys(n, e) {
  const { bounds: t, revision: r, readCell: o, reducers: i } = n, s = t.hiddenRows instanceof Set ? t.hiddenRows : new Set(t.hiddenRows ?? []), a = new Set(e.excludedRoles ?? gc), l = i.map((v) => v.init()), c = new Array(i.length).fill(0), u = new Array(i.length).fill(0);
  let d = 0, h = 0, f = 0, p = 0, g = null;
  return {
    addCell(v) {
      d++;
      const x = t.columns[v.colIndex];
      if (s.has(v.rowIndex) || !t.includeHiddenColumns && (x == null ? void 0 : x.hidden) === !0 || v.mergedCovered)
        return h++, { ok: !0 };
      const b = {
        rowKey: t.rowKeys[v.rowIndex],
        colKey: x.key,
        rowIndex: v.rowIndex,
        colIndex: v.colIndex
      };
      let S;
      try {
        S = o(b);
      } catch (C) {
        return g = C instanceof Error ? C.message : String(C), { ok: !1, error: g };
      }
      const w = xc(S, b);
      if (!w || w.role !== void 0 && a.has(w.role))
        return h++, { ok: !0 };
      f++, w.error !== void 0 && p++;
      for (let C = 0; C < i.length; C++) {
        const R = i[C];
        let k = !1;
        try {
          k = R.accepts(w);
        } catch {
          k = !1;
        }
        if (!k) {
          u[C]++;
          continue;
        }
        c[C]++;
        try {
          l[C] = R.add(l[C], w);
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
          selectedCells: d,
          eligibleCells: 0,
          skippedCells: 0,
          errorCells: 0,
          stats: [],
          error: g
        };
      const v = i.map((x, y) => {
        const b = x.id;
        try {
          const S = x.finish(l[y]), w = c[y], C = S.status ?? (S.value === null ? w === 0 ? "empty" : "error" : "ok");
          return {
            id: b,
            value: S.value,
            ...S.unit !== void 0 ? { unit: S.unit } : {},
            contributing: w,
            skipped: u[y],
            status: C,
            ...S.error !== void 0 ? { error: S.error } : {}
          };
        } catch (S) {
          return {
            id: b,
            value: null,
            contributing: c[y],
            skipped: u[y],
            status: "error",
            error: S instanceof Error ? S.message : String(S)
          };
        }
      });
      return {
        revision: r,
        status: f === 0 ? "empty" : "ready",
        selectedCells: d,
        eligibleCells: f,
        skippedCells: h,
        errorCells: p,
        stats: v
      };
    }
  };
}
function bc(n, e = {}) {
  var a, l;
  const { selection: t, bounds: r } = n, o = Math.max(1, Math.trunc(e.checkEvery ?? 512)), i = ys(n, e);
  let s = 0;
  for (const c of gs(t, r)) {
    if (s++, s % o === 0 && ((a = e.shouldCancel) != null && a.call(e))) return i.cancelled();
    if (!i.addCell(c).ok) return i.result();
    if (s % o === 0 && ((l = e.shouldCancel) != null && l.call(e))) return i.cancelled();
  }
  return i.result();
}
function sr(n, e) {
  return n.error !== void 0 || n.blank === !0 || typeof n.value != "number" || !Number.isFinite(n.value) || e.kind !== void 0 && n.kind !== e.kind || e.unit !== void 0 && n.unit !== e.unit ? !1 : e.accepts ? e.accepts(n) : !0;
}
function vs() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function xs(n, e) {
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
function wc(n = {}) {
  const e = n.accepts ?? ((t) => t.error === void 0 && t.blank !== !0 && t.value !== null && t.value !== void 0);
  return {
    id: n.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (t) => t + 1,
    finish: (t) => ({ value: t, status: t === 0 ? "empty" : "ok" })
  };
}
function kc(n = {}) {
  return {
    id: n.id ?? "sum",
    accepts: (e) => sr(e, n),
    init: vs,
    add: xs,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function Sc(n = {}) {
  return {
    id: n.id ?? "mean",
    accepts: (e) => sr(e, n),
    init: vs,
    add: xs,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function bs(n, e) {
  return {
    id: e.id ?? n,
    accepts: (t) => sr(t, e),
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
function Cc(n = {}) {
  return bs("min", n);
}
function Nc(n = {}) {
  return bs("max", n);
}
function Mc(n = {}) {
  return {
    id: n.id ?? "range",
    accepts: (e) => sr(e, n),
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
function om(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxValues ?? 1e5));
  return {
    id: n.id ?? "median",
    accepts: (t) => sr(t, n),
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
function ui(n) {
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
function im(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxDistinct ?? 5e4)), t = n.accepts ?? ((o) => o.error === void 0 && o.blank !== !0 && o.value !== null && o.value !== void 0), r = n.keyOf ?? ((o) => ui(o.value));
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
      const a = typeof s == "string" ? s : ui(s);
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
function sm(n = {}) {
  const e = [], t = (r, o) => r ?? o;
  return t(n.count, !0) && e.push(wc()), t(n.sum, !0) && e.push(kc()), t(n.mean, !0) && e.push(Sc()), t(n.min, !0) && e.push(Cc()), t(n.max, !0) && e.push(Nc()), t(n.range, !0) && e.push(Mc()), e;
}
function Ec(n, e = {}) {
  const t = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let o = !1;
  const i = () => {
    var l;
    return o || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = ys(n, e);
  return {
    promise: new Promise((l) => {
      if (i()) {
        l(s.cancelled());
        return;
      }
      const c = gs(n.selection, n.bounds), u = () => {
        var f, p;
        if (i()) {
          l(s.cancelled());
          return;
        }
        const d = Date.now();
        let h = 0;
        for (; h < t; ) {
          const g = c.next();
          if (g.done) {
            const x = s.result();
            if (i()) {
              l(s.cancelled());
              return;
            }
            (f = e.onDone) == null || f.call(e, x), l(x);
            return;
          }
          if (h++, !s.addCell(g.value).ok) {
            const x = s.result();
            i() || (p = e.onDone) == null || p.call(e, x), l(x);
            return;
          }
          if (Date.now() - d > 12) break;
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
function di(n) {
  return n.status === "cancelled" ? { status: "idle", result: null } : {
    status: n.status === "error" ? "error" : n.status === "empty" ? "empty" : "ready",
    result: n,
    ...n.error !== void 0 ? { error: n.error } : {}
  };
}
function am(n, e = {}) {
  const t = e.enabled ?? !0, r = e.chunked ?? !0, o = e.chunkSize, [i, s] = oe({ status: "idle", result: null });
  return le(() => {
    if (!t || !n) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = bc(n);
      return s(di(c)), () => {
        a = !1;
      };
    }
    const l = Ec(n, {
      ...o !== void 0 ? { chunkSize: o } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(di(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [n, t, r, o]), i;
}
function Tc(n) {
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
const xr = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function lm({
  state: n,
  format: e = Tc,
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
  var S;
  const { icon: d, box: h } = Po(), [f, p] = oe(null), g = O(null);
  if (le(() => () => {
    g.current && clearTimeout(g.current);
  }, []), n.status === "idle") return null;
  const v = u ? { "data-testid": u } : {};
  if (n.status === "pending")
    return /* @__PURE__ */ m(
      "div",
      {
        ...v,
        role: "status",
        "aria-label": t,
        "aria-busy": "true",
        "data-stats-status": "pending",
        className: `${xr} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-text-faint)]", children: o })
      }
    );
  if (n.status === "error" || !n.result) {
    const w = n.error ?? ((S = n.result) == null ? void 0 : S.error) ?? i;
    return /* @__PURE__ */ m(
      "div",
      {
        ...v,
        role: "status",
        "aria-label": t,
        "data-stats-status": "error",
        className: `${xr} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-red-600 dark:text-red-400", role: "alert", children: w })
      }
    );
  }
  const x = n.result, y = n.status === "empty" ? [] : x.stats.filter((w) => w.status !== "empty" && w.contributing > 0).map((w) => {
    const C = e(w, x);
    return { stat: w, view: typeof C == "string" ? { text: C } : C };
  }).filter((w) => w.view.text.trim().length > 0);
  if (y.length === 0)
    return /* @__PURE__ */ m(
      "div",
      {
        ...v,
        role: "status",
        "aria-label": t,
        "data-stats-status": "empty",
        className: `${xr} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const b = (w, C) => {
    var k;
    const R = C.copyText ?? C.text;
    try {
      a ? a(R, w) : (k = navigator.clipboard) == null || k.writeText(R).catch(() => {
      });
    } catch {
    }
    p(w.id), g.current && clearTimeout(g.current), g.current = setTimeout(() => {
      g.current = null, p(null);
    }, 1200);
  };
  return /* @__PURE__ */ m(
    "div",
    {
      ...v,
      role: "status",
      "aria-label": t,
      "data-stats-status": "ready",
      className: `${xr} flex-wrap ${c}`,
      children: y.map(({ stat: w, view: C }) => {
        const R = !l && C.copyable !== !1 && (C.copyText ?? C.text).length > 0, k = f === w.id;
        return /* @__PURE__ */ z(
          "span",
          {
            "data-stat-id": w.id,
            "data-stat-status": w.status,
            className: "inline-flex items-center gap-1.5",
            children: [
              /* @__PURE__ */ m(
                "span",
                {
                  "aria-label": C.ariaLabel,
                  className: w.status === "error" ? "tabular-nums text-red-600 dark:text-red-400" : w.status === "mixed" ? "tabular-nums text-amber-700 dark:text-amber-400" : "tabular-nums text-[color:var(--ui-text)]",
                  children: C.text
                }
              ),
              R && /* @__PURE__ */ m(
                "button",
                {
                  type: "button",
                  "aria-label": k ? "Copied" : s ? s(w) : `Copy ${w.id}`,
                  title: k ? "Copied" : "Copy value",
                  "data-copy-stat": w.id,
                  onMouseDown: (N) => N.preventDefault(),
                  onClick: () => b(w, C),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: h, height: h },
                  children: k ? /* @__PURE__ */ m(Xr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ m(as, { size: d, strokeWidth: 2, "aria-hidden": !0 })
                }
              )
            ]
          },
          w.id
        );
      })
    }
  );
}
function Ac(n) {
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
function cm(n) {
  const e = n.origin ?? (n.relative ? "relative" : n.overridden ? "explicit" : n.inherited ? "inherited" : "computed"), t = e === "explicit" || e === "relative", r = n.canReset ?? (n.overridden !== void 0 || n.relative !== void 0 ? n.overridden === !0 || n.relative === !0 : t);
  return Ac({
    value: n.value,
    origin: e,
    ...n.rawOverride !== void 0 ? { rawOverride: n.rawOverride } : {},
    ...n.explanation !== void 0 ? { explanation: n.explanation } : {},
    canReset: r,
    ...n.resetLabel !== void 0 ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey !== void 0 ? { sourceKey: n.sourceKey } : {}
  });
}
const ws = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function um(n) {
  return ws[n];
}
function Rc(n) {
  var a, l;
  const e = n.origin === "computed" || n.origin === "inherited" || n.origin === "default", t = n.origin === "relative", r = ws[n.origin], o = (a = n.explanation) == null ? void 0 : a.trim(), i = (l = n.rawOverride) == null ? void 0 : l.trim();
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
function Ic(n) {
  return n.canReset === !0;
}
function Oc(n) {
  var e;
  return ((e = n.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
const Dc = 100;
let wn = null;
function zc(n) {
  wn && wn !== n && wn(), wn = n;
}
function fi(n) {
  wn === n && (wn = null);
}
function $c(n, e) {
  if (!e || !qe.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const i = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return i ? { "aria-label": i } : {};
}
const Zt = ({ content: n, children: e }) => {
  const t = wt(), r = kt(), o = G(10, 12, r), i = G(6, 6, r), s = G(10, 12, r), a = { padding: `${i}px ${o}px`, fontSize: s }, l = Jr(), c = Fo(), u = sn(), [d, h] = oe(!1), [f, p] = oe({ x: 0, y: 0 }), [g, v] = oe(!1), x = O(null), y = O(null), b = O(null), S = O(!1), w = O(!1);
  le(() => {
    v(!0);
  }, []);
  const C = () => {
    if (!x.current) return;
    const K = x.current.getBoundingClientRect();
    p({ x: K.left + K.width / 2, y: K.top });
  }, R = () => {
    b.current && (clearTimeout(b.current), b.current = null);
  }, k = O(null);
  k.current || (k.current = () => {
    R(), S.current = !1, w.current = !1, h(!1), fi(k.current);
  });
  const N = k.current, D = () => {
    R(), C(), h(!0), zc(N);
  }, $ = () => {
    R(), b.current = setTimeout(() => {
      b.current = null, !S.current && !w.current && N();
    }, Dc);
  };
  le(() => () => {
    b.current && clearTimeout(b.current), fi(N);
  }, [N]), le(() => (d && c && (C(), c.addEventListener("scroll", C, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", C, !0)), [d]), le(() => {
    var P;
    if (!d) return;
    const K = ((P = x.current) == null ? void 0 : P.ownerDocument) ?? document, U = (Q) => {
      var W, X;
      const se = Q.target;
      se && ((W = x.current) != null && W.contains(se) || (X = y.current) != null && X.contains(se) || N());
    };
    return K.addEventListener("pointerdown", U, !0), () => K.removeEventListener("pointerdown", U, !0);
  }, [d, N]);
  const j = $c(e, n), H = qe.isValidElement(e) ? e.props : null, I = n && Object.keys(j).length === 0 && !(H != null && H["aria-describedby"]) ? { "aria-describedby": u } : {}, B = qe.isValidElement(e) ? qe.cloneElement(e, { ...j, ...I }) : e;
  return /* @__PURE__ */ z(
    "div",
    {
      ref: x,
      className: "inline-flex",
      onMouseEnter: () => {
        S.current = !0, D();
      },
      onMouseLeave: () => {
        S.current = !1, w.current = !1, $();
      },
      onFocusCapture: (K) => {
        K.target !== K.currentTarget && (w.current = !0, D());
      },
      onBlurCapture: (K) => {
        K.relatedTarget && K.currentTarget.contains(K.relatedTarget) || (w.current = !1, $());
      },
      onKeyDown: (K) => {
        K.key !== "Escape" || K.defaultPrevented || N();
      },
      children: [
        B,
        g && Zr(
          /* @__PURE__ */ z(
            "div",
            {
              ref: y,
              id: u,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...a, left: f.x, top: f.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((K, U) => /* @__PURE__ */ m("div", { className: U > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: K }, U)),
                /* @__PURE__ */ m("div", { className: "absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[color:var(--ui-tooltip-bg)]" })
              ]
            }
          ),
          l ?? document.body
        )
      ]
    }
  );
};
function Pc(n) {
  return n == null ? "" : String(n);
}
function dm({
  ghost: n,
  format: e = Pc,
  onReset: t,
  resetLabel: r,
  expressionIndicator: o = "±",
  ariaLabel: i,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Po(), u = Rc(n), d = e(n.value), h = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", f = !!t && Ic(n), p = r || Oc(n), g = /* @__PURE__ */ z(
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
        /* @__PURE__ */ m("span", { className: "tabular-nums", children: d }),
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
  return /* @__PURE__ */ z(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": n.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ m(Zt, { content: u.sourceText, children: g }) : g,
        f && /* @__PURE__ */ m(
          "button",
          {
            type: "button",
            "aria-label": p,
            title: p,
            "data-ghost-reset": !0,
            onMouseDown: (v) => v.preventDefault(),
            onClick: () => t == null ? void 0 : t(n),
            className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
            style: { width: c, height: c },
            children: /* @__PURE__ */ m(Xn, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const vt = 1900, xt = 2100;
function ln(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Et(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function nn(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, o = Number(e[3]);
  return r < 0 || r > 11 || o < 1 || o > ln(t, r) ? null : { year: t, month: r, day: o };
}
function ks(n, e, t) {
  const r = n * 12 + e + t;
  let o = Math.floor(r / 12), i = (r % 12 + 12) % 12;
  return o < vt && (o = vt, i = 0), o > xt && (o = xt, i = 11), { year: o, month: i };
}
function Xt(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < vt || r.year > xt ? null : r;
}
function ko(n, e) {
  const t = ks(n.year, n.month, e);
  if (t.year < vt || t.year > xt) return null;
  const r = Math.min(n.day, ln(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Fc(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Lc(n, e, t = {}) {
  const r = nn(n);
  if (!r) return n;
  let o = r;
  switch (e) {
    case "ArrowLeft":
      o = Xt(r, -1);
      break;
    case "ArrowRight":
      o = Xt(r, 1);
      break;
    case "ArrowUp":
      o = Xt(r, -7);
      break;
    case "ArrowDown":
      o = Xt(r, 7);
      break;
    case "Home":
      o = Xt(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      o = Xt(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      o = ko(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      o = ko(r, t.shiftKey ? 12 : 1);
      break;
  }
  return o ? Et(o.year, o.month, o.day) : n;
}
const Bc = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Ss(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Bc);
}
function Kc(n, e) {
  const t = nn(n);
  return t ? Ss(t.year, t.month, t.day, e) : n;
}
function Wn(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function jc(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Wc(n, e, t, r = {}) {
  const o = Ss(n, e, t, r.locale);
  return r.today ? `${o}, ${jc(r.locale)}` : o;
}
const Bo = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function we(n, e) {
  return { status: "invalid", code: n, message: e };
}
function hi(n, e, t) {
  return n < vt || n > xt ? we("out-of-range", `Date must be between ${vt} and ${xt}.`) : e < 0 || e > 11 || t < 1 || t > ln(n, e) ? we("invalid", "Enter a valid date.") : { status: "valid", value: Et(n, e, t) };
}
function _c(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (r) {
    const a = Number(r[1]), l = Number(r[2]) - 1, c = Number(r[3]);
    return l < 0 || l > 11 || c < 1 || c > ln(a, l) ? we("invalid", "Enter a valid date.") : hi(a, l, c);
  }
  if (!e.order)
    return /^(?:\d{1,2}[/.]\d{1,2}[/.]\d{4}|\d{4}[/.]\d{1,2}[/.]\d{1,2})$/.test(t) ? we("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.") : we("invalid", "Enter a date as YYYY-MM-DD.");
  let o, i, s;
  if (e.order === "ymd") {
    const a = /^(\d{4})[/.](\d{1,2})[/.](\d{1,2})$/.exec(t);
    if (!a) return we("invalid", "Enter a date as YYYY-MM-DD.");
    o = Number(a[1]), i = Number(a[2]) - 1, s = Number(a[3]);
  } else {
    const a = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t);
    if (!a) return we("invalid", "Enter a date as YYYY-MM-DD.");
    const l = Number(a[1]), c = Number(a[2]);
    o = Number(a[3]), s = e.order === "dmy" ? l : c, i = e.order === "dmy" ? c - 1 : l - 1;
  }
  return i < 0 || i > 11 || s < 1 || s > ln(o, i) ? we("invalid", "Enter a valid date.") : hi(o, i, s);
}
function fm(n, e = "iso") {
  const t = nn(n);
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
function Hc(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (/^\s*[+-]/.test(e)) return we("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(e))
    return we("date-time-unit", "Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.");
  const t = e.replace(/\s+and\s+/g, " ").trim(), r = /(\d+)\s*(mo|[dwy])/g;
  let o = 0, i = 0, s = 0, a = 0, l;
  for (; (l = r.exec(t)) !== null; ) {
    if (t.slice(a, l.index).trim() !== "")
      return we("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    s++;
    const c = Number(l[1]);
    if (!Number.isSafeInteger(c)) return we("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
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
  return s === 0 || t.slice(a).trim() !== "" ? we("invalid", "Enter a calendar offset like 1d, 2w or 1mo.") : !Number.isSafeInteger(o) || !Number.isSafeInteger(i) ? we("invalid", "Calendar offset is too large.") : { status: "valid", value: { months: o, days: i } };
}
function Cs(n, e) {
  const t = nn(n);
  if (!t) return we("invalid", "Enter a valid ISO date.");
  if (t.year < vt || t.year > xt)
    return we("out-of-range", `Date must be between ${vt} and ${xt}.`);
  let r = t;
  if (e.months !== 0) {
    const o = ko(r, e.months);
    if (!o) return we("out-of-range", `Date must be between ${vt} and ${xt}.`);
    r = o;
  }
  if (e.days !== 0) {
    const o = Xt(r, e.days);
    if (!o) return we("out-of-range", `Date must be between ${vt} and ${xt}.`);
    r = o;
  }
  return { status: "valid", value: Et(r.year, r.month, r.day) };
}
const Yc = /^([01]\d|2[0-3]):([0-5]\d)$/;
function qc(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (e.startsWith("+") || e.startsWith("-"))
    return we("invalid-clock", "Enter a concrete clock time like 7:30 or 19:30.");
  const t = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(e);
  if (!t) return we("invalid-clock", "Enter a clock time like 7:30, 730 or 19:30.");
  let r = Number(t[1]);
  const o = t[2] !== void 0 ? Number(t[2]) : 0;
  if (!Number.isInteger(r) || o > 59)
    return we("invalid-clock", "Enter a valid clock time.");
  const i = t[3];
  if (i) {
    if (r < 1 || r > 12) return we("invalid-clock", "AM/PM clock hours run 1–12.");
    i.startsWith("p") && r !== 12 && (r += 12), i.startsWith("a") && r === 12 && (r = 0);
  } else if (r > 23)
    return we("invalid-clock", "Enter a clock time between 00:00 and 23:59.");
  return { status: "valid", value: `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}` };
}
function Ns(n) {
  const e = Yc.exec(String(n ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function Vc(n, e = "24h") {
  const t = Ns(n);
  if (t === null) return String(n ?? "");
  const r = Math.floor(t / 60), o = t % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(o).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}`;
}
function Jc(n, e) {
  const t = Ns(n);
  if (t === null || !Number.isFinite(e)) return null;
  const r = t + e, o = Math.floor(r / 1440), i = (r % 1440 + 1440) % 1440, s = Math.floor(i / 60), a = i % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: o,
    totalMinutes: r
  };
}
function Ko(n, e = {}) {
  let t = String(n ?? "").trim().toLowerCase();
  if (!t) return { status: "empty" };
  let r = 1;
  if (t.startsWith("-") || t.startsWith("+")) {
    if (!e.allowNegative) return we("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
    if (r = t.startsWith("-") ? -1 : 1, t = t.slice(1).trim(), !t) return we("invalid-duration", "Enter an elapsed duration.");
  }
  if (e.allowElapsedColon) {
    const a = /^(\d+):([0-5]\d)$/.exec(t);
    if (a) {
      const l = Number(a[1]) * 60 + Number(a[2]);
      return { status: "valid", value: r * l };
    }
  }
  if (/\d\s*(?:mo|[dwy])/.test(t))
    return we("invalid-duration", "Use hours (h) and minutes (m) for elapsed durations.");
  const o = t.replace(/\s+and\s+/g, " ").trim();
  if (/^\d+$/.test(o)) {
    const a = Number(o);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : we("invalid-duration", "Duration is too large.");
  }
  const i = /^(\d+)\s*m$/.exec(o);
  if (i) {
    const a = Number(i[1]);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : we("invalid-duration", "Duration is too large.");
  }
  const s = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(o);
  if (s) {
    const a = Number(s[1]), l = s[2] !== void 0 ? Number(s[2]) : 0;
    if (l > 59) return we("invalid-duration", "Enter minutes below 60 (use 1h 30m, not 1h 90m).");
    const c = a * 60 + l;
    return Number.isSafeInteger(c) ? { status: "valid", value: r * c } : we("invalid-duration", "Duration is too large.");
  }
  return we("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
}
function Gc(n, e = {}) {
  if (!Number.isFinite(n)) return "";
  const t = n < 0, r = Math.round(Math.abs(n)), o = Math.floor(r / 60), i = r % 60, s = t ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${o}:${String(i).padStart(2, "0")}` : a === "compact" ? o > 0 && i > 0 ? `${s}${o}h${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m` : o > 0 && i > 0 ? `${s}${o}h ${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m`;
}
function Uc(n) {
  return n === "×" ? "*" : n === "÷" ? "/" : n === "+" || n === "-" || n === "*" || n === "/" ? n : null;
}
function Xc(n) {
  const e = String(n ?? "").trimStart();
  if (!e) return { status: "empty" };
  const t = Uc(e[0]);
  if (!t)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: t, operand: r } : { status: "incomplete", operator: t };
}
function Jn(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n;
}
function Zc(n) {
  const e = String(n ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function Qc(n, e, t, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const o = Hc(t);
  if (o.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (o.status === "invalid")
    return o.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: o.message } : { ok: !1, code: "unsupported-operand", message: o.message };
  const i = o.value, s = e === "-" ? { months: -i.months, days: -i.days } : i, l = (r ?? Cs)(n, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function eu(n, e, t) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = Ko(t);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const o = e === "-" ? -r.value : r.value, i = Jc(n, o);
  return i ? { ok: !0, value: i.time, dayCarry: i.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function tu(n, e, t, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = Ko(t);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? n + l.value : n - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const o = Zc(t);
  if (!o.ok) return o;
  if (e === "/" && o.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const i = e === "*" ? n * o.value : n / o.value;
  if (!Number.isFinite(i)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(i);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function Ms(n, e, t) {
  const r = Xc(t);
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
  const a = n.format(e), l = n.format(s.value), c = Jn(o);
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
function hm(n = {}) {
  const e = n.shift ?? Cs;
  return {
    kind: "date",
    supportedOperators: Bo.date,
    parse: n.parse ?? ((t) => _c(t, { ...n.order ? { order: n.order } : {} })),
    format: n.format ?? ((t) => t),
    adjust: n.adjust ?? ((t, r, o) => Qc(t, r, o, e)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function pm(n = {}) {
  const e = n.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: Bo.clock,
    parse: n.parse ?? qc,
    format: n.format ?? ((t) => Vc(t, e)),
    adjust: n.adjust ?? eu,
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function mm(n = {}) {
  const e = n.style ?? "h-m", t = { ...n.round ? { round: n.round } : {} };
  return {
    kind: "duration",
    supportedOperators: Bo.duration,
    parse: n.parse ?? Ko,
    format: n.format ?? ((r) => Gc(r, { style: e })),
    adjust: n.adjust ?? ((r, o, i) => tu(r, o, i, t)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function gm(n, e, t, r = {}) {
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
function ym(n, e) {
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
function Es(n, e) {
  const t = String(e ?? "");
  if (n.length === 0)
    return {
      ok: !1,
      status: "empty",
      targets: [],
      updates: {}
    };
  if (new Set(n.map((f) => f.adapter.kind)).size > 1) {
    const f = {
      code: "incompatible-kind",
      message: "Select cells of one date/time kind before adjusting."
    };
    return {
      ok: !1,
      status: "invalid",
      error: f,
      targets: n.map((p) => ({ key: p.key, base: p.value, error: f })),
      updates: {}
    };
  }
  const o = [], i = {};
  let s, a, l, c = !1, u = !1, d = !1;
  for (const f of n) {
    const p = Ms(f.adapter, f.value, t);
    if (p.status === "empty") {
      d = !0, o.push({ key: f.key, base: f.value });
      continue;
    }
    if (p.status === "incomplete") {
      c = !0, a = p.operator, o.push({ key: f.key, base: f.value });
      continue;
    }
    if (p.status === "invalid") {
      u = !0, a = p.operator;
      const g = { code: p.code, message: p.message };
      s || (s = g), o.push({ key: f.key, base: f.value, error: g });
      continue;
    }
    a = p.operator, l = p.operandRaw, i[f.key] = p.value, o.push({
      key: f.key,
      base: f.value,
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
  if (d)
    return { ok: !1, status: "empty", targets: o, updates: {} };
  if (!o.every((f) => f.error === void 0 && f.value !== void 0)) {
    const f = { code: "unsupported-operand", message: "All selected targets must accept the same adjustment." };
    return {
      ok: !1,
      status: "invalid",
      error: f,
      targets: o.map((p) => ({ ...p, error: f })),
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
function vm(n, e, t) {
  const r = e.map((o) => ({
    key: o.key,
    value: o.value,
    adapter: n
  }));
  return Es(r, t);
}
function xm(n, e) {
  return Es(n, e);
}
const nu = /* @__PURE__ */ new Set(["+", "-", "*", "/", "×", "÷"]);
function ru(n, e, t, r = {}) {
  var u, d;
  const o = String(t ?? "").trim();
  if (!o) return { kind: "empty", status: "empty", draft: "", raw: "" };
  const i = o.startsWith("="), s = i ? o.slice(1).trimStart() : o, a = r.directOperator === !0 && !i && s.length > 0 && nu.has(s[0]);
  if (i || a) {
    const h = e == null ? void 0 : n.format(e);
    if (!s.trim())
      return { kind: "math", status: "incomplete", draft: o, ...h ? { left: h } : {} };
    if (e == null)
      return { kind: "math", status: "invalid", draft: o, error: {
        code: "missing-base",
        message: "Enter a current value before using a calculation."
      } };
    const f = Ms(n, e, s);
    if (f.status === "empty")
      return { kind: "math", status: "incomplete", draft: o, ...h ? { left: h } : {} };
    if (f.status === "incomplete")
      return {
        kind: "math",
        status: "incomplete",
        draft: o,
        ...h ? { left: h } : {},
        operator: f.operator,
        right: `${Jn(f.operator)} `
      };
    if (f.status === "invalid")
      return {
        kind: "math",
        status: "invalid",
        draft: o,
        ...h ? { left: h } : {},
        ...f.operator ? { operator: f.operator } : {},
        ...f.operator && h ? { right: `${Jn(f.operator)} ${s.slice(1).trim()}` } : {},
        error: { code: f.code, message: f.message }
      };
    const p = r.baseIsLinked === !0, g = p ? (u = n.anchor) == null ? void 0 : u.fixedOverrideNote : void 0, v = Jn(f.operator);
    return {
      kind: "math",
      status: "valid",
      draft: o,
      value: f.value,
      display: n.format(f.value),
      ...h ? { left: h } : {},
      right: `${v} ${f.operandRaw}`,
      operator: f.operator,
      operandRaw: f.operandRaw,
      ...f.dayCarry !== void 0 ? { dayCarry: f.dayCarry } : {},
      ...p ? { fixedOverride: !0 } : {},
      ...g ? { note: g } : {}
    };
  }
  const l = r.keepsLiveExpression ?? ((d = n.anchor) == null ? void 0 : d.keepsLiveExpression);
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
function ou(n) {
  return n === 1 ? "+1 day" : n === -1 ? "-1 day" : `${n > 0 ? "+" : ""}${n} days`;
}
function iu(n, e, t = {}) {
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
    const o = n.left ?? t.baseLabel ?? "", i = n.right ?? `${Jn(n.operator)} ${n.operandRaw}`, s = n.display ?? e.format(n.value), a = [];
    return n.dayCarry && a.push(ou(n.dayCarry)), n.note && a.push(n.note), {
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
function su(n, e, t) {
  var o;
  if (n.kind === "live") {
    const i = ((o = t.livePreview) == null ? void 0 : o.call(t, n.draft)) ?? null;
    return { preview: i, error: !!(i != null && i.error) };
  }
  const r = iu(n, e, {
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
function bm({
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
  onBlur: d,
  onFocus: h,
  autoFocus: f = !1,
  selectAllOnOpen: p = !1,
  readOnly: g = !1,
  disabled: v = !1,
  ariaLabel: x = "Value",
  placeholder: y,
  bare: b = !1,
  variant: S,
  className: w,
  inputClassName: C,
  inputStyle: R,
  previewPlacement: k = "popover",
  showPreviewWhen: N = "always",
  showLiteralPreview: D = !1,
  commitOnBlur: $ = !1,
  tabBehavior: j = "native",
  enterMovement: H = "stay",
  testId: I
}) {
  const B = O(null), K = O(!1), U = O(!1), [P, Q] = oe(!1), se = sn(), W = Ie(
    () => ru(t, r ?? null, n, {
      directOperator: o,
      ...i ? { keepsLiveExpression: i } : {},
      baseIsLinked: s
    }),
    [t, r, n, o, i, s]
  ), X = Ie(
    () => r == null ? void 0 : t.format(r),
    [t, r]
  ), Me = su(W, t, {
    showLiteralPreview: D,
    ...X !== void 0 ? { baseLabel: X } : {},
    ...a ? { livePreview: a } : {}
  }), ve = W.kind === "plain" && W.status === "valid" && r !== null && r !== void 0 && Object.is(W.value, r) ? null : Me.preview, ee = Me.error, F = W.status === "invalid" || W.status === "incomplete", q = !v && !g && (N === "always" || P || F && n.trim() !== ""), ie = !!ve && q, ke = S ?? (b ? "bare" : "field"), Z = !!(ve != null && ve.error) && ve.error === ve.result, de = F;
  dt(() => {
    if (!f || v || g) return;
    const ce = B.current;
    ce && (ce.focus(), p ? ce.select() : ce.setSelectionRange(ce.value.length, ce.value.length));
  }, []);
  const Se = (ce) => {
    if (v || g || de || K.current) return;
    K.current = !0;
    const Te = {
      draft: n,
      kind: W.kind,
      status: W.status,
      raw: W.kind === "live" ? W.raw ?? W.draft : W.status === "empty" ? "" : W.draft,
      movement: ce
    };
    W.value !== void 0 && (Te.value = W.value), W.display !== void 0 && (Te.display = W.display), W.fixedOverride && (Te.fixedOverride = !0), W.dayCarry !== void 0 && (Te.dayCarry = W.dayCarry), l == null || l(Te);
  }, me = (ce) => {
    var Te;
    if (!(v || g) && (u == null ? void 0 : u(ce)) !== !0) {
      if (ce.key === "Escape") {
        ce.preventDefault(), ce.stopPropagation(), K.current = !0, U.current = !0, (Te = B.current) == null || Te.blur(), c == null || c();
        return;
      }
      if (ce.key === "Enter" && !ce.shiftKey) {
        if ($t(ce) || (ce.preventDefault(), ce.stopPropagation(), de)) return;
        Se(H);
        return;
      }
      if (ce.key === "Tab" && j === "move") {
        if (ce.preventDefault(), ce.stopPropagation(), de) return;
        Se(ce.shiftKey ? "prev" : "next");
      }
    }
  }, Ae = () => {
    if (Q(!1), U.current) {
      U.current = !1, K.current = !1, d == null || d();
      return;
    }
    $ && !de && Se("stay"), d == null || d();
  }, xe = ie && ee ? "border-[color:var(--ui-danger-text)]" : "", E = ke === "bare" ? `w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${C ?? ""}` : ke === "inline" ? `w-full min-w-0 rounded-[var(--ui-radius-input)] border border-transparent bg-transparent px-1.5 py-0.5 text-xs leading-5 tabular-nums outline-none transition-colors hover:bg-[var(--ui-input-hover-bg)] focus:border-[color:var(--ui-input-focus-border)] focus:bg-[var(--ui-input-focus-bg)] disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${xe} ${C ?? ""}` : `${Cn("md")} w-full min-w-0 tabular-nums disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${xe} ${C ?? ""}`, te = ke === "bare" ? {
    display: "block",
    width: "100%",
    height: "100%",
    minHeight: 16,
    padding: 0,
    margin: 0,
    border: 0,
    outline: "none",
    background: "transparent",
    fontSize: "inherit",
    lineHeight: "16px",
    fontFamily: "inherit",
    color: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    caretColor: "var(--gdg-text-dark, var(--ui-input-text, #18181b))",
    ...R
  } : {
    fontVariantNumeric: "tabular-nums",
    ...v ? { opacity: 0.55, cursor: "not-allowed" } : {},
    ...g && !v ? { cursor: "default" } : {},
    ...R
  }, pe = /* @__PURE__ */ m(
    "input",
    {
      ref: B,
      type: "text",
      "data-datetime-entry": "",
      "data-datetime-kind": t.kind,
      "data-datetime-mode": W.kind,
      "data-datetime-status": W.status,
      "data-testid": I,
      value: n,
      readOnly: g,
      disabled: v,
      autoFocus: f && !v && !g,
      autoComplete: "off",
      autoCorrect: "off",
      spellCheck: !1,
      enterKeyHint: "done",
      "aria-label": x,
      "aria-invalid": ie && ee ? !0 : void 0,
      "aria-describedby": ie && (ve != null && ve.error) ? se : void 0,
      placeholder: y,
      className: E,
      style: te,
      onChange: (ce) => {
        K.current = !1, U.current = !1, e(ce.target.value);
      },
      onFocus: () => {
        Q(!0), h == null || h();
      },
      onKeyDown: me,
      onBlur: Ae
    }
  ), ue = ie && ve && (k === "below" && ke !== "bare" ? /* @__PURE__ */ m(
    Qr,
    {
      preview: ve,
      errorId: se,
      errorIsResult: Z,
      placement: "below"
    }
  ) : /* @__PURE__ */ m(
    Pr,
    {
      open: !0,
      anchorRef: B,
      preview: ve,
      errorId: se,
      errorIsResult: Z
    }
  ));
  return ke === "bare" ? /* @__PURE__ */ z(qt, { children: [
    pe,
    ue
  ] }) : /* @__PURE__ */ z("div", { className: `flex min-w-0 flex-col gap-1 ${w ?? ""}`, children: [
    pe,
    ue
  ] });
}
function Qt(n) {
  return String(n ?? "").trim().replace(/^=/, "").trim();
}
function wm(n) {
  const e = String(n ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: Qt(e),
    raw: e
  };
}
function Mn(n, e) {
  return Number.isFinite(n) ? Math.max(0, Math.min(Math.trunc(n), e)) : e;
}
function Ts(n, e) {
  const t = String(n ?? ""), r = Mn(e, t.length), o = t.slice(0, r), i = /[A-Za-z_][A-Za-z0-9_]*$/.exec(o), s = i ? i[0] : "";
  return { start: o.length - s.length, end: r, text: s };
}
function au(n, e, t, r) {
  const o = String(n ?? ""), i = Mn(e, o.length);
  let s, a;
  return r ? (s = Mn(r.start, o.length), a = Math.max(s, Mn(r.end, o.length))) : (s = Ts(o, i).start, a = i), { next: o.slice(0, s) + t + o.slice(a), caret: s + t.length };
}
function lu(n, e, t = {}) {
  const r = String(n ?? "");
  if (!r) return [];
  const o = t.valid !== !1, i = [];
  if (o && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: Mn(d.start, l),
      end: Mn(d.end, l)
    })).filter((d) => d.end > d.start).sort((d, h) => d.start - h.start || h.end - d.end);
    let u = 0;
    for (const d of c)
      d.start < u || (i.push({ ...d.decoration, start: d.start, end: d.end }), u = d.end);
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
function En(n) {
  return n.category ?? n.kind;
}
function As(n, e) {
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
function cu(n, e = {}) {
  if (n.disabled) return "none";
  const t = n.action ?? "insert";
  return t === "none" ? "none" : e.showInsert !== !1 ? t === "copy" ? "none" : t === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function So(n, e = {}) {
  const t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = En(o), s = t.get(i);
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
function km(n, e = {}) {
  return (t) => {
    if (e.enabled && !e.enabled(t)) return null;
    const r = (e.query ? e.query(t) : t.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const o = r ? As(n, r) : [...n];
    if (o.length === 0) return null;
    const i = So(o, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(n.map(En)).size > 1 && i.length > 0, c = i.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: o.map((d) => ({
        id: d.key,
        label: d.label,
        ...d.detail ? { detail: d.detail } : {},
        ...l ? { group: En(d) } : {},
        insert: d.insert ?? d.key,
        ...d.disabled ? { disabled: !0 } : {},
        ...d.keywords ? { keywords: d.keywords } : {},
        kind: d.kind
      })),
      ...l ? { groups: c } : {},
      query: "",
      browseAll: !l,
      browseExpanded: l,
      highlightOnOpen: r.length > 0
    };
  };
}
function uu(n) {
  return {
    id: n.id,
    label: n.label,
    ...n.detail ? { detail: n.detail } : {},
    ...n.group ? { group: n.group } : {},
    ...n.disabled ? { disabled: !0 } : {},
    ...n.keywords ? { keywords: n.keywords } : {}
  };
}
function Fr(n) {
  const e = n.selectionStart ?? n.value.length, t = n.selectionEnd ?? e;
  return { start: e, end: t };
}
function jo(n) {
  return n === "forward" || n === "backward" ? n : "none";
}
function Yn(n, e) {
  const t = Math.max(0, Math.min(Math.trunc(n.start) || 0, e)), r = Math.max(t, Math.min(Math.trunc(n.end) || 0, e));
  return { start: t, end: r };
}
function du({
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
  const [c, u] = oe(n), [d, h] = oe(n.length), f = O(null), p = O(c);
  p.current = c;
  const g = O(d);
  g.current = d;
  const v = O({ start: n.length, end: n.length }), x = O("none"), y = O(n.length), b = O(null), S = O(0), w = O(null), C = ae((I, B) => {
    v.current = I, g.current = I.start, h(I.start), i == null || i({ start: I.start, end: I.end, draft: B });
  }, [i]), R = () => {
    const I = f.current;
    if (!I) return;
    const B = Fr(I);
    x.current = jo(I.selectionDirection), v.current = B, g.current = B.start, h(B.start), i == null || i({ ...B, draft: p.current });
  }, k = ae(() => {
    S.current += 1;
  }, []), N = ae((I) => {
    w.current !== null && (cancelAnimationFrame(w.current), w.current = null);
    const B = S.current;
    w.current = requestAnimationFrame(() => {
      w.current = null, S.current === B && I();
    });
  }, []), D = ae((I, B, K = "none") => {
    const U = p.current.length, P = Yn({ start: I, end: B ?? I }, U);
    y.current = P.end;
    const Q = () => {
      const se = f.current;
      if (!se) return;
      const W = Yn(P, se.value.length);
      se.focus(), K === "none" ? se.setSelectionRange(W.start, W.end) : se.setSelectionRange(W.start, W.end, K), x.current = K, C(W, p.current);
    };
    Q(), N(Q);
  }, [C, N]), $ = ae((I, B, K = "none") => {
    if (t) return p.current;
    const U = f.current, P = U ? Fr(U) : { start: g.current, end: g.current }, se = Yn(B ?? P, I.length);
    return p.current = I, v.current = se, x.current = K, g.current = se.start, y.current = se.end, u(I), h(se.start), a(), b.current = null, o == null || o(I), i == null || i({ start: se.start, end: se.end, draft: I }), N(() => {
      const W = f.current;
      if (!W) return;
      W.focus();
      const X = Yn(se, W.value.length);
      K === "none" ? W.setSelectionRange(X.start, X.end) : W.setSelectionRange(X.start, X.end, K), C(X, p.current);
    }), I;
  }, [a, C, o, i, t, N]), j = ae(() => {
    const I = l ? String(e ?? "").trim() : Qt(e);
    p.current = I, g.current = I.length, v.current = { start: I.length, end: I.length }, x.current = "none", u(I), h(I.length), a(), b.current = null, o == null || o(I), i == null || i({ start: I.length, end: I.length, draft: I }), N(() => {
      const B = f.current;
      !B || B.ownerDocument.activeElement !== B || B.setSelectionRange(I.length, I.length);
    });
  }, [a, o, i, l, N, e]), H = ae((I = "stay") => {
    if (s.current) return;
    const B = l ? p.current.trim() : Qt(p.current), K = B !== e;
    b.current = p.current, K && (p.current = B, u(B), o == null || o(B)), r(B, { changed: K, movement: I });
  }, [s, r, o, l, e]);
  return {
    draft: c,
    setDraft: u,
    caret: d,
    setCaret: h,
    draftRef: p,
    caretRef: g,
    selectionRef: v,
    selectionDirRef: x,
    savedBrowserCaretRef: y,
    lastCommittedDraftRef: b,
    inputRef: f,
    emitSelection: C,
    syncCaret: R,
    focusAt: D,
    noteFocusChange: k,
    applyDraft: $,
    resetDraft: j,
    commitDraft: H
  };
}
function fu({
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
function hu({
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
  icon: d,
  showBookButton: h,
  readOnly: f,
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
  return /* @__PURE__ */ z("div", { ref: n, className: "relative inline-flex w-full items-center gap-1", children: [
    t,
    /* @__PURE__ */ z("div", { ref: e, className: `relative min-w-0 ${t ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ m(
        fu,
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
        "button",
        {
          type: "button",
          disabled: f,
          "aria-label": "Formula browser",
          title: "Formula browser (F1)",
          "aria-keyshortcuts": "F1",
          "data-formula-book": !0,
          onMouseDown: (v) => {
            f || (v.preventDefault(), v.stopPropagation());
          },
          onClick: (v) => {
            f || (v.preventDefault(), v.stopPropagation(), p());
          },
          className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
          style: { width: d.box, height: d.box },
          children: /* @__PURE__ */ m(gl, { size: d.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function pu({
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
  syncMirrorScroll: d
}) {
  const [h, f] = oe(!1), [p, g] = oe(0), v = O(!1), x = O(null), y = n && h;
  return dt(() => {
    if (!n) return;
    const b = o.current;
    if (!b || typeof ResizeObserver > "u") return;
    let S = b.getBoundingClientRect().width;
    const w = new ResizeObserver((C) => {
      var k;
      const R = ((k = C[0]) == null ? void 0 : k.contentRect.width) ?? b.getBoundingClientRect().width;
      Math.abs(R - S) <= 0.5 || (S = R, g((N) => N + 1));
    });
    return w.observe(b), () => w.disconnect();
  }, [n, o]), dt(() => {
    if (!n) return;
    const b = r.current;
    if (!b) return;
    const S = () => {
      s.current = Fr(b), a.current = jo(b.selectionDirection);
    };
    if (b instanceof HTMLTextAreaElement) {
      const w = getComputedStyle(b), C = parseFloat(w.lineHeight) || 16, R = (parseFloat(w.paddingTop) || 0) + (parseFloat(w.paddingBottom) || 0), k = b.style.height, N = b.style.overflowY;
      b.style.height = "auto";
      const D = b.scrollHeight;
      b.style.height = k, b.style.overflowY = N, D <= C + R + 1 && (S(), v.current = !0, f(!1));
    } else b.scrollWidth > b.clientWidth + 1 && (S(), v.current = !0, f(!0));
  }, [n, t, y, p, e, l, c, u, r, s, a]), dt(() => {
    if (!n) return;
    const b = r.current;
    if (!(b instanceof HTMLTextAreaElement)) return;
    b.style.height = "auto";
    const S = getComputedStyle(b), w = parseFloat(S.lineHeight) || 16, C = (parseFloat(S.paddingTop) || 0) + (parseFloat(S.paddingBottom) || 0), R = w * Math.max(1, e) + C, k = b.scrollHeight, N = Math.min(R, Math.max(w + C, k));
    b.style.height = `${N}px`, b.style.overflowY = k > R ? "auto" : "hidden", d();
    const D = requestAnimationFrame(d);
    return () => cancelAnimationFrame(D);
  }, [n, y, t, e, l, c, u, d, r]), dt(() => {
    const b = r.current, S = b instanceof HTMLTextAreaElement ? "textarea" : "input", w = x.current;
    if (x.current = S, !n) {
      v.current = !1;
      return;
    }
    if (w === S) return;
    const C = v.current;
    if (v.current = !1, !C || !b || !i.current) return;
    const R = Yn(s.current, b.value.length);
    b.focus();
    const k = a.current;
    k === "none" ? b.setSelectionRange(R.start, R.end) : b.setSelectionRange(R.start, R.end, k);
  }, [n, y, t, r, i, s, a]), {
    useTextarea: y,
    isSwapping: () => v.current
  };
}
function mu({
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
  const d = r.query ?? "", h = Gr(wt());
  return /* @__PURE__ */ m(
    Va,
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
      highlightOnOpen: r.highlightOnOpen ?? d.trim().length > 0,
      selectedId: r.selectedId,
      query: d,
      panelWidth: r.panelWidth ?? s,
      maxMenuHeight: r.maxMenuHeight ?? a,
      onOpenChange: (f) => {
        f || u();
      },
      onSelect: (f) => {
        const p = r.items.find((g) => g.id === f.id);
        p && c(p);
      },
      renderItem: l ? (f) => {
        const p = r.items.find((g) => g.id === f.id);
        return p ? l(p, {
          checked: r.selectedId === p.id,
          disabled: p.disabled === !0
        }) : f.label;
      } : void 0
    },
    n
  );
}
function Sm({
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
  preview: d,
  decorate: h,
  showPreview: f = !0,
  previewPlacement: p = "below",
  clearDecorationsOnBlur: g = !0,
  blockCommitOnError: v = !0,
  commitOnTab: x = !1,
  containEscape: y = !1,
  wrap: b = !1,
  maxLines: S = 6,
  bare: w = !1,
  leading: C,
  inputStyle: R,
  readOnly: k = !1,
  preserveEntryPrefix: N = !1,
  ariaLabel: D,
  placeholder: $,
  autoFocus: j = !1,
  className: H = "",
  inputClassName: I = "",
  panelWidth: B = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: K = 280,
  onKeyDown: U,
  onSelectionChange: P,
  onEditingDraftChange: Q,
  testId: se
}) {
  const W = N ? String(e ?? "").trim() : Qt(e), [X, Me] = oe(!1), [Ye, ve] = oe(!1), [ee, F] = oe(null), [, q] = oe(0), ie = ae(() => F(null), []), ke = O(null), Z = O(null), de = O(null), Se = O(null), me = O(null), Ae = O(!1), xe = O(a === !0), E = O(!1), te = O(a === !0), pe = O("stay"), ue = O(!1);
  ue.current = X;
  const ce = O(!1), Te = O(null), Re = O(Q);
  Re.current = Q;
  const $e = sn(), Ue = Po(), {
    draft: Ne,
    setDraft: tt,
    caret: lt,
    setCaret: Xe,
    draftRef: T,
    caretRef: _,
    selectionRef: ge,
    selectionDirRef: fe,
    savedBrowserCaretRef: gt,
    lastCommittedDraftRef: Mt,
    inputRef: Ke,
    emitSelection: cr,
    syncCaret: Pt,
    focusAt: hn,
    noteFocusChange: Ln,
    applyDraft: Jt,
    resetDraft: Gt,
    commitDraft: Rt
  } = du({
    initial: W,
    value: e,
    readOnly: k,
    onCommit: t,
    onDraftChange: r,
    onSelectionChange: P,
    cancelRef: Ae,
    clearDismissedDraft: ie,
    preserveEntryPrefix: N
  }), io = ae((A) => {
    Ke.current = A;
  }, [Ke]);
  le(() => {
    if (!X && !a) {
      const A = N ? String(e ?? "").trim() : Qt(e);
      tt(A), Xe(A.length), ge.current = { start: A.length, end: A.length }, fe.current = "none";
    }
  }, [e, X, N]), le(() => {
    if (k) {
      Me(!1), ue.current = !1;
      const A = N ? String(e ?? "").trim() : Qt(e);
      tt(A), Xe(A.length), ge.current = { start: A.length, end: A.length }, fe.current = "none";
    }
  }, [k, N]), le(() => {
    if (j && !k) {
      const A = Ke.current;
      if (!A) return;
      A.focus(), A.setSelectionRange(Ne.length, Ne.length);
    }
  }, []), le(() => {
    const A = a === !0;
    xe.current = A, te.current && !A && (F(null), Me(!0), q((ne) => ne + 1)), te.current && !A && E.current && (E.current = !1, requestAnimationFrame(() => {
      const ne = Ke.current;
      if (!ne || !ne.isConnected) return;
      ne.focus();
      const re = Math.min(gt.current, ne.value.length);
      ne.setSelectionRange(re, re), ge.current = { start: re, end: re }, fe.current = "none", _.current = re, Xe(re), P == null || P({ start: re, end: re, draft: T.current });
    })), te.current = A;
  }, [a]), le(() => {
    var ne;
    const A = !k && X ? Ne : null;
    Te.current !== A && (Te.current = A, (ne = Re.current) == null || ne.call(Re, A));
  }, [Ne, X, k]), le(() => () => {
    var A;
    Te.current !== null && (Te.current = null, (A = Re.current) == null || A.call(Re, null));
  }, []);
  const Bn = ae(() => {
    k || !s || (gt.current = _.current, xe.current = !0, E.current = !0, s());
  }, [s, k]), Ft = ae((A, ne) => {
    if (k) return T.current;
    const re = T.current, Fe = Ke.current, ct = Fe && Fe.ownerDocument.activeElement === Fe ? Fe.selectionStart ?? _.current : _.current, Ce = au(re, ct, A, ne ?? null);
    return T.current = Ce.next, _.current = Ce.caret, ge.current = { start: Ce.caret, end: Ce.caret }, fe.current = "none", gt.current = Ce.caret, tt(Ce.next), Xe(Ce.caret), F(null), Mt.current = null, r == null || r(Ce.next), P == null || P({ start: Ce.caret, end: Ce.caret, draft: Ce.next }), requestAnimationFrame(() => {
      const Je = Ke.current;
      if (!Je) return;
      Je.focus();
      const We = Math.min(Ce.caret, Je.value.length);
      Je.setSelectionRange(We, We), cr({ start: We, end: We }, Ce.next);
    }), Ce.next;
  }, [cr, r, P, k]);
  ss(n, () => ({
    insert(A, ne) {
      Ft(A, ne ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const A = Ke.current;
        if (!A || !A.isConnected) return;
        A.focus();
        const ne = Math.min(_.current, A.value.length);
        A.setSelectionRange(ne, ne);
      });
    },
    getDraft: () => T.current,
    getCaret: () => _.current,
    getSelection: () => ({ ...ge.current }),
    setDraft(A, ne, re) {
      Jt(A, ne, re ?? "none");
    },
    focusAt(A, ne, re) {
      hn(A, ne, re ?? "none");
    },
    dismissSuggestions() {
      F(T.current);
    },
    moveHighlight(A) {
      var ne;
      (ne = me.current) == null || ne.moveHighlight(A);
    },
    activateHighlighted() {
      var A;
      return ((A = me.current) == null ? void 0 : A.activateHighlighted()) ?? !1;
    }
  }), [Jt, Ft, hn]);
  const ur = (A) => {
    if (k) return;
    const ne = Ft(A.insert, A.replaceRange ?? null);
    c == null || c(A, ne);
  }, pn = Ts(Ne, lt), je = !k && X && !a && !xe.current && !Ye && ee !== Ne && l ? l({ draft: Ne, caret: lt, fragment: pn, empty: Ne.length === 0 }) : null, mn = Ie(
    () => ((je == null ? void 0 : je.items) ?? []).map(uu),
    [je]
  ), dr = Ie(
    () => ((je == null ? void 0 : je.groups) ?? []).map((A) => ({
      key: A.key,
      label: A.label,
      ...A.count !== void 0 ? { count: A.count } : {}
    })),
    [je]
  ), Lt = !!je && mn.length > 0, fr = (je == null ? void 0 : je.query) ?? "", Kn = `${(je == null ? void 0 : je.key) ?? ""}:${fr}:${mn.map((A) => A.id).join("|")}`, nt = !k && (X || a) && d ? d(Ne) : null, Ot = nt == null ? void 0 : nt.error, hr = Ie(() => !h || k || Ot || !Ne ? [] : g && !X && !a ? [] : lu(Ne, h(Ne), { valid: !0 }), [a, g, h, Ne, X, Ot, k]), gn = hr.some((A) => A.kind === "reference"), pr = !!(nt != null && nt.error) && nt.error === nt.result, yn = !!nt && (f || !!nt.error), vn = p === "popover" && yn && !Lt && !a, so = !!Ot && (p === "below" ? yn : vn), Bt = ae(() => {
    const A = Ke.current, ne = Se.current, re = de.current;
    if (!A || !ne || !re) return;
    const Fe = A.scrollLeft || 0, ct = A.scrollTop || 0;
    if (ne.style.transform = `translate(${-Fe}px, ${-ct}px)`, A instanceof HTMLTextAreaElement) {
      const Ce = getComputedStyle(re), Je = (parseFloat(Ce.paddingLeft) || 0) + (parseFloat(Ce.paddingRight) || 0), We = Math.max(0, A.clientWidth - Je);
      We > 0 && (ne.style.width = `${We}px`);
    }
  }, []), mr = pu({
    wrap: b,
    maxLines: S,
    draft: Ne,
    inputRef: Ke,
    fieldBoxRef: Z,
    focusedRef: ue,
    selectionRef: ge,
    selectionDirRef: fe,
    inputClassName: I,
    bare: w,
    hasBrowserButton: !!s,
    syncMirrorScroll: Bt
  }), M = mr.useTextarea;
  dt(() => {
    if (!gn) return;
    Bt();
    const A = requestAnimationFrame(Bt);
    return () => cancelAnimationFrame(A);
  }, [gn, Ne, M, b, X, Bt]);
  const Y = (A) => {
    if (k) return;
    const ne = A.target, re = b ? ne.value.replace(/[\r\n]+/g, " ") : ne.value, Fe = Math.min(ne.selectionStart ?? re.length, re.length), ct = Math.min(ne.selectionEnd ?? Fe, re.length);
    let Ce = Fe;
    if (F(null), Mt.current = null, !N && re.startsWith("=")) {
      const We = re.slice(1), ut = Math.max(0, Math.min(We.length, Ce - 1));
      T.current = We, _.current = ut, ge.current = { start: ut, end: ut }, fe.current = "none", tt(We), Xe(ut), r == null || r(We), P == null || P({ start: ut, end: ut, draft: We }), i == null || i(), requestAnimationFrame(() => {
        const ao = Ke.current;
        if (!ao) return;
        const ei = Math.min(ut, ao.value.length);
        ao.setSelectionRange(ei, ei);
      });
      return;
    }
    Ce = Math.max(0, Math.min(re.length, Ce));
    const Je = Math.max(Ce, Math.min(re.length, ct));
    T.current = re, _.current = Ce, ge.current = { start: Ce, end: Je }, fe.current = jo(ne.selectionDirection), tt(re), Xe(Ce), r == null || r(re), P == null || P({ start: Ce, end: Je, draft: re });
  }, J = (A) => {
    var ne, re, Fe;
    if (k) {
      A.key === "Escape" && y && A.stopPropagation();
      return;
    }
    if (!($t(A.nativeEvent) || Ye || ce.current)) {
      if (U) {
        const ct = Fr(A.currentTarget), Ce = {
          draft: T.current,
          selection: ct,
          suggestionsOpen: Lt,
          setDraft: (Je, We, ut) => {
            Jt(Je, We, ut ?? "none");
          },
          focusAt: (Je, We, ut) => {
            hn(Je, We, ut ?? "none");
          },
          dismissSuggestions: () => {
            F(T.current);
          }
        };
        if (U(A, Ce) === !0) return;
      }
      if (A.key === "F1" && s) {
        A.preventDefault(), A.stopPropagation(), Bn();
        return;
      }
      if (Lt) {
        if (A.key === "ArrowDown" || A.key === "ArrowUp") {
          A.preventDefault(), A.stopPropagation(), (ne = me.current) == null || ne.moveHighlight(A.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((A.key === "Enter" || A.key === "Tab") && !A.shiftKey && (re = me.current) != null && re.activateHighlighted()) {
          A.preventDefault(), A.stopPropagation();
          return;
        }
        if (A.key === "Escape") {
          A.preventDefault(), A.stopPropagation(), F(Ne);
          return;
        }
      }
      if (A.key === "Enter") {
        if (b && A.shiftKey) {
          A.preventDefault();
          return;
        }
        if (A.preventDefault(), A.stopPropagation(), Ot && v) return;
        Rt("stay");
        return;
      }
      if (A.key === "Tab") {
        const ct = A.shiftKey ? "shift-tab" : "tab";
        if (Ot && v) {
          A.preventDefault();
          return;
        }
        x ? (A.preventDefault(), A.stopPropagation(), Rt(ct)) : pe.current = ct;
        return;
      }
      A.key === "Escape" && (A.preventDefault(), y && A.stopPropagation(), Ae.current = !0, Mt.current = null, Gt(), o == null || o(), (Fe = Ke.current) == null || Fe.blur());
    }
  }, he = () => {
    if (mr.isSwapping() || (Ln(), xe.current || a === !0)) return;
    if (ue.current = !1, Me(!1), F(null), k) {
      Gt();
      return;
    }
    if (Ae.current) {
      Ae.current = !1;
      const Fe = N ? String(e ?? "").trim() : Qt(e);
      T.current = Fe, _.current = Fe.length, ge.current = { start: Fe.length, end: Fe.length }, fe.current = "none", tt(Fe), Xe(Fe.length);
      return;
    }
    if (Mt.current === T.current) return;
    const ne = pe.current;
    pe.current = "stay";
    const re = d ? d(T.current) : null;
    re != null && re.error && v || Rt(ne);
  }, ye = w ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Cn("md"), Ee = s ? { paddingRight: `${Ue.box + 8}px` } : {}, ze = gn ? {
    color: "transparent",
    caretColor: (R == null ? void 0 : R.caretColor) ?? (R == null ? void 0 : R.color) ?? "var(--ui-input-text)"
  } : {}, Pe = {
    ...R,
    ...Ee,
    ...ze,
    ...M ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, Ve = {
    ...R,
    ...Ee,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, Kt = M ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, ht = gn ? {
    segments: hr,
    boxRef: de,
    innerRef: Se,
    boxClassName: `${ye} ${I} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${M ? "whitespace-pre-wrap" : ""}`,
    boxStyle: Ve,
    innerStyle: Kt
  } : null;
  return /* @__PURE__ */ z(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...se ? { "data-testid": se } : {},
      className: `relative inline-flex flex-col gap-1 ${H}`,
      onMouseDown: (A) => {
        A.target !== Ke.current && A.preventDefault();
      },
      children: [
        /* @__PURE__ */ m(
          hu,
          {
            anchorRef: ke,
            fieldBoxRef: Z,
            leading: C,
            useTextarea: M,
            bare: w,
            fieldChrome: ye,
            inputClassName: I,
            fieldInlineStyle: Pe,
            mirror: ht,
            input: {
              value: Ne,
              readOnly: k,
              ariaLabel: D,
              placeholder: $,
              suggestionsOpen: Lt,
              previewError: Ot,
              previewDescribesError: so,
              errorId: $e,
              onChange: Y,
              onKeyDown: J,
              onKeyUp: Pt,
              onClick: Pt,
              onSelect: Pt,
              onScroll: Bt,
              onCompositionStart: () => {
                ce.current = !0, ve(!0), F(null);
              },
              onCompositionEnd: () => {
                ce.current = !1, ve(!1), Pt();
              },
              onFocus: () => {
                Ln(), !k && (ue.current = !0, Me(!0), F(null), Mt.current = null, Ae.current = !1, a !== !0 && (xe.current = !1), Pt());
              },
              onBlur: he
            },
            setInputNode: io,
            icon: Ue,
            showBookButton: !!s,
            readOnly: k,
            onBookClick: Bn
          }
        ),
        p === "below" && yn && nt && /* @__PURE__ */ m(
          Qr,
          {
            preview: nt,
            errorId: $e,
            errorIsResult: pr,
            placement: "below"
          }
        ),
        /* @__PURE__ */ m(
          Pr,
          {
            open: vn,
            anchorRef: ke,
            preview: nt,
            errorId: $e,
            errorIsResult: pr
          }
        ),
        Lt && je && /* @__PURE__ */ m(
          mu,
          {
            menuKey: Kn,
            menuRef: me,
            anchorRef: ke,
            suggestionResult: je,
            searchItems: mn,
            searchGroups: dr,
            panelWidth: B,
            menuMaxHeight: K,
            renderSuggestion: u,
            onSelectSuggestion: ur,
            onDismiss: () => F(Ne)
          }
        )
      ]
    }
  );
}
const be = 8, Rs = "[data-modal-stack]", Ir = 0.94;
function pi({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ m(
    Ut.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ m(ls, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function xn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function jt(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function gu(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${Ir})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${tn}ms ${$r}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, tn + 60));
    });
  });
}
function mi(n, e, t) {
  const r = ++n.current, o = e.getBoundingClientRect(), i = 1 - Ir, s = { left: o.left + o.width * i / 2, top: o.top + o.height * i / 2, width: o.width * Ir, height: o.height * Ir };
  e.style.transition = `transform ${tn}ms ${$r}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = el(o, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, tn + 60);
}
function uo(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => ts(t) && t !== n && t.matches(Rs) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function br(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => ts(t) && t !== n && t.matches(Rs) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Lr({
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
  closable: d = !0,
  dismissOnBackdrop: h = !0,
  theme: f,
  surface: p,
  accent: g
}) {
  const v = wt(), x = Ja(
    { mode: f, accent: g, surface: p, context: "surface" },
    v
  ), y = x.mode, b = x.surface, S = x.accent, w = O(null), C = O(null), R = O(null), k = kt(), N = G(20, 24, k), D = G(10, 12, k), $ = G(12, 14, k), j = G(14, 16, k), H = G(20, 24, k), I = G(20, 24, k), B = G(20, 24, k), K = G(14, 16, k), U = G(16, 20, k), P = G(36, 44, k), Q = -(P - Math.round($ * 1.42)) / 2, se = -(P - Math.round(j * 1.42)) / 2, W = -(P - K) / 2, X = -(P - U) / 2, Me = G(10, 12, k), Ye = G(12, 14, k), ve = G(8, 10, k), ee = G(4, 6, k), F = { padding: `${D}px ${N}px` }, q = { fontSize: $ }, ie = { padding: `${I}px ${H}px 16px ${H}px` }, ke = { fontSize: j }, Z = { padding: `0 ${H}px 16px` }, de = { padding: `${B}px ${H}px` }, Se = { fontSize: Me, padding: `${ee}px ${ve}px` }, [me, Ae] = oe(!1), xe = O(null), E = ae((M) => {
    w.current = M, M && (xe.current = M), Ae(M !== null);
  }, []), te = Jr(), pe = Fo(), ue = O(pe);
  ue.current = pe;
  const ce = O(null), Te = O(!1), [Re, $e] = oe(null), Ue = O(null), Ne = O(!1), tt = O(!1), lt = O(0), Xe = O({ w: 0, h: 0 }), T = O(!1), [_, ge] = oe(!1), [fe, gt] = oe(!1), Mt = O(0), Ke = O(!1), [cr, Pt] = oe(!1), hn = O(l);
  hn.current = l;
  const Ln = O(!1), Jt = O(!1), Gt = () => {
    Jt.current = !0, ge(!0);
  }, Rt = () => {
    Jt.current = !1, ge(!1);
  };
  le(() => {
    n || ($e(null), T.current = !1, Ne.current = !1, gt(!1));
  }, [n]), dt(() => {
    if (n && !Te.current) {
      const M = ue.current ?? (typeof window < "u" ? window : null), Y = (M == null ? void 0 : M.document) ?? (typeof document < "u" ? document : null);
      Y && (xe.current = null, ce.current = Ga(Y, w.current));
    }
    Te.current = n;
  }, [n]);
  const io = ae((M) => {
    M.preventDefault();
    const Y = ce.current;
    if (!Y) return;
    const J = xe.current;
    J && (J.isConnected || (ce.current = null, Ua(Y, J)));
  }, []);
  dt(() => {
    if (!n || T.current || !me || !w.current) return;
    T.current = !0;
    const M = w.current.getBoundingClientRect(), Y = ue.current ?? null, J = (Y == null ? void 0 : Y.innerWidth) ?? 0, he = jt(Y);
    $e({
      left: Math.max(be, Math.min((J - M.width) / 2, J - M.width - be)),
      top: Math.max(he.top + be, Math.min(he.top + (he.height - M.height) / 2, he.bottom - M.height - be))
    });
  }, [n, me]), dt(() => {
    if (!n || !me || !l || xn() || !w.current) return;
    const M = w.current, Y = uo(M), J = Y[Y.length - 1];
    Gt(), J ? ti(Mt, M, J.getBoundingClientRect(), Rt) : gu(Mt, M, Rt);
  }, [n, me]);
  const Bn = ae(() => {
    if (!d || Ke.current) return;
    const M = w.current, Y = !!M && uo(M).length > 0;
    if (!M || !l || xn() || Y) {
      e();
      return;
    }
    Ke.current = !0, Pt(!0), Ln.current = !0, Gt(), mi(Mt, M, () => {
      Ke.current = !1, Pt(!1), Rt(), e();
    });
  }, [l, e, d]), Ft = ae(() => {
    const M = w.current;
    if (!M || Ln.current || !hn.current || xn() || uo(M).length > 0) return;
    const Y = M.ownerDocument, J = M.cloneNode(!0);
    J.removeAttribute("data-modal-stack"), J.removeAttribute("data-state"), J.removeAttribute("role"), J.removeAttribute("data-aria-hidden"), J.removeAttribute("tabindex"), J.setAttribute("aria-hidden", "true"), J.style.pointerEvents = "none", Y.body.appendChild(J), mi({ current: 0 }, J, () => {
      J.isConnected && J.remove();
    });
  }, []);
  dt(() => () => Ft(), [Ft]);
  const ur = O(n);
  dt(() => {
    const M = ur.current;
    ur.current = n, M && !n && Ft();
  }, [n, me, Ft]), le(() => {
    if (!n || !me || !l || !w.current) return;
    const M = w.current, Y = M.parentNode;
    if (!Y) return;
    let J = 0, he = null, ye = !1;
    const Ee = () => {
      J = 0;
      const Pe = br(M);
      if (Pe.length > 0)
        M.style.opacity = "", M.style.pointerEvents = "", he = Pe[Pe.length - 1].getBoundingClientRect(), ye = !0, J = requestAnimationFrame(Ee);
      else if (ye) {
        ye = !1, he && !xn() && (Gt(), ti(Mt, M, he, Rt)), he = null;
        const Ve = ue.current ?? null;
        Ve == null || Ve.setTimeout(() => {
          !M || !M.isConnected || getComputedStyle(M).opacity !== "1" && (M.style.opacity = "1", M.style.pointerEvents = "");
        }, 240);
      }
    }, ze = new MutationObserver(() => {
      !J && br(M).length > 0 && (J = requestAnimationFrame(Ee));
    });
    return ze.observe(Y, { childList: !0 }), () => {
      ze.disconnect(), J && cancelAnimationFrame(J);
    };
  }, [n, me]), le(() => {
    if (!me || !l || xn() || !w.current) return;
    const M = w.current;
    let Y = Math.round(M.getBoundingClientRect().height), J = !1;
    const he = new ResizeObserver(() => {
      if (!M.isConnected) return;
      const ye = Math.round(M.getBoundingClientRect().height);
      if (!J) {
        J = !0, Y = ye;
        return;
      }
      if (Math.abs(ye - Y) < 1) return;
      if (Ue.current || Ke.current || br(M).length > 0) {
        Y = ye;
        return;
      }
      if (Jt.current) return;
      const Ee = Y;
      Y = ye, Gt();
      const ze = M.getBoundingClientRect(), Pe = jt(ue.current ?? null), Ve = !Ne.current && !tt.current, Kt = Ve ? Pe.top + (Pe.height - Ee) / 2 : ze.top, ht = Ve ? Pe.top + (Pe.height - ye) / 2 : ze.top;
      M.style.transition = "none", M.style.height = `${Ee}px`, Ve && (M.style.top = `${Kt}px`), C.current && (C.current.style.overflow = "hidden"), M.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          M.style.height === `${Ee}px` && (M.style.transition = `height ${tn}ms ${$r}${Ve ? `, top ${tn}ms ${$r}` : ""}`, M.style.height = `${ye}px`, Ve && (M.style.top = `${ht}px`), window.setTimeout(() => {
            M.style.height === `${ye}px` && (M.style.transition = "", M.style.height = "", C.current && (C.current.style.overflow = ""), Ve && $e({ left: ze.left, top: ht }), Rt());
          }, tn + 60));
        });
      });
    });
    return he.observe(M), () => he.disconnect();
  }, [me]), le(() => {
    if (!me || !w.current || l && !xn()) return;
    const M = w.current, Y = new ResizeObserver(() => {
      if (!M.isConnected || Ue.current || Ke.current || tt.current || br(M).length > 0) return;
      const J = ue.current ?? null, he = jt(J), ye = (J == null ? void 0 : J.innerWidth) ?? 0, Ee = M.getBoundingClientRect(), ze = Math.max(he.top + be, Math.min(Ee.top, he.bottom - Ee.height - be)), Pe = Math.max(be, Math.min(Ee.left, ye - Ee.width - be));
      (Math.abs(ze - Ee.top) > 0.5 || Math.abs(Pe - Ee.left) > 0.5) && $e({ left: Pe, top: ze });
    });
    return Y.observe(M), () => Y.disconnect();
  }, [me, l]);
  const pn = ae(() => {
    const M = w.current;
    if (!M) return null;
    const Y = M.getBoundingClientRect();
    return { left: Y.left, top: Y.top, width: Y.width, height: Y.height };
  }, []), It = ae((M, Y) => {
    const J = ue.current ?? null, he = (J == null ? void 0 : J.innerWidth) ?? 0, ye = jt(J), Ee = pn(), ze = Ee ? Ee.width : Math.min(he - be * 2, 576), Pe = Ee ? Ee.height : Math.min(ye.height - be * 2, 400);
    return {
      left: Math.max(be, Math.min(M, he - ze - be)),
      top: Math.max(ye.top + be, Math.min(Y, ye.bottom - Pe - be))
    };
  }, [pn]);
  le(() => {
    if (!n) return;
    const M = ue.current ?? null, Y = (M == null ? void 0 : M.visualViewport) ?? null;
    if (!M || !Y) return;
    const J = 120;
    tt.current = !1, Xe.current = { w: M.innerWidth, h: M.innerHeight };
    let he = 0;
    const ye = () => {
      if (Ke.current || Ue.current) return;
      const ze = (M == null ? void 0 : M.innerHeight) ?? 0, Pe = (M == null ? void 0 : M.innerWidth) ?? 0, Kt = jt(M).height < ze - J, ht = ze < Xe.current.h - J && Pe === Xe.current.w;
      Kt || ht ? (tt.current = !0, lt.current && (clearTimeout(lt.current), lt.current = 0)) : lt.current || (lt.current = (M == null ? void 0 : M.setTimeout(() => {
        tt.current = !1, lt.current = 0, gt(!1);
      }, 600)) ?? 0), gt(tt.current), !he && (he = requestAnimationFrame(() => {
        var ut;
        he = 0;
        const A = w.current;
        if (!A) return;
        const ne = jt(ue.current ?? null), re = A.getBoundingClientRect(), Fe = ((ut = ue.current) == null ? void 0 : ut.innerWidth) ?? 0, ct = (M == null ? void 0 : M.innerHeight) ?? 0, Ce = ne.height < ct - J || ct < Xe.current.h - J && (M == null ? void 0 : M.innerWidth) === Xe.current.w;
        Xe.current = { w: (M == null ? void 0 : M.innerWidth) ?? 0, h: ct };
        const Je = re.top >= ne.top + be && re.bottom <= ne.bottom - be, We = () => {
          $e({
            left: Math.max(be, Math.min((Fe - re.width) / 2, Fe - re.width - be)),
            top: Math.max(ne.top + be, Math.min(ne.top + (ne.height - re.height) / 2, ne.bottom - re.height - be))
          });
        };
        if (Ce && !et) {
          if (Ne.current) {
            Je || $e(It(re.left, re.top));
            return;
          }
          if (Je) return;
          We();
          return;
        }
        if (!tt.current) {
          if (Ne.current) {
            Je || $e(It(re.left, re.top));
            return;
          }
          Je || We();
        }
      }));
    };
    Y.addEventListener("resize", ye), Y.addEventListener("scroll", ye);
    const Ee = () => {
      Ke.current || Ue.current || he || (he = requestAnimationFrame(() => {
        he = 0;
        const ze = w.current;
        if (!ze) return;
        const Pe = ue.current ?? null, Ve = jt(Pe), Kt = (Pe == null ? void 0 : Pe.innerWidth) ?? 0, ht = ze.getBoundingClientRect();
        if (Ne.current) {
          $e(It(ht.left, ht.top));
          return;
        }
        $e({
          left: Math.max(be, Math.min((Kt - ht.width) / 2, Kt - ht.width - be)),
          top: Math.max(Ve.top + be, Math.min(Ve.top + (Ve.height - ht.height) / 2, Ve.bottom - ht.height - be))
        });
      }));
    };
    return M.addEventListener("orientationchange", Ee), () => {
      Y.removeEventListener("resize", ye), Y.removeEventListener("scroll", ye), M.removeEventListener("orientationchange", Ee), he && cancelAnimationFrame(he), lt.current && clearTimeout(lt.current);
    };
  }, [n, It]);
  const je = ae((M) => {
    if (M.target.closest("button")) return;
    Ne.current = !0;
    const Y = pn();
    Y && ($e(It(Y.left, Y.top)), Ue.current = { startX: M.clientX, startY: M.clientY, posX: Y.left, posY: Y.top }, M.target.setPointerCapture(M.pointerId));
  }, [pn, It]), mn = ae((M) => {
    const Y = Ue.current;
    Y && (M.preventDefault(), $e(It(Y.posX + M.clientX - Y.startX, Y.posY + M.clientY - Y.startY)));
  }, [It]), dr = ae(() => {
    Ue.current = null;
  }, []), Lt = Ue.current !== null, fr = ae(() => {
    Ne.current = !1;
    const M = ue.current ?? null, Y = jt(M), J = (M == null ? void 0 : M.innerWidth) ?? 0, he = w.current, ye = he ? he.getBoundingClientRect() : { width: 0, height: 0 };
    $e({
      left: Math.max(be, Math.min((J - ye.width) / 2, J - ye.width - be)),
      top: Math.max(Y.top + be, Math.min(Y.top + (Y.height - ye.height) / 2, Y.bottom - ye.height - be))
    });
  }, []), Kn = O(0), nt = ae(() => {
    const M = Date.now();
    M - Kn.current < 300 ? (Kn.current = 0, fr()) : Kn.current = M;
  }, [fr]), Ot = Re !== null, hr = Ot ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", gn = `${o ? `${o} w-full` : "max-w-xl w-full"}`, [pr, yn] = oe(null);
  le(() => {
    if (!n || u !== "visible-if-needed") {
      yn(null);
      return;
    }
    const M = ue.current ?? null;
    if (M)
      return Xa(M, (Y) => {
        yn((J) => {
          const he = Math.max(0, Math.floor(Y.usable.height - be * 2));
          return J === he ? J : he;
        });
      });
  }, [n, u]);
  const vn = u === "visible-if-needed", so = vn ? pr ?? (() => {
    const M = ue.current ?? null;
    return M ? Math.max(0, Math.floor(Za(M).usable.height - be * 2)) : 0;
  })() : null, Bt = {
    ...Ot ? { left: Re.left, top: Re.top } : {},
    width: `min(100%, calc(100dvw - ${be * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...vn ? { maxHeight: `${so}px`, overflowY: "auto" } : fe ? {} : { maxHeight: `calc(100dvh - ${be * 2}px)` }
  }, mr = ae((M) => {
    if (M.key !== "Enter" || M.shiftKey || M.metaKey || M.ctrlKey || M.altKey) return;
    const Y = M.target, J = R.current;
    if (!(!!Y.closest("[data-modal-close]") || !!J && J.contains(Y) && !!Y.closest('button, a, [role="button"]')) && Y.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !J) return;
    const ye = Array.from(J.querySelectorAll("button[data-modal-confirm]")), Ee = ye.length > 0 ? ye : Array.from(J.querySelectorAll("button")), ze = Ee[Ee.length - 1];
    !ze || ze.disabled || (M.preventDefault(), ze.click());
  }, []);
  return /* @__PURE__ */ m(Qa, { theme: x, children: /* @__PURE__ */ m(Ut.Root, { open: n, onOpenChange: (M) => {
    M || Bn();
  }, children: /* @__PURE__ */ z(Ut.Portal, { container: te ?? void 0, children: [
    /* @__PURE__ */ m(
      Ut.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${cr ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (M) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (M.preventDefault(), h && Bn());
        }
      }
    ),
    /* @__PURE__ */ z(
      Ut.Content,
      {
        ref: E,
        "aria-modal": "true",
        onCloseAutoFocus: io,
        onKeyDown: mr,
        onInteractOutside: (M) => {
          h || M.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": vn ? "visible-if-needed" : void 0,
        "data-mode": y,
        "data-accent": S,
        "data-surface": b,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${hr} ${gn}`,
        style: { touchAction: "manipulation", colorScheme: y, ...Object.keys(Bt).length > 0 ? Bt : {} },
        children: [
          c ? /* @__PURE__ */ z(
            "div",
            {
              style: ie,
              className: `flex items-center justify-between ${Lt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (M) => {
                _ || je(M);
              },
              onPointerMove: mn,
              onPointerUp: dr,
              onClick: nt,
              children: [
                /* @__PURE__ */ m(Ut.Title, { style: ke, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                d && /* @__PURE__ */ m(
                  pi,
                  {
                    iconSize: U,
                    boxSize: P,
                    marginY: se,
                    marginRight: X
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ z(
            "div",
            {
              style: F,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Lt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (M) => {
                _ || je(M);
              },
              onPointerMove: mn,
              onPointerUp: dr,
              onClick: nt,
              children: [
                /* @__PURE__ */ z("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ m(Ut.Title, { style: q, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ z("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ z("button", { onClick: a, style: Se, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ m(Xn, { style: { width: Ye, height: Ye } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ m(
                    pi,
                    {
                      iconSize: K,
                      boxSize: P,
                      marginY: Q,
                      marginRight: W
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ m("div", { ref: C, "data-testid": "modal-body", style: c ? Z : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          i && /* @__PURE__ */ m("div", { ref: R, style: c ? de : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-2", children: i }) : i })
        ]
      }
    )
  ] }) }) });
}
function Co({ children: n }) {
  const e = kt(), t = G(20, 24, e), r = G(8, 12, e);
  return /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const yu = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", vu = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, xu = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function _t({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...o
}) {
  const i = Lo({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ m(
    "button",
    {
      type: r,
      style: i,
      className: `${yu} ${n === "hero" ? vu[e] : xu[n]} ${t}`,
      ...o
    }
  );
}
function bu(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function wu(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function Cm({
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
  width: d = "max-w-2xl",
  variant: h = "simple",
  allCategoryLabel: f = "All",
  showInsert: p = !0,
  onReferenceLine: g,
  onCopy: v,
  entryAction: x,
  readOnly: y = !1
}) {
  const [b, S] = oe(""), [w, C] = oe("all"), [R, k] = oe(null), [N, D] = oe(null), $ = O(null), j = O(null), H = O(null), I = sn().replace(/[^a-zA-Z0-9_-]/g, ""), B = Ie(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), K = Ie(() => As(t, b), [t, b]), U = Ie(() => So(K, B), [B, K]), P = Ie(() => So(t, B), [t, B]), Q = Ie(
    () => [
      { key: "all", label: f },
      ...P.map((E) => ({ key: E.key, label: E.label }))
    ],
    [P, f]
  ), se = Ie(() => {
    const E = { all: K.length };
    for (const te of K) {
      const pe = En(te);
      E[pe] = (E[pe] ?? 0) + 1;
    }
    return E;
  }, [K]), W = Ie(
    () => w === "all" ? K : K.filter((E) => En(E) === w),
    [w, K]
  ), X = Ie(
    () => W.find((E) => E.key === R) ?? W[0] ?? null,
    [R, W]
  ), Me = X ? W.findIndex((E) => E.key === X.key) : -1, Ye = p && !!g;
  if (le(() => {
    n && (S(""), C("all"), k(null), D(null));
  }, [n]), le(() => {
    h === "book" && (!R && W.length > 0 || R && W.length > 0 && !W.some((E) => E.key === R)) && k(W[0].key);
  }, [R, h, W]), le(() => {
    var te, pe;
    if (h !== "book" || Me < 0) return;
    const E = (te = j.current) == null ? void 0 : te.querySelector(`[data-formula-browser-index="${Me}"]`);
    (pe = E == null ? void 0 : E.scrollIntoView) == null || pe.call(E, { block: "nearest" });
  }, [w, b, Me, h]), le(() => () => {
    H.current && window.clearTimeout(H.current);
  }, []), !n) return null;
  const ve = (E) => {
    E.disabled || r(E) === !1 || o && e();
  };
  if (h === "simple")
    return /* @__PURE__ */ m(
      Lr,
      {
        open: !0,
        onClose: e,
        title: i,
        icon: s,
        width: d,
        footer: /* @__PURE__ */ m(Co, { children: /* @__PURE__ */ m(_t, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ z("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ m(
            "input",
            {
              type: "text",
              value: b,
              onChange: (E) => S(E.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              className: `w-full ${Cn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          U.length === 0 ? /* @__PURE__ */ m("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ m("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: U.map((E) => /* @__PURE__ */ z("section", { "data-formula-browser-group": E.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ m("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: E.label }),
            /* @__PURE__ */ m("ul", { role: "list", className: "flex flex-col gap-0.5", children: E.entries.map((te) => /* @__PURE__ */ m("li", { children: /* @__PURE__ */ m(
              "button",
              {
                type: "button",
                disabled: te.disabled,
                "data-formula-browser-entry": te.key,
                onClick: () => ve(te),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ z("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ m("span", { className: "block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]", children: te.label }),
                  te.detail && /* @__PURE__ */ m("span", { className: "block text-xs text-[color:var(--ui-text-muted)]", children: te.detail }),
                  te.example && /* @__PURE__ */ m("code", { className: "mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]", children: te.example })
                ] })
              }
            ) }, te.key)) })
          ] }, E.key)) })
        ] })
      }
    );
  const ee = (E) => x ? E.disabled ? "none" : x(E) : cu(E, { showInsert: p, canReferenceLine: Ye }), F = (E) => {
    if (!E) return null;
    const te = ee(E);
    if (te === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ m(ni, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (te === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ m(ni, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (te === "copy") {
      const pe = N === E.key;
      return {
        kind: "copy",
        label: pe ? "Copied" : "Copy syntax",
        icon: pe ? /* @__PURE__ */ m(Xr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ m(as, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, q = (E, te = F(E)) => {
    var pe;
    if (!(!E || !te)) {
      if (te.kind === "insert") {
        if (y || r(E) === !1) return;
        o && e();
        return;
      }
      if (te.kind === "reference") {
        if (y) return;
        g == null || g(), o && e();
        return;
      }
      if (te.kind === "copy") {
        const ue = E.copyText ?? E.insert ?? E.key;
        v ? v(ue, E) : typeof navigator < "u" && ((pe = navigator.clipboard) != null && pe.writeText) && navigator.clipboard.writeText(ue).catch(() => {
        }), D(E.key), H.current && window.clearTimeout(H.current), H.current = window.setTimeout(() => D(null), 1500);
      }
    }
  }, ie = () => {
    var E;
    (E = $.current) == null || E.focus();
  }, ke = (E) => {
    k(E.key), ie();
  }, Z = (E) => {
    if (W.length === 0) return;
    const te = Me >= 0 ? Me : 0, pe = Math.max(0, Math.min(W.length - 1, te + E));
    k(W[pe].key);
  }, de = (E) => {
    if (!$t(E)) {
      if (E.key === "ArrowDown") {
        E.preventDefault(), Z(1);
        return;
      }
      if (E.key === "ArrowUp") {
        E.preventDefault(), Z(-1);
        return;
      }
      if (E.key === "Home" && E.target === $.current) {
        E.preventDefault(), W.length > 0 && k(W[0].key);
        return;
      }
      if (E.key === "End" && E.target === $.current) {
        E.preventDefault(), W.length > 0 && k(W[W.length - 1].key);
        return;
      }
      if (E.key === "Enter") {
        if (E.target.tagName === "BUTTON") return;
        E.preventDefault(), q(X);
      }
    }
  }, Se = (E) => `${I}-row-${E}`, me = (E) => {
    var pe;
    const te = En(E);
    return ((pe = Q.find((ue) => ue.key === te)) == null ? void 0 : pe.label) ?? te;
  }, Ae = F(X), xe = X ? /* @__PURE__ */ z(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ m("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: me(X) }),
        /* @__PURE__ */ m("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: X.label }),
        X.result && /* @__PURE__ */ m(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${wu(X.result.tone)}`,
            "data-formula-browser-result": !0,
            children: X.result.text
          }
        ),
        X.detail && /* @__PURE__ */ m("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: X.detail }),
        X.example && /* @__PURE__ */ z(
          "div",
          {
            className: "mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2",
            "data-formula-browser-example": !0,
            children: [
              /* @__PURE__ */ m("div", { className: "text-[9.5px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Example" }),
              /* @__PURE__ */ m("code", { className: "mt-1 block whitespace-pre-wrap break-words font-mono text-[11.5px] leading-snug text-[color:var(--ui-text-strong)]", children: X.example })
            ]
          }
        )
      ]
    }
  ) : /* @__PURE__ */ m(
    "div",
    {
      className: "flex min-h-0 flex-col items-center justify-center overflow-y-auto border-t border-[color:var(--ui-border)] p-4 text-center md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: /* @__PURE__ */ m("p", { className: "text-[11.5px] text-[color:var(--ui-text-faint)]", children: "Select an entry to see details." })
    }
  );
  return /* @__PURE__ */ m(
    Lr,
    {
      open: !0,
      onClose: e,
      title: i,
      icon: s,
      width: d,
      footer: /* @__PURE__ */ m(Co, { children: /* @__PURE__ */ z("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
        /* @__PURE__ */ z("div", { className: "hidden min-w-0 flex-1 items-center gap-3 text-[10.5px] text-[color:var(--ui-text-faint)] sm:flex", children: [
          /* @__PURE__ */ z("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "↑↓" }),
            " Select"
          ] }),
          /* @__PURE__ */ z("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "↵" }),
            " ",
            p ? "Insert" : "Copy"
          ] }),
          /* @__PURE__ */ z("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "Esc" }),
            " Close"
          ] })
        ] }),
        /* @__PURE__ */ z("div", { className: "ml-auto flex items-center gap-2", children: [
          /* @__PURE__ */ m(_t, { variant: "ghost", onClick: e, children: "Close" }),
          Ae && /* @__PURE__ */ z(
            _t,
            {
              variant: "hero",
              onClick: () => q(X, Ae),
              disabled: y && Ae.kind !== "copy",
              "data-formula-browser-action": Ae.kind,
              children: [
                Ae.icon,
                " ",
                Ae.label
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
          onKeyDown: de,
          children: [
            /* @__PURE__ */ z("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ m(
                "input",
                {
                  ref: $,
                  className: `${Cn("md")} w-full`,
                  value: b,
                  onChange: (E) => {
                    S(E.target.value), C("all"), k(null), D(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${I}-listbox`,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": Me >= 0 ? Se(Me) : void 0,
                  autoFocus: !0,
                  spellCheck: !1,
                  "data-formula-browser-search": !0
                }
              ),
              /* @__PURE__ */ m("div", { className: "mt-2 md:hidden", children: /* @__PURE__ */ m(
                "select",
                {
                  value: w,
                  onChange: (E) => C(E.target.value),
                  "aria-label": "Formula browser category",
                  className: `${Cn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: Q.map((E) => /* @__PURE__ */ z("option", { value: E.key, children: [
                    E.label,
                    " (",
                    se[E.key] ?? 0,
                    ")"
                  ] }, E.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ z("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              W.length,
              " ",
              W.length === 1 ? "result" : "results",
              b.trim() ? ` for ${b.trim()}` : ""
            ] }),
            /* @__PURE__ */ z("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ m(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: Q.map((E) => {
                    const te = w === E.key;
                    return /* @__PURE__ */ z(
                      "button",
                      {
                        type: "button",
                        onClick: () => C(E.key),
                        "aria-pressed": te,
                        "data-formula-browser-category": E.key,
                        className: `flex h-8 shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left text-[11.5px] ${te ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                        children: [
                          /* @__PURE__ */ m("span", { className: "truncate", children: E.label }),
                          /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: se[E.key] ?? 0 })
                        ]
                      },
                      E.key
                    );
                  })
                }
              ),
              /* @__PURE__ */ m(
                "div",
                {
                  ref: j,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${I}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: W.length === 0 ? /* @__PURE__ */ z("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ m("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: b.trim() ? `No matches for “${b.trim()}”.` : l }),
                    b.trim() && /* @__PURE__ */ m(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          S(""), C("all"), k(null), D(null), ie();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : W.map((E, te) => {
                    var Te, Re;
                    const pe = (X == null ? void 0 : X.key) === E.key, ue = E.summary ?? ((Te = E.result) == null ? void 0 : Te.text) ?? "", ce = E.summaryTone ?? ((Re = E.result) == null ? void 0 : Re.tone) ?? "normal";
                    return /* @__PURE__ */ z(
                      "button",
                      {
                        type: "button",
                        id: Se(te),
                        role: "option",
                        "aria-selected": pe,
                        disabled: E.disabled,
                        "data-formula-browser-row": E.key,
                        "data-formula-browser-index": te,
                        "data-formula-browser-entry": E.key,
                        onClick: () => ke(E),
                        onDoubleClick: () => q(E),
                        className: `flex h-[34px] w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${pe ? "bg-[var(--ui-item-hover-bg)]" : "hover:bg-[var(--ui-item-hover-bg)]"}`,
                        children: [
                          /* @__PURE__ */ m(
                            "span",
                            {
                              className: "min-w-0 flex-1 truncate font-mono text-[12px] text-[color:var(--ui-text-strong)]",
                              title: E.label,
                              children: E.label
                            }
                          ),
                          ue && /* @__PURE__ */ m(
                            "span",
                            {
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${bu(ce)}`,
                              title: ue,
                              children: ue
                            }
                          )
                        ]
                      },
                      E.key
                    );
                  })
                }
              ),
              xe
            ] })
          ]
        }
      )
    }
  );
}
const Is = ml(null);
function Nm() {
  const n = pl(Is);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Mm({ children: n, theme: e, accent: t, surface: r }) {
  const [o, i] = oe(null), [s, a] = oe(!1), l = O(null), c = kt(), u = G(16, 20, c), d = G(12, 14, c), h = ns(), f = O(o);
  f.current = o;
  const p = ae(() => {
    const w = f.current;
    w && (w.kind === "confirm" ? w.resolve(!1) : w.kind === "prompt" ? w.resolve(null) : w.resolve());
  }, []), g = ae((w) => {
    if (w.suppressKey) {
      const C = localStorage.getItem(w.suppressKey);
      if (C && Date.now() < parseInt(C, 10))
        return Promise.resolve(!0);
    }
    return new Promise((C) => {
      p(), a(!1), i({ kind: "confirm", options: w, resolve: C });
    });
  }, [p]), v = ae((w) => new Promise((C) => {
    p(), i({ kind: "prompt", options: w, resolve: C });
  }), [p]), x = ae((w) => new Promise((C) => {
    p(), i({ kind: "alert", options: w, resolve: C });
  }), [p]);
  le(() => {
    if (o) {
      const w = setTimeout(() => {
        var C;
        return (C = l.current) == null ? void 0 : C.focus();
      }, 50);
      return () => clearTimeout(w);
    }
  }, [o]);
  const y = ae(() => {
    var w, C;
    if (o) {
      if (o.kind === "confirm") {
        const R = o.options;
        R.suppressKey && s && localStorage.setItem(R.suppressKey, String(Date.now() + 864e5)), o.resolve(!0);
      } else o.kind === "prompt" ? o.resolve(((C = (w = l.current) == null ? void 0 : w.value) == null ? void 0 : C.trim()) || null) : o.resolve();
      i(null);
    }
  }, [o, s]), b = o !== null;
  le(() => {
    if (!b) return;
    const w = (C) => {
      C.key !== "Enter" || C.shiftKey || C.metaKey || C.ctrlKey || C.altKey || (C.preventDefault(), C.stopImmediatePropagation(), !$t(C) && y());
    };
    return document.addEventListener("keydown", w, !0), () => document.removeEventListener("keydown", w, !0);
  }, [b, y]);
  const S = ae(() => {
    o && (o.kind === "confirm" ? o.resolve(!1) : o.kind === "prompt" ? o.resolve(null) : o.resolve(), i(null));
  }, [o]);
  return /* @__PURE__ */ z(Is.Provider, { value: { confirm: g, prompt: v, alert: x }, children: [
    n,
    b && /* @__PURE__ */ m(
      Lr,
      {
        open: !0,
        onClose: S,
        closable: (o == null ? void 0 : o.kind) !== "alert",
        dismissOnBackdrop: (o == null ? void 0 : o.kind) !== "alert",
        title: (o == null ? void 0 : o.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: o && /* @__PURE__ */ z(qt, { children: [
          o.kind !== "alert" && /* @__PURE__ */ m(_t, { variant: "ghost", onClick: S, children: "Cancel" }),
          o.kind === "alert" ? /* @__PURE__ */ m(_t, { onClick: y, children: "OK" }) : o.kind === "confirm" ? /* @__PURE__ */ m(
            _t,
            {
              "data-modal-confirm": !0,
              variant: o.options.danger ? "danger-solid" : "hero",
              onClick: y,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ m(_t, { "data-modal-confirm": !0, onClick: y, children: "Save" })
        ] }),
        children: /* @__PURE__ */ z("div", { className: "flex flex-col", style: { gap: u }, children: [
          (o == null ? void 0 : o.options.message) && /* @__PURE__ */ m("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: o.options.message }),
          (o == null ? void 0 : o.kind) === "confirm" && o.options.suppressKey && /* @__PURE__ */ m(
            rs,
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
const ku = 500, Su = 250, Cu = 5, yt = 88, gi = 4;
function Nu(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const o = performance.now(), i = (s) => {
    const a = s - o, l = Math.min(a / e, 1);
    t.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(i);
  };
  requestAnimationFrame(i);
}
function Mu({ x: n, y: e, ms: t }) {
  const r = O(null), o = Jr();
  return le(() => {
    r.current && Nu(r.current, t);
  }, [t]), Zr(
    /* @__PURE__ */ m(
      "div",
      {
        style: {
          position: "fixed",
          left: n - yt / 2,
          top: e - yt / 2,
          width: yt,
          height: yt,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ z("svg", { ref: r, width: yt, height: yt, viewBox: `0 0 ${yt} ${yt}`, children: [
          /* @__PURE__ */ m(
            "circle",
            {
              cx: yt / 2,
              cy: yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: gi + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ m(
            "circle",
            {
              cx: yt / 2,
              cy: yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: gi,
              strokeLinecap: "round",
              style: { transform: "rotate(-90deg)", transformOrigin: "center" }
            }
          )
        ] })
      }
    ),
    o ?? document.body
  );
}
function Em() {
  return { "data-no-longpress": "true" };
}
function Eu(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Tm({
  children: n,
  showRing: e = !0,
  longPressMs: t = ku,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: o,
  onLongPress: i
}) {
  const [s, a] = oe(null), l = es(), c = O(null), u = O(null), d = O({ x: 0, y: 0, target: null }), h = O(!1), f = Math.min(Su, t * 0.5), p = O(o);
  p.current = o;
  const g = O(i);
  return g.current = i, le(() => {
    if (!et || !l) return;
    const v = (S) => {
      if (!wo(S.pointerType) || S.button !== 0) return;
      const w = S.target;
      if (!w.closest(r) || (p.current ? !p.current(w) : Eu(w))) return;
      const C = S.clientX, R = S.clientY;
      d.current = { x: C, y: R, target: S.target }, h.current = !0, e && (u.current = setTimeout(() => a({ x: C, y: R }), f)), c.current = setTimeout(() => {
        if (!h.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const k = d.current.target;
        if (!k) return;
        const N = g.current;
        if (N) {
          N(k, C, R);
          return;
        }
        const D = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: C,
          clientY: R,
          button: 2,
          view: window
        });
        k.dispatchEvent(D);
      }, t);
    }, x = (S) => {
      if (!h.current || c.current === null) return;
      const w = S.clientX - d.current.x, C = S.clientY - d.current.y;
      Math.sqrt(w * w + C * C) > Cu && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), h.current = !1, a(null));
    }, y = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), h.current = !1, a(null);
    }, b = (S) => {
      wo(S.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), h.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", v), l.addEventListener("pointermove", x), l.addEventListener("pointerup", y), l.addEventListener("pointercancel", y), l.addEventListener("pointerleave", b), () => {
      l.removeEventListener("pointerdown", v), l.removeEventListener("pointermove", x), l.removeEventListener("pointerup", y), l == null || l.removeEventListener("pointercancel", y), l == null || l.removeEventListener("pointerleave", b), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, t, f, r]), /* @__PURE__ */ z(qt, { children: [
    n,
    e && s && /* @__PURE__ */ m(Mu, { x: s.x, y: s.y, ms: t - f })
  ] });
}
function Am() {
  const n = tl();
  return nl ? n === null || wo(n) : !1;
}
const Tu = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Au = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Ru = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Rm({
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
        ...e ? Ru : n ? Au : Tu,
        ...t
      },
      ...s,
      children: i
    }
  );
}
const Iu = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Ou = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Im({ selected: n, onChange: e, theme: t, showChips: r = !0, className: o = "", initialView: i }) {
  const s = wt(), a = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!i) return l;
    const T = /* @__PURE__ */ new Date(i + "T00:00:00");
    return isNaN(T.getTime()) ? l : T;
  })(), u = Et(l.getFullYear(), l.getMonth(), l.getDate()), [d, h] = oe(c.getFullYear()), [f, p] = oe(c.getMonth()), [g, v] = oe("days"), [x, y] = oe(null), [b, S] = oe(() => Et(c.getFullYear(), c.getMonth(), c.getDate())), w = O(/* @__PURE__ */ new Map()), C = O(/* @__PURE__ */ new Map()), R = O(/* @__PURE__ */ new Map()), k = O(null), N = O(null), D = O(null), $ = Ie(() => new Set(n), [n]), j = (T) => {
    $.has(T) ? e(n.filter((_) => _ !== T)) : e([...n, T]);
  }, H = (T) => {
    const _ = n.indexOf(T);
    D.current = { index: Math.max(_, 0), removedKey: T }, j(T);
  }, I = Ie(() => {
    const T = ln(d, f), _ = new Date(d, f, 1).getDay(), ge = [];
    for (let fe = 0; fe < _; fe++) ge.push({ key: `pad-${fe}`, day: 0, empty: !0 });
    for (let fe = 1; fe <= T; fe++) ge.push({ key: Et(d, f, fe), day: fe, empty: !1 });
    return ge;
  }, [d, f]), B = `${d}-${String(f + 1).padStart(2, "0")}-`, K = (T) => T.startsWith(B), U = n.find(K), P = K(b) ? b : K(u) ? u : U ?? Et(d, f, 1), Q = (T) => {
    const _ = w.current.get(T);
    return _ ? (_.focus(), !0) : !1;
  };
  le(() => {
    if (g !== "days") return;
    const T = k.current;
    if (!T) return;
    const _ = w.current.get(T);
    _ && (k.current = null, _.focus());
  }, [g, d, f, I]), le(() => {
    if (g !== "months") return;
    const T = N.current;
    if (T == null) return;
    const _ = C.current.get(T);
    _ && (N.current = null, _.focus());
  }, [g, d, f]), le(() => {
    const T = D.current;
    if (!T || n.includes(T.removedKey)) return;
    D.current = null;
    const _ = n[Math.min(T.index, n.length - 1)], ge = _ != null ? R.current.get(_) : void 0;
    if (ge) {
      ge.focus();
      return;
    }
    if (g === "days") {
      const fe = K(T.removedKey) ? T.removedKey : P;
      fe !== b && S(fe);
      const gt = w.current.get(fe);
      gt && gt.focus();
    } else {
      const fe = C.current.get(f);
      fe && fe.focus();
    }
  }, [n, g, d, f, b, P]);
  const se = (T) => h((_) => Math.max(vt, Math.min(xt, _ + T))), W = (T) => {
    const _ = ks(d, f, T);
    if (_.year === d && _.month === f) return;
    const ge = nn(P), fe = Math.min((ge == null ? void 0 : ge.day) ?? 1, ln(_.year, _.month));
    h(_.year), p(_.month), S(Et(_.year, _.month, fe));
  }, X = () => {
    if (x === null) return;
    const T = parseInt(x, 10);
    !isNaN(T) && T >= vt && T <= xt && h(T), y(null);
  }, Me = () => {
    N.current = f, v("months");
  }, Ye = (T) => {
    p(T), v("days");
    const _ = `${d}-${String(T + 1).padStart(2, "0")}-`;
    let fe = n.find((gt) => gt.startsWith(_)) ?? (d === l.getFullYear() && T === l.getMonth() ? u : Et(d, T, 1));
    nn(fe) || (fe = Et(d, T, 1)), S(fe), k.current = fe;
  }, ve = () => {
    h(l.getFullYear()), p(l.getMonth()), v("days"), S(u), k.current = u;
  }, ee = (T) => {
    const _ = nn(T);
    _ && (S(T), _.year !== d || _.month !== f ? (k.current = T, h(_.year), p(_.month)) : Q(T));
  }, F = (T, _) => {
    if (T.altKey || T.ctrlKey || T.metaKey || !Fc(T.key)) return;
    T.preventDefault();
    const ge = Lc(_, T.key, { shiftKey: T.shiftKey });
    ge !== _ && ee(ge);
  }, q = (T) => n.some((_) => _.startsWith(`${d}-${String(T + 1).padStart(2, "0")}`)), ie = kt(), ke = G(4, 8, ie), Z = G(16, 20, ie), de = G(10, 11, ie), Se = G(6, 8, ie), me = G(12, 14, ie), Ae = G(6, 10, ie), xe = G(12, 14, ie), E = G(8, 12, ie), te = G(10, 12, ie), pe = G(6, 10, ie), ue = G(2, 6, ie), ce = G(64, 80, ie), Te = { padding: ke }, Re = { width: Z, height: Z }, $e = { fontSize: de, paddingTop: Se, paddingBottom: Se }, Ue = { fontSize: me, paddingTop: Ae, paddingBottom: Ae }, Ne = { fontSize: xe, paddingTop: E, paddingBottom: E }, tt = { fontSize: te, padding: `${ue}px ${pe}px` }, lt = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Xe = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ z("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${o}`, children: [
    /* @__PURE__ */ z("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? se(-1) : W(-1),
          style: Te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ m(yl, { style: Re })
        }
      ),
      g === "days" ? /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: Me,
          "aria-label": `${Wn(d, f)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: Wn(d, f)
        }
      ) : /* @__PURE__ */ m(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: x ?? String(d),
          onChange: (T) => y(T.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (T) => T.target.select(),
          onBlur: X,
          onKeyDown: (T) => {
            T.key === "Enter" && (T.preventDefault(), X()), T.key === "Escape" && y(null);
          },
          style: { width: ce },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? se(1) : W(1),
          style: Te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ m(cs, { style: Re })
        }
      )
    ] }),
    /* @__PURE__ */ m("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: Wn(d, f) }),
    g === "months" ? /* @__PURE__ */ z("div", { children: [
      /* @__PURE__ */ m("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Ou.map((T, _) => /* @__PURE__ */ z(
        "button",
        {
          ref: (ge) => {
            ge ? C.current.set(_, ge) : C.current.delete(_);
          },
          type: "button",
          onClick: () => Ye(_),
          "aria-label": Wn(d, _),
          "aria-current": _ === f ? "true" : void 0,
          style: Ne,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${_ === f ? lt : Xe}`,
          children: [
            T,
            q(_) && /* @__PURE__ */ m("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${_ === f ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        T
      )) }),
      /* @__PURE__ */ m("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: ve,
          style: { paddingTop: Ae, paddingBottom: Ae, fontSize: me },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ z(
      "div",
      {
        role: "group",
        "aria-label": Wn(d, f),
        className: "grid grid-cols-7 text-center",
        children: [
          Iu.map((T) => /* @__PURE__ */ m("div", { "aria-hidden": "true", style: $e, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: T }, T)),
          I.map((T) => T.empty ? /* @__PURE__ */ m("div", {}, T.key) : /* @__PURE__ */ m(
            "button",
            {
              ref: (_) => {
                _ ? w.current.set(T.key, _) : w.current.delete(T.key);
              },
              type: "button",
              onClick: () => j(T.key),
              onFocus: () => S(T.key),
              onKeyDown: (_) => F(_, T.key),
              tabIndex: T.key === P ? 0 : -1,
              "aria-pressed": $.has(T.key),
              "aria-current": T.key === u ? "date" : void 0,
              "aria-label": Wc(d, f, T.day, { today: T.key === u }),
              style: Ue,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${$.has(T.key) ? lt : Xe}`,
              children: T.day
            },
            T.key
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
      /* @__PURE__ */ m("div", { className: "flex flex-wrap gap-1", children: n.map((T) => {
        const _ = /* @__PURE__ */ new Date(T + "T00:00:00"), ge = _.getFullYear() === l.getFullYear() ? _.toLocaleString("default", { month: "short", day: "numeric" }) : _.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ z(
          "button",
          {
            ref: (fe) => {
              fe ? R.current.set(T, fe) : R.current.delete(T);
            },
            type: "button",
            onClick: () => H(T),
            "aria-label": `Remove ${ge} — ${Kc(T)}`,
            style: tt,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              ge,
              /* @__PURE__ */ m("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          T
        );
      }) })
    ] })
  ] });
}
function Om({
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
  theme: d,
  className: h = ""
}) {
  const f = (S) => e instanceof Set ? e.has(S) : e.includes(S), p = kt(), g = G(12, 16, p), v = G(8, 12, p), x = G(12, 14, p), y = G(16, 20, p), b = r != null || o != null;
  return /* @__PURE__ */ z("div", { className: h, ...d ? { "data-theme": d } : {}, children: [
    b && /* @__PURE__ */ z("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ m("span", { className: "ui-checklist-title", children: r }),
      o != null && /* @__PURE__ */ m("button", { type: "button", disabled: c, onClick: o, className: "ui-checklist-toggleall", children: s ?? (i ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ z(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((S) => {
            const w = f(S.id), C = /* @__PURE__ */ m(rl, { checked: w, size: y });
            return /* @__PURE__ */ z(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => t(S.id),
                "aria-pressed": w,
                className: `ui-checklist-item ${w ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: x },
                ...S.dataProps,
                children: [
                  u === "leading" && C,
                  S.leading != null && /* @__PURE__ */ m("span", { className: "ui-checklist-leading", children: S.leading }),
                  /* @__PURE__ */ m("span", { className: "ui-checklist-label", children: S.label }),
                  S.secondary != null && /* @__PURE__ */ m("span", { className: "ui-checklist-secondary", children: S.secondary }),
                  u === "trailing" && /* @__PURE__ */ m("span", { className: "ml-auto flex shrink-0", children: C })
                ]
              },
              S.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ m("div", { className: "ui-checklist-empty", children: a })
        ]
      }
    )
  ] });
}
function Dm({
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
  className: d = ""
}) {
  const h = kt(), f = l ? 10 : G(12, 16, h), p = l ? 6 : G(8, 12, h), g = l ? 12 : G(12, 14, h), v = l ? 14 : G(16, 20, h), x = sn(), y = sn(), b = i ?? (r != null ? y : void 0);
  return /* @__PURE__ */ z("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ m("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ m("span", { id: y, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ z(
      "div",
      {
        role: "radiogroup",
        "aria-label": b ? void 0 : o,
        "aria-labelledby": b,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((S) => {
            const w = e === S.id;
            return /* @__PURE__ */ z(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${w ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${p}px ${f}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ m(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: x,
                      value: String(S.id),
                      checked: w,
                      disabled: c,
                      onChange: () => t(S.id)
                    }
                  ),
                  /* @__PURE__ */ m("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: w && /* @__PURE__ */ m("span", { className: "ui-radio-dot" }) }),
                  S.leading != null && /* @__PURE__ */ m("span", { className: "ui-checklist-leading", children: S.leading }),
                  /* @__PURE__ */ m("span", { className: "ui-checklist-label", children: S.label }),
                  S.secondary != null && /* @__PURE__ */ m("span", { className: "ui-checklist-secondary", children: S.secondary })
                ]
              },
              S.id
            );
          }),
          n.length === 0 && /* @__PURE__ */ m("div", { className: "ui-checklist-empty", children: s })
        ]
      }
    )
  ] });
}
const zm = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: o = "visible",
  offset: i = 8
}) => {
  const s = Fo(), { refs: a, floatingStyles: l } = Ol({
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
          var y;
          if (o !== "visible") return {};
          const u = (y = c.elements.floating.ownerDocument) == null ? void 0 : y.defaultView;
          if (!u) return {};
          const d = c.rects.reference, h = Math.max(d.x, 0), f = Math.max(d.y, 0), p = Math.min(d.x + d.width, u.innerWidth), g = Math.min(d.y + d.height, u.innerHeight);
          if (p <= h || g <= f) return {};
          const v = r === "left" ? p - (d.x + d.width) : r === "right" ? h - d.x : 0, x = r === "top" ? f - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: c.x + v, y: c.y + x };
        }
      },
      zl(i),
      $l({ padding: 8 }),
      Pl({ padding: 8 }),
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
          const d = c.rects.floating.width, h = c.rects.floating.height, f = Math.max(8, Math.min(c.x, u.innerWidth - d - 8)), p = Math.max(8, Math.min(c.y, u.innerHeight - h - 8));
          return { x: f, y: p };
        }
      }
    ],
    whileElementsMounted: Dl
  });
  return dt(() => {
    t && a.setReference(t);
  }, [t, a]), /* @__PURE__ */ z(qt, { children: [
    !t && /* @__PURE__ */ m("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Zr(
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
}, Du = 250;
function zu(n, e, t) {
  const [r, o] = qe.useState(null), [i, s] = qe.useState(!1), a = qe.useRef(null), l = qe.useRef(t);
  l.current = t;
  const c = qe.useCallback(() => {
    var h;
    const d = (h = e.current) == null ? void 0 : h[l.current];
    d && o({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  qe.useLayoutEffect(() => {
    c();
  }, [t, c]), qe.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const h = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), Du), c();
    }, f = new ResizeObserver(h);
    f.observe(d);
    for (const p of e.current ?? []) p && f.observe(p);
    return () => {
      f.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [n, e, c]);
  const u = qe.useMemo(
    () => {
      var d;
      return typeof window < "u" && !!((d = window.matchMedia) != null && d.call(window, "(prefers-reduced-motion: reduce)").matches);
    },
    []
  );
  return {
    style: r ? { left: 0, width: r.width, transform: `translateX(${r.left}px)` } : null,
    motionClass: u || i ? "" : "transition-[transform,width] duration-200 ease-out"
  };
}
function eo() {
  const n = kt(), e = et, t = e ? G(28, 40, n) : 28, r = e ? G(28, 40, n) : 28, o = e ? G(10, 14, n) : 10, i = e ? G(10, 14, n) : 10, s = e ? G(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${o}px`, fontSize: i },
    input: { height: r, padding: `0 ${s}px`, fontSize: et ? "max(16px, 1rem)" : i }
  };
}
const $m = et ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", $u = et ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", wr = et ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Pu = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Pm = et ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Fm = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Lm = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Fu = et ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Bm = et ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Os = et ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Lu = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Bu = et ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", kr = ({ onClick: n, disabled: e, title: t, className: r = $u, children: o }) => {
  const i = eo();
  return /* @__PURE__ */ m(Zt, { content: t, children: /* @__PURE__ */ m("button", { onClick: n, disabled: e, "aria-label": t, style: i.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: o }) });
}, Sr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Km = ({ value: n, options: e, onChange: t, disabled: r, active: o, stretch: i, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: h }) => {
  const f = wt(), p = l ?? ol(f), g = l === "blue" || l === "emerald" ? l : (f == null ? void 0 : f.accent) ?? "zinc", v = { "data-mode": p === "dark" ? "dark" : "light", "data-accent": g }, x = eo(), y = kt(), b = s && !et ? 24 : x.control.height, S = Lo({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), w = et ? S : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, C = ($) => o ? o($) : n === $, R = qe.useRef(null), k = qe.useRef([]), N = Math.max(0, e.findIndex(($) => C($.v))), D = zu(R, k, N);
  return a === "track" ? /* @__PURE__ */ z(
    "div",
    {
      ref: R,
      role: c ? "tablist" : "group",
      "aria-label": h,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${et ? "" : s ? "h-[26px]" : "h-[30px]"} ${i ? "w-full" : ""} ${Sr.wrap}`,
      children: [
        D.style && /* @__PURE__ */ m(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Sr.pill} ${D.motionClass}`,
            style: { ...D.style, top: 2, bottom: 2 }
          }
        ),
        e.map(($, j) => {
          const H = C($.v), I = u && !!$.icon;
          return /* @__PURE__ */ m(
            "button",
            {
              ref: (B) => {
                k.current[j] = B;
              },
              ...$.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t($.v),
              title: $.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? H : void 0,
              "aria-pressed": c ? void 0 : H,
              "aria-label": $.ariaLabel ?? ($.l ? void 0 : $.title),
              style: w,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${I ? "group gap-0" : "gap-1.5"} ${i ? "flex-1" : ""} ${H ? Sr.active : Sr.idle}`,
              children: /* @__PURE__ */ m(
                il,
                {
                  icon: $.icon,
                  collapse: I,
                  iconWithLabel: d,
                  active: H,
                  gap: G(6, 8, y),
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
    /* @__PURE__ */ z("div", { ref: R, ...v, className: `relative ${Lu} bg-[var(--ui-seg-track-bg)]${i ? " w-full" : ""}`, children: [
      D.style && /* @__PURE__ */ m(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${D.motionClass}`,
          style: { ...D.style, top: 0, bottom: 0 }
        }
      ),
      e.map(($, j) => {
        const H = C($.v);
        return /* @__PURE__ */ z(
          "button",
          {
            ref: (I) => {
              k.current[j] = I;
            },
            ...$.dataProps,
            disabled: r,
            onClick: () => t($.v),
            title: $.title,
            style: { ...x.control, height: b },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${i ? "flex-1" : ""} ${H ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${$.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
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
}, jm = ({ children: n }) => /* @__PURE__ */ z("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ m("span", { className: et ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ m("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Ku = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", ju = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Wm = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ z("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ m("span", { className: t ? Ku : ju, children: n }),
  e
] }), _m = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ z("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ m("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Hm = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: o }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ z("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ m(kr, { onClick: () => r(-1), disabled: n, title: "Move up", className: wr, children: /* @__PURE__ */ m(vl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m(kr, { onClick: () => r(1), disabled: n, title: "Move down", className: wr, children: /* @__PURE__ */ m(xl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m(kr, { onClick: e, disabled: n, title: "Duplicate", className: wr, children: /* @__PURE__ */ m(bl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m("div", { className: Os }),
    /* @__PURE__ */ m(kr, { onClick: t, disabled: n, title: "Delete", className: `${wr} ${Pu}`, children: /* @__PURE__ */ m(wl, { className: "w-2.5 h-2.5" }) })
  ] })
);
var yi = Object.defineProperty, Wu = (n, e) => {
  let t = {};
  for (var r in n) yi(t, r, {
    get: n[r],
    enumerable: !0
  });
  return yi(t, Symbol.toStringTag, { value: "Module" }), t;
};
function Ze(n) {
  this.content = n;
}
Ze.prototype = {
  constructor: Ze,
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
    return o == -1 ? i.push(t || n, e) : (i[o + 1] = e, t && (i[o] = t)), new Ze(i);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Ze(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Ze([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Ze(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), o = r.content.slice(), i = r.find(n);
    return o.splice(i == -1 ? o.length : i, 0, e, t), new Ze(o);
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
    return n = Ze.from(n), n.size ? new Ze(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Ze.from(n), n.size ? new Ze(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Ze.from(n);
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
Ze.from = function(n) {
  if (n instanceof Ze) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Ze(e);
};
function Ds(n, e, t) {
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
      return l && l < s.length && l < a.length && Ps(s.charCodeAt(l - 1)) && $s(s.charCodeAt(l)) && t--, t;
    }
    if (o.content.size || i.content.size) {
      let s = Ds(o.content, i.content, t + 1);
      if (s != null)
        return s;
    }
    t += o.nodeSize;
  }
}
function zs(n, e, t, r) {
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
      let c = s.text, u = a.text, d = c.length, h = u.length;
      for (; d > 0 && h > 0 && c[d - 1] == u[h - 1]; )
        d--, h--, t--, r--;
      return d && h && d < c.length && Ps(c.charCodeAt(d - 1)) && $s(c.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = zs(s.content, a.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= l, r -= l;
  }
}
function $s(n) {
  return n >= 56320 && n < 57344;
}
function Ps(n) {
  return n >= 55296 && n < 56320;
}
class L {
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
    return new L(o, this.size + e.size);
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
    return new L(r, o);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? L.empty : e == 0 && t == this.content.length ? this : new L(this.content.slice(e, t));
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
    return o[e] = t, new L(o, i);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new L([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new L(this.content.concat(e), this.size + e.nodeSize);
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
    return Ds(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return zs(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Cr(0, e);
    if (e == this.size)
      return Cr(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let o = this.child(t), i = r + o.nodeSize;
      if (i >= e)
        return i == e ? Cr(t + 1, i) : Cr(t, r);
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
      return L.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return L.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return L.empty;
    let t, r = 0;
    for (let o = 0; o < e.length; o++) {
      let i = e[o];
      r += i.nodeSize, o && i.isText && e[o - 1].sameMarkup(i) ? (t || (t = e.slice(0, o)), t[t.length - 1] = i.withText(t[t.length - 1].text + i.text)) : t && t.push(i);
    }
    return new L(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return L.empty;
    if (e instanceof L)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new L([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
L.empty = new L([], 0);
const fo = { index: 0, offset: 0 };
function Cr(n, e) {
  return fo.index = n, fo.offset = e, fo;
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
let Oe = class No {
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
      return No.none;
    if (e instanceof No)
      return [e];
    let t = e.slice();
    return t.sort((r, o) => r.type.rank - o.type.rank), t;
  }
};
Oe.none = [];
class Zn extends Error {
}
class V {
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
    let r = Ls(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new V(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new V(Fs(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return V.empty;
    let r = t.openStart || 0, o = t.openEnd || 0;
    if (typeof r != "number" || typeof o != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new V(L.fromJSON(e, t.content), r, o);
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
    return new V(e, r, o);
  }
}
V.empty = new V(L.empty, 0, 0);
function Fs(n, e, t) {
  let { index: r, offset: o } = n.findIndex(e), i = n.maybeChild(r), { index: s, offset: a } = n.findIndex(t);
  if (o == e || i.isText) {
    if (a != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, i.copy(Fs(i.content, e - o - 1, t - o - 1)));
}
function Ls(n, e, t, r, o, i) {
  let { index: s, offset: a } = n.findIndex(e), l = n.maybeChild(s);
  if (a == e || l.isText)
    return i && r <= 0 && o <= 0 && !i.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = Ls(l.content, e - a - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? o - 1 : 0, l);
  return c && n.replaceChild(s, l.copy(c));
}
function _u(n, e, t) {
  if (t.openStart > n.depth)
    throw new Zn("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Zn("Inconsistent open depths");
  return Bs(n, e, t, 0);
}
function Bs(n, e, t, r) {
  let o = n.index(r), i = n.node(r);
  if (o == e.index(r) && r < n.depth - t.openStart) {
    let s = Bs(n, e, t, r + 1);
    return i.copy(i.content.replaceChild(o, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, a = s.content;
      return on(s, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = Hu(t, n);
      return on(i, js(n, s, a, e, r));
    }
  else return on(i, Kr(n, e, r));
}
function Ks(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Zn("Cannot join " + e.type.name + " onto " + n.type.name);
}
function Mo(n, e, t) {
  let r = n.node(t);
  return Ks(r, e.node(t)), r;
}
function rn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Gn(n, e, t, r) {
  let o = (e || n).node(t), i = 0, s = e ? e.index(t) : o.childCount;
  n && (i = n.index(t), n.depth > t ? i++ : n.textOffset && (rn(n.nodeAfter, r), i++));
  for (let a = i; a < s; a++)
    rn(o.child(a), r);
  e && e.depth == t && e.textOffset && rn(e.nodeBefore, r);
}
function on(n, e) {
  if (!n.type.validContent(e))
    throw new Zn("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function js(n, e, t, r, o) {
  let i = n.depth > o && Mo(n, e, o + 1), s = r.depth > o && Mo(t, r, o + 1), a = [];
  return Gn(null, n, o, a), i && s && e.index(o) == t.index(o) ? (Ks(i, s), rn(on(i, js(n, e, t, r, o + 1)), a)) : (i && rn(on(i, Kr(n, e, o + 1)), a), Gn(e, t, o, a), s && rn(on(s, Kr(t, r, o + 1)), a)), Gn(r, null, o, a), new L(a);
}
function Kr(n, e, t) {
  let r = [];
  if (Gn(null, n, t, r), n.depth > t) {
    let o = Mo(n, e, t + 1);
    rn(on(o, Kr(n, e, t + 1)), r);
  }
  return Gn(e, null, t, r), new L(r);
}
function Hu(n, e) {
  let t = e.depth - n.openStart, o = e.node(t).copy(n.content);
  for (let i = t - 1; i >= 0; i--)
    o = e.node(i).copy(L.from(o));
  return {
    start: o.resolveNoCache(n.openStart + t),
    end: o.resolveNoCache(o.content.size - n.openEnd - t)
  };
}
class Qn {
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
      return Oe.none;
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
        return new jr(this, e, r);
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
    return new Qn(t, r, i);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = vi.get(e);
    if (r)
      for (let i = 0; i < r.elts.length; i++) {
        let s = r.elts[i];
        if (s.pos == t)
          return s;
      }
    else
      vi.set(e, r = new Yu());
    let o = r.elts[r.i] = Qn.resolve(e, t);
    return r.i = (r.i + 1) % qu, o;
  }
}
class Yu {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const qu = 12, vi = /* @__PURE__ */ new WeakMap();
class jr {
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
const Vu = /* @__PURE__ */ Object.create(null);
let Tn = class Eo {
  /**
  @internal
  */
  constructor(e, t, r, o = Oe.none) {
    this.type = e, this.attrs = t, this.marks = o, this.content = r || L.empty;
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
    return this.type == e && Br(this.attrs, t || e.defaultAttrs || Vu) && Oe.sameSet(this.marks, r || Oe.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Eo(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Eo(this.type, this.attrs, this.content, e);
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
      return V.empty;
    let o = this.resolve(e), i = this.resolve(t), s = r ? 0 : o.sharedDepth(t), a = o.start(s), c = o.node(s).content.cut(o.pos - a, i.pos - a);
    return new V(c, o.depth - s, i.depth - s);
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
    return _u(this.resolve(e), this.resolve(t), r);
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
    return Qn.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Qn.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Ws(this.marks, e);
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
  canReplace(e, t, r = L.empty, o = 0, i = r.childCount) {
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
    this.type.checkContent(this.content), xi(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Oe.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      xi(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!Oe.sameSet(e, this.marks))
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
    let o = L.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, o, r);
  }
};
Tn.prototype.text = void 0;
class Wr extends Tn {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    if (super(e, t, null, o), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Ws(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new Wr(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Wr(this.type, this.attrs, e, this.marks);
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
function Ws(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function xi(n, e, t, r) {
  for (let o in e)
    if (!(o in n))
      throw new RangeError(`Unsupported attribute ${o} for ${t} of type ${r}`);
  for (let o in n)
    n[o].validate && n[o].validate(e[o]);
}
class cn {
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
    let r = new Ju(e, t);
    if (r.next == null)
      return cn.empty;
    let o = _s(r);
    r.next && r.err("Unexpected trailing text");
    let i = td(ed(o));
    return nd(i, r), i;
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
        return L.from(a.map((c) => c.createAndFill()));
      for (let c = 0; c < s.next.length; c++) {
        let { type: u, next: d } = s.next[c];
        if (!(u.isText || u.hasRequiredAttrs()) && o.indexOf(d) == -1) {
          o.push(d);
          let h = i(d, a.concat(u));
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
cn.empty = new cn(!0);
class Ju {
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
function _s(n) {
  let e = [];
  do
    e.push(Gu(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Gu(n) {
  let e = [];
  do
    e.push(Uu(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Uu(n) {
  let e = Qu(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = Xu(n, e);
    else
      break;
  return e;
}
function bi(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Xu(n, e) {
  let t = bi(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = bi(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function Zu(n, e) {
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
function Qu(n) {
  if (n.eat("(")) {
    let e = _s(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Zu(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function ed(n) {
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
function Hs(n, e) {
  return e - n;
}
function wi(n, e) {
  let t = [];
  return r(e), t.sort(Hs);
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
function td(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(wi(n, 0));
  function t(r) {
    let o = [];
    r.forEach((s) => {
      n[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < o.length; u++)
          o[u][0] == a && (c = o[u][1]);
        wi(n, l).forEach((u) => {
          c || o.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let i = e[r.join(",")] = new cn(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < o.length; s++) {
      let a = o[s][1].sort(Hs);
      i.next.push({ type: o[s][0], next: e[a.join(",")] || t(a) });
    }
    return i;
  }
}
function nd(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let o = r[t], i = !o.validEnd, s = [];
    for (let a = 0; a < o.next.length; a++) {
      let { type: l, next: c } = o.next[a];
      s.push(l.name), i && !(l.isText || l.hasRequiredAttrs()) && (i = !1), r.indexOf(c) == -1 && r.push(c);
    }
    i && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Ys(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function qs(n, e) {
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
function Vs(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new od(n, r, e[r]);
  return t;
}
class _r {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Vs(e, r.attrs), this.defaultAttrs = Ys(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == cn.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : qs(this.attrs, e);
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
    return new Tn(this, this.computeAttrs(e), L.from(t), Oe.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = L.from(t), this.checkContent(t), new Tn(this, this.computeAttrs(e), t, Oe.setFrom(r));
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
    if (e = this.computeAttrs(e), t = L.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let o = this.contentMatch.matchFragment(t), i = o && o.fillBefore(L.empty, !0);
    return i ? new Tn(this, e, t.append(i), Oe.setFrom(r)) : null;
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
    return t ? t.length ? t : Oe.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((i, s) => r[i] = new _r(i, t, s));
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
function rd(n, e, t) {
  let r = t.split("|");
  return (o) => {
    let i = o === null ? "null" : typeof o;
    if (r.indexOf(i) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${i}`);
  };
}
class od {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? rd(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class to {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    this.name = e, this.rank = t, this.schema = r, this.spec = o, this.attrs = Vs(e, o.attrs), this.excluded = null;
    let i = Ys(this.attrs);
    this.instance = i ? new Oe(this, i) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Oe(this, qs(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), o = 0;
    return e.forEach((i, s) => r[i] = new to(i, o++, t, s)), r;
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
class id {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let o in e)
      t[o] = e[o];
    t.nodes = Ze.from(e.nodes), t.marks = Ze.from(e.marks || {}), this.nodes = _r.compile(this.spec.nodes, this), this.marks = to.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in this.nodes) {
      if (o in this.marks)
        throw new RangeError(o + " can not be both a node and a mark");
      let i = this.nodes[o], s = i.spec.content || "", a = i.spec.marks;
      if (i.contentMatch = r[s] || (r[s] = cn.parse(s, this.nodes)), i.inlineContent = i.contentMatch.inlineContent, i.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!i.isInline || !i.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = i;
      }
      i.markSet = a == "_" ? null : a ? ki(this, a.split(" ")) : a == "" || !i.inlineContent ? [] : null;
    }
    for (let o in this.marks) {
      let i = this.marks[o], s = i.spec.excludes;
      i.excluded = s == null ? [i] : s == "" ? [] : ki(this, s.split(" "));
    }
    this.nodeFromJSON = (o) => Tn.fromJSON(this, o), this.markFromJSON = (o) => Oe.fromJSON(this, o), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof _r) {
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
    return new Wr(r, r.defaultAttrs, e, Oe.setFrom(t));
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
function ki(n, e) {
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
function sd(n) {
  return n.tag != null;
}
function ad(n) {
  return n.style != null;
}
class An {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((o) => {
      if (sd(o))
        this.tags.push(o);
      else if (ad(o)) {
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
    let r = new Ci(this, t, !1);
    return r.addAll(e, Oe.none, t.from, t.to), r.finish();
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
    let r = new Ci(this, t, !0);
    return r.addAll(e, Oe.none, t.from, t.to), V.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let o = r ? this.tags.indexOf(r) + 1 : 0; o < this.tags.length; o++) {
      let i = this.tags[o];
      if (ud(e, i.tag) && (i.namespace === void 0 || e.namespaceURI == i.namespace) && (!i.context || t.matchesContext(i.context))) {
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
        r(s = Ni(s)), s.mark || s.ignore || s.clearMark || (s.mark = o);
      });
    }
    for (let o in e.nodes) {
      let i = e.nodes[o].spec.parseDOM;
      i && i.forEach((s) => {
        r(s = Ni(s)), s.node || s.ignore || s.mark || (s.node = o);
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
    return e.cached.domParser || (e.cached.domParser = new An(e, An.schemaRules(e)));
  }
}
const Js = {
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
}, ld = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Gs = { ol: !0, ul: !0 }, er = 1, To = 2, Un = 4;
function Si(n, e, t) {
  return e != null ? (e ? er : 0) | (e === "full" ? To : 0) : n && n.whitespace == "pre" ? er | To : t & ~Un;
}
class Nr {
  constructor(e, t, r, o, i, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = o, this.options = s, this.content = [], this.activeMarks = Oe.none, this.match = i || (s & Un ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(L.from(e));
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
    if (!(this.options & er)) {
      let r = this.content[this.content.length - 1], o;
      if (r && r.isText && (o = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let i = r;
        r.text.length == o[0].length ? this.content.pop() : this.content[this.content.length - 1] = i.withText(i.text.slice(0, i.text.length - o[0].length));
      }
    }
    let t = L.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(L.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Js.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Ci {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let o = t.topNode, i, s = Si(null, t.preserveWhitespace, 0) | (r ? Un : 0);
    o ? i = new Nr(o.type, o.attrs, Oe.none, !0, t.topMatch || o.type.contentMatch, s) : r ? i = new Nr(null, null, Oe.none, !0, null, s) : i = new Nr(e.schema.topNodeType, null, Oe.none, !0, null, s), this.nodes = [i], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, o = this.top, i = o.options & To ? "full" : this.localPreserveWS || (o.options & er) > 0, { schema: s } = this.parser;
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
    Gs.hasOwnProperty(s) && this.parser.normalizeLists && cd(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : ld.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (Js.hasOwnProperty(s))
        i.content.length && i.content[0].isInline && this.open && (this.open--, i = this.top), c = !0, i.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let d = l && l.skip ? t : this.readStyles(e, t);
      d && this.addAll(e, d), c && this.sync(i), this.needsBlock = u;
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
      let s = Oe.none;
      for (let a of o.concat(e.marks))
        (i.type ? i.type.allowsMarkType(a.type) : Mi(a.type, e.type)) && (s = a.addToSet(s));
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
    let a = Si(e, i, s.options);
    s.options & Un && s.content.length == 0 && (a |= Un);
    let l = Oe.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : Mi(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new Nr(e, t, l, o, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= er);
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
function cd(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Gs.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function ud(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function Ni(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Mi(n, e) {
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
const Us = 65535, Xs = Math.pow(2, 16);
function dd(n, e) {
  return n + e * Xs;
}
function Ei(n) {
  return n & Us;
}
function fd(n) {
  return (n - (n & Us)) / Xs;
}
const Zs = 1, Qs = 2, Or = 4, ea = 8;
class Ao {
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
    return (this.delInfo & ea) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Zs | Or)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Qs | Or)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Or) > 0;
  }
}
class pt {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && pt.empty)
      return pt.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = Ei(e);
    if (!this.inverted)
      for (let o = 0; o < r; o++)
        t += this.ranges[o * 3 + 2] - this.ranges[o * 3 + 1];
    return this.ranges[r * 3] + t + fd(e);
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
      let c = this.ranges[a + i], u = this.ranges[a + s], d = l + c;
      if (e <= d) {
        let h = c ? e == l ? -1 : e == d ? 1 : t : t, f = l + o + (h < 0 ? 0 : u);
        if (r)
          return f;
        let p = e == (t < 0 ? l : d) ? null : dd(a / 3, e - l), g = e == l ? Qs : e == d ? Zs : Or;
        return (t < 0 ? e != l : e != d) && (g |= ea), new Ao(f, g, p);
      }
      o += u - c;
    }
    return r ? e + o : new Ao(e + o, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, o = Ei(t), i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    return new pt(this.ranges, !this.inverted);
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
    return e == 0 ? pt.empty : new pt(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
pt.empty = new pt([]);
class Hr {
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
    return new Hr(this._maps, this.mirror, e, t);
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
    let e = new Hr();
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
    return r ? e : new Ao(e, o, null);
  }
}
const ho = /* @__PURE__ */ Object.create(null);
class it {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return pt.empty;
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
    let r = ho[t.stepType];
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
    if (e in ho)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return ho[e] = t, t.prototype.jsonID = e, t;
  }
}
class He {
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
    return new He(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new He(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, o) {
    try {
      return He.ok(e.replace(t, r, o));
    } catch (i) {
      if (i instanceof Zn)
        return He.fail(i.message);
      throw i;
    }
  }
}
function Wo(n, e, t) {
  let r = [];
  for (let o = 0; o < n.childCount; o++) {
    let i = n.child(o);
    i.content.size && (i = i.copy(Wo(i.content, e, i))), i.isInline && (i = e(i, t, o)), r.push(i);
  }
  return L.fromArray(r);
}
class Ht extends it {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), o = r.node(r.sharedDepth(this.to)), i = new V(Wo(t.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), o), t.openStart, t.openEnd);
    return He.fromReplace(e, this.from, this.to, i);
  }
  invert() {
    return new Ct(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Ht(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Ht && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Ht(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Ht(t.from, t.to, e.markFromJSON(t.mark));
  }
}
it.jsonID("addMark", Ht);
class Ct extends it {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new V(Wo(t.content, (o) => o.mark(this.mark.removeFromSet(o.marks)), e), t.openStart, t.openEnd);
    return He.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Ht(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Ct(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Ct && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Ct(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Ct(t.from, t.to, e.markFromJSON(t.mark));
  }
}
it.jsonID("removeMark", Ct);
class Yt extends it {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return He.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return He.fromReplace(e, this.pos, this.pos + 1, new V(L.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let o = 0; o < t.marks.length; o++)
          if (!t.marks[o].isInSet(r))
            return new Yt(this.pos, t.marks[o]);
        return new Yt(this.pos, this.mark);
      }
    }
    return new un(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Yt(t.pos, this.mark);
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
    return new Yt(t.pos, e.markFromJSON(t.mark));
  }
}
it.jsonID("addNodeMark", Yt);
class un extends it {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return He.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return He.fromReplace(e, this.pos, this.pos + 1, new V(L.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Yt(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new un(t.pos, this.mark);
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
    return new un(t.pos, e.markFromJSON(t.mark));
  }
}
it.jsonID("removeNodeMark", un);
class _e extends it {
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
    return this.structure && Ro(e, this.from, this.to) ? He.fail("Structure replace would overwrite content") : He.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new pt([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new _e(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && _e.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new _e(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof _e) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? V.empty : new V(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new _e(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? V.empty : new V(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new _e(e.from, this.to, t, this.structure);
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
    return new _e(t.from, t.to, V.fromJSON(e, t.slice), !!t.structure);
  }
}
_e.MAP_BIAS = 1;
it.jsonID("replace", _e);
class Ge extends it {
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
    if (this.structure && (Ro(e, this.from, this.gapFrom) || Ro(e, this.gapTo, this.to)))
      return He.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return He.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? He.fromReplace(e, this.from, this.to, r) : He.fail("Content does not fit in gap");
  }
  getMap() {
    return new pt([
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
    return new Ge(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), o = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), i = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || o < t.pos || i > r.pos ? null : new Ge(t.pos, r.pos, o, i, this.slice, this.insert, this.structure);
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
    return new Ge(t.from, t.to, t.gapFrom, t.gapTo, V.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
it.jsonID("replaceAround", Ge);
function Ro(n, e, t) {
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
function hd(n, e, t, r) {
  let o = [], i = [], s, a;
  n.doc.nodesBetween(e, t, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let h = Math.max(c, e), f = Math.min(c + l.nodeSize, t), p = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(p) || (s && s.to == h && s.mark.eq(d[g]) ? s.to = f : o.push(s = new Ct(h, f, d[g])));
      a && a.to == h ? a.to = f : i.push(a = new Ht(h, f, r));
    }
  }), o.forEach((l) => n.step(l)), i.forEach((l) => n.step(l));
}
function pd(n, e, t, r) {
  let o = [], i = 0;
  n.doc.nodesBetween(e, t, (s, a) => {
    if (!s.isInline)
      return;
    i++;
    let l = null;
    if (r instanceof to) {
      let c = s.marks, u;
      for (; u = r.isInSet(c); )
        (l || (l = [])).push(u), c = u.removeFromSet(c);
    } else r ? r.isInSet(s.marks) && (l = [r]) : l = s.marks;
    if (l && l.length) {
      let c = Math.min(a + s.nodeSize, t);
      for (let u = 0; u < l.length; u++) {
        let d = l[u], h;
        for (let f = 0; f < o.length; f++) {
          let p = o[f];
          p.step == i - 1 && d.eq(o[f].style) && (h = p);
        }
        h ? (h.to = c, h.step = i) : o.push({ style: d, from: Math.max(a, e), to: c, step: i });
      }
    }
  }), o.forEach((s) => n.step(new Ct(s.from, s.to, s.style)));
}
function _o(n, e, t, r = t.contentMatch, o = !0) {
  let i = n.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < i.childCount; l++) {
    let c = i.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new _e(a, u, V.empty));
    else {
      r = d;
      for (let h = 0; h < c.marks.length; h++)
        t.allowsMarkType(c.marks[h].type) || n.step(new Ct(a, u, c.marks[h]));
      if (o && c.isText && t.whitespace != "pre") {
        let h, f = /\r?\n|\r/g, p;
        for (; h = f.exec(c.text); )
          p || (p = new V(L.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), s.push(new _e(a + h.index, a + h.index + h[0].length, p));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(L.empty, !0);
    n.replace(a, a, new V(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    n.step(s[l]);
}
function md(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Fn(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, o = 0, i = 0; ; --r) {
    let s = n.$from.node(r), a = n.$from.index(r) + o, l = n.$to.indexAfter(r) - i;
    if (r < n.depth && s.canReplace(a, l, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !md(s, a, l))
      break;
    a && (o = 1), l < s.childCount && (i = 1);
  }
  return null;
}
function gd(n, e, t) {
  let { $from: r, $to: o, depth: i } = e, s = r.before(i + 1), a = o.after(i + 1), l = s, c = a, u = L.empty, d = 0;
  for (let p = i, g = !1; p > t; p--)
    g || r.index(p) > 0 ? (g = !0, u = L.from(r.node(p).copy(u)), d++) : l--;
  let h = L.empty, f = 0;
  for (let p = i, g = !1; p > t; p--)
    g || o.after(p + 1) < o.end(p) ? (g = !0, h = L.from(o.node(p).copy(h)), f++) : c++;
  n.step(new Ge(l, c, s, a, new V(u.append(h), d, f), u.size - d, !0));
}
function ta(n, e, t = null, r = n) {
  let o = yd(n, e), i = o && vd(r, e);
  return i ? o.map(Ti).concat({ type: e, attrs: t }).concat(i.map(Ti)) : null;
}
function Ti(n) {
  return { type: n, attrs: null };
}
function yd(n, e) {
  let { parent: t, startIndex: r, endIndex: o } = n, i = t.contentMatchAt(r).findWrapping(e);
  if (!i)
    return null;
  let s = i.length ? i[0] : e;
  return t.canReplaceWith(r, o, s) ? i : null;
}
function vd(n, e) {
  let { parent: t, startIndex: r, endIndex: o } = n, i = t.child(r), s = e.contentMatch.findWrapping(i.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < o; c++)
    l = l.matchType(t.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function xd(n, e, t) {
  let r = L.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = t[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = L.from(t[s].type.create(t[s].attrs, r));
  }
  let o = e.start, i = e.end;
  n.step(new Ge(o, i, o, i, new V(r, 0, 0), t.length, !0));
}
function bd(n, e, t, r, o) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let i = n.steps.length;
  n.doc.nodesBetween(e, t, (s, a) => {
    let l = typeof o == "function" ? o(s) : o;
    if (s.isTextblock && !s.hasMarkup(r, l) && wd(n.doc, n.mapping.slice(i).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let f = r.whitespace == "pre", p = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        f && !p ? c = !1 : !f && p && (c = !0);
      }
      c === !1 && ra(n, s, a, i), _o(n, n.mapping.slice(i).map(a, 1), r, void 0, c === null);
      let u = n.mapping.slice(i), d = u.map(a, 1), h = u.map(a + s.nodeSize, 1);
      return n.step(new Ge(d, h, d + 1, h - 1, new V(L.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && na(n, s, a, i), !1;
    }
  });
}
function na(n, e, t, r) {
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
function ra(n, e, t, r) {
  e.forEach((o, i) => {
    if (o.type == o.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + i);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function wd(n, e, t) {
  let r = n.resolve(e), o = r.index();
  return r.parent.canReplaceWith(o, o + 1, t);
}
function kd(n, e, t, r, o) {
  let i = n.doc.nodeAt(e);
  if (!i)
    throw new RangeError("No node at given position");
  t || (t = i.type);
  let s = t.create(r, null, o || i.marks);
  if (i.isLeaf)
    return n.replaceWith(e, e + i.nodeSize, s);
  if (!t.validContent(i.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Ge(e, e + i.nodeSize, e + 1, e + i.nodeSize - 1, new V(L.from(s), 0, 0), 1, !0));
}
function zt(n, e, t = 1, r) {
  let o = n.resolve(e), i = o.depth - t, s = r && r[r.length - 1] || o.parent;
  if (i < 0 || o.parent.type.spec.isolating || !o.parent.canReplace(o.index(), o.parent.childCount) || !s.type.validContent(o.parent.content.cutByIndex(o.index(), o.parent.childCount)))
    return !1;
  for (let c = o.depth - 1, u = t - 2; c > i; c--, u--) {
    let d = o.node(c), h = o.index(c);
    if (d.type.spec.isolating)
      return !1;
    let f = d.content.cutByIndex(h, d.childCount), p = r && r[u + 1];
    p && (f = f.replaceChild(0, p.type.create(p.attrs)));
    let g = r && r[u] || d;
    if (!d.canReplace(h + 1, d.childCount) || !g.type.validContent(f))
      return !1;
  }
  let a = o.indexAfter(i), l = r && r[0];
  return o.node(i).canReplaceWith(a, a, l ? l.type : o.node(i + 1).type);
}
function Sd(n, e, t = 1, r) {
  let o = n.doc.resolve(e), i = L.empty, s = L.empty;
  for (let a = o.depth, l = o.depth - t, c = t - 1; a > l; a--, c--) {
    i = L.from(o.node(a).copy(i));
    let u = r && r[c];
    s = L.from(u ? u.type.create(u.attrs, s) : o.node(a).copy(s));
  }
  n.step(new _e(e, e, new V(i.append(s), t, t), !0));
}
function fn(n, e) {
  let t = n.resolve(e), r = t.index();
  return oa(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Cd(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let o = 0; o < e.childCount; o++) {
    let i = e.child(o), s = i.type == r ? n.type.schema.nodes.text : i.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(i.marks))
      return !1;
  }
  return t.validEnd;
}
function oa(n, e) {
  return !!(n && e && !n.isLeaf && Cd(n, e));
}
function no(n, e, t = -1) {
  let r = n.resolve(e);
  for (let o = r.depth; ; o--) {
    let i, s, a = r.index(o);
    if (o == r.depth ? (i = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (i = r.node(o + 1), a++, s = r.node(o).maybeChild(a)) : (i = r.node(o).maybeChild(a - 1), s = r.node(o + 1)), i && !i.isTextblock && oa(i, s) && r.node(o).canReplace(a, a + 1))
      return e;
    if (o == 0)
      break;
    e = t < 0 ? r.before(o) : r.after(o);
  }
}
function Nd(n, e, t) {
  let r = null, { linebreakReplacement: o } = n.doc.type.schema, i = n.doc.resolve(e - t), s = i.node().type;
  if (o && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(o);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = n.steps.length;
  if (r === !1) {
    let u = n.doc.resolve(e + t);
    ra(n, u.node(), u.before(), a);
  }
  s.inlineContent && _o(n, e + t - 1, s, i.node().contentMatchAt(i.index()), r == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new _e(c, l.map(e + t, -1), V.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    na(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function Md(n, e, t) {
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
function ro(n, e, t = e, r = V.empty) {
  if (e == t && !r.size)
    return null;
  let o = n.resolve(e), i = n.resolve(t);
  return ia(o, i, r) ? new _e(e, t, r) : new Ed(o, i, r).fit();
}
function ia(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Ed {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = L.empty;
    for (let o = 0; o <= e.depth; o++) {
      let i = e.node(o);
      this.frontier.push({
        type: i.type,
        match: i.contentMatchAt(e.indexAfter(o))
      });
    }
    for (let o = e.depth; o > 0; o--)
      this.placed = L.from(e.node(o).copy(this.placed));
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
    let l = new V(i, s, a);
    return e > -1 ? new Ge(r.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || r.pos != this.$to.pos ? new _e(r.pos, o.pos, l) : null;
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
        r ? (i = po(this.unplaced.content, r - 1).firstChild, o = i.content) : o = this.unplaced.content;
        let s = o.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, d = null;
          if (t == 1 && (s ? c.matchType(s.type) || (d = c.fillBefore(L.from(s), !1)) : i && l.compatibleContent(i.type)))
            return { sliceDepth: r, frontierDepth: a, parent: i, inject: d };
          if (t == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: i, wrap: u };
          if (i && c.matchType(i.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = po(e, t);
    return !o.childCount || o.firstChild.isLeaf ? !1 : (this.unplaced = new V(e, t + 1, Math.max(r, o.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = po(e, t);
    if (o.childCount <= 1 && t > 0) {
      let i = e.size - t <= t + o.size;
      this.unplaced = new V(qn(e, t - 1, 1), t - 1, i ? t - 1 : r);
    } else
      this.unplaced = new V(qn(e, t, 1), t, r);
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
    let s = this.unplaced, a = r ? r.content : s.content, l = s.openStart - e, c = 0, u = [], { match: d, type: h } = this.frontier[t];
    if (o) {
      for (let g = 0; g < o.childCount; g++)
        u.push(o.child(g));
      d = d.matchFragment(o);
    }
    let f = a.size + e - (s.content.size - s.openEnd);
    for (; c < a.childCount; ) {
      let g = a.child(c), v = d.matchType(g.type);
      if (!v)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (d = v, u.push(sa(g.mark(h.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? f : -1)));
    }
    let p = c == a.childCount;
    p || (f = -1), this.placed = Vn(this.placed, t, L.from(u)), this.frontier[t].match = d, p && f < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = a; g < f; g++) {
      let x = v.lastChild;
      this.frontier.push({ type: x.type, match: x.contentMatchAt(x.childCount) }), v = x.content;
    }
    this.unplaced = p ? e == 0 ? V.empty : new V(qn(s.content, e - 1, 1), e - 1, f < 0 ? s.openEnd : e - 1) : new V(qn(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !mo(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, o = this.$to.after(r);
    for (; r > 1 && o == this.$to.end(--r); )
      ++o;
    return o;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: o } = this.frontier[t], i = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = mo(e, t, o, r, i);
      if (s) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = mo(e, a, c, l, !0);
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
    t.fit.childCount && (this.placed = Vn(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let o = e.node(r), i = o.type.contentMatch.fillBefore(o.content, !0, e.index(r));
      this.openFrontierNode(o.type, o.attrs, i);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let o = this.frontier[this.depth];
    o.match = o.match.matchType(e), this.placed = Vn(this.placed, this.depth, L.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(L.empty, !0);
    t.childCount && (this.placed = Vn(this.placed, this.frontier.length, t));
  }
}
function qn(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(qn(n.firstChild.content, e - 1, t)));
}
function Vn(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Vn(n.lastChild.content, e - 1, t)));
}
function po(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function sa(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, sa(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(L.empty, !0)))), n.copy(r);
}
function mo(n, e, t, r, o) {
  let i = n.node(e), s = o ? n.indexAfter(e) : n.index(e);
  if (s == i.childCount && !t.compatibleContent(i.type))
    return null;
  let a = r.fillBefore(i.content, !0, s);
  return a && !Td(t, i.content, s) ? a : null;
}
function Td(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Ad(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Rd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let o = n.doc.resolve(e), i = n.doc.resolve(t);
  if (ia(o, i, r))
    return n.step(new _e(e, t, r));
  let s = la(o, i);
  s[s.length - 1] == 0 && s.pop();
  let a = -(o.depth + 1);
  s.unshift(a);
  for (let h = o.depth, f = o.pos - 1; h > 0; h--, f--) {
    let p = o.node(h).type.spec;
    if (p.defining || p.definingAsContext || p.isolating)
      break;
    s.indexOf(h) > -1 ? a = h : o.before(h) == f && s.splice(1, 0, -h);
  }
  let l = s.indexOf(a), c = [], u = r.openStart;
  for (let h = r.content, f = 0; ; f++) {
    let p = h.firstChild;
    if (c.push(p), f == r.openStart)
      break;
    h = p.content;
  }
  for (let h = u - 1; h >= 0; h--) {
    let f = c[h], p = Ad(f.type);
    if (p && !f.sameMarkup(o.node(Math.abs(a) - 1)))
      u = h;
    else if (p || !f.type.isTextblock)
      break;
  }
  for (let h = r.openStart; h >= 0; h--) {
    let f = (h + u + 1) % (r.openStart + 1), p = c[f];
    if (p)
      for (let g = 0; g < s.length; g++) {
        let v = s[(g + l) % s.length], x = !0;
        v < 0 && (x = !1, v = -v);
        let y = o.node(v - 1), b = o.index(v - 1);
        if (y.canReplaceWith(b, b, p.type, p.marks))
          return n.replace(o.before(v), x ? i.after(v) : t, new V(aa(r.content, 0, r.openStart, f), f, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let h = s.length - 1; h >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); h--) {
    let f = s[h];
    f < 0 || (e = o.before(f), t = i.after(f));
  }
}
function aa(n, e, t, r, o) {
  if (e < t) {
    let i = n.firstChild;
    n = n.replaceChild(0, i.copy(aa(i.content, e + 1, t, r, i)));
  }
  if (e > r) {
    let i = o.contentMatchAt(0), s = i.fillBefore(n).append(n);
    n = s.append(i.matchFragment(s).fillBefore(L.empty, !0));
  }
  return n;
}
function Id(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let o = Md(n.doc, e, r.type);
    o != null && (e = t = o);
  }
  n.replaceRange(e, t, new V(L.from(r), 0, 0));
}
function Od(n, e, t) {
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
  let i = la(r, o);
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
function la(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let o = r; o >= 0; o--) {
    let i = n.start(o);
    if (i < n.pos - (n.depth - o) || e.end(o) > e.pos + (e.depth - o) || n.node(o).type.spec.isolating || e.node(o).type.spec.isolating)
      break;
    (i == e.start(o) || o == n.depth && o == e.depth && n.parent.inlineContent && e.parent.inlineContent && o && e.start(o - 1) == i - 1) && t.push(o);
  }
  return t;
}
class Rn extends it {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return He.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in t.attrs)
      r[i] = t.attrs[i];
    r[this.attr] = this.value;
    let o = t.type.create(r, null, t.marks);
    return He.fromReplace(e, this.pos, this.pos + 1, new V(L.from(o), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return pt.empty;
  }
  invert(e) {
    return new Rn(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Rn(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Rn(t.pos, t.attr, t.value);
  }
}
it.jsonID("attr", Rn);
class tr extends it {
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
    return He.ok(r);
  }
  getMap() {
    return pt.empty;
  }
  invert(e) {
    return new tr(this.attr, e.attrs[this.attr]);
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
    return new tr(t.attr, t.value);
  }
}
it.jsonID("docAttr", tr);
let In = class extends Error {
};
In = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
In.prototype = Object.create(Error.prototype);
In.prototype.constructor = In;
In.prototype.name = "TransformError";
class Dd {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Hr();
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
      throw new In(t.failed);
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
  replace(e, t = e, r = V.empty) {
    let o = ro(this.doc, e, t, r);
    return o && this.step(o), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new V(L.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, V.empty);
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
    return Rd(this, e, t, r), this;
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
    return Id(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Od(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return gd(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Nd(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return xd(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, o = null) {
    return bd(this, e, t, r, o), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, o) {
    return kd(this, e, t, r, o), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new Rn(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new tr(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Yt(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof Oe)
      t.isInSet(r.marks) && this.step(new un(e, t));
    else {
      let o = r.marks, i, s = [];
      for (; i = t.isInSet(o); )
        s.push(new un(e, i)), o = i.removeFromSet(o);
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
    return Sd(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return hd(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return pd(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return _o(this, e, t, r), this;
  }
}
const go = /* @__PURE__ */ Object.create(null);
class Le {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new zd(e.min(t), e.max(t))];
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
  replace(e, t = V.empty) {
    let r = t.content.lastChild, o = null;
    for (let a = 0; a < t.openEnd; a++)
      o = r, r = r.lastChild;
    let i = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(i);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? V.empty : t), a == 0 && Ii(e, i, (r ? r.isInline : o && o.isTextblock) ? -1 : 1);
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
      i ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, t), Ii(e, r, t.isInline ? -1 : 1));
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
    let o = e.parent.inlineContent ? new ft(e) : bn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (o)
      return o;
    for (let i = e.depth - 1; i >= 0; i--) {
      let s = t < 0 ? bn(e.node(0), e.node(i), e.before(i + 1), e.index(i), t, r) : bn(e.node(0), e.node(i), e.after(i + 1), e.index(i) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new Nt(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return bn(e, e, 0, 0, 1) || new Nt(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return bn(e, e, e.content.size, e.childCount, -1) || new Nt(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = go[t.type];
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
    if (e in go)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return go[e] = t, t.prototype.jsonID = e, t;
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
    return ft.between(this.$anchor, this.$head).getBookmark();
  }
}
Le.prototype.visible = !0;
class zd {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Ai = !1;
function Ri(n) {
  !Ai && !n.parent.inlineContent && (Ai = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class ft extends Le {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Ri(e), Ri(t), super(e, t);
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
      return Le.near(r);
    let o = e.resolve(t.map(this.anchor));
    return new ft(o.parent.inlineContent ? o : r, r);
  }
  replace(e, t = V.empty) {
    if (super.replace(e, t), t == V.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof ft && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new oo(this.anchor, this.head);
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
    return new ft(e.resolve(t.anchor), e.resolve(t.head));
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
      let i = Le.findFrom(t, r, !0) || Le.findFrom(t, -r, !0);
      if (i)
        t = i.$head;
      else
        return Le.near(t, r);
    }
    return e.parent.inlineContent || (o == 0 ? e = t : (e = (Le.findFrom(e, -r, !0) || Le.findFrom(e, r, !0)).$anchor, e.pos < t.pos != o < 0 && (e = t))), new ft(e, t);
  }
}
Le.jsonID("text", ft);
class oo {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new oo(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return ft.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class De extends Le {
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
    return r ? Le.near(i) : new De(i);
  }
  content() {
    return new V(L.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof De && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Ho(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new De(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new De(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
De.prototype.visible = !1;
Le.jsonID("node", De);
class Ho {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new oo(r, r) : new Ho(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && De.isSelectable(r) ? new De(t) : Le.near(t);
  }
}
class Nt extends Le {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = V.empty) {
    if (t == V.empty) {
      e.delete(0, e.doc.content.size);
      let r = Le.atStart(e.doc);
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
    return new Nt(e);
  }
  map(e) {
    return new Nt(e);
  }
  eq(e) {
    return e instanceof Nt;
  }
  getBookmark() {
    return $d;
  }
}
Le.jsonID("all", Nt);
const $d = {
  map() {
    return this;
  },
  resolve(n) {
    return new Nt(n);
  }
};
function bn(n, e, t, r, o, i = !1) {
  if (e.inlineContent)
    return ft.create(n, t);
  for (let s = r - (o > 0 ? 0 : 1); o > 0 ? s < e.childCount : s >= 0; s += o) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!i && De.isSelectable(a))
        return De.create(n, t - (o < 0 ? a.nodeSize : 0));
    } else {
      let l = bn(n, a, t + o, o < 0 ? a.childCount : 0, o, i);
      if (l)
        return l;
    }
    t += a.nodeSize * o;
  }
  return null;
}
function Ii(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let o = n.steps[r];
  if (!(o instanceof _e || o instanceof Ge))
    return;
  let i = n.mapping.maps[r], s;
  i.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), n.setSelection(Le.near(n.doc.resolve(s), t));
}
function Oi(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Mr {
  constructor(e, t, r) {
    this.name = e, this.init = Oi(t.init, r), this.apply = Oi(t.apply, r);
  }
}
new Mr("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Mr("selection", {
  init(n, e) {
    return n.selection || Le.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Mr("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Mr("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const ca = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function ua(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const da = (n, e, t) => {
  let r = ua(n, t);
  if (!r)
    return !1;
  let o = Yo(r);
  if (!o) {
    let s = r.blockRange(), a = s && Fn(s);
    return a == null ? !1 : (e && e(n.tr.lift(s, a).scrollIntoView()), !0);
  }
  let i = o.nodeBefore;
  if (ba(n, o, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (On(i, "end") || De.isSelectable(i)))
    for (let s = r.depth; ; s--) {
      let a = ro(n.doc, r.before(s), r.after(s), V.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(On(i, "end") ? Le.findFrom(l.doc.resolve(l.mapping.map(o.pos, -1)), -1) : De.create(l.doc, o.pos - i.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos - i.nodeSize, o.pos).scrollIntoView()), !0) : !1;
}, Pd = (n, e, t) => {
  let r = ua(n, t);
  if (!r)
    return !1;
  let o = Yo(r);
  return o ? fa(n, o, e) : !1;
}, Fd = (n, e, t) => {
  let r = pa(n, t);
  if (!r)
    return !1;
  let o = qo(r);
  return o ? fa(n, o, e) : !1;
};
function fa(n, e, t) {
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
  let c = ro(n.doc, i, l, V.empty);
  if (!c || c.from != i || c instanceof _e && c.slice.size >= l - i)
    return !1;
  if (t) {
    let u = n.tr.step(c);
    u.setSelection(ft.create(u.doc, i)), t(u.scrollIntoView());
  }
  return !0;
}
function On(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const ha = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    i = Yo(r);
  }
  let s = i && i.nodeBefore;
  return !s || !De.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(De.create(n.doc, i.pos - s.nodeSize)).scrollIntoView()), !0);
};
function Yo(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function pa(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const ma = (n, e, t) => {
  let r = pa(n, t);
  if (!r)
    return !1;
  let o = qo(r);
  if (!o)
    return !1;
  let i = o.nodeAfter;
  if (ba(n, o, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (On(i, "start") || De.isSelectable(i))) {
    let s = ro(n.doc, r.before(), r.after(), V.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = n.tr.step(s);
        a.setSelection(On(i, "start") ? Le.findFrom(a.doc.resolve(a.mapping.map(o.pos)), 1) : De.create(a.doc, a.mapping.map(o.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos, o.pos + i.nodeSize).scrollIntoView()), !0) : !1;
}, ga = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    i = qo(r);
  }
  let s = i && i.nodeAfter;
  return !s || !De.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(De.create(n.doc, i.pos)).scrollIntoView()), !0);
};
function qo(n) {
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
const Ld = (n, e) => {
  let t = n.selection, r = t instanceof De, o;
  if (r) {
    if (t.node.isTextblock || !fn(n.doc, t.from))
      return !1;
    o = t.from;
  } else if (o = no(n.doc, t.from, -1), o == null)
    return !1;
  if (e) {
    let i = n.tr.join(o);
    r && i.setSelection(De.create(i.doc, o - n.doc.resolve(o).nodeBefore.nodeSize)), e(i.scrollIntoView());
  }
  return !0;
}, Bd = (n, e) => {
  let t = n.selection, r;
  if (t instanceof De) {
    if (t.node.isTextblock || !fn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = no(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, Kd = (n, e) => {
  let { $from: t, $to: r } = n.selection, o = t.blockRange(r), i = o && Fn(o);
  return i == null ? !1 : (e && e(n.tr.lift(o, i).scrollIntoView()), !0);
}, ya = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Vo(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const jd = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let o = t.node(-1), i = t.indexAfter(-1), s = Vo(o.contentMatchAt(i));
  if (!s || !o.canReplaceWith(i, i, s))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Le.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, va = (n, e) => {
  let t = n.selection, { $from: r, $to: o } = t;
  if (t instanceof Nt || r.parent.inlineContent || o.parent.inlineContent)
    return !1;
  let i = Vo(o.parent.contentMatchAt(o.indexAfter()));
  if (!i || !i.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && o.index() < o.parent.childCount ? r : o).pos, a = n.tr.insert(s, i.createAndFill());
    a.setSelection(ft.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, xa = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let i = t.before();
    if (zt(n.doc, i))
      return e && e(n.tr.split(i).scrollIntoView()), !0;
  }
  let r = t.blockRange(), o = r && Fn(r);
  return o == null ? !1 : (e && e(n.tr.lift(r, o).scrollIntoView()), !0);
};
function Wd(n) {
  return (e, t) => {
    if (e.selection instanceof De && e.selection.node.isBlock) {
      let { $from: f } = e.selection;
      return !f.parentOffset || !zt(e.doc, f.pos) ? !1 : (t && t(e.tr.split(f.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof ft || e.selection instanceof Nt) && r.deleteSelection();
    let { $from: o } = r.selection, i = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let f = o.depth; ; f--)
      if (o.node(f).isBlock) {
        c = o.end(f) == o.pos + (o.depth - f), u = o.start(f) == o.pos - (o.depth - f), l = Vo(o.node(f - 1).contentMatchAt(o.indexAfter(f - 1))), s.unshift(c && l ? { type: l } : null), a = f;
        break;
      } else {
        if (f == 1)
          return !1;
        s.unshift(null);
      }
    let d = o.pos, h = zt(r.doc, d, s.length, s);
    if (h || (s[0] = l ? { type: l } : null, h = zt(r.doc, d, s.length, s)), !h)
      return !1;
    if (r.split(d, s.length, s), !c && u && o.node(a).type != l) {
      let f = r.mapping.slice(i), p = f.map(o.before(a)), g = r.doc.resolve(p);
      l && o.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(f.map(o.before(a)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const _d = Wd(), Hd = (n, e) => {
  let { $from: t, to: r } = n.selection, o, i = t.sharedDepth(r);
  return i == 0 ? !1 : (o = t.before(i), e && e(n.tr.setSelection(De.create(n.doc, o))), !0);
};
function Yd(n, e, t) {
  let r = e.nodeBefore, o = e.nodeAfter, i = e.index();
  return !r || !o || !r.type.compatibleContent(o.type) ? !1 : !r.content.size && e.parent.canReplace(i - 1, i) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(i, i + 1) || !(o.isTextblock || fn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function ba(n, e, t, r) {
  let o = e.nodeBefore, i = e.nodeAfter, s, a, l = o.type.spec.isolating || i.type.spec.isolating;
  if (!l && Yd(n, e, t))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = o.contentMatchAt(o.childCount)).findWrapping(i.type)) && a.matchType(s[0] || i.type).validEnd) {
    if (t) {
      let f = e.pos + i.nodeSize, p = L.empty;
      for (let x = s.length - 1; x >= 0; x--)
        p = L.from(s[x].create(null, p));
      p = L.from(o.copy(p));
      let g = n.tr.step(new Ge(e.pos - 1, f, e.pos, f, new V(p, 1, 0), s.length, !0)), v = g.doc.resolve(f + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == o.type && fn(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let u = i.type.spec.isolating || r > 0 && l ? null : Le.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), h = d && Fn(d);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(d, h).scrollIntoView()), !0;
  if (c && On(i, "start", !0) && On(o, "end")) {
    let f = o, p = [];
    for (; p.push(f), !f.isTextblock; )
      f = f.lastChild;
    let g = i, v = 1;
    for (; !g.isTextblock; g = g.firstChild)
      v++;
    if (f.canReplace(f.childCount, f.childCount, g.content)) {
      if (t) {
        let x = L.empty;
        for (let b = p.length - 1; b >= 0; b--)
          x = L.from(p[b].copy(x));
        let y = n.tr.step(new Ge(e.pos - p.length, e.pos + i.nodeSize, e.pos + v, e.pos + i.nodeSize - v, new V(x, p.length, 0), 0, !0));
        t(y.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function wa(n) {
  return function(e, t) {
    let r = e.selection, o = n < 0 ? r.$from : r.$to, i = o.depth;
    for (; o.node(i).isInline; ) {
      if (!i)
        return !1;
      i--;
    }
    return o.node(i).isTextblock ? (t && t(e.tr.setSelection(ft.create(e.doc, n < 0 ? o.start(i) : o.end(i)))), !0) : !1;
  };
}
const qd = wa(-1), Vd = wa(1);
function Jd(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i), a = s && ta(s, n, e);
    return a ? (r && r(t.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function Di(n, e = null) {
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
            let u = t.doc.resolve(c), d = u.index();
            o = u.parent.canReplaceWith(d, d + 1, n);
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
function Jo(...n) {
  return function(e, t, r) {
    for (let o = 0; o < n.length; o++)
      if (n[o](e, t, r))
        return !0;
    return !1;
  };
}
Jo(ca, da, ha);
Jo(ca, ma, ga);
Jo(ya, va, xa, _d);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Gd(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i);
    if (!s)
      return !1;
    let a = r ? t.tr : null;
    return Ud(a, s, n, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function Ud(n, e, t, r = null) {
  let o = !1, i = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    i = new jr(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new jr(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), o = !0;
  }
  let a = ta(i, t, r, e);
  return a ? (n && Xd(n, e, a, o, t), !0) : !1;
}
function Xd(n, e, t, r, o) {
  let i = L.empty;
  for (let u = t.length - 1; u >= 0; u--)
    i = L.from(t[u].type.create(t[u].attrs, i));
  n.step(new Ge(e.start - (r ? 2 : 0), e.end, e.start, e.end, new V(i, 0, 0), t.length, !0));
  let s = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == o && (s = u + 1);
  let a = t.length - s, l = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, h = !0; u < d; u++, h = !1)
    !h && zt(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return n;
}
function Zd(n) {
  return function(e, t) {
    let { $from: r, $to: o } = e.selection, i = r.blockRange(o, (s) => s.childCount > 0 && s.firstChild.type == n);
    return i ? t ? r.node(i.depth - 1).type == n ? Qd(e, t, n, i) : ef(e, t, i) : !0 : !1;
  };
}
function Qd(n, e, t, r) {
  let o = n.tr, i = r.end, s = r.$to.end(r.depth);
  i < s && (o.step(new Ge(i - 1, s, i, s, new V(L.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new jr(o.doc.resolve(r.$from.pos), o.doc.resolve(s), r.depth));
  const a = Fn(r);
  if (a == null)
    return !1;
  o.lift(r, a);
  let l = o.doc.resolve(o.mapping.map(i, -1) - 1);
  return fn(o.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && o.join(l.pos), e(o.scrollIntoView()), !0;
}
function ef(n, e, t) {
  let r = n.tr, o = t.parent;
  for (let f = t.end, p = t.endIndex - 1, g = t.startIndex; p > g; p--)
    f -= o.child(p).nodeSize, r.delete(f - 1, f + 1);
  let i = r.doc.resolve(t.start), s = i.nodeAfter;
  if (r.mapping.map(t.end) != t.start + i.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == o.childCount, c = i.node(-1), u = i.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? L.empty : L.from(o))))
    return !1;
  let d = i.pos, h = d + s.nodeSize;
  return r.step(new Ge(d - (a ? 1 : 0), h + (l ? 1 : 0), d + 1, h - 1, new V((a ? L.empty : L.from(o.copy(L.empty))).append(l ? L.empty : L.from(o.copy(L.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function tf(n) {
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
      let c = l.lastChild && l.lastChild.type == a.type, u = L.from(c ? n.create() : null), d = new V(L.from(n.create(null, L.from(a.type.create(null, u)))), c ? 3 : 1, 0), h = i.start, f = i.end;
      t(e.tr.step(new Ge(h - (c ? 3 : 1), f, h, f, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function ka(n) {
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
var nf = class Sa {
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
      const d = l(...u)(s);
      return !i.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(i), d;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, t = !0) {
    const { rawCommands: r, editor: o, state: i } = this, { view: s } = o, a = [], l = !!e, c = e || i.tr, u = () => (!l && t && !c.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(c), a.every((h) => h === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([h, f]) => [h, (...g) => {
        const v = this.buildProps(c, t), x = f(...g)(v);
        return a.push(x), d;
      }])),
      run: u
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
    const e = Sa.createFakeChain();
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
      state: ka({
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
const rf = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), of = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), sf = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: o } = r;
  return t && o.forEach(({ $from: i, $to: s }) => {
    n.doc.nodesBetween(i.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(l)), h = c.resolve(u.map(l + a.nodeSize)), f = d.blockRange(h);
      if (!f) return;
      const p = Fn(f);
      if (a.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(f.start, g);
      }
      (p || p === 0) && e.lift(f, p);
    });
  }), !0;
}, af = (n) => (e) => n(e), lf = () => ({ state: n, dispatch: e }) => va(n, e), cf = (n, e) => ({ editor: t, tr: r }) => {
  const { state: o } = t, i = o.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, i.content), r.setSelection(new Qe(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, uf = () => ({ tr: n, dispatch: e }) => {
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
function ot(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const df = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const o = ot(n, t.schema), i = e.selection.$anchor;
  for (let s = i.depth; s > 0; s -= 1) if (i.node(s).type === o) {
    if (r) {
      const a = i.before(s), l = i.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, ff = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: o } = n;
  return t && e.delete(r, o), !0;
}, hf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, zi = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return hf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, pf = (n, e, t) => ({
  from: zi(n, t, "left"),
  to: zi(e, t, "right")
}), mf = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, o = t.steps.length;
    r.forEach((i) => {
      const s = t.mapping.slice(o), a = t.doc.resolve(s.map(i.$from.pos)), l = t.doc.resolve(s.map(i.$to.pos)), { from: c, to: u } = pf(a, l, n.schema);
      t.deleteRange(c, u);
    }), t.selection.empty || t.setSelection(Qe.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, gf = () => ({ commands: n }) => n.keyboardShortcut("Enter"), yf = () => ({ state: n, dispatch: e }) => jd(n, e);
function vf(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Yr(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((o) => t.strict ? e[o] === n[o] : vf(e[o]) ? e[o].test(n[o]) : e[o] === n[o]) : !0;
}
function Ca(n, e, t = {}) {
  return n.find((r) => r.type === e && Yr(Object.fromEntries(Object.keys(t).map((o) => [o, r.attrs[o]])), t));
}
function $i(n, e, t = {}) {
  return !!Ca(n, e, t);
}
function Na(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!Ca([...r.node.marks], e, t)) return;
  let o = r.index, i = n.start() + r.offset, s = o + 1, a = i + r.node.nodeSize;
  for (; o > 0 && $i([...n.parent.child(o - 1).marks], e, t); )
    o -= 1, i -= n.parent.child(o).nodeSize;
  for (; s < n.parent.childCount && $i([...n.parent.child(s).marks], e, t); )
    a += n.parent.child(s).nodeSize, s += 1;
  return {
    from: i,
    to: a
  };
}
function Vt(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const xf = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const i = Vt(n, r.schema), { doc: s, selection: a } = t, { $from: l, from: c, to: u } = a;
  if (o) {
    const d = Na(l, i, e);
    if (d && d.from <= c && d.to >= u) {
      const h = Qe.create(s, d.from, d.to);
      t.setSelection(h);
    }
  }
  return !0;
}, bf = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Ma(n) {
  return n instanceof Qe;
}
function en(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function wf(n, e = null) {
  if (!e) return null;
  const t = Nn.atStart(n), r = Nn.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const o = t.from, i = r.to;
  return e === "all" ? Qe.create(n, en(0, o, i), en(n.content.size, o, i)) : Qe.create(n, en(e, o, i), en(e, o, i));
}
function Pi() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function qr() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function kf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Sf = (n = null, e = {}) => ({ editor: t, view: r, tr: o, dispatch: i }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (qr() || Pi()) && r.dom.focus(), kf() && !qr() && !Pi() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (i && n === null && !Ma(t.state.selection))
    return s(), !0;
  const a = wf(o.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return i && (l || o.setSelection(a), l && o.storedMarks && o.setStoredMarks(o.storedMarks), s()), !0;
}, Cf = (n, e) => (t) => n.every((r, o) => e(r, {
  ...t,
  index: o
})), Nf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), Ea = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && Ea(r);
  }
  return n;
};
function Er(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Ea(t);
}
function Ta(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Dn(n, e, t) {
  if (Ta(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const o = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return L.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const i = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && i.check(), i;
  } catch (i) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: i });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", i), Dn("", e, t);
  }
  if (o) {
    if (t.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new id({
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
      if (t.slice ? An.fromSchema(l).parseSlice(Er(n), t.parseOptions) : An.fromSchema(l).parse(Er(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const i = An.fromSchema(e);
    return t.slice ? i.parseSlice(Er(n), t.parseOptions).content : i.parse(Er(n), t.parseOptions);
  }
  return Dn("", e, t);
}
function Aa(n) {
  return !("type" in n);
}
function Ra(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const o = n.steps[r];
  if (!(o instanceof _e || o instanceof Ge)) return;
  const i = n.mapping.maps[r];
  let s = 0;
  i.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), n.setSelection(Nn.near(n.doc.resolve(s), t));
}
const Mf = (n, e, t) => ({ tr: r, dispatch: o, editor: i }) => {
  if (o) {
    t = {
      parseOptions: i.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let a;
    const l = (v) => {
      i.emit("contentError", {
        editor: i,
        error: v,
        disableCollaboration: () => {
          "collaboration" in i.storage && typeof i.storage.collaboration == "object" && i.storage.collaboration && (i.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !i.options.enableContentCheck && i.options.emitContentError) try {
      Dn(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      l(v);
    }
    try {
      var s;
      a = Dn(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : i.options.enableContentCheck
      });
    } catch (v) {
      return l(v), !1;
    }
    let { from: u, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, h = !0, f = !0;
    const p = Aa(a) ? a.content : [a];
    if (p.forEach((v) => {
      v.check(), h = h ? v.isText && v.marks.length === 0 : !1, f = f ? v.isBlock : !1;
    }), u === d && f) {
      const { parent: v } = r.doc.resolve(u);
      v.isTextblock && !v.type.spec.code && !v.childCount && (u -= 1, d += 1);
    }
    let g;
    if (h)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : Ta(e) ? g = p.map((v) => {
        var x;
        return (x = v.text) !== null && x !== void 0 ? x : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = L.from(p);
      const v = r.doc.resolve(u), x = v.node(), y = v.parentOffset === 0, b = x.isText || x.isTextblock, S = x.content.size > 0;
      y && b && S && f && (u = Math.max(0, u - 1)), r.replaceWith(u, d, p);
    }
    t.updateSelection && Ra(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function Ia(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Ef = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: o, attrs: i, content: s, updateSelection: a = !0 } = n;
  let l;
  typeof o == "number" ? l = e.doc.resolve(o) : o ? l = o : l = e.selection.$from;
  const c = Ia(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = i ? Object.fromEntries(Object.entries(i).filter(([f]) => u.includes(f))) : {};
  let h;
  if (s) {
    const f = Dn(s, r.schema);
    h = c.createAndFill(d, f);
  } else h = c.createAndFill(d);
  return h ? (t && (e.insert(l.pos, h), a && Ra(e, e.steps.length - 1, -1)), !0) : !1;
}, Tf = () => ({ state: n, dispatch: e }) => Ld(n, e), Af = () => ({ state: n, dispatch: e }) => Bd(n, e), Rf = () => ({ state: n, dispatch: e }) => da(n, e), If = () => ({ state: n, dispatch: e }) => ma(n, e), Of = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = no(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Df = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = no(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, zf = () => ({ state: n, dispatch: e }) => Pd(n, e), $f = () => ({ state: n, dispatch: e }) => Fd(n, e);
function Oa() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Pf(n) {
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
      qr() || Oa() ? s = !0 : o = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (t = `Alt-${t}`), o && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), i && (t = `Shift-${t}`), t;
}
const Ff = (n) => ({ editor: e, view: t, tr: r, dispatch: o }) => {
  const i = Pf(n).split(/-(?!$)/), s = i.find((c) => ![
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
function Go(n, e, t = {}) {
  const { from: r, to: o, empty: i } = n.selection, s = e ? ot(e, n.schema) : null, a = [];
  n.doc.nodesBetween(r, o, (u, d) => {
    if (u.isText) return;
    const h = Math.max(r, d), f = Math.min(o, d + u.nodeSize);
    a.push({
      node: u,
      from: h,
      to: f
    });
  });
  const l = o - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => Yr(u.node.attrs, t, { strict: !1 }));
  return i ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const Lf = (n, e = {}) => ({ state: t, dispatch: r }) => Go(t, ot(n, t.schema), e) ? Kd(t, r) : !1, Bf = () => ({ state: n, dispatch: e }) => xa(n, e), Kf = (n) => ({ state: e, dispatch: t }) => {
  const r = ot(n, e.schema);
  return Zd(r)(e, t);
}, jf = () => ({ state: n, dispatch: e }) => ya(n, e);
function Da(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Fi(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, o) => (t.includes(o) || (r[o] = n[o]), r), {});
}
const Wf = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = Da(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = ot(n, r.schema)), a === "mark" && (s = Vt(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      i && i === u.type && (l = !0, o && t.setNodeMarkup(d, void 0, Fi(u.attrs, e))), s && u.marks.length && u.marks.forEach((h) => {
        s === h.type && (l = !0, o && t.addMark(d, d + u.nodeSize, s.create(Fi(h.attrs, e))));
      });
    });
  }), l;
}, _f = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Hf = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Wl(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Yf = () => ({ state: n, dispatch: e }) => ha(n, e), qf = () => ({ state: n, dispatch: e }) => ga(n, e), Vf = () => ({ state: n, dispatch: e }) => Hd(n, e), Jf = () => ({ state: n, dispatch: e }) => Vd(n, e), Gf = () => ({ state: n, dispatch: e }) => qd(n, e);
function Uf(n, e, t = {}, r = {}) {
  return Dn(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Xf = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: o, tr: i, dispatch: s, commands: a }) => {
  const { doc: l } = i;
  if (r.preserveWhitespace !== "full") {
    const c = Uf(n, o.schema, r, { errorOnInvalidContent: e ?? o.options.enableContentCheck });
    if (s) {
      const u = Aa(c) ? c.content : [c];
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
function Zf(n, e) {
  const t = Vt(e, n.schema), { from: r, to: o, empty: i } = n.selection, s = [];
  i ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, o, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function Qf(n, e) {
  const t = new Dd(n);
  return e.forEach((r) => {
    r.steps.forEach((o) => {
      t.step(o);
    });
  }), t;
}
function eh(n, e) {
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
function Uo(n) {
  return (e) => eh(e.$from, n);
}
function nr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? nr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? nr(n.parent, e, t) : null
  }) : n.config[e];
}
function th(n) {
  return typeof n == "function";
}
function Io(n, e = void 0, ...t) {
  return th(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function za(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function nh(n, e, t) {
  const { from: r, to: o } = e, { blockSeparator: i = `

`, textSerializers: s = {} } = t || {};
  let a = "";
  return n.nodesBetween(r, o, (l, c, u, d) => {
    l.isBlock && c > r && (a += i);
    const h = s == null ? void 0 : s[l.type.name];
    if (h)
      return u && (a += h({
        node: l,
        pos: c,
        parent: u,
        index: d,
        range: e
      })), !1;
    if (l.isText) {
      var f;
      a += l == null || (f = l.text) === null || f === void 0 ? void 0 : f.slice(Math.max(r, c) - c, o - c);
    }
  }), a;
}
function rh(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function oh(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const o = e(r);
    return Object.prototype.hasOwnProperty.call(t, o) ? !1 : t[o] = !0;
  });
}
function ih(n) {
  const e = oh(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((o, i) => i !== r).some((o) => t.oldRange.from >= o.oldRange.from && t.oldRange.to <= o.oldRange.to && t.newRange.from >= o.newRange.from && t.newRange.to <= o.newRange.to));
}
function sh(n) {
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
      const c = e.slice(i).map(a, -1), u = e.slice(i).map(l), d = e.invert().map(c, -1), h = e.invert().map(u);
      r.push({
        oldRange: {
          from: d,
          to: h
        },
        newRange: {
          from: c,
          to: u
        }
      });
    });
  }), ih(r);
}
function Dr(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const o = n.find((i) => i.type === e && i.name === r);
    return o ? o.attribute.keepOnSplit : !1;
  }));
}
function ah(n, e, t = {}) {
  const { empty: r, ranges: o } = n.selection, i = e ? Vt(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => i ? i.name === u.type.name : !0).find((u) => Yr(u.attrs, t, { strict: !1 }));
  let s = 0;
  const a = [];
  if (o.forEach(({ $from: u, $to: d }) => {
    const h = u.pos, f = d.pos;
    n.doc.nodesBetween(h, f, (p, g) => {
      if (i && p.inlineContent && !p.type.allowsMarkType(i)) return !1;
      if (!p.isText && !p.marks.length) return;
      const v = Math.max(h, g), x = Math.min(f, g + p.nodeSize), y = x - v;
      s += y, a.push(...p.marks.map((b) => ({
        mark: b,
        from: v,
        to: x
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => i ? i.name === u.mark.type.name : !0).filter((u) => Yr(u.mark.attrs, t, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => i ? u.mark.type !== i && u.mark.type.excludes(i) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function yo(n, e) {
  const { nodeExtensions: t } = za(e), r = t.find((i) => i.name === n);
  if (!r) return !1;
  const o = Io(nr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof o != "string" ? !1 : o.split(" ").includes("list");
}
function $a(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      o !== !1 && ($a(i, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (o = !1));
    }), o;
  }
  return !1;
}
function lh(n, e, t) {
  const { selection: r } = e;
  let o = null;
  if (Ma(r) && (o = r.$cursor), o) {
    var i;
    const a = (i = n.storedMarks) !== null && i !== void 0 ? i : o.marks();
    return o.parent.type.allowsMarkType(t) && (!!t.isInSet(a) || !a.some((l) => l.type.excludes(t)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: a, $to: l }) => {
    let c = a.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(a.pos, l.pos, (u, d, h) => {
      if (c) return !1;
      if (u.isInline) {
        const f = !h || h.type.allowsMarkType(t), p = !!t.isInSet(u.marks) || !u.marks.some((g) => g.type.excludes(t));
        c = f && p;
      }
      return !c;
    }), c;
  });
}
const ch = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = t, { empty: s, ranges: a } = i, l = Vt(n, r.schema);
  if (o)
    if (s) {
      const c = Zf(r, l);
      t.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const u = c.$from.pos, d = c.$to.pos;
      r.doc.nodesBetween(u, d, (h, f) => {
        const p = Math.max(f, u), g = Math.min(f + h.nodeSize, d);
        h.marks.find((v) => v.type === l) ? h.marks.forEach((v) => {
          l === v.type && t.addMark(p, g, l.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(p, g, l.create(e));
      });
    });
  return lh(r, t, l);
}, uh = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), dh = (n, e = {}) => ({ state: t, dispatch: r, chain: o }) => {
  const i = ot(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), i.isTextblock ? o().command(({ commands: a }) => Di(i, {
    ...s,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => Di(i, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, fh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, o = en(n, 0, r.content.size), i = st.create(r, o);
    e.setSelection(i);
  }
  return !0;
}, hh = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = i.from, a = i.to), o && t.doc.nodesBetween(s, a, (l, c) => {
    l.isText || t.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, ph = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: o, to: i } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Qe.atStart(r).from, a = Qe.atEnd(r).to, l = en(o, s, a), c = en(i, s, a), u = Qe.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, mh = (n) => ({ state: e, dispatch: t }) => {
  const r = ot(n, e.schema);
  return tf(r)(e, t);
};
function Li(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((o) => e == null ? void 0 : e.includes(o.type.name));
    n.tr.ensureMarks(r);
  }
}
const gh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: o }) => {
  const { selection: i, doc: s } = e, { $from: a, $to: l } = i, c = o.extensionManager.attributes, u = Dr(c, a.node().type.name, a.node().attrs);
  if (i instanceof st && i.node.isBlock)
    return !a.parentOffset || !zt(s, a.pos) ? !1 : (r && (n && Li(t, o.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, h = a.depth === 0 ? void 0 : Ia(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let f = d && h ? [{
    type: h,
    attrs: u
  }] : void 0, p = zt(e.doc, e.mapping.map(a.pos), 1, f);
  if (!f && !p && zt(e.doc, e.mapping.map(a.pos), 1, h ? [{ type: h }] : void 0) && (p = !0, f = h ? [{
    type: h,
    attrs: u
  }] : void 0), r) {
    if (p && (i instanceof Qe && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, f), h && !d && !a.parentOffset && a.parent.type !== h)) {
      const g = e.mapping.map(a.before()), v = e.doc.resolve(g);
      a.node(-1).canReplaceWith(v.index(), v.index() + 1, h) && e.setNodeMarkup(e.mapping.map(a.before()), h);
    }
    n && Li(t, o.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return p;
}, yh = (n, e = {}) => ({ tr: t, state: r, dispatch: o, editor: i }) => {
  const s = ot(n, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = i.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (o) {
      var h;
      let x = L.empty;
      const y = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let k = a.depth - y; k >= a.depth - 3; k -= 1) x = L.from(a.node(k).copy(x));
      const b = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, S = {
        ...Dr(d, a.node().type.name, a.node().attrs),
        ...e
      }, w = ((h = s.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(S)) || void 0;
      x = x.append(L.from(s.createAndFill(null, w) || void 0));
      const C = a.before(a.depth - (y - 1));
      t.replace(C, a.after(-b), new V(x, 4 - y, 0));
      let R = -1;
      t.doc.nodesBetween(C, t.doc.content.size, (k, N) => {
        if (R > -1) return !1;
        k.isTextblock && k.content.size === 0 && (R = N + 1);
      }), R > -1 && t.setSelection(Qe.near(t.doc.resolve(R))), t.scrollIntoView();
    }
    return !0;
  }
  const f = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, p = {
    ...Dr(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...Dr(d, a.node().type.name, a.node().attrs),
    ...e
  };
  t.delete(a.pos, l.pos);
  const v = f ? [{
    type: s,
    attrs: p
  }, {
    type: f,
    attrs: g
  }] : [{
    type: s,
    attrs: p
  }];
  if (!zt(t.doc, a.pos, 2)) return !1;
  if (o) {
    const { selection: x, storedMarks: y } = r, { splittableMarks: b } = i.extensionManager, S = y || x.$to.parentOffset && x.$from.marks();
    if (t.split(a.pos, 2, v).scrollIntoView(), !S || !o) return !0;
    const w = S.filter((C) => b.includes(C.type.name));
    t.ensureMarks(w);
  }
  return !0;
};
function Bi(n) {
  return !n || n === "1" ? null : n;
}
function Pa(n, e) {
  return Bi(n) === Bi(e);
}
const vo = (n, e) => {
  const t = Uo((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && fn(n.doc, t.pos)) || !Pa(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(t.pos), !0;
}, xo = (n, e) => {
  const t = Uo((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && fn(n.doc, r)) || !Pa(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(r), !0;
};
function vh(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), o = e.resolve(t.nodeSize - 1);
  return Qe.between(r, o);
}
const xh = (n, e, t, r = {}) => ({ editor: o, tr: i, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: h } = o.extensionManager, f = ot(n, s.schema), p = ot(e, s.schema), { selection: g, storedMarks: v } = s, { $from: x, $to: y } = g, b = x.blockRange(y), S = v || g.$to.parentOffset && g.$from.marks();
  if (!b) return !1;
  const w = Uo((H) => yo(H.type.name, d))(g), C = g.from === 0 && g.to === s.doc.content.size, R = s.doc.content.content, k = R.length === 1 ? R[0] : null, N = C && k && yo(k.type.name, d) ? {
    node: k,
    pos: 0
  } : null, D = w ?? N, $ = !!w && b.depth >= 1 && b.depth - w.depth <= 1, j = !!N;
  if (($ || j) && D) {
    if (D.node.type === f)
      return C && j ? l().command(({ tr: H, dispatch: I }) => {
        const B = vh(H);
        return B ? (H.setSelection(B), I && I(H), !0) : !1;
      }).liftListItem(p).run() : c.liftListItem(p);
    if (yo(D.node.type.name, d) && f.validContent(D.node.content)) return l().command(() => (i.setNodeMarkup(D.pos, f), !0)).command(() => vo(i, f)).command(() => xo(i, f)).run();
  }
  return !t || !S || !a ? l().command(() => u().wrapInList(f, r) ? !0 : c.clearNodes()).wrapInList(f, r).command(() => vo(i, f)).command(() => xo(i, f)).run() : l().command(() => {
    const H = u().wrapInList(f, r), I = S.filter((B) => h.includes(B.type.name));
    return i.ensureMarks(I), H ? !0 : c.clearNodes();
  }).wrapInList(f, r).command(() => vo(i, f)).command(() => xo(i, f)).run();
}, bh = (n, e = {}, t = {}) => ({ state: r, commands: o }) => {
  const { extendEmptyMarkRange: i = !1 } = t, s = Vt(n, r.schema);
  return ah(r, s, e) ? o.unsetMark(s, { extendEmptyMarkRange: i }) : o.setMark(s, e);
}, wh = (n, e, t = {}) => ({ state: r, commands: o }) => {
  const i = ot(n, r.schema), s = ot(e, r.schema), a = Go(r, i, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? o.setNode(s, l) : o.setNode(i, {
    ...l,
    ...t
  });
}, kh = (n, e = {}) => ({ state: t, commands: r }) => {
  const o = ot(n, t.schema);
  return Go(t, o, e) ? r.lift(o) : r.wrapIn(o, e);
}, Sh = () => ({ state: n, dispatch: e }) => {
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
}, Ch = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { ignoreClearable: o = !1 } = n, { selection: i } = e, { empty: s, ranges: a } = i;
  if (s) return !0;
  const { nonClearableMarks: l } = r.extensionManager;
  if (t) {
    const c = Object.values(r.schema.marks).filter((u) => o || !l.includes(u.name));
    a.forEach((u) => {
      for (const d of c) e.removeMark(u.$from.pos, u.$to.pos, d);
    });
  }
  return !0;
}, Nh = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { extendEmptyMarkRange: i = !1 } = e, { selection: s } = t, a = Vt(n, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!o) return !0;
  if (c && i) {
    var d;
    let { from: h, to: f } = s;
    const p = Na(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    p && (h = p.from, f = p.to), t.removeMark(h, f, a);
  } else u.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, Mh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: o } = t;
  let i, s;
  return typeof n == "number" ? (i = n, s = n) : n && "from" in n && "to" in n ? (i = n.from, s = n.to) : (i = o.from, s = o.to), r && e.doc.nodesBetween(i, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, Eh = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = Da(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = ot(n, r.schema)), a === "mark" && (s = Vt(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    const u = c.$from.pos, d = c.$to.pos;
    let h, f, p, g;
    t.selection.empty ? r.doc.nodesBetween(u, d, (v, x) => {
      i && i === v.type && (l = !0, p = Math.max(x, u), g = Math.min(x + v.nodeSize, d), h = x, f = v);
    }) : r.doc.nodesBetween(u, d, (v, x) => {
      x < u && i && i === v.type && (l = !0, p = Math.max(x, u), g = Math.min(x + v.nodeSize, d), h = x, f = v), x >= u && x <= d && (i && i === v.type && (l = !0, o && t.setNodeMarkup(x, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((y) => {
        if (s === y.type && (l = !0, o)) {
          const b = Math.max(x, u), S = Math.min(x + v.nodeSize, d);
          t.addMark(b, S, s.create({
            ...y.attrs,
            ...e
          }));
        }
      }));
    }), f && (h !== void 0 && o && t.setNodeMarkup(h, void 0, {
      ...f.attrs,
      ...e
    }), s && f.marks.length && f.marks.forEach((v) => {
      s === v.type && o && t.addMark(p, g, s.create({
        ...v.attrs,
        ...e
      }));
    }));
  }), l;
}, Th = new St("__tiptap_decorations__"), Ah = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Th, {
  type: "force",
  name: n
}), !0), Rh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = ot(n, t.schema);
  return Jd(o, e)(t, r);
}, Ih = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = ot(n, t.schema);
  return Gd(o, e)(t, r);
};
var Oh = /* @__PURE__ */ Wu({
  blur: () => rf,
  clearContent: () => of,
  clearNodes: () => sf,
  command: () => af,
  createParagraphNear: () => lf,
  cut: () => cf,
  deleteCurrentNode: () => uf,
  deleteNode: () => df,
  deleteRange: () => ff,
  deleteSelection: () => mf,
  enter: () => gf,
  exitCode: () => yf,
  extendMarkRange: () => xf,
  first: () => bf,
  focus: () => Sf,
  forEach: () => Cf,
  insertContent: () => Nf,
  insertContentAt: () => Mf,
  insertDefaultBlock: () => Ef,
  joinBackward: () => Rf,
  joinDown: () => Af,
  joinForward: () => If,
  joinItemBackward: () => Of,
  joinItemForward: () => Df,
  joinTextblockBackward: () => zf,
  joinTextblockForward: () => $f,
  joinUp: () => Tf,
  keyboardShortcut: () => Ff,
  lift: () => Lf,
  liftEmptyBlock: () => Bf,
  liftListItem: () => Kf,
  newlineInCode: () => jf,
  resetAttributes: () => Wf,
  scrollIntoView: () => _f,
  selectAll: () => Hf,
  selectNodeBackward: () => Yf,
  selectNodeForward: () => qf,
  selectParentNode: () => Vf,
  selectTextblockEnd: () => Jf,
  selectTextblockStart: () => Gf,
  setContent: () => Xf,
  setMark: () => ch,
  setMeta: () => uh,
  setNode: () => dh,
  setNodeSelection: () => fh,
  setTextDirection: () => hh,
  setTextSelection: () => ph,
  sinkListItem: () => mh,
  splitBlock: () => gh,
  splitListItem: () => yh,
  toggleList: () => xh,
  toggleMark: () => bh,
  toggleNode: () => wh,
  toggleWrap: () => kh,
  undoInputRule: () => Sh,
  unsetAllMarks: () => Ch,
  unsetMark: () => Nh,
  unsetTextDirection: () => Mh,
  updateAttributes: () => Eh,
  updateDecorations: () => Ah,
  wrapIn: () => Rh,
  wrapInList: () => Ih
});
typeof process < "u" && process.env.NODE_ENV;
function Dh(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Tr(n) {
  return Dh(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Fa(n, e) {
  const t = { ...n };
  return Tr(n) && Tr(e) && Object.keys(e).forEach((r) => {
    Tr(e[r]) && Tr(n[r]) ? t[r] = Fa(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var La = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Io(nr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Io(nr(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Fa(this.options, n)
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
}, zh = class Ba extends La {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Ba(t);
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
}, mt = class Ka extends La {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Ka(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
mt.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new At({
      key: new St("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: o } = e, i = rh(t), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: i
        };
        return [...o.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => nh(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
mt.create({
  name: "commands",
  addCommands() {
    return { ...Oh };
  }
});
mt.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const o = () => {
      var i, s, a;
      if ((i = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, n)) !== null && i !== void 0 ? i : n.getMeta("y-sync$")) return;
      const l = Qf(n.before, [n, ...e]);
      sh(l).forEach((u) => {
        l.mapping.mapResult(u.oldRange.from).deletedAfter && l.mapping.mapResult(u.oldRange.to).deletedBefore && l.before.nodesBetween(u.oldRange.from, u.oldRange.to, (d, h) => {
          const f = h + d.nodeSize - 2, p = u.oldRange.from <= h && f <= u.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: d,
            from: h,
            to: f,
            newFrom: l.mapping.map(h),
            newTo: l.mapping.map(f),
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
      l.steps.forEach((u, d) => {
        if (u instanceof Ct) {
          var h, f;
          const p = c.slice(d).map(u.from, -1), g = c.slice(d).map(u.to), v = c.invert().map(p, -1), x = c.invert().map(g), y = p > 0 ? (h = l.doc.nodeAt(p - 1)) === null || h === void 0 ? void 0 : h.marks.some((S) => S.eq(u.mark)) : !1, b = (f = l.doc.nodeAt(g)) === null || f === void 0 ? void 0 : f.marks.some((S) => S.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: v,
              to: x
            },
            newRange: {
              from: p,
              to: g
            },
            partial: !!(b || y),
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
mt.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new At({
      key: new St("tiptapDrop"),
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
mt.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new At({
      key: new St("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const $h = new St("focusEvents");
mt.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new At({
      key: $h,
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
mt.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: h, parent: f } = d, p = d.parent.isTextblock && h > 0 ? a.doc.resolve(h - 1) : d, g = p.parent.type.spec.isolating, v = d.pos - d.parentOffset, x = g && p.parent.childCount === 1 ? v === d.pos : Nn.atStart(c).from === h;
        return !u || !f.type.isTextblock || f.textContent.length || !x || x && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return qr() || Oa() ? i : o;
  },
  addProseMirrorPlugins() {
    return [new At({
      key: new St("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((f) => f.getMeta("composition"))) return;
        const r = n.some((f) => f.docChanged) && !e.doc.eq(t.doc), o = n.some((f) => f.getMeta("preventClearDocument"));
        if (!r || o) return;
        const { empty: i, from: s, to: a } = e.selection, l = Nn.atStart(e.doc).from, c = Nn.atEnd(e.doc).to;
        if (i || !(s === l && a === c) || !$a(t.doc)) return;
        const u = t.tr, d = ka({
          state: t,
          transaction: u
        }), { commands: h } = new nf({
          editor: this.editor,
          state: d
        });
        if (h.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
mt.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new At({
      key: new St("tiptapPaste"),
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
mt.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new At({
      key: new St("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
mt.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = za(this.extensions);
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
    return [new At({
      key: new St("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const Ph = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Fh = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Lh = /^(https?:\/\/|mailto:)/i;
function Bh(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const o = t.slice(0, r).trim().toLowerCase(), i = t.slice(r + 1).trim();
    Fh.has(o) && i && e.push(`${o}: ${i}`);
  }
  return e.join("; ");
}
function Oo(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(Oo(l));
    return a;
  };
  if (!Ph.has(t)) return r();
  if (t === "a") {
    const a = e.getAttribute("href") || "";
    if (!Lh.test(a)) return r();
  }
  const o = document.createElement(t), i = e.getAttribute("style"), s = Bh(i || "");
  if (s && o.setAttribute("style", s), t === "span") {
    const a = e.getAttribute("data-text-style");
    a && o.setAttribute("data-text-style", a);
  }
  if (t === "a") {
    o.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && o.setAttribute("target", a), l && o.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) o.appendChild(Oo(a));
  return o;
}
function ja(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Kh(n) {
  const e = ja(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(Oo(s));
  const o = document.createElement("div");
  return o.appendChild(r), o.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Ym(n) {
  const e = ja(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function qm(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function jh(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Ki(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const Wh = { text: "#52525b" }, _h = ({ node: n, selected: e, extension: t, editor: r, view: o, getPos: i }) => {
  var h;
  const s = n.attrs.field ?? "", a = t.options, l = ((h = a.resolve) == null ? void 0 : h.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? Wh, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ m(
    Bl,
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
      onMouseDown: (f) => {
        var b, S;
        if (f.button !== 0 || !r.isEditable) return;
        f.preventDefault(), r.isFocused || r.commands.focus();
        const p = typeof i == "function" ? i() : null;
        if (p == null) return;
        const g = f.currentTarget.getBoundingClientRect();
        if (o.state.selection instanceof st && o.state.selection.from === p) {
          const w = r.commands.activateTokenPart;
          if (w != null && w(p)) {
            (b = a.onTokenClick) == null || b.call(a, s, g, p);
            return;
          }
        }
        const x = o.state.doc.resolve(p), y = x.nodeAfter;
        y && st.isSelectable(y) && o.dispatch(o.state.tr.setSelection(new st(x))), (S = a.onTokenClick) == null || S.call(a, s, g, p);
      },
      children: d ? /* @__PURE__ */ m("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, Hh = Zl.extend({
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
    return Ll(_h);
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
    return ["span", Fl({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
});
function Be(n) {
  var e;
  return !!n && ((e = n.type) == null ? void 0 : e.name) === "token";
}
function rr(n) {
  var e;
  return Be(n) ? String(((e = n.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function Yh(n, e) {
  const t = n.resolve(e);
  if (!Be(t.nodeAfter)) return null;
  const r = t.parent;
  let o = t.parentOffset, i = 0;
  for (; i < r.childCount && o !== 0; ) {
    const a = r.child(i);
    if (o < a.nodeSize) return null;
    o -= a.nodeSize, i++;
  }
  if (o !== 0) return null;
  const s = r.maybeChild(i);
  return Be(s) ? { parent: r, index: i, node: s } : null;
}
function dn(n, e, t) {
  return Be(n) && Be(e) && t(rr(n), rr(e));
}
function Dt(n, e, t) {
  const r = Yh(n, e);
  if (!r) return null;
  const { parent: o, index: i } = r;
  let s = i, a = i;
  for (; s > 0; ) {
    const f = o.maybeChild(s - 1), p = o.maybeChild(s);
    if (!dn(f, p, t)) break;
    s--;
  }
  for (; a + 1 < o.childCount; ) {
    const f = o.maybeChild(a), p = o.maybeChild(a + 1);
    if (!dn(f, p, t)) break;
    a++;
  }
  let l = e;
  for (let f = i - 1; f >= s; f--) l -= o.child(f).nodeSize;
  let c = e + o.child(i).nodeSize;
  for (let f = i + 1; f <= a; f++) c += o.child(f).nodeSize;
  const u = [], d = [];
  let h = l;
  for (let f = s; f <= a; f++)
    u.push(h), d.push(rr(o.child(f))), h += o.child(f).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function kn(n, e, t) {
  const r = n.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : dn(r.nodeBefore, r.nodeAfter, t);
}
function Sn(n, e, t) {
  const r = n.resolve(e), o = r.nodeBefore, i = r.nodeAfter;
  return dn(o, i, t) ? Dt(n, e - o.nodeSize, t) : Be(i) ? Dt(n, e, t) : Be(o) ? Dt(n, e - o.nodeSize, t) : null;
}
function Do(n, e, t) {
  const r = n.resolve(e), o = r.nodeAfter, i = r.nodeBefore;
  return !Be(o) || !dn(i, o, t) ? null : rr(i);
}
function qh(n, e) {
  const t = /* @__PURE__ */ new Map();
  return n.descendants((r, o, i, s) => {
    if (r.type.name !== "token") return;
    const a = i == null ? void 0 : i.maybeChild(s - 1), l = i == null ? void 0 : i.maybeChild(s + 1);
    return t.set(o, {
      linkedPrev: dn(a, r, e),
      linkedNext: dn(r, l, e)
    }), !1;
  }), t;
}
function Vh(n, e, t, r) {
  if (e == null || !t || !r || t.left === 0 && t.right === 0 && r.left === 0 && r.right === 0) return n.start;
  const o = Math.min(t.left, r.left), i = Math.max(t.right, r.right);
  return e < (o + i) / 2 ? n.start : n.end;
}
function Jh(n, e, t, r, o) {
  var l, c, u, d;
  if (e.kind === "node") {
    const h = n.nodeAt(e.pos);
    if (!Be(h)) return null;
    const f = Dt(n, e.pos, o);
    if (!f || f.positions.length <= 1) return null;
    const p = f.positions.indexOf(e.pos);
    return p < 0 ? null : r ? t === "ArrowLeft" ? { kind: "text", anchor: e.pos + h.nodeSize, head: f.start } : { kind: "text", anchor: e.pos, head: f.end } : t === "ArrowLeft" ? p > 0 ? { kind: "node", pos: f.positions[p - 1] } : { kind: "text", anchor: f.start, head: f.start } : p < f.positions.length - 1 ? { kind: "node", pos: f.positions[p + 1] } : { kind: "text", anchor: f.end, head: f.end };
  }
  const { anchor: i, head: s } = e;
  if (!r) {
    if (!e.empty) return null;
    const h = e.from;
    let f = null;
    if (t === "ArrowLeft")
      if (kn(n, h, o))
        f = ((l = Sn(n, h, o)) == null ? void 0 : l.start) ?? null;
      else {
        const p = n.resolve(h).nodeBefore;
        if (Be(p)) {
          const g = Dt(n, h - p.nodeSize, o);
          g && g.positions.length > 1 && g.end === h && (f = g.start);
        }
      }
    else if (kn(n, h, o))
      f = ((c = Sn(n, h, o)) == null ? void 0 : c.end) ?? null;
    else {
      const p = n.resolve(h).nodeAfter;
      if (Be(p)) {
        const g = Dt(n, h, o);
        g && g.positions.length > 1 && g.start === h && (f = g.end);
      }
    }
    return f == null ? null : { kind: "text", anchor: f, head: f };
  }
  let a = null;
  if (t === "ArrowLeft")
    if (kn(n, s, o))
      a = ((u = Sn(n, s, o)) == null ? void 0 : u.start) ?? null;
    else {
      const h = n.resolve(s).nodeBefore;
      if (Be(h)) {
        const f = Dt(n, s - h.nodeSize, o);
        f && f.positions.length > 1 && f.end === s && (a = f.start);
      }
    }
  else if (kn(n, s, o))
    a = ((d = Sn(n, s, o)) == null ? void 0 : d.end) ?? null;
  else {
    const h = n.resolve(s).nodeAfter;
    if (Be(h)) {
      const f = Dt(n, s, o);
      f && f.positions.length > 1 && f.start === s && (a = f.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: i, head: a };
}
function ji(n, e, t) {
  if (e.kind === "node") {
    const a = n.nodeAt(e.pos);
    return Be(a) && Do(n, e.pos, t) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: o } = e;
  if (r >= o) return null;
  const i = n.nodeAt(r);
  if (!Be(i)) return null;
  if (r + i.nodeSize === o)
    return Do(n, r, t) != null ? r : null;
  const s = Dt(n, r, t);
  return s && s.start === r && s.end === o && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Gh(n, e, t = !0) {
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
      const d = n.resolve(a).nodeAfter;
      d != null && d.isText && String(d.text ?? "").startsWith(" ") && o(a, a + 1);
    }
    return !1;
  }), [...r.values()];
}
const Wt = new St("tokenCompounds"), bo = { activePos: null, savedSelection: null, savedDoc: null };
function Wi() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function zo(n) {
  var t, r;
  const e = n;
  return !e || e.nodeType !== 1 ? null : (t = e.classList) != null && t.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function Ar(n) {
  return n instanceof st && Be(n.node) ? { kind: "node", pos: n.from } : n instanceof Qe ? {
    kind: "text",
    anchor: n.anchor,
    head: n.head,
    from: n.from,
    to: n.to,
    empty: n.empty
  } : null;
}
function _i(n, e, t) {
  const r = n.nodeAt(e);
  if (!Be(r)) return null;
  const o = Do(n, e, t);
  return o == null ? null : { key: rr(r), parentKey: o };
}
function Uh(n, e) {
  const t = qh(n.state.doc, e);
  for (const [r, o] of t) {
    const i = zo(n.nodeDOM(r));
    i && (o.linkedPrev ? i.dataset.linkedPrev = "true" : delete i.dataset.linkedPrev, o.linkedNext ? i.dataset.linkedNext = "true" : delete i.dataset.linkedNext);
  }
}
const Xh = mt.create({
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
      const a = zo(n.view.nodeDOM(o));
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
          const u = Ar(i.selection);
          l = u ? ji(i.doc, u, t) : null;
        }
        if (l == null) return !1;
        const c = _i(i.doc, l, t);
        return c ? (a && (s.setMeta(Wt, {
          type: "activate",
          pos: l,
          selection: i.selection,
          doc: i.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: o, tr: i, dispatch: s }) => {
        var l;
        const a = Wt.getState(o);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === o.doc && a.savedSelection)
            i.setSelection(a.savedSelection);
          else {
            const c = o.doc.nodeAt(a.activePos);
            Be(c) && st.isSelectable(c) && i.setSelection(st.create(o.doc, a.activePos));
          }
          i.setMeta(Wt, { type: "cancel" }), s(i), n.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (o, i) => ({ state: s, tr: a, dispatch: l }) => {
        var h, f;
        const c = ((h = Wt.getState(s)) == null ? void 0 : h.activePos) ?? null;
        let u = i ?? c;
        if (u == null && s.selection instanceof st && Be(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const d = s.doc.nodeAt(u);
        if (!Be(d)) return !1;
        if (String(((f = d.attrs) == null ? void 0 : f.field) ?? "") !== o) {
          a.setNodeMarkup(u, void 0, { ...d.attrs, field: o });
          const p = a.doc.resolve(u);
          Be(p.nodeAfter) && st.isSelectable(p.nodeAfter) && a.setSelection(st.create(a.doc, u));
        }
        return a.setMeta(Wt, { type: "clear" }), l && l(a), !0;
      }
    };
  },
  addProseMirrorPlugins() {
    const n = this.options, e = (c, u) => {
      var d;
      return ((d = n.related) == null ? void 0 : d.call(n, c, u)) ?? !1;
    };
    let t = null, r = null;
    const o = (c) => {
      const u = c, d = c.target;
      !t || typeof u.clientX != "number" || !(d instanceof Node) || !t.dom.contains(d) || (r = { x: u.clientX, at: Wi() });
    }, i = () => r && Wi() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, d) => {
      const h = s(c.nodeDOM(u.positions[0])), f = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return Vh(u, d, h, f);
    }, l = (c, u) => {
      var f;
      const d = _i(c.state.doc, u, e);
      if (!d) return !1;
      c.dispatch(
        c.state.tr.setMeta(Wt, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const h = zo(c.nodeDOM(u));
      return (f = n.onActivate) == null || f.call(n, {
        pos: u,
        key: d.key,
        parentKey: d.parentKey,
        anchor: h,
        rect: (h == null ? void 0 : h.getBoundingClientRect()) ?? null
      }), !0;
    };
    return [
      new At({
        key: Wt,
        state: {
          init: () => bo,
          apply(c, u) {
            const d = c.getMeta(Wt);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return bo;
            if (u.activePos != null && c.docChanged) {
              const h = c.mapping.mapResult(u.activePos, 1);
              return h.deleted ? bo : { ...u, activePos: h.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof n.spaceMarkers == "function" ? n.spaceMarkers() === !0 : n.spaceMarkers === !0;
            if (!u) return null;
            const d = Ar(c.selection), h = Gh(c.doc, d, u);
            return h.length === 0 ? null : Hn.create(
              c.doc,
              h.map((f) => ds.inline(f.from, f.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || $t(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = Ar(c.state.selection);
              if (!d) return !1;
              const h = Jh(
                c.state.doc,
                d,
                u.key,
                u.shiftKey,
                e
              );
              if (!h) return !1;
              const f = c.state.tr;
              if (h.kind === "node") {
                const p = c.state.doc.nodeAt(h.pos);
                if (!Be(p) || !st.isSelectable(p)) return !1;
                f.setSelection(st.create(c.state.doc, h.pos));
              } else
                f.setSelection(Qe.create(c.state.doc, h.anchor, h.head));
              return c.dispatch(f), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const d = Ar(c.state.selection);
              if (!d) return !1;
              const h = ji(c.state.doc, d, e);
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
              const d = u;
              if (d.button !== 0 || d.metaKey || d.ctrlKey || d.altKey) return !1;
              const h = d.target instanceof Element ? d.target : null;
              if (!h || !c.dom.contains(h) || h.closest(".rt-token")) return !1;
              const f = c.posAtCoords({ left: d.clientX, top: d.clientY });
              if (!f || !kn(c.state.doc, f.pos, e)) return !1;
              const p = Sn(c.state.doc, f.pos, e);
              if (!p) return !1;
              d.preventDefault(), d.stopPropagation();
              const g = a(c, p, d.clientX);
              return c.focus(), c.dispatch(
                c.state.tr.setSelection(Qe.create(c.state.doc, g, g))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, d) {
          if (!t || t.composing || !t.editable || !c.some((g) => g.selectionSet || g.docChanged)) return null;
          const h = d.selection;
          if (!(h instanceof Qe) || !h.empty || !kn(d.doc, h.from, e)) return null;
          const f = Sn(d.doc, h.from, e);
          if (!f) return null;
          const p = a(t, f, i());
          return p === h.from ? null : d.tr.setSelection(Qe.create(d.doc, p, p));
        },
        view(c) {
          t = c;
          let u = !1, d = null;
          const h = () => {
            u || c.isDestroyed || Uh(c, e);
          };
          return typeof MutationObserver < "u" && (d = new MutationObserver(h), d.observe(c.dom, { childList: !0, subtree: !0 })), queueMicrotask(h), {
            update(f) {
              t = f, h();
            },
            destroy() {
              u = !0, d == null || d.disconnect(), d = null, t === c && (t = null);
            }
          };
        }
      })
    ];
  }
}), Zh = 240, Qh = 280, ep = ({ props: n, onApi: e }) => {
  const t = sl();
  al(typeof document < "u" ? document : null);
  const r = O(e);
  r.current = e, le(() => {
    r.current(t);
  }, [t]);
  const o = O(null);
  le(() => {
    var s;
    t.pointerDriven || ll((s = o.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), le(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const i = is();
  return /* @__PURE__ */ m(cl.Provider, { value: t, children: /* @__PURE__ */ m(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Qh, maxHeight: Zh },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ m("div", { ref: o, children: n.items.map((s) => /* @__PURE__ */ m(
        tp,
        {
          item: s,
          d: i,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, tp = ({ item: n, d: e, command: t }) => {
  const { highlighted: r, pointerMove: o } = ul({
    label: () => n.label,
    activate: t
  }), i = kt(), s = { padding: `${G(8, 12, i)}px ${G(12, 16, i)}px`, fontSize: G(12, 14, i) };
  return /* @__PURE__ */ z(
    "div",
    {
      role: "option",
      "aria-selected": r,
      style: s,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${r ? "ui-item-highlighted" : ""}`,
      onPointerMove: o,
      onClick: t,
      children: [
        /* @__PURE__ */ m("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ m("span", { className: "block w-2 h-2 rounded-full", style: { background: n.color.text } }) }),
        /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: n.color.text }, children: n.group })
      ]
    }
  );
}, Hi = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ m(ep, { props: r, onApi: (o) => {
        n.api = o;
      } })
    ));
  }, t = () => {
    var r;
    n != null && n.props && ((r = n.unmount) == null || r.call(n), n.unmount = n.props.mount(n.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x: o, y: i, placement: s, strategy: a }) => {
        var u, d;
        if (!n) return;
        const l = (d = (u = n.props) == null ? void 0 : u.clientRect) == null ? void 0 : d.call(u), c = l && !s.endsWith("-end") ? l.width : 0;
        n.holder.style.position = a, n.holder.style.left = `${o + c}px`, n.holder.style.top = `${i}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const o = document.createElement("div");
      o.style.zIndex = "10002";
      const i = Ql(o);
      n = { holder: o, root: i, unmount: null, props: r, api: null }, t(), e(r);
    },
    onUpdate(r) {
      n && (e(r), t());
    },
    onKeyDown({ event: r }) {
      if (!(n != null && n.props) || !n.api) return !1;
      const { items: o, command: i } = n.props;
      if (o.length === 0) return !1;
      const s = n.api, a = r.key;
      if (a === "ArrowDown" || a === "ArrowUp") {
        r.preventDefault();
        const l = s.highlightedIndex, c = a === "ArrowDown" ? 1 : -1;
        return s.setHighlighted((l + c + o.length) % o.length, "keyboard"), !0;
      }
      if (a === "Enter" || a === "Tab") {
        if (a === "Enter" && $t(r)) return !1;
        r.preventDefault();
        const l = s.highlightedIndex, c = l >= 0 ? l : 0, u = s.items[c];
        return u ? u.activate() : o[c] && i({ field: o[c].key }), !0;
      }
      return !1;
    },
    onExit() {
      var r;
      n && ((r = n.unmount) == null || r.call(n), n.root.unmount(), n.holder.remove(), n = null);
    }
  };
}, np = zh.create({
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
}), zr = new St("retainedSelectionHighlight"), rp = mt.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new At({
        key: zr,
        state: {
          init: () => ({ held: !1, decorations: Hn.empty }),
          apply(n, e) {
            const t = n.getMeta(zr), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Hn.empty };
            const { from: o, to: i, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Hn.empty : Hn.create(n.doc, [ds.inline(o, i, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = zr.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Vm = {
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
function Wa(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function op(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", o = r.lastIndexOf(".");
  if (o < 0) return null;
  const i = e.pos - r.length + o, s = Wa(n, i);
  return s == null ? null : { chipKey: s, dotPos: i };
}
const ip = qe.forwardRef(({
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
  onTokenClick: d,
  onSelectionChange: h,
  tokenRelationship: f,
  onTokenPartActivate: p,
  onTokenPartCancel: g,
  markBoundarySpaces: v
}, x) => {
  const y = wt(), b = (y == null ? void 0 : y.mode) ?? "dark", S = (y == null ? void 0 : y.accent) ?? "zinc", w = O(l);
  w.current = l;
  const C = O(c);
  C.current = c;
  const R = O(u);
  R.current = u;
  const k = O(d);
  k.current = d;
  const N = O(h);
  N.current = h;
  const D = O(f);
  D.current = f;
  const $ = O(p);
  $.current = p;
  const j = O(g);
  j.current = g;
  const H = O(v);
  H.current = v;
  const I = O(null), B = O(null), K = O(e);
  K.current = e;
  const U = O(r);
  U.current = r;
  const P = O(a);
  P.current = a;
  const Q = O(null), se = (F) => {
    var te;
    const q = F.getAttributes("textStyle"), ie = F.getAttributes("reportTextStyle"), { from: ke, to: Z, empty: de } = F.state.selection;
    let Se = !1, me = !1, Ae = !1;
    if (!de) {
      const pe = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Set();
      F.state.doc.nodesBetween(ke, Z, (Te) => {
        if (!Te.isText) return;
        const Re = Te.marks.find((Ue) => Ue.type.name === "textStyle");
        pe.add((Re == null ? void 0 : Re.attrs.fontFamily) || ""), ue.add((Re == null ? void 0 : Re.attrs.fontSize) || "");
        const $e = Te.marks.find((Ue) => Ue.type.name === "reportTextStyle");
        ce.add(($e == null ? void 0 : $e.attrs.styleId) || "");
      }), Se = pe.size > 1, me = ue.size > 1, Ae = ce.size > 1;
    }
    const xe = {
      bold: F.isActive("bold"),
      italic: F.isActive("italic"),
      underline: F.isActive("underline"),
      strike: F.isActive("strike"),
      link: F.isActive("link"),
      color: q.color || "",
      fontFamily: q.fontFamily || "",
      fontSize: q.fontSize || "",
      textStyle: ie.styleId || "",
      hasSelection: !de,
      fontFamilyMixed: Se,
      fontSizeMixed: me,
      textStyleMixed: Ae
    }, E = Q.current;
    E && E.bold === xe.bold && E.italic === xe.italic && E.underline === xe.underline && E.strike === xe.strike && E.link === xe.link && E.color === xe.color && E.fontFamily === xe.fontFamily && E.fontSize === xe.fontSize && E.textStyle === xe.textStyle && E.hasSelection === xe.hasSelection && E.fontFamilyMixed === xe.fontFamilyMixed && E.fontSizeMixed === xe.fontSizeMixed && E.textStyleMixed === xe.textStyleMixed || (Q.current = xe, (te = P.current) == null || te.call(P, xe));
  }, W = (F) => {
    var de;
    const q = F.state.selection;
    let ie = null;
    q instanceof st && q.node.type.name === "token" ? (ie = { key: q.node.attrs.field ?? "", pos: q.from }, I.current = q.from) : I.current != null && (I.current = F.state.tr.mapping.map(I.current));
    const ke = B.current, Z = ke && ie && ke.key === ie.key && ke.pos === ie.pos;
    !ke && !ie || Z || (B.current = ie, (de = N.current) == null || de.call(N, ie));
  }, X = (F) => {
    const q = Kh(jh(F));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(q) ? "" : q;
  }, Me = qe.useMemo(() => {
    const F = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: Z }) => {
        var de;
        return ((de = C.current) == null ? void 0 : de.call(C, Z)) ?? [];
      },
      command: ({ editor: Z, range: de, props: Se }) => {
        Z.chain().focus().insertContentAt(de, { type: "token", attrs: { field: Se.field } }).run();
      },
      render: Hi
    }, q = Hh.configure({
      resolve: w.current ?? null,
      suggestion: F,
      onTokenClick: (Z, de, Se) => {
        var me;
        I.current = Se, (me = k.current) == null || me.call(k, Z, de, Se);
      }
    }), ie = mt.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Xl({
            pluginKey: new St("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: Z, range: de }) => Wa(Z, de.from) != null,
            items: ({ editor: Z, query: de }) => {
              var me;
              const Se = op(Z);
              return Se ? ((me = R.current) == null ? void 0 : me.call(R, Se.chipKey, de)) ?? [] : [];
            },
            command: ({ editor: Z, range: de, props: Se }) => {
              Z.chain().focus().insertContentAt(de, { type: "token", attrs: { field: Se.field } }).run();
            },
            render: Hi
          })
        ];
      }
    }), ke = Xh.configure({
      related: (Z, de) => {
        var Se;
        return ((Se = D.current) == null ? void 0 : Se.call(D, Z, de)) ?? !1;
      },
      onActivate: (Z) => {
        var de;
        return (de = $.current) == null ? void 0 : de.call($, Z);
      },
      onCancel: () => {
        var Z;
        return (Z = j.current) == null ? void 0 : Z.call(j);
      },
      spaceMarkers: () => H.current === !0
    });
    return [q, ie, ke];
  }, []), Ye = qe.useMemo(() => {
    if (!(!i && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": i ?? "" }
      };
  }, [i, s]), ve = qe.useMemo(
    () => Ye ? { attributes: Ye } : void 0,
    [Ye]
  ), ee = Kl({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...ve ? { editorProps: ve } : {},
    extensions: [
      _l,
      Hl.configure({ placeholder: t }),
      Yl,
      ql,
      Vl,
      np,
      rp,
      Jl,
      Ul,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Gl.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Me
    ],
    content: Ki(n || ""),
    editable: !r,
    onUpdate: ({ editor: F }) => {
      K.current(X(F.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: F }) => {
      se(F), W(F);
    }
  });
  return le(() => {
    if (!ee || ee.isFocused) return;
    X(ee.getHTML()) !== n && (Q.current = null, ee.commands.setContent(Ki(n || ""), { emitUpdate: !1 }), se(ee));
  }, [n, ee]), le(() => {
    ee && ee.setEditable(!r);
  }, [r, ee]), le(() => {
    ee && (Q.current = null, se(ee), W(ee));
  }, [ee]), ss(x, () => ({
    exec: (F, q, ie) => {
      if (!ee || U.current) return;
      const ke = ee.chain(), Z = (ie == null ? void 0 : ie.focus) === !1 ? ke : ke.focus();
      switch (F) {
        case "bold":
          Z.toggleBold().run();
          break;
        case "italic":
          Z.toggleItalic().run();
          break;
        case "underline":
          Z.toggleUnderline().run();
          break;
        case "strikeThrough":
          Z.toggleStrike().run();
          break;
        case "foreColor":
          q && Z.setColor(q).run();
          break;
        case "unsetColor":
          Z.unsetColor().run();
          break;
        case "fontFamily":
          q && Z.setFontFamily(q).run();
          break;
        case "unsetFontFamily":
          Z.unsetFontFamily().run();
          break;
        case "fontSize":
          q && Z.setFontSize(q).run();
          break;
        case "unsetFontSize":
          Z.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          q && Z.setMark("reportTextStyle", { styleId: q }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          Z.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          Z.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          q && Z.extendMarkRange("link").setLink({ href: q }).run();
          break;
        case "unlink":
          Z.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (F) => ee == null ? void 0 : ee.commands.focus(F),
    insertToken: (F) => {
      !ee || U.current || ee.chain().focus().insertContent({ type: "token", attrs: { field: F } }).run();
    },
    replaceToken: (F) => {
      if (!ee || U.current) return;
      const q = I.current;
      q != null && ee.commands.command(({ tr: ie }) => {
        const ke = ie.doc.nodeAt(q);
        if (!ke || ke.type.name !== "token") return !1;
        ie.setNodeMarkup(q, void 0, { field: F });
        const Z = ie.doc.resolve(q);
        return Z.nodeAfter && Z.nodeAfter.type.name === "token" && ie.setSelection(new st(Z)), !0;
      });
    },
    holdSelectionHighlight: (F) => {
      !ee || ee.isDestroyed || ee.view.dispatch(ee.state.tr.setMeta(zr, { held: F }));
    },
    activateTokenPart: (F) => !ee || ee.isDestroyed || U.current ? !1 : ee.commands.activateTokenPart(F),
    cancelTokenActivation: () => {
      !ee || ee.isDestroyed || U.current || ee.commands.cancelTokenActivation();
    },
    replaceTokenPart: (F, q) => !ee || ee.isDestroyed || U.current ? !1 : ee.commands.replaceTokenPart(F, q)
  }), [ee]), /* @__PURE__ */ m("div", { "data-mode": b, "data-accent": S, className: "contents", children: /* @__PURE__ */ m(jl, { editor: ee, className: `richtext-editor ${o || ""}` }) });
});
ip.displayName = "RichTextEditor";
const sp = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], ap = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Yi = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ m("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ m("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), lp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [o, i] = oe(!1), s = wt();
  s == null || s.mode;
  const a = Gr(s);
  return /* @__PURE__ */ m(
    Ur,
    {
      open: o,
      onOpenChange: i,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ z("button", { type: "button", disabled: e, className: `${Bu} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ m("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ m("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ m(an, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: sp.map((l) => /* @__PURE__ */ m(_n, { onClick: () => {
        t(l), i(!1);
      }, icon: !r && l === n ? /* @__PURE__ */ m(Xr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ m("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, cp = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, o] = oe(!1), i = eo(), s = wt(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Gr(s), [c, u] = oe(""), d = () => {
    var f;
    const h = c.trim();
    h && ((f = n.current) == null || f.exec("link", h), o(!1));
  };
  return /* @__PURE__ */ m(
    Ur,
    {
      open: r,
      onOpenChange: o,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ m(
        rt,
        {
          theme: a,
          active: t,
          disabled: e,
          onMouseDown: (h) => h.preventDefault(),
          style: { ...i.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ m(Nl, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ z("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ m(
          "input",
          {
            value: c,
            onChange: (h) => u(h.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (h) => {
              if (h.key === "Enter") {
                if (h.preventDefault(), $t(h)) return;
                d();
              }
            },
            style: i.input,
            className: Fu + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ z("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ m(rt, { theme: a, onClick: d, style: i.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ m(
            rt,
            {
              theme: a,
              onClick: () => {
                var h;
                (h = n.current) == null || h.exec("unlink"), o(!1);
              },
              style: i.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, Jm = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: o, font: i, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = oe(!1), d = (b, S) => {
    var w;
    return (w = n.current) == null ? void 0 : w.exec(b, S);
  }, h = eo(), f = wt(), p = (f == null ? void 0 : f.mode) ?? "dark", g = Gr(f), v = (b) => !!(r != null && r[b]), x = "flex items-center gap-1 shrink-0", y = l ? /* @__PURE__ */ m("div", { className: Os }) : null;
  return /* @__PURE__ */ z("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ z("div", { className: x, children: [
      /* @__PURE__ */ m(Zt, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ m(rt, { theme: p, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (b) => b.preventDefault(), onClick: () => d("bold"), style: { ...h.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ m(Zt, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ m(rt, { theme: p, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (b) => b.preventDefault(), onClick: () => d("italic"), style: { ...h.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ m(Zt, { content: "Underline", children: /* @__PURE__ */ m(rt, { theme: p, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (b) => b.preventDefault(), onClick: () => d("underline"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(kl, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ m(Zt, { content: "Strikethrough", children: /* @__PURE__ */ m(rt, { theme: p, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (b) => b.preventDefault(), onClick: () => d("strikeThrough"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(Sl, { className: "w-3 h-3" }) }) })
    ] }),
    y,
    /* @__PURE__ */ m("div", { className: x, children: /* @__PURE__ */ m(cp, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    y,
    /* @__PURE__ */ m("div", { className: x, children: /* @__PURE__ */ m(
      Ur,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ z(rt, { theme: p, disabled: e, style: h.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ m("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ m(Yi, {}),
          /* @__PURE__ */ m(an, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ z("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ m(
            "button",
            {
              onClick: () => {
                d("unsetColor"), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ m(Yi, { className: "w-3.5 h-3.5" })
            }
          ),
          ap.map((b) => /* @__PURE__ */ m(
            "button",
            {
              onClick: () => {
                d("foreColor", b), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${b === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: b },
              title: b
            },
            b
          ))
        ] })
      }
    ) }),
    (i || s || a) && /* @__PURE__ */ z(qt, { children: [
      y,
      /* @__PURE__ */ z("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        i && /* @__PURE__ */ m(lp, { value: i.value || "Helvetica", mixed: i.mixed, disabled: e, onChange: i.onChange }),
        /* @__PURE__ */ z("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ m(Zt, { content: "Clear formatting", children: /* @__PURE__ */ m(
            rt,
            {
              theme: p,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (b) => b.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...h.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ m(Cl, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    o && /* @__PURE__ */ z(qt, { children: [
      y,
      /* @__PURE__ */ m("div", { className: x, children: o })
    ] })
  ] });
};
function Xo(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function up(n, e, t, r, o) {
  return Xo(n + e * o, t, r);
}
const dp = 2;
function fp(n, e, t, r, o) {
  return Xo(n + Math.trunc(e / dp) * o, t, r);
}
const hp = 3;
function Gm({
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
  placeholder: d,
  theme: h
}) {
  const [f, p] = oe(null), [g, v] = oe(!1), x = O(!1), y = O(null), b = O(null), S = O(null), w = kt(), C = ns(), R = c === void 0;
  le(() => () => {
    var P;
    return (P = y.current) == null ? void 0 : P.call(y);
  }, []), dt(() => {
    const P = S.current, Q = b.current;
    !R && P && Q && (Q.style.color = getComputedStyle(P).color);
  }, [R, c]), le(() => {
    x.current || p(null);
  }, [n]);
  const k = n ?? r, N = f !== null ? f : n != null ? String(n) : d ? "" : String(r), D = (P) => Xo(P, e, t), $ = (P) => {
    const Q = up(k, P, e, t, i);
    Q !== k && (x.current && p(String(Q)), o(Q));
  }, j = (P) => {
    if (a || s || P.pointerType !== "mouse" || P.button !== 0) return;
    const Q = P.currentTarget, se = P.clientY, W = k;
    let X = W, Me = !1;
    const Ye = (ee) => {
      const F = se - ee.clientY;
      if (!Me) {
        if (Math.abs(F) < hp) return;
        Me = !0, Q.blur(), Q.style.userSelect = "none";
      }
      const q = fp(W, F, e, t, i);
      q !== X && (X = q, o(q));
    }, ve = () => {
      y.current = null, window.removeEventListener("pointermove", Ye), window.removeEventListener("pointerup", ve), window.removeEventListener("pointercancel", ve), Q.style.userSelect = "", Me && Q.blur();
    };
    y.current = ve, window.addEventListener("pointermove", Ye), window.addEventListener("pointerup", ve), window.addEventListener("pointercancel", ve);
  }, H = (P) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": P === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (P === 1 ? k >= t : k <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (Q) => Q.preventDefault(),
    onClick: () => $(P)
  }), I = R ? G(22, 30, w) : G(16, 22, w), B = R ? G(14, 18, w) : G(11, 15, w), K = Math.max(0, Math.ceil((24 - (I - 2)) / 2)), U = Math.round(G(11, 5, w));
  return /* @__PURE__ */ z(
    "span",
    {
      ref: b,
      className: `ui-number ${R ? "ui-number-box" : ""}`,
      ...h ? { "data-theme": h } : {},
      children: [
        /* @__PURE__ */ m(
          "input",
          {
            ref: S,
            type: "number",
            "aria-label": l,
            title: u,
            placeholder: d,
            value: N,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...R ? { ...C, minHeight: G(28, 36, w) } : {},
              paddingRight: I + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              x.current = !0, v(!0);
            },
            onChange: (P) => {
              const Q = P.target.value;
              p(Q);
              const se = parseInt(Q, 10);
              Q !== "" && !Number.isNaN(se) && o(D(se));
            },
            onBlur: () => {
              if (x.current = !1, v(!1), f === null) return;
              const P = parseInt(f, 10);
              Number.isNaN(P) || o(D(P)), p(null);
            },
            onKeyDown: (P) => {
              if (P.key === "Enter") {
                if ($t(P)) return;
                P.target.blur();
              }
              P.key === "Escape" && (p(null), P.target.blur()), !s && !a && (P.key === "ArrowUp" || P.key === "ArrowDown") && (P.preventDefault(), $(P.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: j
          }
        ),
        /* @__PURE__ */ z(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: I,
              "--ui-number-step-hit-x": `${K}px`,
              "--ui-number-step-overhang": `${U}px`
            },
            children: [
              /* @__PURE__ */ m("button", { ...H(1), className: "ui-number-step", children: /* @__PURE__ */ m(Ml, { style: { width: B, height: B } }) }),
              /* @__PURE__ */ m("button", { ...H(-1), className: "ui-number-step", children: /* @__PURE__ */ m(an, { style: { width: B, height: B } }) })
            ]
          }
        )
      ]
    }
  );
}
function Um({ title: n, icon: e, count: t, tone: r = "default", collapsed: o, onToggle: i, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = kt(), h = Lo({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), f = G(14, 16, d), p = { width: f, height: f }, g = G(10, 12, d);
  return /* @__PURE__ */ z("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: h, children: [
      /* @__PURE__ */ z(
        "button",
        {
          type: "button",
          onClick: i,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            o ? /* @__PURE__ */ m(cs, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: p }) : /* @__PURE__ */ m(an, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: p }),
            e && /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ m("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ m("span", { className: "ui-card-count shrink-0", style: { fontSize: g }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ m("div", { className: "shrink-0", children: s })
    ] }),
    !o && u && /* @__PURE__ */ m("div", { className: a || "ui-card-band border-t p-1.5 space-y-1", children: u })
  ] });
}
function pp({
  label: n,
  disabled: e = !1,
  title: t = "Drag to reorder",
  className: r = "",
  style: o,
  ref: i,
  ...s
}) {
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
      style: { touchAction: "none", ...o },
      className: `flex shrink-0 mx-auto p-1 rounded text-[color:var(--ui-text-faint)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ui-accent-focus)] ${e ? "cursor-not-allowed opacity-40" : "cursor-grab active:cursor-grabbing hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]"} ${r}`,
      children: /* @__PURE__ */ m(El, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const _a = 4;
function mp(n, e, t = _a) {
  return Math.hypot(n, e) >= t;
}
function qi(n, e, t) {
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
function gp(n, e, t, r, o) {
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
function yp({
  rows: n,
  rowElement: e,
  onReorder: t
}) {
  const r = O(n);
  r.current = n;
  const o = O(e);
  o.current = e;
  const i = O(t);
  i.current = t;
  const s = O(null), [a, l] = oe(null), c = ae((h) => {
    const f = h.grip.ownerDocument.defaultView ?? window;
    f.removeEventListener("pointermove", h.onMove, !0), f.removeEventListener("pointerup", h.onUp, !0), f.removeEventListener("pointercancel", h.onCancel, !0), f.removeEventListener("keydown", h.onKey, !0), h.grip.removeEventListener("lostpointercapture", h.onLost), h.activated && h.doc && (h.doc.body.style.userSelect = h.prevUserSelect);
    try {
      h.grip.hasPointerCapture(h.pointerId) && h.grip.releasePointerCapture(h.pointerId);
    } catch {
    }
    s.current === h && (s.current = null), l(null);
  }, []);
  le(() => () => {
    const h = s.current;
    h && c(h);
  }, [c]);
  const u = ae((h) => ({
    onPointerDown: (f) => {
      if (s.current || !f.isPrimary || f.pointerType === "mouse" && f.button !== 0) return;
      const p = r.current.find((b) => b.key === h);
      if (!p || p.draggable === !1) return;
      const g = f.currentTarget, v = g.ownerDocument, x = v.defaultView ?? window;
      try {
        g.focus({ preventScroll: !0 });
      } catch {
      }
      const y = {
        pointerId: f.pointerId,
        key: h,
        grip: g,
        startX: f.clientX,
        startY: f.clientY,
        rows: r.current,
        activated: !1,
        geometry: null,
        doc: null,
        prevUserSelect: ""
      };
      y.onMove = (b) => {
        if (s.current !== y || b.pointerId !== y.pointerId) return;
        const S = b.clientX - y.startX, w = b.clientY - y.startY;
        if (!y.activated) {
          if (!mp(S, w, _a)) return;
          const D = y.rows.map((j) => {
            var B;
            if (!(j.draggable !== !1)) return { key: j.key, zone: j.zone, draggable: !1, top: 0, height: 0 };
            const I = (B = o.current(j.key)) == null ? void 0 : B.getBoundingClientRect();
            return {
              key: j.key,
              zone: j.zone,
              draggable: !0,
              top: (I == null ? void 0 : I.top) ?? 0,
              height: (I == null ? void 0 : I.height) ?? 0
            };
          }), $ = D.find((j) => j.key === y.key);
          if (!$ || $.height <= 0) {
            c(y);
            return;
          }
          y.activated = !0, y.geometry = D, y.doc = v, y.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        b.preventDefault();
        const C = y.geometry, R = C.find((D) => D.key === y.key), k = R.top + R.height / 2 + (b.clientY - y.startY), N = qi(C, y.key, k) ?? y.key;
        l({ key: y.key, overKey: N, deltaY: b.clientY - y.startY, geometry: C });
      }, y.onUp = (b) => {
        if (s.current !== y || b.pointerId !== y.pointerId) return;
        if (!y.activated) {
          c(y);
          return;
        }
        b.preventDefault();
        const S = y.geometry, w = S.find((k) => k.key === y.key), C = w ? qi(S, y.key, w.top + w.height / 2 + (b.clientY - y.startY)) ?? y.key : y.key, R = y.key;
        c(y), C !== R && i.current(R, C);
      }, y.onCancel = (b) => {
        s.current !== y || b.pointerId !== y.pointerId || c(y);
      }, y.onKey = (b) => {
        b.key !== "Escape" || s.current !== y || (b.preventDefault(), b.stopPropagation(), b.stopImmediatePropagation(), c(y));
      }, y.onLost = () => {
        s.current === y && c(y);
      }, s.current = y, x.addEventListener("pointermove", y.onMove, !0), x.addEventListener("pointerup", y.onUp, !0), x.addEventListener("pointercancel", y.onCancel, !0), x.addEventListener("keydown", y.onKey, !0), g.addEventListener("lostpointercapture", y.onLost);
      try {
        g.setPointerCapture(f.pointerId);
      } catch {
      }
    }
  }), [c]), d = ae((h) => {
    if (!a) return;
    const f = a.geometry.find((v) => v.key === a.key);
    if (!f) return;
    if (h === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = gp(
      a.geometry,
      a.key,
      a.overKey,
      a.deltaY,
      f.height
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
    rowStyle: d
  };
}
const at = "all", zn = "All columns", Zo = 1, vp = "glide-column-view:v1";
function Qo(n) {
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
function $n(n) {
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
function Vr(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function Vi(n) {
  const e = Qo(n);
  if (!e.some((o) => o.defaultVisible === !1 && !o.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((o) => o.locked || o.defaultVisible !== !1).map((o) => o.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((o) => o.key), visible: r, frozen: [] };
}
function bt(n, e, t) {
  const r = Qo(n), o = new Map(r.map((N) => [N.key, N])), i = r.map((N) => N.key), s = new Set(i), a = r.filter((N) => N.locked).map((N) => N.key), l = new Set(a), c = new Set(r.filter((N) => N.identity && !N.locked).map((N) => N.key)), u = e ?? (t == null ? void 0 : t.defaultLayout) ?? Vi(r), d = (N, D, $, j, H) => {
    const I = i.filter((Q) => !l.has(Q)), B = I.filter((Q) => j.includes(Q) && c.has(Q)), K = I.filter((Q) => !B.includes(Q)), U = [...a, ...B, ...K], P = [...U];
    return Ji(
      r,
      o,
      a,
      c,
      P,
      U,
      B,
      { mode: N, order: [], visible: null, frozen: B, ...H ? { widths: H } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const N = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter(($) => typeof $ == "string") : [], D = $n(u == null ? void 0 : u.widths);
    return d("all", [], null, N, D);
  }
  const h = Array.isArray(u.order) ? u.order.filter((N) => typeof N == "string") : [], f = Array.isArray(u.visible) ? u.visible.filter((N) => typeof N == "string") : [], p = Array.isArray(u.frozen) ? u.frozen.filter((N) => typeof N == "string") : [], g = $n(u.widths), v = /* @__PURE__ */ new Set([...h, ...f]), x = [], y = /* @__PURE__ */ new Set();
  for (const N of h)
    s.has(N) && !y.has(N) && (x.push(N), y.add(N));
  for (const N of f)
    s.has(N) && !y.has(N) && (x.push(N), y.add(N));
  for (const N of i)
    y.has(N) || (x.push(N), y.add(N), v.has(N) || v.add(N));
  const b = /* @__PURE__ */ new Set();
  for (const N of f) s.has(N) && b.add(N);
  for (const N of a) b.add(N);
  if (b.size === 0)
    return bt(r, Vi(r));
  const S = /* @__PURE__ */ new Set();
  for (const N of p)
    c.has(N) && b.has(N) && S.add(N);
  const w = xp(x, a, b, S, c), C = w.filter((N) => b.has(N)), R = w.filter((N) => S.has(N) && b.has(N) && !l.has(N)), k = w;
  return Ji(
    r,
    o,
    a,
    c,
    C,
    k,
    R,
    {
      mode: "custom",
      order: k,
      visible: C,
      frozen: R,
      ...g ? { widths: g } : {}
    }
  );
}
function xp(n, e, t, r, o) {
  const i = e.filter((d) => t.has(d)), s = new Set(i), a = n.filter((d) => r.has(d) && o.has(d) && t.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    o.has(d) && t.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...i, ...a]), u = n.filter((d) => !c.has(d));
  return [...i, ...a, ...u];
}
function Ji(n, e, t, r, o, i, s, a) {
  const l = new Set(o), c = new Set(s), u = new Set(t), d = i.map((x, y) => {
    const b = e.get(x);
    return b ? {
      spec: b,
      visible: l.has(x),
      frozen: c.has(x) && !u.has(x),
      orderIndex: y
    } : null;
  }).filter((x) => x != null), h = d.filter((x) => x.visible), f = d.filter((x) => !x.visible), p = t.filter((x) => l.has(x)), g = s.filter((x) => l.has(x)), v = [...p, ...g];
  return {
    specs: n,
    ordered: d,
    visible: h,
    visibleKeys: h.map((x) => x.spec.key),
    hidden: f,
    hiddenKeys: f.map((x) => x.spec.key),
    hiddenCount: f.length,
    lockedKeys: p,
    frozenKeys: g,
    pinnedKeys: v,
    pinnedCount: v.length,
    layout: a
  };
}
function Xm(n, e) {
  const t = $n(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function ar(n, e, t, r, o) {
  return bt(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...o ? { widths: o } : {}
  }).layout;
}
function lr(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function Zm(n, e, t, r) {
  const o = bt(e, n), i = o.ordered.find((u) => u.spec.key === t);
  if (!i) return o.layout;
  if (i.spec.locked && r !== !0) return n ?? o.layout;
  const s = r ?? !i.visible;
  if (s === i.visible || !s && o.visibleKeys.length <= 1) return n ?? o.layout;
  const a = new Set(o.visibleKeys);
  s ? a.add(t) : a.delete(t);
  const l = lr(o), c = l.filter((u) => a.has(u));
  return ar(e, l, c, o.frozenKeys, n == null ? void 0 : n.widths);
}
function Qm(n, e, t) {
  const r = bt(e, n), o = new Set(t), i = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && o.has(c.spec.key) && (i.add(c.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const a = lr(r), l = a.filter((c) => i.has(c));
  return ar(e, a, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function bp(n, e) {
  const t = bt(e, n);
  return bt(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function wp(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], o = [], i = [];
  for (const a of n.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : t.has(l) ? o.push(a) : i.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), o.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: o }), i.length > 0 && s.push({ zone: "rest", label: "Columns", columns: i }), s;
}
function or(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function Pn(n, e) {
  const t = or(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), o = new Set(n.frozenKeys), i = lr(n);
  return t === "frozen" ? i.filter((s) => o.has(s)) : i.filter((s) => !r.has(s) && !o.has(s));
}
function kp(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = or(n, e), o = or(n, t);
  if (!r || r !== o || r === "locked") return -1;
  const i = Pn(n, e), s = i.indexOf(e), a = i.indexOf(t);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function Sp(n, e, t) {
  const r = Pn(n, e), o = r.indexOf(e);
  return o < 0 || t < 0 || t >= r.length || o === t ? 0 : t > o ? 1 : -1;
}
function Cp(n, e, t, r) {
  const o = bt(e, n);
  if (!t || !r || t === r) return n ?? o.layout;
  const i = or(o, t), s = or(o, r);
  if (!i || i !== s || i === "locked") return n ?? o.layout;
  const a = Pn(o, t), l = a.indexOf(t), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return n ?? o.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, t);
  const d = new Set(o.lockedKeys), h = new Set(o.frozenKeys);
  let f = 0;
  const p = lr(o).map((x) => (i === "frozen" ? h.has(x) : !d.has(x) && !h.has(x)) ? u[f++] : x), g = new Set(o.visibleKeys), v = p.filter((x) => g.has(x));
  return ar(e, p, v, o.frozenKeys, n == null ? void 0 : n.widths);
}
function eg(n, e, t, r) {
  const o = bt(e, n), i = o.ordered.find((c) => c.spec.key === t);
  if (!i || i.spec.locked) return n ?? o.layout;
  const s = Pn(o, t), a = s.indexOf(t), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? n ?? o.layout : Cp(n, e, t, s[l]);
}
function tg(n, e, t, r) {
  const o = bt(e, n), i = o.ordered.find((l) => l.spec.key === t);
  if (!i || !i.spec.identity || i.spec.locked || !i.visible || i.frozen === r) return n ?? o.layout;
  const s = new Set(o.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const a = lr(o);
  return ar(e, a, o.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function ng(n, e) {
  const t = bt(e, n), r = Qo(e).map((s) => s.key), o = new Set(t.visibleKeys), i = r.filter((s) => o.has(s));
  return ar(e, r, i, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Np() {
  return {
    id: at,
    name: zn,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Mp(n) {
  return [Np(), ...n.presets.map((e) => ({ ...e, layout: Vr(e.layout) }))];
}
function Ep(n) {
  return Mp({ presets: [...n] });
}
let Gi = 0;
function Tp(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Gi += 1, t = `preset-${Date.now().toString(36)}-${Gi.toString(36)}`;
  while (e.has(t));
  return t;
}
function Ap(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const o = r.toLowerCase();
  if (o === zn.toLowerCase())
    return `“${zn}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const i = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === o);
    if (i) return `A preset named “${i.name}” already exists.`;
  }
  return null;
}
function rg(n, e, t, r) {
  const o = e.trim();
  if (!o || o.toLowerCase() === zn.toLowerCase())
    return { store: n, preset: null };
  const i = o.toLowerCase(), s = n.presets.find((u) => u.name.trim().toLowerCase() === i), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== at && !n.presets.some((u) => u.id === r) ? r : Tp(n)),
    name: o,
    layout: Vr(t)
  }, c = s ? n.presets.map((u) => u.id === s.id ? l : u) : [...n.presets, l];
  return { store: { ...n, presets: c }, preset: l };
}
function og(n, e, t) {
  const r = t.trim();
  if (!r || e === at || r.toLowerCase() === zn.toLowerCase()) return n;
  const o = n.presets.find((s) => s.id === e);
  if (!o) return n;
  const i = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === i) || o.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function ig(n, e) {
  return e === at || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function sg(n, e, t) {
  if (e === at) {
    const i = bp(n.layout, t);
    return { ...n, layout: Ui(i), activePresetId: at };
  }
  const r = n.presets.find((i) => i.id === e);
  if (!r) return n;
  const o = bt(t, r.layout).layout;
  return { ...n, layout: Ui(o), activePresetId: e };
}
function Ui(n) {
  const { widths: e, ...t } = n;
  return t;
}
function Rp(n) {
  if (!n || n.builtin) return;
  const e = $n(n.layout.widths);
  return e ? { ...e } : void 0;
}
function Ip(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const o of t) if (n[o] !== e[o]) return !1;
  return !0;
}
function Xi(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function ag(n, e, t, r) {
  const o = n.layout;
  if (o.mode === "all") return at;
  const i = Xi(o), s = $n(r);
  for (const a of e) {
    if (a.builtin || a.id === at) continue;
    const l = bt(t, a.layout).layout;
    if (l.mode === "custom" && Xi(l) === i && Ip(Rp(a), s))
      return a.id;
  }
  return null;
}
function Op(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function lg(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = ((r = o.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(i);
    s || (s = { group: i, columns: [] }, t.set(i, s), e.push(s)), s.columns.push(o);
  }
  return e;
}
const $o = () => ({
  version: Zo,
  layout: null,
  activePresetId: null,
  presets: []
});
function cg() {
  return $o();
}
function Zi(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], o = t === "all" ? [] : r(e.order), i = t === "all" ? null : r(e.visible), s = r(e.frozen), a = $n(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: o,
    visible: i,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function ug(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return $o();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return $o();
  const t = e, r = Zi(t.layout), o = [], i = /* @__PURE__ */ new Set([at]);
  if (Array.isArray(t.presets))
    for (const l of t.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || i.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === zn.toLowerCase()) continue;
      const u = Zi(c.layout);
      u && (i.add(c.id), o.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = t.activePresetId, a = typeof s == "string" && (s === at || o.some((l) => l.id === s)) ? s : null;
  return { version: Zo, layout: r, activePresetId: a, presets: o };
}
function dg(n) {
  const e = {
    version: Zo,
    layout: n.layout ? Vr(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Vr(t.layout) }))
  };
  return JSON.stringify(e);
}
function fg(n) {
  var i, s;
  const e = (a) => encodeURIComponent(a || ""), t = e(((i = n.userId) == null ? void 0 : i.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), o = e(n.gridKey.trim());
  return `${vp}:${t}:${r}:${o}`;
}
function hg(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), o = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), i = Math.min(r, o), s = Math.max(r, o), a = new Set(e.slice(i, s + 1)), l = [];
  if (t.forEach((d, h) => {
    a.has(d) && l.push(h);
  }), l.length === 0) return;
  const c = l[0], u = l[l.length - 1];
  if (u - c + 1 === l.length) {
    for (let d = c; d <= u; d++)
      if (!a.has(t[d])) return;
    return [c, u];
  }
}
function Dp({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: o, reorderColumn: i } = n, s = O(null), a = Ie(() => new Set(r.lockedKeys), [r.lockedKeys]), l = Ie(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = Ie(() => wp(r), [r]), h = Ie(() => {
    if (!e.trim()) return d;
    const N = new Set(
      Op(r.ordered.map((D) => D.spec), e).map((D) => D.key)
    );
    return d.map((D) => ({ ...D, columns: D.columns.filter(($) => N.has($.spec.key)) })).filter((D) => D.columns.length > 0);
  }, [d, r.ordered, e]), f = ae((k, N) => {
    if (a.has(k)) return !1;
    const D = Pn(r, k), $ = D.indexOf(k), j = $ + N;
    return $ >= 0 && j >= 0 && j < D.length;
  }, [a, r]), p = O(/* @__PURE__ */ new Map()), g = O(/* @__PURE__ */ new Map()), v = ae((k) => p.current.get(k) ?? null, []), [x, y] = oe(null), b = ae((k, N) => {
    if (i) {
      i(k, N);
      return;
    }
    const D = kp(r, k, N);
    D < 0 || y({ key: k, targetIndex: D, lastLayout: null, lastIndex: null });
  }, [i, r]);
  le(() => {
    if (!x || x.lastLayout === r.layout) return;
    const N = Pn(r, x.key).indexOf(x.key);
    if (N < 0) {
      y(null);
      return;
    }
    if (x.lastIndex !== null && N === x.lastIndex) {
      y(null);
      return;
    }
    const D = Sp(r, x.key, x.targetIndex);
    if (D === 0) {
      y(null);
      return;
    }
    y({ ...x, lastLayout: r.layout, lastIndex: N }), o(x.key, D);
  }, [x, r, o]);
  const [S, w] = oe(null);
  le(() => {
    if (!S) return;
    const k = g.current.get(S);
    if (!k) {
      w(null);
      return;
    }
    k.focus({ preventScroll: !0 }), w(null);
  }, [S, r.visibleKeys]);
  const C = Ie(() => h.flatMap(
    (k) => k.columns.map((N) => ({
      key: N.spec.key,
      zone: k.zone,
      draggable: !a.has(N.spec.key)
    }))
  ), [h, a]), R = yp({
    rows: C,
    rowElement: v,
    onReorder: b
  });
  return /* @__PURE__ */ z("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ z("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ m(Tl, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ m(
          "input",
          {
            ref: s,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (k) => t(k.target.value),
            placeholder: "Search columns, groups…",
            "aria-label": "Search columns",
            className: `w-full pl-8 pr-8 ${Cn("sm")}`,
            "data-glide-column-search": !0
          }
        ),
        e && /* @__PURE__ */ m(
          "button",
          {
            type: "button",
            "aria-label": "Clear column search",
            title: "Clear search",
            onClick: () => {
              var k;
              t(""), (k = s.current) == null || k.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ m(ls, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ m(
          rt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: u === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ m(Rr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ m(
          rt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ m(Xn, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ m(
          rt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ m(Xn, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: h.length === 0 ? /* @__PURE__ */ m("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : h.map((k) => /* @__PURE__ */ z(qe.Fragment, { children: [
          /* @__PURE__ */ m(
            "div",
            {
              "data-glide-zone": k.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: k.label
            }
          ),
          k.columns.map((N) => {
            const D = N.spec.key, $ = N.spec.label, j = N.visible, H = a.has(D), I = l.has(D), B = j && c <= 1, K = R.draggingKey === D;
            return /* @__PURE__ */ z(
              "div",
              {
                ref: (U) => {
                  U ? p.current.set(D, U) : p.current.delete(D);
                },
                "data-glide-order-row": D,
                "data-glide-column-row": D,
                "data-column-zone": k.zone,
                "data-column-visible": j ? "true" : "false",
                "data-dragging": K ? "true" : void 0,
                "data-drop-target": R.draggingKey && R.overKey === D ? "true" : void 0,
                style: R.rowStyle(D),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${K ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : j ? "" : "opacity-60"}`,
                children: [
                  H ? /* @__PURE__ */ m("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ m(
                    pp,
                    {
                      ref: (U) => {
                        U ? g.current.set(D, U) : g.current.delete(D);
                      },
                      label: $,
                      ...R.gripProps(D),
                      onKeyDown: (U) => {
                        if (U.key !== "ArrowUp" && U.key !== "ArrowDown") return;
                        U.preventDefault(), U.stopPropagation();
                        const P = U.key === "ArrowUp" ? -1 : 1;
                        f(D, P) && (o(D, P), w(D));
                      }
                    }
                  ),
                  H ? /* @__PURE__ */ z("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ m("span", { className: "truncate", title: $, children: $ }),
                    N.spec.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: N.spec.group })
                  ] }) : /* @__PURE__ */ m(
                    rs,
                    {
                      variant: "plain",
                      checked: j,
                      disabled: B,
                      onChange: (U) => n.toggleColumn(D, U),
                      label: /* @__PURE__ */ z("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ m("span", { className: `truncate ${j ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: $, children: $ }),
                        N.spec.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: N.spec.group }),
                        !j && /* @__PURE__ */ m("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  H ? /* @__PURE__ */ z("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ m(Al, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : N.spec.identity && /* @__PURE__ */ m(
                    rt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: I,
                      disabled: !j,
                      onClick: () => n.setFrozen(D, !I),
                      "aria-label": I ? `Unfreeze ${$}` : `Freeze ${$}`,
                      title: I ? `Unfreeze ${$}` : `Freeze ${$}`,
                      children: I ? /* @__PURE__ */ m(Rl, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ m(Il, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              D
            );
          })
        ] }, k.zone))
      }
    )
  ] });
}
function Ha(n) {
  const e = Ep(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === at && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = at);
  const o = r ? e.find((i) => i.id === r) ?? null : null;
  return o ? { presets: e, activeId: o.id, label: o.name } : { presets: e, activeId: null, label: "Custom" };
}
function zp(n, e, t) {
  const r = n.trim(), o = r.toLowerCase(), i = e.find((s) => s.builtin && s.name.trim().toLowerCase() === o);
  return i && i.id !== at ? `“${i.name}” is reserved for the built-in view.` : Ap(r, e, { excludeId: t });
}
function $p({ open: n, onClose: e, model: t, theme: r }) {
  const o = wt(), i = r ?? (o == null ? void 0 : o.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = t, [d, h] = oe(""), [f, p] = oe(!1), g = O(null), v = O(0), x = Ie(
    () => Ha(t),
    [t.resolved, t.presets, t.activePresetId]
  ), y = a.hiddenCount, b = a.visibleKeys.length, S = Ie(
    () => x.presets.map((j) => ({
      id: j.id,
      name: j.name,
      builtin: !!j.builtin
    })),
    [x.presets]
  );
  le(() => {
    n && (h(""), p(!1), g.current = null);
  }, [n]);
  const w = ae((j) => {
    p(j), j || (g.current = null);
  }, []), C = ae((j) => {
    t.applyPreset(j);
  }, [t]), R = ae(() => {
    v.current += 1;
    const j = `draft-view-${Date.now().toString(36)}-${v.current}`;
    return g.current = j, j;
  }, []), k = ae((j, H) => {
    const I = x.presets.find((U) => U.id === j);
    if (I && (I.builtin || I.id === at))
      return "Built-in views cannot be renamed.";
    const B = j === g.current && !I, K = zp(H, x.presets, B ? null : j);
    if (K) return K;
    B ? (g.current = null, t.savePreset(H.trim())) : t.renamePreset(j, H.trim());
  }, [x.presets, t]), N = ae((j) => {
    const H = x.presets.find((I) => I.id === j);
    !H || H.builtin || j === at || t.deletePreset(j);
  }, [x.presets, t]), D = /* @__PURE__ */ z(Co, { children: [
    /* @__PURE__ */ m(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": y,
        children: y > 0 ? `${y} hidden · ${b} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ m(_t, { variant: "hero", onClick: e, children: "Done" })
  ] }), $ = /* @__PURE__ */ z(
    rt,
    {
      variant: "subtle",
      size: "minimal",
      theme: i,
      "data-glide-current-view-trigger": !0,
      "data-glide-current-view": x.activeId ?? "custom",
      "aria-label": `Current view: ${x.label}`,
      title: "Column views",
      children: [
        /* @__PURE__ */ m("span", { className: "max-w-[220px] truncate", children: x.label }),
        /* @__PURE__ */ m(an, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ m(
    Lr,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ m(us, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: D,
      children: /* @__PURE__ */ z("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ m("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ m(
            dl,
            {
              open: f,
              onClose: w,
              items: S,
              activeId: x.activeId ?? "",
              onSelect: C,
              onRename: k,
              onDelete: N,
              onCreate: R,
              closeOnSelect: !0,
              theme: i,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: $
            }
          )
        ] }),
        /* @__PURE__ */ m(
          Dp,
          {
            model: t,
            query: d,
            onQueryChange: h
          }
        )
      ] })
    }
  );
}
function Qi() {
  const n = is(hl());
  return /* @__PURE__ */ m(ec.Separator, { className: n.separator });
}
function pg({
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
  const u = wt(), d = o ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), h = d === "dark" ? "dark" : "light", [f, p] = oe(!1), [g, v] = oe(!1), x = O(null), { resolved: y, canResetWidths: b } = n, S = y.hiddenCount, w = Ie(
    () => Ha(n),
    [n.resolved, n.presets, n.activePresetId]
  ), C = w.presets, R = w.activeId, k = S > 0 ? /* @__PURE__ */ m(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: S
    }
  ) : null, N = S > 0 ? `${l} — ${S} hidden` : l, D = ae(() => {
    p(!1), v(!0);
  }, []), $ = ae(() => {
    var I;
    const H = (I = x.current) == null ? void 0 : I.querySelector('button, [role="button"]');
    H == null || H.focus(), D();
  }, [D]), j = t ? /* @__PURE__ */ z(
    rt,
    {
      theme: h,
      variant: "subtle",
      title: N,
      "aria-label": N,
      icon: /* @__PURE__ */ m(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: S === 0,
      revealOnHover: S === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        k,
        /* @__PURE__ */ m(an, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ z(
    rt,
    {
      theme: h,
      variant: "subtle",
      size: "minimal",
      title: N,
      "aria-label": N,
      icon: /* @__PURE__ */ m(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        k,
        /* @__PURE__ */ m(an, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ z("span", { ref: x, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ z(
      Ur,
      {
        open: f,
        onOpenChange: p,
        width: "w-64",
        theme: d,
        align: i,
        trigger: j,
        children: [
          /* @__PURE__ */ m(
            _n,
            {
              onClick: $,
              icon: /* @__PURE__ */ m(us, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: S > 0 ? /* @__PURE__ */ z("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                S,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ m(
            _n,
            {
              onClick: () => {
                n.showAll(), p(!1);
              },
              disabled: S === 0 && y.layout.mode === "all",
              icon: /* @__PURE__ */ m(Rr, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ m(
            _n,
            {
              onClick: () => {
                n.resetOrder(), b && n.resetWidths(), p(!1);
              },
              icon: /* @__PURE__ */ m(Xn, { className: "w-3.5 h-3.5 shrink-0" }),
              children: b ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ m(Qi, {}),
          /* @__PURE__ */ m(fl, { id: "glide-column-views", label: "Column views", width: "w-64", children: C.map((H) => {
            const I = R === H.id;
            return /* @__PURE__ */ m(
              _n,
              {
                selected: I,
                onClick: () => {
                  n.applyPreset(H.id), p(!1);
                },
                trailing: I ? /* @__PURE__ */ m(Xr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: H.name
              },
              H.id
            );
          }) }),
          e ? /* @__PURE__ */ z(qt, { children: [
            /* @__PURE__ */ m(Qi, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ m(
      $p,
      {
        open: g,
        onClose: () => v(!1),
        model: n,
        theme: h
      }
    )
  ] });
}
export {
  at as ALL_COLUMNS_PRESET_ID,
  zn as ALL_COLUMNS_PRESET_NAME,
  rt as Button,
  Um as CardSection,
  rl as CheckMark,
  rs as Checkbox,
  Om as Checklist,
  _m as ChromeHeader,
  Wm as ContentRow,
  yg as ContextMenu,
  vg as ContextMenuDivider,
  xg as ContextMenuItem,
  bg as ContextMenuSub,
  Bo as DATE_TIME_SUPPORTED_OPERATORS,
  gc as DEFAULT_STAT_EXCLUDED_ROLES,
  _a as DRAG_ACTIVATION_DISTANCE,
  wg as DROPDOWN_MAX_HEIGHT,
  Im as DatePicker,
  bm as DateTimeEntryField,
  Mm as DialogProvider,
  pp as DragGrip,
  _n as DropdownItem,
  Ur as DropdownMenu,
  fl as DropdownSubmenu,
  kg as DropdownThemeContext,
  sp as FONTS,
  zm as FloatingChrome,
  Rm as FloatingToggle,
  lp as FontMenu,
  Jm as FormatToolbar,
  Cm as FormulaBrowserDialog,
  Sm as FormulaInput,
  Qr as FormulaPreviewContent,
  Pr as FormulaPreviewPopover,
  Sg as GLIDE_ANNOTATION_FILL_GUARD,
  Cg as GLIDE_ANNOTATION_KINDS,
  Ng as GLIDE_ANNOTATION_LANE,
  Mg as GLIDE_ANNOTATION_SEVERITIES,
  vp as GLIDE_COLUMN_STORE_PREFIX,
  Zo as GLIDE_COLUMN_STORE_VERSION,
  Eg as GLIDE_FOCUS_QUIET_FILL,
  dm as GhostValueText,
  Tg as GlideAnnotationIcon,
  Ag as GlideAnnotationSummaryView,
  $p as GlideColumnManagerDialog,
  Rg as GlidePeekOverlay,
  pg as GlideViewMenu,
  et as IS_COARSE,
  nl as IS_TOUCH_CAPABLE,
  dl as ItemManagerDropdown,
  Tm as LongPressMenuProvider,
  $r as MORPH_EASE,
  tn as MORPH_MS,
  Ig as MORPH_OPACITY_MS,
  cl as MenuHighlightContext,
  Og as MenuSearchContext,
  Lr as Modal,
  Co as ModalFooter,
  _t as ModalFooterButton,
  Dg as MorphActionField,
  zg as MorphSearchField,
  $g as NO_SELECTION_IDS,
  Gm as NumberInput,
  rm as NumericEntryField,
  iv as PENDING_DRAFT_ROW_FLAG,
  sv as PENDING_DRAFT_ROW_KEY,
  Pg as PickerField,
  Fg as PopoutWindowContext,
  Vm as RICH_TEXT_STATE_IDLE,
  Dm as RadioList,
  ip as RichTextEditor,
  Lg as RowDisclosureButton,
  dp as SCRUB_PX_PER_STEP,
  Va as SearchMenu,
  jm as SectionHeader,
  Km as Seg,
  Bg as SelectionCheck,
  Kg as SelectionContext,
  jg as SelectionFooter,
  lm as SelectionStatsBar,
  Hm as StructureControls,
  Wg as SubmenuContext,
  _g as TAB_PILL,
  $u as TB_BTN,
  wr as TB_BTN_ICON,
  Pu as TB_DANGER,
  Os as TB_DIVIDER,
  Fu as TB_INPUT,
  Bm as TB_NUM,
  Bu as TB_PICKER,
  $m as TB_ROW_LABEL,
  Lu as TB_SEG,
  Pm as TB_TOGGLE,
  Lm as TB_TOGGLE_OFF,
  Fm as TB_TOGGLE_ON,
  il as TabFace,
  Hg as ThemeProvider,
  Yg as ThemeScope,
  Hh as Token,
  _h as TokenChipView,
  Xh as TokenCompounds,
  kr as ToolButton,
  Zt as Tooltip,
  qg as ZOOM_FROM,
  ag as activeGlideColumnPresetId,
  Jc as addClockMinutes,
  Cs as applyCalendarOffset,
  sg as applyGlideColumnPreset,
  Vg as buildEditCommitBatch,
  Jg as buildSearchMenuRows,
  Np as builtInAllColumnsPreset,
  Gg as buttonCloudOf,
  Ug as canEditRecordItem,
  Xo as clampNumber,
  cc as classifyNumericDraft,
  Ns as clockMinutes,
  Xg as cloneOverlayClose,
  G as coarsePx,
  Zg as commitEditOperation,
  Qg as composeEditedMultiText,
  av as composePendingDraftRows,
  bc as computeSelectionStats,
  Ec as computeSelectionStatsChunked,
  ey as countHidden,
  wc as countReducer,
  km as createCatalogSuggestionProvider,
  pm as createClockAdapter,
  hm as createDateAdapter,
  mm as createDurationAdapter,
  ty as createEditSession,
  nm as createNumericAdapter,
  ny as createPendingDraftRows,
  iu as dateTimeFieldPreview,
  Vi as defaultGlideColumnLayout,
  sm as defaultSelectionStatReducers,
  Tc as defaultSelectionStatView,
  ig as deleteGlideColumnPreset,
  ry as drawGlideAnnotationLane,
  oy as editCellKey,
  cg as emptyGlideColumnStore,
  ji as enterTarget,
  qm as escapeHtml,
  Vc as formatClockTime,
  Jn as formatDateTimeOperator,
  fm as formatDateValue,
  Gc as formatDurationValue,
  iy as formatGlideAnnotationCount,
  hs as formatNumericOperator,
  sy as formatPickerValues,
  En as formulaCatalogCategory,
  So as formulaCatalogGroups,
  lu as formulaDecorationSegments,
  Ts as formulaFragmentAt,
  ay as frameFromParts,
  ly as getCoarseScale,
  is as getDropdownClasses,
  cy as getHardwareKeyboard,
  uy as getLastPointerType,
  Ic as ghostCanReset,
  um as ghostOriginLabel,
  Rc as ghostPresentation,
  Oc as ghostResetLabel,
  Ac as ghostValue,
  cm as ghostValueFromLayer,
  dy as glideAnnotationColor,
  fy as glideAnnotationLaneGeometry,
  hy as glideAnnotationSeverity,
  Mp as glideColumnPresetList,
  kp as glideColumnReorderTargetIndex,
  fg as glideColumnStoreKey,
  Pn as glideColumnZoneKeys,
  or as glideColumnZoneOfKey,
  wp as glideColumnZones,
  py as glideFocusQuietFill,
  Ap as glidePresetNameError,
  Rp as glidePresetWidths,
  em as glideRowTheme,
  lg as groupGlideColumns,
  my as groupSelectionState,
  ir as hasNumericSnapshotToken,
  gy as hasPickerMatch,
  Cn as inputCls,
  au as insertFormulaText,
  mp as isDragActivated,
  lv as isGlideCellSelectable,
  yy as isGlideFocusQuietRow,
  $t as isImeConfirm,
  Eu as isInteractiveElement,
  kn as isLinkedBoundary,
  cv as isPendingDraftRow,
  vy as isPhoneViewport,
  wo as isTouchLike,
  gs as iterateSelectionCells,
  xy as lastPickerSegment,
  Do as linkedParentOf,
  by as matchSearchItem,
  Nc as maxReducer,
  Sc as meanReducer,
  om as medianReducer,
  wy as menuAttributesOf,
  Gr as menuThemeOf,
  Cc as minReducer,
  eg as moveGlideColumn,
  Vh as nearestChainEdge,
  qi as nearestDragTarget,
  ky as nearestOverlayOrigin,
  Sp as nextGlideColumnMove,
  Sy as normalizeEditOperation,
  Cy as normalizeGlideAnnotationCount,
  Qo as normalizeGlideColumnSpecs,
  Tt as normalizeNumericExpression,
  uv as normalizePendingDraftValidation,
  ja as normalizeSpaces,
  Xa as observeFrame,
  Ny as orderByCatalogue,
  My as overlayMorphEnabled,
  Hc as parseCalendarOffset,
  qc as parseClockInput,
  _c as parseDateInput,
  Ko as parseDurationInput,
  ug as parseGlideColumnStore,
  Ey as parseSearchTags,
  Xc as parseTypedMathInput,
  dv as pendingDraftKeyOf,
  fv as pendingDraftRowPalette,
  Ty as pickerCommittedKeys,
  Ay as pickerItemKey,
  Ry as pickerItemLabel,
  Iy as pickerSegments,
  gm as planDateTimeEntry,
  ru as planDateTimeFieldEntry,
  vm as planDateTimeMath,
  xm as planDateTimeMathAcrossTargets,
  ym as planDateTimePaste,
  Oy as planEditOperation,
  ms as planNumericEntry,
  tm as planNumericPaste,
  Dy as playOverlayClose,
  zy as playOverlayOpen,
  Ki as preprocessTokenHtml,
  Ep as presetListFor,
  Ms as previewTypedMath,
  Mc as rangeReducer,
  Za as readFrame,
  hg as remapGlideSpan,
  og as renameGlideColumnPreset,
  Cp as reorderGlideColumn,
  ng as resetGlideColumnOrder,
  Jh as resolveCompoundArrow,
  cu as resolveFormulaBrowserAction,
  bt as resolveGlideColumns,
  $y as resolveGlideFocusRow,
  Py as resolvePickerSegment,
  Fy as resolvePickerText,
  Ly as resolveRecordEdit,
  Qm as revealGlideColumns,
  ll as revealRowInScroller,
  By as safeAreaInsets,
  Ky as sameSelection,
  Kh as sanitizeRichText,
  rg as saveGlideColumnPreset,
  fp as scrubbedValue,
  As as searchFormulaCatalog,
  Op as searchGlideColumns,
  jy as searchMenuContent,
  ol as segModeOf,
  vc as selectionStatsRanges,
  dg as serializeGlideColumnStore,
  Wy as setCoarseScale,
  tg as setGlideColumnFrozen,
  _y as setSelected,
  bp as showAllGlideColumns,
  Xm as snapshotGlideColumnLayout,
  wm as splitFormulaEntry,
  up as steppedValue,
  Qt as stripFormulaEntryPrefix,
  Ym as stripRichText,
  jh as stripTokenWrappers,
  oi as substituteNumericSnapshotTokens,
  kc as sumReducer,
  Hy as summarizeGlideAnnotations,
  hv as summarizePendingDraftIssues,
  Zm as toggleGlideColumn,
  Yy as toggleSelected,
  Dt as tokenChainAt,
  Sn as tokenChainAtBoundary,
  Yh as tokenIndexAt,
  rr as tokenKey,
  qh as tokenLinkFlags,
  Gh as tokenSpaceMarkerRanges,
  im as uniqueCountReducer,
  qy as unknownPickerValues,
  Vy as useCoarse,
  Jy as useCoarseItemTap,
  kt as useCoarseScale,
  Lo as useCoarseSize,
  es as useCurrentDocument,
  Fo as useCurrentWindow,
  Nm as useDialog,
  Ya as useDropdownPosition,
  hl as useDropdownTheme,
  am as useGlideSelectionStats,
  Gy as useHardwareKeyboard,
  ns as useInputSize,
  Uy as useItemSize,
  wt as useKitTheme,
  tl as useLastPointerType,
  Em as useLongPressOptOut,
  Xy as useMenuHighlight,
  Zy as useMenuSearch,
  qa as useOverlayMorph,
  Qy as usePopoutWindow,
  Jr as usePortalTarget,
  ev as useRevealRowOnOpen,
  tv as useSelection,
  nv as useSelectionContext,
  zu as useSlidingPill,
  Am as useTouchMode,
  yp as useVerticalDragReorder,
  gp as verticalDragTransforms,
  rv as visualViewportBox,
  pv as withGlideCellSelectable
};
