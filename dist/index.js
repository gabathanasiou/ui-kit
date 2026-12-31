"use client";
import { a as Xo, e as Oi, u as Ct, F as Wa, H as Ha, J as $t, K as Qe, L as Di, T as Zt, N as kn, O as Gr, S as qa, Q as Ya, U as Nt, V as Zo, W as Ga, X as Ja, Y as Zi, Z as tn, _ as zr, $ as Va, a0 as Ua, a1 as Xa, a2 as U, a3 as Qo, a4 as Za, a5 as zi, a6 as es, a7 as ts, a8 as yi, a9 as Qa, I as el, aa as tl, ab as nl, ac as rl, ad as il, ae as ol, af as sl, ag as al, ah as ll, ai as ns, aj as Jr, ak as jn, al as nt, am as cl, an as ul, ao as dl } from "./chunks/RowDisclosure-Cq_6fPGw.js";
import { C as fg, n as hg, m as pg, ap as mg, aq as gg, ar as yg, p as vg, q as xg, h as bg, t as wg, d as kg, c as Sg, G as Cg, v as Ng, w as Mg, l as Eg, k as Tg, x as Ag, as as Rg, at as Ig, b as Og, M as Dg, au as zg, P as $g, av as Fg, R as Pg, aw as Lg, ax as Bg, ay as Kg, az as _g, aA as jg, aB as Wg, aC as Hg, aD as qg, aE as Yg, aF as Gg, aG as Jg, aH as Vg, aI as Ug, aJ as Xg, aK as Zg, aL as Qg, aM as ey, y as ty, j as ny, aN as ry, z as iy, aO as oy, aP as sy, aQ as ay, aR as ly, o as cy, A as uy, B as dy, D as fy, f as hy, g as py, aS as my, aT as gy, i as yy, aU as vy, aV as xy, aW as by, aX as wy, aY as ky, aZ as Sy, E as Cy, a_ as Ny, a$ as My, b0 as Ey, b1 as Ty, b2 as Ay, b3 as Ry, b4 as Iy, b5 as Oy, b6 as Dy, b7 as zy, r as $y, b8 as Fy, b9 as Py, ba as Ly, bb as By, bc as Ky, bd as _y, be as jy, bf as Wy, s as Hy, bg as qy, bh as Yy, bi as Gy, bj as Jy, bk as Vy, bl as Uy, bm as Xy, bn as Zy, bo as Qy, bp as ev, bq as tv, br as nv, bs as rv } from "./chunks/RowDisclosure-Cq_6fPGw.js";
import { jsxs as O, jsx as m, Fragment as Yt } from "react/jsx-runtime";
import ot, { useState as se, useRef as z, useEffect as ue, useId as An, useMemo as Ie, useLayoutEffect as dt, useCallback as oe, useImperativeHandle as rs, useContext as fl, createContext as hl } from "react";
import * as Ut from "@radix-ui/react-dialog";
import { Check as Vr, Copy as is, RotateCcw as Un, BookOpen as pl, X as ss, CornerDownLeft as Qi, ChevronLeft as ml, ChevronRight as as, ArrowUp as gl, ArrowDown as yl, CopyPlus as vl, Trash2 as xl, ChevronDown as sn, Underline as bl, Strikethrough as wl, RemoveFormatting as kl, Link as Sl, ChevronUp as Cl, GripVertical as Nl, Search as Ml, Eye as Ar, Lock as El, PinOff as Tl, Pin as Al, Columns3 as ls } from "lucide-react";
import { createPortal as $i } from "react-dom";
import { useFloating as Rl, autoUpdate as Il, offset as Ol, flip as Dl, shift as zl } from "@floating-ui/react-dom";
import { mergeAttributes as $l, ReactNodeViewRenderer as Fl, NodeViewWrapper as Pl, useEditor as Ll, EditorContent as Bl } from "@tiptap/react";
import { PluginKey as wt, Plugin as At, Selection as Sn, TextSelection as Ze, NodeSelection as st, AllSelection as Kl } from "@tiptap/pm/state";
import { DecorationSet as Wn, Decoration as cs } from "@tiptap/pm/view";
import _l from "@tiptap/starter-kit";
import jl from "@tiptap/extension-placeholder";
import { TextStyle as Wl, FontFamily as Hl, FontSize as ql } from "@tiptap/extension-text-style";
import Yl from "@tiptap/extension-color";
import Gl from "@tiptap/extension-link";
import Jl from "@tiptap/extension-underline";
import Vl from "@tiptap/suggestion";
import { Mention as Ul } from "@tiptap/extension-mention";
import { createRoot as Xl } from "react-dom/client";
import { P as ov, m as sv, o as av, j as lv, q as cv, s as uv, t as dv, p as fv, u as hv, k as pv } from "./chunks/roles-D7gkMzdR.js";
import * as Zl from "@radix-ui/react-dropdown-menu";
const Ql = 0.88;
function eo(n) {
  const e = n.replace("#", ""), t = e.length === 3 ? e.split("").map((r) => r + r).join("") : e;
  return /^[0-9a-f]{6}$/i.test(t) ? [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)] : null;
}
function ec(n, e, t) {
  const r = eo(n), i = eo(e);
  if (!r || !i) return e;
  const o = (s) => Math.round(r[s] * t + i[s] * (1 - t));
  return `#${[0, 1, 2].map((s) => o(s).toString(16).padStart(2, "0")).join("")}`;
}
function Vp(n) {
  const e = typeof (n == null ? void 0 : n.background) == "string" ? n.background.trim() : "", t = typeof (n == null ? void 0 : n.color) == "string" ? n.color.trim() : "", r = e || "#ffffff", i = t || "#000000";
  return {
    bgCell: r,
    bgCellMedium: ec(r, i, Ql),
    textDark: i
  };
}
const tc = /^[0-9\s.()+\-*/×÷−]*$/, us = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/, nc = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)[eE][+-]?\d+$/;
function Tt(n) {
  return String(n ?? "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
}
function ds(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n === "-" ? "−" : "+";
}
function ir(n) {
  return /\b(?:CELL|ME)\b/i.test(String(n ?? ""));
}
function rc(n) {
  const t = String(n === 0 ? 0 : n);
  if (!/[eE]/.test(t)) return t;
  const r = t.startsWith("-"), i = r ? t.slice(1) : t, [o, s] = i.toLowerCase().split("e"), a = Number(s), [l, c = ""] = o.split("."), u = `${l}${c}`, d = l.length + a;
  let h;
  return d <= 0 ? h = `0.${"0".repeat(-d)}${u}` : d >= u.length ? h = `${u}${"0".repeat(d - u.length)}` : h = `${u.slice(0, d)}.${u.slice(d)}`, r ? `-${h}` : h;
}
function to(n, e) {
  const t = String(n ?? "");
  if (!ir(t)) return { ok: !0, expression: t };
  if (typeof e != "number" || !Number.isFinite(e))
    return {
      ok: !1,
      error: { code: "missing-snapshot", message: "No current value is available for this cell." }
    };
  const r = rc(e);
  return { ok: !0, expression: t.replace(/\b(?:CELL|ME)\b/gi, `(${r})`) };
}
function mr(n) {
  const e = n.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e) || !tc.test(e) ? !1 : /\d/.test(e) || ir(n);
}
function ic(n) {
  return us.test(Tt(n).trim());
}
function oc(n) {
  return ir(n) || /[+\-*/()]/.test(n);
}
function no(n) {
  const e = n[0];
  if (!e) return null;
  const t = e === "×" ? "*" : e === "÷" ? "/" : e === "−" ? "-" : e === "+" || e === "-" || e === "*" || e === "/" ? e : null;
  return t ? { operator: t, rest: n.slice(1).trim() } : null;
}
function ro(n, e, t) {
  const r = Tt(e).trim();
  return {
    kind: "arithmetic",
    raw: n,
    expression: r,
    usesSnapshot: ir(r),
    ...t ? { explicit: !0 } : {}
  };
}
function io(n, e, t, r) {
  const i = Tt(t).trim();
  return {
    kind: "adjustment",
    raw: n,
    operator: e,
    operand: i,
    usesSnapshot: ir(i),
    ...r ? { explicit: !0 } : {}
  };
}
function sc(n) {
  if (nc.test(Tt(n))) return !1;
  const e = n.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e);
}
function ac(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { kind: "empty", raw: t };
  if (e.explicit === "formula")
    return { kind: "formula", raw: t, expression: t.replace(/^=\s*/, "").trim(), explicit: !0 };
  if (e.explicit === void 0 && t.startsWith("="))
    return { kind: "formula", raw: t, expression: t.replace(/^=\s*/, "").trim() };
  if (e.explicit === "adjustment") {
    const i = no(t);
    return i ? !i.rest || mr(i.rest) ? io(t, i.operator, i.rest, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 } : { kind: "formula", raw: t, expression: t, explicit: !0 };
  }
  if (e.explicit === "arithmetic")
    return mr(t) ? ro(t, t, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 };
  const r = no(t);
  if (r && r.operator !== "-")
    return e.directOperator === "literal" ? { kind: "literal", raw: t, text: t } : !r.rest || mr(r.rest) ? io(t, r.operator, r.rest, !1) : { kind: "formula", raw: t, expression: Tt(t) };
  if (mr(t)) {
    const i = Tt(t).trim();
    return ic(i) ? { kind: "literal", raw: t, text: i } : oc(i) ? ro(t, i, !1) : { kind: "literal", raw: t, text: t };
  }
  return sc(t) ? { kind: "formula", raw: t, expression: t } : { kind: "literal", raw: t, text: t };
}
function lc(n) {
  const e = Tt(String(n ?? "")).trim();
  if (!e) return { ok: !1, code: "invalid-expression", message: "Enter a number." };
  if (!us.test(e))
    return { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
}
function fs(n) {
  if (!Number.isFinite(n)) return String(n);
  const e = Math.round(n * 1e8) / 1e8;
  return String(Object.is(e, -0) ? 0 : e);
}
const cc = /* @__PURE__ */ new Set([
  "invalid-expression",
  "incomplete-expression",
  "division-by-zero",
  "non-finite",
  "missing-snapshot",
  "out-of-range",
  "host-rejected"
]);
function Kn(n, e) {
  var i;
  const t = n.code && cc.has(n.code) ? n.code : "host-rejected", r = ((i = n.message) == null ? void 0 : i.trim()) || e;
  return { code: t, message: r };
}
function oi(n) {
  return n === 0 ? 0 : n;
}
function oo(n, e) {
  return n.serialize ? n.serialize(e) : fs(e);
}
function so(n) {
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
function uc(n) {
  return n === "*" ? "Type a number to multiply by." : n === "/" ? "Type a number to divide by." : n === "-" ? "Type an amount to subtract." : "Type an amount to add.";
}
function dc(n, e, t) {
  const r = e === "+" ? n + t : e === "-" ? n - t : e === "*" ? n * t : n / t;
  return Number.isFinite(r) ? r : null;
}
function fc(n, e, t, r) {
  const i = {
    key: t.key,
    snapshot: t.snapshot,
    raw: r,
    kind: e.kind,
    status: "empty",
    computed: !1
  };
  if (e.kind === "empty")
    return { draft: e, target: i };
  if (e.kind === "formula")
    return {
      draft: e,
      target: { ...i, status: "formula" }
    };
  if (e.kind === "literal") {
    const y = n.parseLiteral ? n.parseLiteral(e.raw) : lc(e.raw);
    if (!y.ok)
      return {
        draft: e,
        target: {
          ...i,
          status: "invalid",
          error: Kn(y, "Enter a valid number.")
        }
      };
    if (!Number.isFinite(y.value))
      return {
        draft: e,
        target: {
          ...i,
          status: "invalid",
          error: { code: "non-finite", message: "Enter a finite number." }
        }
      };
    const b = oi(y.value);
    return {
      draft: e,
      target: {
        ...i,
        status: "valid",
        value: b,
        text: e.raw,
        display: n.format(b)
      }
    };
  }
  if (e.kind === "arithmetic") {
    const y = Tt(e.expression).trim(), b = to(y, t.snapshot);
    if (!b.ok)
      return {
        draft: e,
        target: { ...i, status: "invalid", error: b.error, usesSnapshot: e.usesSnapshot }
      };
    const S = so(b.expression);
    if (S)
      return {
        draft: e,
        target: {
          ...i,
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
          ...i,
          status: "invalid",
          error: Kn(w, "Enter a valid calculation."),
          usesSnapshot: e.usesSnapshot
        }
      };
    let C = w.value;
    if (!Number.isFinite(C))
      return {
        draft: e,
        target: {
          ...i,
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
            ...i,
            status: "invalid",
            error: Kn($, "Enter a valid result."),
            usesSnapshot: e.usesSnapshot
          }
        };
      if (C = $.value, !Number.isFinite(C))
        return {
          draft: e,
          target: {
            ...i,
            status: "invalid",
            error: { code: "non-finite", message: "Result is too large." },
            usesSnapshot: e.usesSnapshot
          }
        };
    }
    C = oi(C);
    const R = n.format(C), k = {
      left: y,
      right: "",
      result: R,
      text: `${y} → ${R}`
    }, M = typeof t.snapshot == "number" && Number.isFinite(t.snapshot), D = e.usesSnapshot && M ? `This cell = ${n.format(t.snapshot)}` : void 0;
    return {
      draft: e,
      target: {
        ...i,
        status: "valid",
        computed: !0,
        value: C,
        text: oo(n, C),
        display: R,
        equation: k,
        ...D ? { detail: D } : {},
        usesSnapshot: e.usesSnapshot
      }
    };
  }
  const o = e.operator, s = Tt(e.operand).trim();
  if (!s)
    return {
      draft: e,
      target: {
        ...i,
        status: "incomplete",
        operator: o,
        error: { code: "incomplete-expression", message: uc(o) },
        usesSnapshot: e.usesSnapshot
      }
    };
  const a = to(s, t.snapshot);
  if (!a.ok)
    return {
      draft: e,
      target: { ...i, status: "invalid", operator: o, error: a.error, usesSnapshot: e.usesSnapshot }
    };
  const l = so(a.expression);
  if (l)
    return {
      draft: e,
      target: {
        ...i,
        status: l.status,
        operator: o,
        error: l.error,
        usesSnapshot: e.usesSnapshot
      }
    };
  if (!(typeof t.snapshot == "number" && Number.isFinite(t.snapshot)))
    return {
      draft: e,
      target: {
        ...i,
        status: "invalid",
        operator: o,
        error: { code: "missing-snapshot", message: "No current value is available for this adjustment." },
        usesSnapshot: e.usesSnapshot
      }
    };
  const u = n.evaluate(a.expression);
  if (!u.ok)
    return {
      draft: e,
      target: {
        ...i,
        status: "invalid",
        operator: o,
        error: Kn(u, "Enter a valid adjustment."),
        usesSnapshot: e.usesSnapshot
      }
    };
  if (!Number.isFinite(u.value))
    return {
      draft: e,
      target: {
        ...i,
        status: "invalid",
        operator: o,
        error: { code: "non-finite", message: "Enter a finite number." },
        usesSnapshot: e.usesSnapshot
      }
    };
  if (o === "/" && u.value === 0)
    return {
      draft: e,
      target: {
        ...i,
        status: "invalid",
        operator: o,
        error: { code: "division-by-zero", message: "Cannot divide by zero." },
        usesSnapshot: e.usesSnapshot
      }
    };
  const d = dc(t.snapshot, o, u.value);
  if (d === null)
    return {
      draft: e,
      target: {
        ...i,
        status: "invalid",
        operator: o,
        error: { code: "non-finite", message: "Result is too large." },
        usesSnapshot: e.usesSnapshot
      }
    };
  let h = d;
  if (n.constrain) {
    const y = n.constrain(h, {
      kind: "adjustment",
      operator: o,
      targetKey: t.key
    });
    if (!y.ok)
      return {
        draft: e,
        target: {
          ...i,
          status: "invalid",
          operator: o,
          error: Kn(y, "Enter a valid result."),
          usesSnapshot: e.usesSnapshot
        }
      };
    if (h = y.value, !Number.isFinite(h))
      return {
        draft: e,
        target: {
          ...i,
          status: "invalid",
          operator: o,
          error: { code: "non-finite", message: "Result is too large." },
          usesSnapshot: e.usesSnapshot
        }
      };
  }
  h = oi(h);
  const f = n.format(h), p = t.baseLabel ?? n.format(t.snapshot), g = `${ds(o)} ${s}`, v = {
    left: p,
    operator: o,
    right: g,
    result: f,
    text: `${p} ${g} → ${f}`
  }, x = e.usesSnapshot ? `This cell = ${n.format(t.snapshot)}` : void 0;
  return {
    draft: e,
    target: {
      ...i,
      status: "valid",
      computed: !0,
      value: h,
      text: oo(n, h),
      display: f,
      equation: v,
      ...x ? { detail: x } : {},
      operator: o,
      usesSnapshot: e.usesSnapshot
    }
  };
}
function si(n, e, t) {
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
function hs(n, e, t, r = {}) {
  const i = String(e ?? "").trim(), o = r.directOperator ?? n.directOperator ?? "adjustment", s = ac(i, { ...r, directOperator: o });
  if (s.kind === "empty") return si(s, i, "empty");
  if (s.kind === "formula") {
    const y = si(s, i, "formula");
    return y.targets = t.map((b) => ({
      key: b.key,
      snapshot: b.snapshot,
      raw: i,
      kind: "formula",
      status: "formula",
      computed: !1
    })), y;
  }
  if (t.length === 0) return si(s, i, "empty");
  const l = t.map((y) => fc(n, s, y, s.raw)).map((y) => y.target), c = l.find((y) => y.status === "invalid"), u = l.find((y) => y.status === "incomplete"), d = l.every((y) => y.status === "valid"), h = l[0], f = c ? "invalid" : u ? "incomplete" : d ? "valid" : "empty", p = {}, g = {};
  if (d)
    for (const y of l)
      y.value === void 0 || y.text === void 0 || (p[y.key] = y.value, g[y.key] = y.text);
  const v = c ?? u;
  return {
    ok: d,
    status: f,
    kind: s.kind,
    raw: i,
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
function Up(n, e, t = {}) {
  const r = t.allowClear ?? !0;
  let i = 0, o;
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
        i++, o || (o = g), s.push({ key: u.key, raw: d, blank: !0, status: "invalid", error: g });
      }
      continue;
    }
    const h = hs(
      n,
      d,
      [{ key: u.key, snapshot: u.snapshot, ...u.baseLabel !== void 0 ? { baseLabel: u.baseLabel } : {} }],
      t
    ), f = h.targets[0];
    if (!h.ok || !f || f.status !== "valid") {
      const g = h.error ?? (f == null ? void 0 : f.error) ?? (h.status === "formula" ? { code: "invalid-expression", message: "Formulas are not available in a plain numeric grid." } : { code: "invalid-expression", message: (f == null ? void 0 : f.status) === "incomplete" ? "Finish the calculation." : "Enter a valid number." });
      i++, o || (o = g), s.push({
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
  const c = i === 0;
  return {
    ok: c,
    cells: s,
    errors: i,
    updates: c ? a : {},
    texts: c ? l : {},
    ...o ? { firstError: o } : {}
  };
}
function Xp(n = {}) {
  const e = {
    evaluate: n.evaluate ?? ((t) => {
      const r = Number(Tt(t));
      return Number.isFinite(r) ? { ok: !0, value: r } : { ok: !1, code: "invalid-expression", message: "Enter a valid calculation." };
    }),
    format: n.format ?? fs
  };
  return n.parseLiteral && (e.parseLiteral = n.parseLiteral), n.constrain && (e.constrain = n.constrain), n.directOperator && (e.directOperator = n.directOperator), n.serialize && (e.serialize = n.serialize), e;
}
function Ur({ preview: n, errorId: e, errorIsResult: t, placement: r }) {
  const i = n.error;
  return /* @__PURE__ */ O(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": i ? "true" : "false",
      className: r === "below" ? "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 text-xs leading-snug",
      children: [
        n.equation && /* @__PURE__ */ O("span", { className: "min-w-0 break-words tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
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
            className: i ? "min-w-0 break-words font-semibold text-[color:var(--ui-danger-text)]" : "min-w-0 break-words font-semibold text-[color:var(--ui-text-strong)]",
            children: n.result
          }
        ),
        i && !t && /* @__PURE__ */ m("span", { id: e, role: "alert", className: "text-[color:var(--ui-danger-text)]", children: i }),
        n.detail && /* @__PURE__ */ m("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: n.detail })
      ]
    }
  );
}
function $r({ open: n, anchorRef: e, preview: t, errorId: r, errorIsResult: i }) {
  const [o, s] = se(null), a = z(null), l = Xo(), u = Oi() ?? (l == null ? void 0 : l.body) ?? null, d = Ct();
  ue(() => {
    n || s(null);
  }, [n]), Wa({
    anchorRef: e,
    panelRef: a,
    open: n,
    maxHeight: 220,
    gap: 10,
    onPosition: s
  });
  const h = Ha({
    visible: n,
    anchor: () => {
      const f = e.current;
      if (!f || !f.isConnected) return null;
      const p = f.getBoundingClientRect();
      return { left: p.left, top: p.top, width: p.width, height: p.height };
    },
    ref: a,
    cloneOnUnmount: !1
  });
  return !n || !t || !u ? null : $i(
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
          top: (o == null ? void 0 : o.top) ?? 0,
          left: Math.max(8, (o == null ? void 0 : o.left) ?? 8),
          width: "max-content",
          maxWidth: "min(320px, calc(100vw - 16px))",
          maxHeight: (o == null ? void 0 : o.maxH) ?? 220,
          zIndex: 10001,
          pointerEvents: "auto",
          visibility: o != null && o.ready ? "visible" : "hidden"
        },
        className: "click-outside-ignore overflow-y-auto scrollbar-custom rounded-lg border border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] shadow-2xl",
        "data-formula-popover": !0,
        onPointerDown: (f) => f.stopPropagation(),
        onMouseDown: (f) => {
          f.preventDefault(), f.stopPropagation();
        },
        onClick: (f) => f.stopPropagation(),
        children: /* @__PURE__ */ m(Ur, { preview: t, errorId: r, errorIsResult: i, placement: "popover" })
      }
    ),
    u
  );
}
function hc(n, e, t, r, i, o) {
  var l, c;
  const s = n.targets[0], a = t.trim();
  if (n.status === "valid" && s) {
    if (!s.computed && !o) return { preview: null, error: !1 };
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
        result: `${i ?? (typeof r == "number" && Number.isFinite(r) ? e.format(r) : "")} ${ds(d)} …`,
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
function Zp({
  value: n,
  onChange: e,
  adapter: t,
  baseValue: r,
  baseLabel: i,
  classify: o,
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
  testId: M
}) {
  const D = z(null), $ = z(!1), K = An(), H = o == null ? void 0 : o.explicit, I = o == null ? void 0 : o.directOperator, B = Ie(
    () => hs(
      t,
      n,
      [{
        key: "field",
        snapshot: r ?? null,
        ...i !== void 0 ? { baseLabel: i } : {}
      }],
      {
        ...H !== void 0 ? { explicit: H } : {},
        ...I !== void 0 ? { directOperator: I } : {}
      }
    ),
    [t, n, r, i, H, I]
  ), { preview: q, error: Q } = hc(
    B,
    t,
    n,
    r,
    i,
    w
  ), F = !!q && !f && !h, ee = !!(q != null && q.error) && q.error === q.result, ae = B.kind === "arithmetic" || B.kind === "adjustment", _ = R && ae && (B.status === "invalid" || B.status === "incomplete");
  dt(() => {
    if (!u || f || h) return;
    const P = D.current;
    P && (P.focus(), d ? P.select() : P.setSelectionRange(P.value.length, P.value.length));
  }, []);
  const X = (P) => {
    if (f || h || _ || $.current) return;
    $.current = !0;
    const Y = B.targets[0];
    s == null || s({
      draft: n,
      kind: B.kind,
      status: B.status,
      ...(Y == null ? void 0 : Y.value) !== void 0 ? { value: Y.value } : {},
      ...(Y == null ? void 0 : Y.text) !== void 0 ? { text: Y.text } : {},
      computed: !!(Y != null && Y.computed),
      movement: P
    });
  }, Me = (P) => {
    if (!(f || h) && (l == null ? void 0 : l(P)) !== !0) {
      if (P.key === "Escape") {
        P.preventDefault(), P.stopPropagation(), $.current = !0, a == null || a();
        return;
      }
      if (P.key === "Enter" && !P.shiftKey) {
        if (P.preventDefault(), P.stopPropagation(), $t(P) || _) return;
        const Y = B.kind === "literal" || B.kind === "formula" || B.kind === "empty" ? C : "stay";
        X(Y);
        return;
      }
      if (P.key === "Tab") {
        if (P.preventDefault(), P.stopPropagation(), _) return;
        X(P.shiftKey ? "prev-col" : "next-col");
      }
    }
  }, qe = v ? `w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${y ?? ""}` : `w-full min-w-0 tabular-nums ui-input disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default ${Qe ? "ui-touch-editable" : ""} ${y ?? ""}`, ve = v ? {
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
  }, Z = /* @__PURE__ */ m(
    "textarea",
    {
      ref: D,
      rows: 1,
      wrap: "off",
      "data-numeric-entry": "",
      "data-numeric-kind": B.kind,
      "data-numeric-status": B.status,
      "data-testid": M,
      value: n,
      readOnly: h,
      disabled: f,
      autoFocus: u && !f && !h,
      autoComplete: "off",
      autoCorrect: "off",
      spellCheck: !1,
      inputMode: "decimal",
      "aria-label": p,
      "aria-invalid": F && Q ? !0 : void 0,
      "aria-describedby": F && (q != null && q.error) ? K : void 0,
      placeholder: g,
      className: qe,
      style: ve,
      onChange: (P) => {
        $.current = !1, e(P.target.value);
      },
      onKeyDown: Me,
      onBlur: () => {
        c == null || c(), k && !_ && X("stay");
      }
    }
  );
  return v ? /* @__PURE__ */ O(Yt, { children: [
    Z,
    S === "popover" && F && q && /* @__PURE__ */ m(
      $r,
      {
        open: !0,
        anchorRef: D,
        preview: q,
        errorId: K,
        errorIsResult: ee
      }
    )
  ] }) : /* @__PURE__ */ O("div", { className: `flex min-w-0 flex-col gap-1 ${x ?? ""}`, children: [
    Z,
    S === "below" && F && q && /* @__PURE__ */ m(
      Ur,
      {
        preview: q,
        errorId: K,
        errorIsResult: ee,
        placement: "below"
      }
    ),
    S === "popover" && F && q && /* @__PURE__ */ m(
      $r,
      {
        open: !0,
        anchorRef: D,
        preview: q,
        errorId: K,
        errorIsResult: ee
      }
    )
  ] });
}
const pc = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function mc(n) {
  return !!n && typeof n == "object" && typeof n.has == "function";
}
function gr(n, e) {
  const t = [];
  if (!mc(n)) {
    if (Array.isArray(n))
      for (const r of n)
        Number.isInteger(r) && r >= 0 && r < e && t.push(r);
    return t;
  }
  for (const r of n)
    Number.isInteger(r) && r >= 0 && r < e && t.push(r);
  return t;
}
function yr(n, e, t, r) {
  const i = [...new Set(n)].sort((a, l) => a - l), o = [];
  let s = 0;
  for (; s < i.length; ) {
    let a = s;
    for (; a + 1 < i.length && i[a + 1] === i[a] + 1; ) a++;
    const l = i[s], c = i[a] - i[s] + 1;
    e === "rows" ? o.push({ x: 0, y: l, width: r, height: c }) : o.push({ x: l, y: 0, width: c, height: t }), s = a + 1;
  }
  return o;
}
function gc(n, e, t) {
  if (!n || e <= 0 || t <= 0) return [];
  const r = [];
  if ("ranges" in n) {
    for (const o of n.ranges ?? []) r.push(o);
    r.push(...yr(gr(n.rows, e), "rows", e, t)), r.push(...yr(gr(n.columns, t), "columns", e, t));
  } else {
    const o = n, s = o.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...yr(gr(o.rows, e), "rows", e, t)), r.push(...yr(gr(o.columns, t), "columns", e, t));
  }
  const i = [];
  for (const o of r) {
    const s = Math.max(0, Math.trunc(o.x)), a = Math.max(0, Math.trunc(o.y)), l = Math.min(t, Math.trunc(o.x) + Math.trunc(o.width)) - s, c = Math.min(e, Math.trunc(o.y) + Math.trunc(o.height)) - a;
    l > 0 && c > 0 && i.push({ x: s, y: a, width: l, height: c });
  }
  return i;
}
function* ps(n, e) {
  const t = e.rowKeys.length, r = e.columns.length, i = gc(n, t, r);
  if (i.length === 0) return;
  const o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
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
  for (const a of i) {
    const l = Math.min(t, a.y + a.height), c = Math.min(r, a.x + a.width);
    for (let u = a.y; u < l; u++)
      for (let d = a.x; d < c; d++) {
        const h = u * r + d;
        o.has(h) || (o.add(h), yield { rowIndex: u, colIndex: d, mergedCovered: s.has(h) });
      }
  }
}
function yc(n, e) {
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
function ms(n, e) {
  const { bounds: t, revision: r, readCell: i, reducers: o } = n, s = t.hiddenRows instanceof Set ? t.hiddenRows : new Set(t.hiddenRows ?? []), a = new Set(e.excludedRoles ?? pc), l = o.map((v) => v.init()), c = new Array(o.length).fill(0), u = new Array(o.length).fill(0);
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
        S = i(b);
      } catch (C) {
        return g = C instanceof Error ? C.message : String(C), { ok: !1, error: g };
      }
      const w = yc(S, b);
      if (!w || w.role !== void 0 && a.has(w.role))
        return h++, { ok: !0 };
      f++, w.error !== void 0 && p++;
      for (let C = 0; C < o.length; C++) {
        const R = o[C];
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
      const v = o.map((x, y) => {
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
function vc(n, e = {}) {
  var a, l;
  const { selection: t, bounds: r } = n, i = Math.max(1, Math.trunc(e.checkEvery ?? 512)), o = ms(n, e);
  let s = 0;
  for (const c of ps(t, r)) {
    if (s++, s % i === 0 && ((a = e.shouldCancel) != null && a.call(e))) return o.cancelled();
    if (!o.addCell(c).ok) return o.result();
    if (s % i === 0 && ((l = e.shouldCancel) != null && l.call(e))) return o.cancelled();
  }
  return o.result();
}
function or(n, e) {
  return n.error !== void 0 || n.blank === !0 || typeof n.value != "number" || !Number.isFinite(n.value) || e.kind !== void 0 && n.kind !== e.kind || e.unit !== void 0 && n.unit !== e.unit ? !1 : e.accepts ? e.accepts(n) : !0;
}
function gs() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function ys(n, e) {
  const t = e.unit ?? "";
  let r = n.mixed, i = n.unitKey, o = n.unit;
  return i === null ? (i = t, o = e.unit) : i !== t && (r = !0), {
    sum: n.sum + e.value,
    count: n.count + 1,
    unitKey: i,
    ...o !== void 0 ? { unit: o } : {},
    mixed: r
  };
}
function xc(n = {}) {
  const e = n.accepts ?? ((t) => t.error === void 0 && t.blank !== !0 && t.value !== null && t.value !== void 0);
  return {
    id: n.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (t) => t + 1,
    finish: (t) => ({ value: t, status: t === 0 ? "empty" : "ok" })
  };
}
function bc(n = {}) {
  return {
    id: n.id ?? "sum",
    accepts: (e) => or(e, n),
    init: gs,
    add: ys,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function wc(n = {}) {
  return {
    id: n.id ?? "mean",
    accepts: (e) => or(e, n),
    init: gs,
    add: ys,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function vs(n, e) {
  return {
    id: e.id ?? n,
    accepts: (t) => or(t, e),
    init: () => ({ value: null, count: 0, unitKey: null, mixed: !1 }),
    add(t, r) {
      const i = r.value, o = r.unit ?? "";
      let s = t.unitKey, a = t.unit, l = t.mixed;
      return s === null ? (s = o, a = r.unit) : s !== o && (l = !0), {
        value: t.value === null ? i : n === "min" ? Math.min(t.value, i) : Math.max(t.value, i),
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
function kc(n = {}) {
  return vs("min", n);
}
function Sc(n = {}) {
  return vs("max", n);
}
function Cc(n = {}) {
  return {
    id: n.id ?? "range",
    accepts: (e) => or(e, n),
    init: () => ({ min: null, max: null, count: 0, unitKey: null, mixed: !1 }),
    add(e, t) {
      const r = t.value, i = t.unit ?? "";
      let o = e.unitKey, s = e.unit, a = e.mixed;
      return o === null ? (o = i, s = t.unit) : o !== i && (a = !0), {
        min: e.min === null ? r : Math.min(e.min, r),
        max: e.max === null ? r : Math.max(e.max, r),
        count: e.count + 1,
        unitKey: o,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(e) {
      return e.mixed ? { value: null, status: "mixed" } : e.count === 0 || e.min === null || e.max === null ? { value: null, status: "empty" } : { value: e.max - e.min, ...e.unit !== void 0 ? { unit: e.unit } : {} };
    }
  };
}
function Qp(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxValues ?? 1e5));
  return {
    id: n.id ?? "median",
    accepts: (t) => or(t, n),
    init: () => ({ values: [], count: 0, overflow: !1, limit: e, unitKey: null, mixed: !1 }),
    add(t, r) {
      const i = r.unit ?? "";
      let o = t.unitKey, s = t.unit, a = t.mixed;
      o === null ? (o = i, s = r.unit) : o !== i && (a = !0);
      const l = t.overflow || t.values.length >= e;
      return {
        ...t,
        values: l ? t.values : [...t.values, r.value],
        count: t.count + 1,
        overflow: l,
        unitKey: o,
        ...s !== void 0 ? { unit: s } : {},
        mixed: a
      };
    },
    finish(t) {
      if (t.mixed) return { value: null, status: "mixed" };
      if (t.overflow)
        return { value: null, status: "error", error: `Too many values for median (limit ${t.limit}).` };
      if (t.count === 0) return { value: null, status: "empty" };
      const r = [...t.values].sort((s, a) => s - a), i = Math.floor(r.length / 2);
      return { value: r.length % 2 === 1 ? r[i] : (r[i - 1] + r[i]) / 2, ...t.unit !== void 0 ? { unit: t.unit } : {} };
    }
  };
}
function ao(n) {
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
function em(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxDistinct ?? 5e4)), t = n.accepts ?? ((i) => i.error === void 0 && i.blank !== !0 && i.value !== null && i.value !== void 0), r = n.keyOf ?? ((i) => ao(i.value));
  return {
    id: n.id ?? "unique",
    accepts: t,
    init: () => ({ keys: /* @__PURE__ */ new Set(), count: 0, overflow: !1, limit: e }),
    add(i, o) {
      if (i.overflow) return { ...i, count: i.count + 1 };
      let s;
      try {
        s = r(o);
      } catch {
        s = void 0;
      }
      const a = typeof s == "string" ? s : ao(s);
      if (i.keys.has(a)) return { ...i, count: i.count + 1 };
      if (i.keys.size >= i.limit) return { ...i, count: i.count + 1, overflow: !0 };
      const l = new Set(i.keys);
      return l.add(a), { ...i, keys: l, count: i.count + 1, overflow: !1 };
    },
    finish(i) {
      return i.overflow ? { value: null, status: "error", error: `Too many distinct values (limit ${i.limit}).` } : { value: i.keys.size, status: i.count === 0 ? "empty" : "ok" };
    }
  };
}
function tm(n = {}) {
  const e = [], t = (r, i) => r ?? i;
  return t(n.count, !0) && e.push(xc()), t(n.sum, !0) && e.push(bc()), t(n.mean, !0) && e.push(wc()), t(n.min, !0) && e.push(kc()), t(n.max, !0) && e.push(Sc()), t(n.range, !0) && e.push(Cc()), e;
}
function Nc(n, e = {}) {
  const t = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let i = !1;
  const o = () => {
    var l;
    return i || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = ms(n, e);
  return {
    promise: new Promise((l) => {
      if (o()) {
        l(s.cancelled());
        return;
      }
      const c = ps(n.selection, n.bounds), u = () => {
        var f, p;
        if (o()) {
          l(s.cancelled());
          return;
        }
        const d = Date.now();
        let h = 0;
        for (; h < t; ) {
          const g = c.next();
          if (g.done) {
            const x = s.result();
            if (o()) {
              l(s.cancelled());
              return;
            }
            (f = e.onDone) == null || f.call(e, x), l(x);
            return;
          }
          if (h++, !s.addCell(g.value).ok) {
            const x = s.result();
            o() || (p = e.onDone) == null || p.call(e, x), l(x);
            return;
          }
          if (Date.now() - d > 12) break;
        }
        r(u);
      };
      r(u);
    }),
    cancel() {
      i = !0;
    }
  };
}
function lo(n) {
  return n.status === "cancelled" ? { status: "idle", result: null } : {
    status: n.status === "error" ? "error" : n.status === "empty" ? "empty" : "ready",
    result: n,
    ...n.error !== void 0 ? { error: n.error } : {}
  };
}
function nm(n, e = {}) {
  const t = e.enabled ?? !0, r = e.chunked ?? !0, i = e.chunkSize, [o, s] = se({ status: "idle", result: null });
  return ue(() => {
    if (!t || !n) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = vc(n);
      return s(lo(c)), () => {
        a = !1;
      };
    }
    const l = Nc(n, {
      ...i !== void 0 ? { chunkSize: i } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(lo(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [n, t, r, i]), o;
}
function Mc(n) {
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
const vr = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function rm({
  state: n,
  format: e = Mc,
  ariaLabel: t = "Selection summary",
  emptyLabel: r = "No values selected",
  pendingLabel: i = "Calculating…",
  errorLabel: o = "Summary unavailable",
  copyLabel: s,
  onCopy: a,
  hideCopy: l = !1,
  className: c = "",
  testId: u
}) {
  var S;
  const { icon: d, box: h } = Di(), [f, p] = se(null), g = z(null);
  if (ue(() => () => {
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
        className: `${vr} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-text-faint)]", children: i })
      }
    );
  if (n.status === "error" || !n.result) {
    const w = n.error ?? ((S = n.result) == null ? void 0 : S.error) ?? o;
    return /* @__PURE__ */ m(
      "div",
      {
        ...v,
        role: "status",
        "aria-label": t,
        "data-stats-status": "error",
        className: `${vr} ${c}`,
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
        className: `${vr} ${c}`,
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
      className: `${vr} flex-wrap ${c}`,
      children: y.map(({ stat: w, view: C }) => {
        const R = !l && C.copyable !== !1 && (C.copyText ?? C.text).length > 0, k = f === w.id;
        return /* @__PURE__ */ O(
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
                  onMouseDown: (M) => M.preventDefault(),
                  onClick: () => b(w, C),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: h, height: h },
                  children: k ? /* @__PURE__ */ m(Vr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ m(is, { size: d, strokeWidth: 2, "aria-hidden": !0 })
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
function Ec(n) {
  var o, s;
  const e = (o = n.rawOverride) == null ? void 0 : o.trim(), t = (s = n.explanation) == null ? void 0 : s.trim(), r = n.origin, i = n.canReset ?? (r === "explicit" || r === "relative");
  return {
    value: n.value,
    origin: r,
    ...e ? { rawOverride: e } : {},
    ...t ? { explanation: t } : {},
    canReset: i,
    ...n.resetLabel ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey ? { sourceKey: n.sourceKey } : {}
  };
}
function im(n) {
  const e = n.origin ?? (n.relative ? "relative" : n.overridden ? "explicit" : n.inherited ? "inherited" : "computed"), t = e === "explicit" || e === "relative", r = n.canReset ?? (n.overridden !== void 0 || n.relative !== void 0 ? n.overridden === !0 || n.relative === !0 : t);
  return Ec({
    value: n.value,
    origin: e,
    ...n.rawOverride !== void 0 ? { rawOverride: n.rawOverride } : {},
    ...n.explanation !== void 0 ? { explanation: n.explanation } : {},
    canReset: r,
    ...n.resetLabel !== void 0 ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey !== void 0 ? { sourceKey: n.sourceKey } : {}
  });
}
const xs = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function om(n) {
  return xs[n];
}
function Tc(n) {
  var a, l;
  const e = n.origin === "computed" || n.origin === "inherited" || n.origin === "default", t = n.origin === "relative", r = xs[n.origin], i = (a = n.explanation) == null ? void 0 : a.trim(), o = (l = n.rawOverride) == null ? void 0 : l.trim();
  let s = i || r;
  if (o) {
    const c = t ? "expression" : "override";
    s.includes(o) || (s = `${s} · ${c}: ${o}`);
  }
  return {
    tone: e ? "muted" : "normal",
    showExpression: t,
    originLabel: r,
    sourceText: s
  };
}
function Ac(n) {
  return n.canReset === !0;
}
function Rc(n) {
  var e;
  return ((e = n.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
function Ic(n) {
  return n == null ? "" : String(n);
}
function sm({
  ghost: n,
  format: e = Ic,
  onReset: t,
  resetLabel: r,
  expressionIndicator: i = "±",
  ariaLabel: o,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Di(), u = Tc(n), d = e(n.value), h = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", f = !!t && Ac(n), p = r || Rc(n), g = /* @__PURE__ */ O(
    "span",
    {
      tabIndex: 0,
      "data-ghost-origin": n.origin,
      "data-ghost-tone": u.tone,
      "data-ghost-relative": u.showExpression ? "true" : void 0,
      ...o ? { "aria-label": o } : {},
      title: u.sourceText,
      className: `inline-flex items-center gap-1 rounded-[var(--ui-radius-btn)] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-focus)] ${h}`,
      children: [
        /* @__PURE__ */ m("span", { className: "tabular-nums", children: d }),
        u.showExpression && i !== !1 && /* @__PURE__ */ m(
          "span",
          {
            "data-ghost-indicator": !0,
            "aria-hidden": "true",
            className: "text-[0.7em] leading-none text-[color:var(--ui-text-muted)]",
            children: i
          }
        )
      ]
    }
  );
  return /* @__PURE__ */ O(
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
            children: /* @__PURE__ */ m(Un, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const vt = 1900, xt = 2100;
function an(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Et(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function nn(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, i = Number(e[3]);
  return r < 0 || r > 11 || i < 1 || i > an(t, r) ? null : { year: t, month: r, day: i };
}
function bs(n, e, t) {
  const r = n * 12 + e + t;
  let i = Math.floor(r / 12), o = (r % 12 + 12) % 12;
  return i < vt && (i = vt, o = 0), i > xt && (i = xt, o = 11), { year: i, month: o };
}
function Xt(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < vt || r.year > xt ? null : r;
}
function vi(n, e) {
  const t = bs(n.year, n.month, e);
  if (t.year < vt || t.year > xt) return null;
  const r = Math.min(n.day, an(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Oc(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Dc(n, e, t = {}) {
  const r = nn(n);
  if (!r) return n;
  let i = r;
  switch (e) {
    case "ArrowLeft":
      i = Xt(r, -1);
      break;
    case "ArrowRight":
      i = Xt(r, 1);
      break;
    case "ArrowUp":
      i = Xt(r, -7);
      break;
    case "ArrowDown":
      i = Xt(r, 7);
      break;
    case "Home":
      i = Xt(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      i = Xt(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      i = vi(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      i = vi(r, t.shiftKey ? 12 : 1);
      break;
  }
  return i ? Et(i.year, i.month, i.day) : n;
}
const zc = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function ws(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, zc);
}
function $c(n, e) {
  const t = nn(n);
  return t ? ws(t.year, t.month, t.day, e) : n;
}
function _n(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Fc(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Pc(n, e, t, r = {}) {
  const i = ws(n, e, t, r.locale);
  return r.today ? `${i}, ${Fc(r.locale)}` : i;
}
const Fi = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function we(n, e) {
  return { status: "invalid", code: n, message: e };
}
function co(n, e, t) {
  return n < vt || n > xt ? we("out-of-range", `Date must be between ${vt} and ${xt}.`) : e < 0 || e > 11 || t < 1 || t > an(n, e) ? we("invalid", "Enter a valid date.") : { status: "valid", value: Et(n, e, t) };
}
function Lc(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (r) {
    const a = Number(r[1]), l = Number(r[2]) - 1, c = Number(r[3]);
    return l < 0 || l > 11 || c < 1 || c > an(a, l) ? we("invalid", "Enter a valid date.") : co(a, l, c);
  }
  if (!e.order)
    return /^(?:\d{1,2}[/.]\d{1,2}[/.]\d{4}|\d{4}[/.]\d{1,2}[/.]\d{1,2})$/.test(t) ? we("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.") : we("invalid", "Enter a date as YYYY-MM-DD.");
  let i, o, s;
  if (e.order === "ymd") {
    const a = /^(\d{4})[/.](\d{1,2})[/.](\d{1,2})$/.exec(t);
    if (!a) return we("invalid", "Enter a date as YYYY-MM-DD.");
    i = Number(a[1]), o = Number(a[2]) - 1, s = Number(a[3]);
  } else {
    const a = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t);
    if (!a) return we("invalid", "Enter a date as YYYY-MM-DD.");
    const l = Number(a[1]), c = Number(a[2]);
    i = Number(a[3]), s = e.order === "dmy" ? l : c, o = e.order === "dmy" ? c - 1 : l - 1;
  }
  return o < 0 || o > 11 || s < 1 || s > an(i, o) ? we("invalid", "Enter a valid date.") : co(i, o, s);
}
function am(n, e = "iso") {
  const t = nn(n);
  if (!t) return n;
  const r = String(t.year), i = String(t.month + 1).padStart(2, "0"), o = String(t.day).padStart(2, "0");
  switch (e) {
    case "dmy":
      return `${o}/${i}/${r}`;
    case "mdy":
      return `${i}/${o}/${r}`;
    default:
      return `${r}-${i}-${o}`;
  }
}
function Bc(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (/^\s*[+-]/.test(e)) return we("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(e))
    return we("date-time-unit", "Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.");
  const t = e.replace(/\s+and\s+/g, " ").trim(), r = /(\d+)\s*(mo|[dwy])/g;
  let i = 0, o = 0, s = 0, a = 0, l;
  for (; (l = r.exec(t)) !== null; ) {
    if (t.slice(a, l.index).trim() !== "")
      return we("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    s++;
    const c = Number(l[1]);
    if (!Number.isSafeInteger(c)) return we("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    switch (l[2]) {
      case "mo":
        i += c;
        break;
      case "y":
        i += c * 12;
        break;
      case "w":
        o += c * 7;
        break;
      case "d":
        o += c;
        break;
    }
    a = l.index + l[0].length;
  }
  return s === 0 || t.slice(a).trim() !== "" ? we("invalid", "Enter a calendar offset like 1d, 2w or 1mo.") : !Number.isSafeInteger(i) || !Number.isSafeInteger(o) ? we("invalid", "Calendar offset is too large.") : { status: "valid", value: { months: i, days: o } };
}
function ks(n, e) {
  const t = nn(n);
  if (!t) return we("invalid", "Enter a valid ISO date.");
  if (t.year < vt || t.year > xt)
    return we("out-of-range", `Date must be between ${vt} and ${xt}.`);
  let r = t;
  if (e.months !== 0) {
    const i = vi(r, e.months);
    if (!i) return we("out-of-range", `Date must be between ${vt} and ${xt}.`);
    r = i;
  }
  if (e.days !== 0) {
    const i = Xt(r, e.days);
    if (!i) return we("out-of-range", `Date must be between ${vt} and ${xt}.`);
    r = i;
  }
  return { status: "valid", value: Et(r.year, r.month, r.day) };
}
const Kc = /^([01]\d|2[0-3]):([0-5]\d)$/;
function _c(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (e.startsWith("+") || e.startsWith("-"))
    return we("invalid-clock", "Enter a concrete clock time like 7:30 or 19:30.");
  const t = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(e);
  if (!t) return we("invalid-clock", "Enter a clock time like 7:30, 730 or 19:30.");
  let r = Number(t[1]);
  const i = t[2] !== void 0 ? Number(t[2]) : 0;
  if (!Number.isInteger(r) || i > 59)
    return we("invalid-clock", "Enter a valid clock time.");
  const o = t[3];
  if (o) {
    if (r < 1 || r > 12) return we("invalid-clock", "AM/PM clock hours run 1–12.");
    o.startsWith("p") && r !== 12 && (r += 12), o.startsWith("a") && r === 12 && (r = 0);
  } else if (r > 23)
    return we("invalid-clock", "Enter a clock time between 00:00 and 23:59.");
  return { status: "valid", value: `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}` };
}
function Ss(n) {
  const e = Kc.exec(String(n ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function jc(n, e = "24h") {
  const t = Ss(n);
  if (t === null) return String(n ?? "");
  const r = Math.floor(t / 60), i = t % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(i).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
}
function Wc(n, e) {
  const t = Ss(n);
  if (t === null || !Number.isFinite(e)) return null;
  const r = t + e, i = Math.floor(r / 1440), o = (r % 1440 + 1440) % 1440, s = Math.floor(o / 60), a = o % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: i,
    totalMinutes: r
  };
}
function Pi(n, e = {}) {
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
  const i = t.replace(/\s+and\s+/g, " ").trim();
  if (/^\d+$/.test(i)) {
    const a = Number(i);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : we("invalid-duration", "Duration is too large.");
  }
  const o = /^(\d+)\s*m$/.exec(i);
  if (o) {
    const a = Number(o[1]);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : we("invalid-duration", "Duration is too large.");
  }
  const s = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(i);
  if (s) {
    const a = Number(s[1]), l = s[2] !== void 0 ? Number(s[2]) : 0;
    if (l > 59) return we("invalid-duration", "Enter minutes below 60 (use 1h 30m, not 1h 90m).");
    const c = a * 60 + l;
    return Number.isSafeInteger(c) ? { status: "valid", value: r * c } : we("invalid-duration", "Duration is too large.");
  }
  return we("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
}
function Hc(n, e = {}) {
  if (!Number.isFinite(n)) return "";
  const t = n < 0, r = Math.round(Math.abs(n)), i = Math.floor(r / 60), o = r % 60, s = t ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${i}:${String(o).padStart(2, "0")}` : a === "compact" ? i > 0 && o > 0 ? `${s}${i}h${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m` : i > 0 && o > 0 ? `${s}${i}h ${o}m` : i > 0 ? `${s}${i}h` : `${s}${o}m`;
}
function qc(n) {
  return n === "×" ? "*" : n === "÷" ? "/" : n === "+" || n === "-" || n === "*" || n === "/" ? n : null;
}
function Yc(n) {
  const e = String(n ?? "").trimStart();
  if (!e) return { status: "empty" };
  const t = qc(e[0]);
  if (!t)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: t, operand: r } : { status: "incomplete", operator: t };
}
function Gn(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n;
}
function Gc(n) {
  const e = String(n ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function Jc(n, e, t, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const i = Bc(t);
  if (i.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (i.status === "invalid")
    return i.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: i.message } : { ok: !1, code: "unsupported-operand", message: i.message };
  const o = i.value, s = e === "-" ? { months: -o.months, days: -o.days } : o, l = (r ?? ks)(n, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function Vc(n, e, t) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = Pi(t);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const i = e === "-" ? -r.value : r.value, o = Wc(n, i);
  return o ? { ok: !0, value: o.time, dayCarry: o.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function Uc(n, e, t, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = Pi(t);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? n + l.value : n - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const i = Gc(t);
  if (!i.ok) return i;
  if (e === "/" && i.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const o = e === "*" ? n * i.value : n / i.value;
  if (!Number.isFinite(o)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(o);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function Cs(n, e, t) {
  const r = Yc(t);
  if (r.status === "empty") return { status: "empty" };
  if (r.status === "incomplete" || r.status === "invalid") return r;
  const { operator: i, operand: o } = r;
  if (!n.supportedOperators.includes(i)) {
    const u = n.kind === "clock" ? "Clocks cannot be multiplied or divided." : n.kind === "date" ? "Dates accept only + or - calendar offsets." : "This adjustment is not supported.";
    return { status: "invalid", operator: i, code: "unsupported-operator", message: u };
  }
  const s = n.adjust(e, i, o);
  if (!s.ok)
    return { status: "invalid", operator: i, code: s.code, message: s.message };
  const a = n.format(e), l = n.format(s.value), c = Gn(i);
  return {
    status: "valid",
    operator: i,
    operandRaw: o,
    value: s.value,
    ...s.dayCarry !== void 0 ? { dayCarry: s.dayCarry } : {},
    display: {
      left: a,
      operator: i,
      right: o,
      result: l,
      text: `${a} ${c} ${o} → ${l}`
    }
  };
}
function lm(n = {}) {
  const e = n.shift ?? ks;
  return {
    kind: "date",
    supportedOperators: Fi.date,
    parse: n.parse ?? ((t) => Lc(t, { ...n.order ? { order: n.order } : {} })),
    format: n.format ?? ((t) => t),
    adjust: n.adjust ?? ((t, r, i) => Jc(t, r, i, e)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function cm(n = {}) {
  const e = n.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: Fi.clock,
    parse: n.parse ?? _c,
    format: n.format ?? ((t) => jc(t, e)),
    adjust: n.adjust ?? Vc,
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function um(n = {}) {
  const e = n.style ?? "h-m", t = { ...n.round ? { round: n.round } : {} };
  return {
    kind: "duration",
    supportedOperators: Fi.duration,
    parse: n.parse ?? Pi,
    format: n.format ?? ((r) => Hc(r, { style: e })),
    adjust: n.adjust ?? ((r, i, o) => Uc(r, i, o, t)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function dm(n, e, t, r = {}) {
  const i = String(t ?? "").trim(), o = n.parse(i);
  return o.status === "empty" ? r.emptyMeansClear ?? !0 ? {
    ok: !0,
    status: "empty",
    raw: i,
    value: null,
    targets: e.map((a) => ({ key: a.key, value: null }))
  } : { ok: !1, status: "empty", raw: i, value: null, targets: [] } : o.status === "invalid" ? {
    ok: !1,
    status: "invalid",
    raw: i,
    value: null,
    error: { code: o.code, message: o.message },
    targets: []
  } : {
    ok: !0,
    status: "valid",
    raw: i,
    value: o.value,
    targets: e.map((s) => ({ key: s.key, value: o.value }))
  };
}
function fm(n, e) {
  let t = 0;
  const r = e.map((i) => {
    const o = n.parse(String(i.raw ?? "").trim());
    return o.status === "valid" ? { key: i.key, value: o.value, blank: !1 } : o.status === "empty" ? { key: i.key, value: null, blank: !0 } : (t++, {
      key: i.key,
      value: null,
      blank: !1,
      error: { code: o.code, message: o.message }
    });
  });
  return { ok: t === 0, cells: r, errors: t };
}
function Ns(n, e) {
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
  const i = [], o = {};
  let s, a, l, c = !1, u = !1, d = !1;
  for (const f of n) {
    const p = Cs(f.adapter, f.value, t);
    if (p.status === "empty") {
      d = !0, i.push({ key: f.key, base: f.value });
      continue;
    }
    if (p.status === "incomplete") {
      c = !0, a = p.operator, i.push({ key: f.key, base: f.value });
      continue;
    }
    if (p.status === "invalid") {
      u = !0, a = p.operator;
      const g = { code: p.code, message: p.message };
      s || (s = g), i.push({ key: f.key, base: f.value, error: g });
      continue;
    }
    a = p.operator, l = p.operandRaw, o[f.key] = p.value, i.push({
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
      targets: i,
      updates: {}
    };
  if (c)
    return {
      ok: !1,
      status: "incomplete",
      ...a ? { operator: a } : {},
      ...l !== void 0 ? { operandRaw: l } : {},
      targets: i,
      updates: {}
    };
  if (d)
    return { ok: !1, status: "empty", targets: i, updates: {} };
  if (!i.every((f) => f.error === void 0 && f.value !== void 0)) {
    const f = { code: "unsupported-operand", message: "All selected targets must accept the same adjustment." };
    return {
      ok: !1,
      status: "invalid",
      error: f,
      targets: i.map((p) => ({ ...p, error: f })),
      updates: {}
    };
  }
  return {
    ok: !0,
    status: "valid",
    ...a ? { operator: a } : {},
    ...l !== void 0 ? { operandRaw: l } : {},
    targets: i,
    updates: o
  };
}
function hm(n, e, t) {
  const r = e.map((i) => ({
    key: i.key,
    value: i.value,
    adapter: n
  }));
  return Ns(r, t);
}
function pm(n, e) {
  return Ns(n, e);
}
const Xc = /* @__PURE__ */ new Set(["+", "-", "*", "/", "×", "÷"]);
function Zc(n, e, t, r = {}) {
  var u, d;
  const i = String(t ?? "").trim();
  if (!i) return { kind: "empty", status: "empty", draft: "", raw: "" };
  const o = i.startsWith("="), s = o ? i.slice(1).trimStart() : i, a = r.directOperator === !0 && !o && s.length > 0 && Xc.has(s[0]);
  if (o || a) {
    const h = e == null ? void 0 : n.format(e);
    if (!s.trim())
      return { kind: "math", status: "incomplete", draft: i, ...h ? { left: h } : {} };
    if (e == null)
      return { kind: "math", status: "invalid", draft: i, error: {
        code: "missing-base",
        message: "Enter a current value before using a calculation."
      } };
    const f = Cs(n, e, s);
    if (f.status === "empty")
      return { kind: "math", status: "incomplete", draft: i, ...h ? { left: h } : {} };
    if (f.status === "incomplete")
      return {
        kind: "math",
        status: "incomplete",
        draft: i,
        ...h ? { left: h } : {},
        operator: f.operator,
        right: `${Gn(f.operator)} `
      };
    if (f.status === "invalid")
      return {
        kind: "math",
        status: "invalid",
        draft: i,
        ...h ? { left: h } : {},
        ...f.operator ? { operator: f.operator } : {},
        ...f.operator && h ? { right: `${Gn(f.operator)} ${s.slice(1).trim()}` } : {},
        error: { code: f.code, message: f.message }
      };
    const p = r.baseIsLinked === !0, g = p ? (u = n.anchor) == null ? void 0 : u.fixedOverrideNote : void 0, v = Gn(f.operator);
    return {
      kind: "math",
      status: "valid",
      draft: i,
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
  if (l != null && l(i))
    return { kind: "live", status: "live", draft: i, raw: i };
  const c = n.parse(i);
  return c.status === "empty" ? { kind: "empty", status: "empty", draft: i, raw: "" } : c.status === "invalid" ? {
    kind: "plain",
    status: "invalid",
    draft: i,
    error: { code: c.code, message: c.message }
  } : {
    kind: "plain",
    status: "valid",
    draft: i,
    value: c.value,
    display: n.format(c.value)
  };
}
function Qc(n) {
  return n === 1 ? "+1 day" : n === -1 ? "-1 day" : `${n > 0 ? "+" : ""}${n} days`;
}
function eu(n, e, t = {}) {
  var r;
  if (n.status === "empty" || n.status === "live") return null;
  if (n.status === "invalid") {
    const i = ((r = n.error) == null ? void 0 : r.message) ?? "Enter a valid value.";
    return { status: "invalid", text: i, error: i };
  }
  if (n.status === "incomplete") {
    const i = n.left ?? t.baseLabel ?? "", o = n.right ?? "";
    return {
      status: "incomplete",
      text: `${i ? `${i} ` : ""}${o}…`,
      result: "…",
      ...i && n.operator ? { equation: { left: i, right: o, result: "" } } : {},
      detail: n.operator ? "Finish the adjustment." : "Enter an adjustment like +2h 5m."
    };
  }
  if (n.kind === "math" && n.value !== void 0 && n.operator && n.operandRaw !== void 0) {
    const i = n.left ?? t.baseLabel ?? "", o = n.right ?? `${Gn(n.operator)} ${n.operandRaw}`, s = n.display ?? e.format(n.value), a = [];
    return n.dayCarry && a.push(Qc(n.dayCarry)), n.note && a.push(n.note), {
      status: "valid",
      text: `${i ? `${i} ` : ""}${o} → ${s}`,
      result: s,
      ...i ? { equation: { left: i, right: o, result: "" } } : {},
      ...a.length ? { detail: a.join(" · ") } : {}
    };
  }
  if (n.kind === "plain" && n.status === "valid") {
    if (!t.showLiteralPreview) return null;
    const i = n.display ?? (n.value !== void 0 ? e.format(n.value) : "");
    return i ? { status: "valid", text: i, result: i } : null;
  }
  return null;
}
function tu(n, e, t) {
  var i;
  if (n.kind === "live") {
    const o = ((i = t.livePreview) == null ? void 0 : i.call(t, n.draft)) ?? null;
    return { preview: o, error: !!(o != null && o.error) };
  }
  const r = eu(n, e, {
    showLiteralPreview: t.showLiteralPreview,
    ...t.baseLabel !== void 0 ? { baseLabel: t.baseLabel } : {}
  });
  if (!r) return { preview: null, error: !1 };
  if (r.status === "invalid") {
    const o = r.error ?? r.text;
    return { preview: { result: o, error: o }, error: !0 };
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
function mm({
  value: n,
  onChange: e,
  adapter: t,
  baseValue: r,
  directOperator: i = !1,
  keepsLiveExpression: o,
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
  showPreviewWhen: M = "always",
  showLiteralPreview: D = !1,
  commitOnBlur: $ = !1,
  tabBehavior: K = "native",
  enterMovement: H = "stay",
  testId: I
}) {
  const B = z(null), q = z(!1), Q = z(!1), [F, ee] = se(!1), ae = An(), _ = Ie(
    () => Zc(t, r ?? null, n, {
      directOperator: i,
      ...o ? { keepsLiveExpression: o } : {},
      baseIsLinked: s
    }),
    [t, r, n, i, o, s]
  ), X = Ie(
    () => r == null ? void 0 : t.format(r),
    [t, r]
  ), Me = tu(_, t, {
    showLiteralPreview: D,
    ...X !== void 0 ? { baseLabel: X } : {},
    ...a ? { livePreview: a } : {}
  }), ve = _.kind === "plain" && _.status === "valid" && r !== null && r !== void 0 && Object.is(_.value, r) ? null : Me.preview, Z = Me.error, P = _.status === "invalid" || _.status === "incomplete", Y = !v && !g && (M === "always" || F || P && n.trim() !== ""), ie = !!ve && Y, ke = S ?? (b ? "bare" : "field"), V = !!(ve != null && ve.error) && ve.error === ve.result, de = P;
  dt(() => {
    if (!f || v || g) return;
    const le = B.current;
    le && (le.focus(), p ? le.select() : le.setSelectionRange(le.value.length, le.value.length));
  }, []);
  const Se = (le) => {
    if (v || g || de || q.current) return;
    q.current = !0;
    const Te = {
      draft: n,
      kind: _.kind,
      status: _.status,
      raw: _.kind === "live" ? _.raw ?? _.draft : _.status === "empty" ? "" : _.draft,
      movement: le
    };
    _.value !== void 0 && (Te.value = _.value), _.display !== void 0 && (Te.display = _.display), _.fixedOverride && (Te.fixedOverride = !0), _.dayCarry !== void 0 && (Te.dayCarry = _.dayCarry), l == null || l(Te);
  }, me = (le) => {
    var Te;
    if (!(v || g) && (u == null ? void 0 : u(le)) !== !0) {
      if (le.key === "Escape") {
        le.preventDefault(), le.stopPropagation(), q.current = !0, Q.current = !0, (Te = B.current) == null || Te.blur(), c == null || c();
        return;
      }
      if (le.key === "Enter" && !le.shiftKey) {
        if ($t(le) || (le.preventDefault(), le.stopPropagation(), de)) return;
        Se(H);
        return;
      }
      if (le.key === "Tab" && K === "move") {
        if (le.preventDefault(), le.stopPropagation(), de) return;
        Se(le.shiftKey ? "prev" : "next");
      }
    }
  }, Ae = () => {
    if (ee(!1), Q.current) {
      Q.current = !1, q.current = !1, d == null || d();
      return;
    }
    $ && !de && Se("stay"), d == null || d();
  }, xe = ie && Z ? "border-[color:var(--ui-danger-text)]" : "", E = ke === "bare" ? `w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${C ?? ""}` : ke === "inline" ? `w-full min-w-0 rounded-[var(--ui-radius-input)] border border-transparent bg-transparent px-1.5 py-0.5 text-xs leading-5 tabular-nums outline-none transition-colors hover:bg-[var(--ui-input-hover-bg)] focus:border-[color:var(--ui-input-focus-border)] focus:bg-[var(--ui-input-focus-bg)] disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${xe} ${C ?? ""}` : `${kn("md")} w-full min-w-0 tabular-nums disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${xe} ${C ?? ""}`, te = ke === "bare" ? {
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
      "data-datetime-mode": _.kind,
      "data-datetime-status": _.status,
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
      "aria-invalid": ie && Z ? !0 : void 0,
      "aria-describedby": ie && (ve != null && ve.error) ? ae : void 0,
      placeholder: y,
      className: E,
      style: te,
      onChange: (le) => {
        q.current = !1, Q.current = !1, e(le.target.value);
      },
      onFocus: () => {
        ee(!0), h == null || h();
      },
      onKeyDown: me,
      onBlur: Ae
    }
  ), ce = ie && ve && (k === "below" && ke !== "bare" ? /* @__PURE__ */ m(
    Ur,
    {
      preview: ve,
      errorId: ae,
      errorIsResult: V,
      placement: "below"
    }
  ) : /* @__PURE__ */ m(
    $r,
    {
      open: !0,
      anchorRef: B,
      preview: ve,
      errorId: ae,
      errorIsResult: V
    }
  ));
  return ke === "bare" ? /* @__PURE__ */ O(Yt, { children: [
    pe,
    ce
  ] }) : /* @__PURE__ */ O("div", { className: `flex min-w-0 flex-col gap-1 ${w ?? ""}`, children: [
    pe,
    ce
  ] });
}
function Qt(n) {
  return String(n ?? "").trim().replace(/^=/, "").trim();
}
function gm(n) {
  const e = String(n ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: Qt(e),
    raw: e
  };
}
function Cn(n, e) {
  return Number.isFinite(n) ? Math.max(0, Math.min(Math.trunc(n), e)) : e;
}
function Ms(n, e) {
  const t = String(n ?? ""), r = Cn(e, t.length), i = t.slice(0, r), o = /[A-Za-z_][A-Za-z0-9_]*$/.exec(i), s = o ? o[0] : "";
  return { start: i.length - s.length, end: r, text: s };
}
function nu(n, e, t, r) {
  const i = String(n ?? ""), o = Cn(e, i.length);
  let s, a;
  return r ? (s = Cn(r.start, i.length), a = Math.max(s, Cn(r.end, i.length))) : (s = Ms(i, o).start, a = o), { next: i.slice(0, s) + t + i.slice(a), caret: s + t.length };
}
function ru(n, e, t = {}) {
  const r = String(n ?? "");
  if (!r) return [];
  const i = t.valid !== !1, o = [];
  if (i && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: Cn(d.start, l),
      end: Cn(d.end, l)
    })).filter((d) => d.end > d.start).sort((d, h) => d.start - h.start || h.end - d.end);
    let u = 0;
    for (const d of c)
      d.start < u || (o.push({ ...d.decoration, start: d.start, end: d.end }), u = d.end);
  }
  const s = [];
  let a = 0;
  for (const l of o)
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
function Nn(n) {
  return n.category ?? n.kind;
}
function Es(n, e) {
  const t = String(e ?? "").split(/[\s,]+/).map((r) => r.trim().toLowerCase()).filter(Boolean);
  return t.length === 0 ? [...n] : n.filter((r) => {
    var o;
    const i = [
      r.key,
      r.label,
      r.kind,
      r.category ?? "",
      r.detail ?? "",
      r.example ?? "",
      r.keywords ?? "",
      r.insert ?? "",
      r.summary ?? "",
      ((o = r.result) == null ? void 0 : o.text) ?? ""
    ].join(`
`).toLowerCase();
    return t.every((s) => i.includes(s));
  });
}
function iu(n, e = {}) {
  if (n.disabled) return "none";
  const t = n.action ?? "insert";
  return t === "none" ? "none" : e.showInsert !== !1 ? t === "copy" ? "none" : t === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function xi(n, e = {}) {
  const t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = Nn(i), s = t.get(o);
    s ? s.push(i) : t.set(o, [i]);
  }
  const r = [];
  for (const i of e.order ?? [])
    t.has(i) && r.push(i);
  for (const i of t.keys())
    r.includes(i) || r.push(i);
  return r.map((i) => {
    var o;
    return {
      key: i,
      label: ((o = e.labels) == null ? void 0 : o[i]) ?? i,
      entries: t.get(i) ?? []
    };
  });
}
function ym(n, e = {}) {
  return (t) => {
    if (e.enabled && !e.enabled(t)) return null;
    const r = (e.query ? e.query(t) : t.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const i = r ? Es(n, r) : [...n];
    if (i.length === 0) return null;
    const o = xi(i, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(n.map(Nn)).size > 1 && o.length > 0, c = o.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: i.map((d) => ({
        id: d.key,
        label: d.label,
        ...d.detail ? { detail: d.detail } : {},
        ...l ? { group: Nn(d) } : {},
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
function ou(n) {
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
function Li(n) {
  return n === "forward" || n === "backward" ? n : "none";
}
function Hn(n, e) {
  const t = Math.max(0, Math.min(Math.trunc(n.start) || 0, e)), r = Math.max(t, Math.min(Math.trunc(n.end) || 0, e));
  return { start: t, end: r };
}
function su({
  initial: n,
  value: e,
  readOnly: t,
  onCommit: r,
  onDraftChange: i,
  onSelectionChange: o,
  cancelRef: s,
  clearDismissedDraft: a,
  preserveEntryPrefix: l = !1
}) {
  const [c, u] = se(n), [d, h] = se(n.length), f = z(null), p = z(c);
  p.current = c;
  const g = z(d);
  g.current = d;
  const v = z({ start: n.length, end: n.length }), x = z("none"), y = z(n.length), b = z(null), S = z(0), w = z(null), C = oe((I, B) => {
    v.current = I, g.current = I.start, h(I.start), o == null || o({ start: I.start, end: I.end, draft: B });
  }, [o]), R = () => {
    const I = f.current;
    if (!I) return;
    const B = Fr(I);
    x.current = Li(I.selectionDirection), v.current = B, g.current = B.start, h(B.start), o == null || o({ ...B, draft: p.current });
  }, k = oe(() => {
    S.current += 1;
  }, []), M = oe((I) => {
    w.current !== null && (cancelAnimationFrame(w.current), w.current = null);
    const B = S.current;
    w.current = requestAnimationFrame(() => {
      w.current = null, S.current === B && I();
    });
  }, []), D = oe((I, B, q = "none") => {
    const Q = p.current.length, F = Hn({ start: I, end: B ?? I }, Q);
    y.current = F.end;
    const ee = () => {
      const ae = f.current;
      if (!ae) return;
      const _ = Hn(F, ae.value.length);
      ae.focus(), q === "none" ? ae.setSelectionRange(_.start, _.end) : ae.setSelectionRange(_.start, _.end, q), x.current = q, C(_, p.current);
    };
    ee(), M(ee);
  }, [C, M]), $ = oe((I, B, q = "none") => {
    if (t) return p.current;
    const Q = f.current, F = Q ? Fr(Q) : { start: g.current, end: g.current }, ae = Hn(B ?? F, I.length);
    return p.current = I, v.current = ae, x.current = q, g.current = ae.start, y.current = ae.end, u(I), h(ae.start), a(), b.current = null, i == null || i(I), o == null || o({ start: ae.start, end: ae.end, draft: I }), M(() => {
      const _ = f.current;
      if (!_) return;
      _.focus();
      const X = Hn(ae, _.value.length);
      q === "none" ? _.setSelectionRange(X.start, X.end) : _.setSelectionRange(X.start, X.end, q), C(X, p.current);
    }), I;
  }, [a, C, i, o, t, M]), K = oe(() => {
    const I = l ? String(e ?? "").trim() : Qt(e);
    p.current = I, g.current = I.length, v.current = { start: I.length, end: I.length }, x.current = "none", u(I), h(I.length), a(), b.current = null, i == null || i(I), o == null || o({ start: I.length, end: I.length, draft: I }), M(() => {
      const B = f.current;
      !B || B.ownerDocument.activeElement !== B || B.setSelectionRange(I.length, I.length);
    });
  }, [a, i, o, l, M, e]), H = oe((I = "stay") => {
    if (s.current) return;
    const B = l ? p.current.trim() : Qt(p.current), q = B !== e;
    b.current = p.current, q && (p.current = B, u(B), i == null || i(B)), r(B, { changed: q, movement: I });
  }, [s, r, i, l, e]);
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
    resetDraft: K,
    commitDraft: H
  };
}
function au({
  segments: n,
  boxRef: e,
  innerRef: t,
  boxClassName: r,
  boxStyle: i,
  innerStyle: o
}) {
  return /* @__PURE__ */ m(
    "div",
    {
      ref: e,
      "aria-hidden": "true",
      "data-formula-decorations": !0,
      className: r,
      style: i,
      children: /* @__PURE__ */ m("div", { ref: t, style: o, children: n.map((s) => s.kind === "reference" && s.decoration ? /* @__PURE__ */ m(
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
function lu({
  anchorRef: n,
  fieldBoxRef: e,
  leading: t,
  useTextarea: r,
  bare: i,
  fieldChrome: o,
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
  return /* @__PURE__ */ O("div", { ref: n, className: "relative inline-flex w-full items-center gap-1", children: [
    t,
    /* @__PURE__ */ O("div", { ref: e, className: `relative min-w-0 ${t ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ m(
        au,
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
          "data-formula-inline": i ? "" : void 0,
          className: `${o} relative z-[1] block w-full resize-none overflow-hidden ${s}`,
          style: a
        }
      ) : /* @__PURE__ */ m(
        "input",
        {
          ...g,
          ref: u,
          type: "text",
          "data-formula-inline": i ? "" : void 0,
          className: `${o} relative z-[1] w-full ${s}`,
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
          children: /* @__PURE__ */ m(pl, { size: d.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function cu({
  wrap: n,
  maxLines: e,
  draft: t,
  inputRef: r,
  fieldBoxRef: i,
  focusedRef: o,
  selectionRef: s,
  selectionDirRef: a,
  inputClassName: l,
  bare: c,
  hasBrowserButton: u,
  syncMirrorScroll: d
}) {
  const [h, f] = se(!1), [p, g] = se(0), v = z(!1), x = z(null), y = n && h;
  return dt(() => {
    if (!n) return;
    const b = i.current;
    if (!b || typeof ResizeObserver > "u") return;
    let S = b.getBoundingClientRect().width;
    const w = new ResizeObserver((C) => {
      var k;
      const R = ((k = C[0]) == null ? void 0 : k.contentRect.width) ?? b.getBoundingClientRect().width;
      Math.abs(R - S) <= 0.5 || (S = R, g((M) => M + 1));
    });
    return w.observe(b), () => w.disconnect();
  }, [n, i]), dt(() => {
    if (!n) return;
    const b = r.current;
    if (!b) return;
    const S = () => {
      s.current = Fr(b), a.current = Li(b.selectionDirection);
    };
    if (b instanceof HTMLTextAreaElement) {
      const w = getComputedStyle(b), C = parseFloat(w.lineHeight) || 16, R = (parseFloat(w.paddingTop) || 0) + (parseFloat(w.paddingBottom) || 0), k = b.style.height, M = b.style.overflowY;
      b.style.height = "auto";
      const D = b.scrollHeight;
      b.style.height = k, b.style.overflowY = M, D <= C + R + 1 && (S(), v.current = !0, f(!1));
    } else b.scrollWidth > b.clientWidth + 1 && (S(), v.current = !0, f(!0));
  }, [n, t, y, p, e, l, c, u, r, s, a]), dt(() => {
    if (!n) return;
    const b = r.current;
    if (!(b instanceof HTMLTextAreaElement)) return;
    b.style.height = "auto";
    const S = getComputedStyle(b), w = parseFloat(S.lineHeight) || 16, C = (parseFloat(S.paddingTop) || 0) + (parseFloat(S.paddingBottom) || 0), R = w * Math.max(1, e) + C, k = b.scrollHeight, M = Math.min(R, Math.max(w + C, k));
    b.style.height = `${M}px`, b.style.overflowY = k > R ? "auto" : "hidden", d();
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
    if (v.current = !1, !C || !b || !o.current) return;
    const R = Hn(s.current, b.value.length);
    b.focus();
    const k = a.current;
    k === "none" ? b.setSelectionRange(R.start, R.end) : b.setSelectionRange(R.start, R.end, k);
  }, [n, y, t, r, o, s, a]), {
    useTextarea: y,
    isSwapping: () => v.current
  };
}
function uu({
  menuKey: n,
  menuRef: e,
  anchorRef: t,
  suggestionResult: r,
  searchItems: i,
  searchGroups: o,
  panelWidth: s,
  menuMaxHeight: a,
  renderSuggestion: l,
  onSelectSuggestion: c,
  onDismiss: u
}) {
  const d = r.query ?? "", h = Gr(Ct());
  return /* @__PURE__ */ m(
    qa,
    {
      ref: e,
      mode: "inline",
      theme: h,
      hideTrigger: !0,
      morph: !1,
      open: !0,
      anchorRef: t,
      placeholder: "Formula suggestions",
      items: i,
      groups: o,
      browseAll: r.browseAll ?? o.length === 0,
      browseExpanded: r.browseExpanded ?? (o.length > 0 && !r.query),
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
function vm({
  ref: n,
  value: e,
  onCommit: t,
  onDraftChange: r,
  onCancel: i,
  onEntryTrigger: o,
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
  preserveEntryPrefix: M = !1,
  ariaLabel: D,
  placeholder: $,
  autoFocus: K = !1,
  className: H = "",
  inputClassName: I = "",
  panelWidth: B = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: q = 280,
  onKeyDown: Q,
  onSelectionChange: F,
  onEditingDraftChange: ee,
  testId: ae
}) {
  const _ = M ? String(e ?? "").trim() : Qt(e), [X, Me] = se(!1), [qe, ve] = se(!1), [Z, P] = se(null), [, Y] = se(0), ie = oe(() => P(null), []), ke = z(null), V = z(null), de = z(null), Se = z(null), me = z(null), Ae = z(!1), xe = z(a === !0), E = z(!1), te = z(a === !0), pe = z("stay"), ce = z(!1);
  ce.current = X;
  const le = z(!1), Te = z(null), Re = z(ee);
  Re.current = ee;
  const $e = An(), Ve = Di(), {
    draft: Ne,
    setDraft: et,
    caret: lt,
    setCaret: Ue,
    draftRef: T,
    caretRef: j,
    selectionRef: ge,
    selectionDirRef: fe,
    savedBrowserCaretRef: gt,
    lastCommittedDraftRef: Mt,
    inputRef: Ke,
    emitSelection: lr,
    syncCaret: Ft,
    focusAt: fn,
    noteFocusChange: Pn,
    applyDraft: Jt,
    resetDraft: Vt,
    commitDraft: Rt
  } = su({
    initial: _,
    value: e,
    readOnly: k,
    onCommit: t,
    onDraftChange: r,
    onSelectionChange: F,
    cancelRef: Ae,
    clearDismissedDraft: ie,
    preserveEntryPrefix: M
  }), ni = oe((A) => {
    Ke.current = A;
  }, [Ke]);
  ue(() => {
    if (!X && !a) {
      const A = M ? String(e ?? "").trim() : Qt(e);
      et(A), Ue(A.length), ge.current = { start: A.length, end: A.length }, fe.current = "none";
    }
  }, [e, X, M]), ue(() => {
    if (k) {
      Me(!1), ce.current = !1;
      const A = M ? String(e ?? "").trim() : Qt(e);
      et(A), Ue(A.length), ge.current = { start: A.length, end: A.length }, fe.current = "none";
    }
  }, [k, M]), ue(() => {
    if (K && !k) {
      const A = Ke.current;
      if (!A) return;
      A.focus(), A.setSelectionRange(Ne.length, Ne.length);
    }
  }, []), ue(() => {
    const A = a === !0;
    xe.current = A, te.current && !A && (P(null), Me(!0), Y((ne) => ne + 1)), te.current && !A && E.current && (E.current = !1, requestAnimationFrame(() => {
      const ne = Ke.current;
      if (!ne || !ne.isConnected) return;
      ne.focus();
      const re = Math.min(gt.current, ne.value.length);
      ne.setSelectionRange(re, re), ge.current = { start: re, end: re }, fe.current = "none", j.current = re, Ue(re), F == null || F({ start: re, end: re, draft: T.current });
    })), te.current = A;
  }, [a]), ue(() => {
    var ne;
    const A = !k && X ? Ne : null;
    Te.current !== A && (Te.current = A, (ne = Re.current) == null || ne.call(Re, A));
  }, [Ne, X, k]), ue(() => () => {
    var A;
    Te.current !== null && (Te.current = null, (A = Re.current) == null || A.call(Re, null));
  }, []);
  const Ln = oe(() => {
    k || !s || (gt.current = j.current, xe.current = !0, E.current = !0, s());
  }, [s, k]), Pt = oe((A, ne) => {
    if (k) return T.current;
    const re = T.current, Pe = Ke.current, ct = Pe && Pe.ownerDocument.activeElement === Pe ? Pe.selectionStart ?? j.current : j.current, Ce = nu(re, ct, A, ne ?? null);
    return T.current = Ce.next, j.current = Ce.caret, ge.current = { start: Ce.caret, end: Ce.caret }, fe.current = "none", gt.current = Ce.caret, et(Ce.next), Ue(Ce.caret), P(null), Mt.current = null, r == null || r(Ce.next), F == null || F({ start: Ce.caret, end: Ce.caret, draft: Ce.next }), requestAnimationFrame(() => {
      const Ge = Ke.current;
      if (!Ge) return;
      Ge.focus();
      const je = Math.min(Ce.caret, Ge.value.length);
      Ge.setSelectionRange(je, je), lr({ start: je, end: je }, Ce.next);
    }), Ce.next;
  }, [lr, r, F, k]);
  rs(n, () => ({
    insert(A, ne) {
      Pt(A, ne ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const A = Ke.current;
        if (!A || !A.isConnected) return;
        A.focus();
        const ne = Math.min(j.current, A.value.length);
        A.setSelectionRange(ne, ne);
      });
    },
    getDraft: () => T.current,
    getCaret: () => j.current,
    getSelection: () => ({ ...ge.current }),
    setDraft(A, ne, re) {
      Jt(A, ne, re ?? "none");
    },
    focusAt(A, ne, re) {
      fn(A, ne, re ?? "none");
    },
    dismissSuggestions() {
      P(T.current);
    },
    moveHighlight(A) {
      var ne;
      (ne = me.current) == null || ne.moveHighlight(A);
    },
    activateHighlighted() {
      var A;
      return ((A = me.current) == null ? void 0 : A.activateHighlighted()) ?? !1;
    }
  }), [Jt, Pt, fn]);
  const cr = (A) => {
    if (k) return;
    const ne = Pt(A.insert, A.replaceRange ?? null);
    c == null || c(A, ne);
  }, hn = Ms(Ne, lt), _e = !k && X && !a && !xe.current && !qe && Z !== Ne && l ? l({ draft: Ne, caret: lt, fragment: hn, empty: Ne.length === 0 }) : null, pn = Ie(
    () => ((_e == null ? void 0 : _e.items) ?? []).map(ou),
    [_e]
  ), ur = Ie(
    () => ((_e == null ? void 0 : _e.groups) ?? []).map((A) => ({
      key: A.key,
      label: A.label,
      ...A.count !== void 0 ? { count: A.count } : {}
    })),
    [_e]
  ), Lt = !!_e && pn.length > 0, dr = (_e == null ? void 0 : _e.query) ?? "", Bn = `${(_e == null ? void 0 : _e.key) ?? ""}:${dr}:${pn.map((A) => A.id).join("|")}`, tt = !k && (X || a) && d ? d(Ne) : null, Ot = tt == null ? void 0 : tt.error, fr = Ie(() => !h || k || Ot || !Ne ? [] : g && !X && !a ? [] : ru(Ne, h(Ne), { valid: !0 }), [a, g, h, Ne, X, Ot, k]), mn = fr.some((A) => A.kind === "reference"), hr = !!(tt != null && tt.error) && tt.error === tt.result, gn = !!tt && (f || !!tt.error), yn = p === "popover" && gn && !Lt && !a, ri = !!Ot && (p === "below" ? gn : yn), Bt = oe(() => {
    const A = Ke.current, ne = Se.current, re = de.current;
    if (!A || !ne || !re) return;
    const Pe = A.scrollLeft || 0, ct = A.scrollTop || 0;
    if (ne.style.transform = `translate(${-Pe}px, ${-ct}px)`, A instanceof HTMLTextAreaElement) {
      const Ce = getComputedStyle(re), Ge = (parseFloat(Ce.paddingLeft) || 0) + (parseFloat(Ce.paddingRight) || 0), je = Math.max(0, A.clientWidth - Ge);
      je > 0 && (ne.style.width = `${je}px`);
    }
  }, []), pr = cu({
    wrap: b,
    maxLines: S,
    draft: Ne,
    inputRef: Ke,
    fieldBoxRef: V,
    focusedRef: ce,
    selectionRef: ge,
    selectionDirRef: fe,
    inputClassName: I,
    bare: w,
    hasBrowserButton: !!s,
    syncMirrorScroll: Bt
  }), N = pr.useTextarea;
  dt(() => {
    if (!mn) return;
    Bt();
    const A = requestAnimationFrame(Bt);
    return () => cancelAnimationFrame(A);
  }, [mn, Ne, N, b, X, Bt]);
  const W = (A) => {
    if (k) return;
    const ne = A.target, re = b ? ne.value.replace(/[\r\n]+/g, " ") : ne.value, Pe = Math.min(ne.selectionStart ?? re.length, re.length), ct = Math.min(ne.selectionEnd ?? Pe, re.length);
    let Ce = Pe;
    if (P(null), Mt.current = null, !M && re.startsWith("=")) {
      const je = re.slice(1), ut = Math.max(0, Math.min(je.length, Ce - 1));
      T.current = je, j.current = ut, ge.current = { start: ut, end: ut }, fe.current = "none", et(je), Ue(ut), r == null || r(je), F == null || F({ start: ut, end: ut, draft: je }), o == null || o(), requestAnimationFrame(() => {
        const ii = Ke.current;
        if (!ii) return;
        const Xi = Math.min(ut, ii.value.length);
        ii.setSelectionRange(Xi, Xi);
      });
      return;
    }
    Ce = Math.max(0, Math.min(re.length, Ce));
    const Ge = Math.max(Ce, Math.min(re.length, ct));
    T.current = re, j.current = Ce, ge.current = { start: Ce, end: Ge }, fe.current = Li(ne.selectionDirection), et(re), Ue(Ce), r == null || r(re), F == null || F({ start: Ce, end: Ge, draft: re });
  }, J = (A) => {
    var ne, re, Pe;
    if (k) {
      A.key === "Escape" && y && A.stopPropagation();
      return;
    }
    if (!($t(A.nativeEvent) || qe || le.current)) {
      if (Q) {
        const ct = Fr(A.currentTarget), Ce = {
          draft: T.current,
          selection: ct,
          suggestionsOpen: Lt,
          setDraft: (Ge, je, ut) => {
            Jt(Ge, je, ut ?? "none");
          },
          focusAt: (Ge, je, ut) => {
            fn(Ge, je, ut ?? "none");
          },
          dismissSuggestions: () => {
            P(T.current);
          }
        };
        if (Q(A, Ce) === !0) return;
      }
      if (A.key === "F1" && s) {
        A.preventDefault(), A.stopPropagation(), Ln();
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
          A.preventDefault(), A.stopPropagation(), P(Ne);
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
      A.key === "Escape" && (A.preventDefault(), y && A.stopPropagation(), Ae.current = !0, Mt.current = null, Vt(), i == null || i(), (Pe = Ke.current) == null || Pe.blur());
    }
  }, he = () => {
    if (pr.isSwapping() || (Pn(), xe.current || a === !0)) return;
    if (ce.current = !1, Me(!1), P(null), k) {
      Vt();
      return;
    }
    if (Ae.current) {
      Ae.current = !1;
      const Pe = M ? String(e ?? "").trim() : Qt(e);
      T.current = Pe, j.current = Pe.length, ge.current = { start: Pe.length, end: Pe.length }, fe.current = "none", et(Pe), Ue(Pe.length);
      return;
    }
    if (Mt.current === T.current) return;
    const ne = pe.current;
    pe.current = "stay";
    const re = d ? d(T.current) : null;
    re != null && re.error && v || Rt(ne);
  }, ye = w ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : kn("md"), Ee = s ? { paddingRight: `${Ve.box + 8}px` } : {}, ze = mn ? {
    color: "transparent",
    caretColor: (R == null ? void 0 : R.caretColor) ?? (R == null ? void 0 : R.color) ?? "var(--ui-input-text)"
  } : {}, Fe = {
    ...R,
    ...Ee,
    ...ze,
    ...N ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, Ye = {
    ...R,
    ...Ee,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, Kt = N ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, ht = mn ? {
    segments: fr,
    boxRef: de,
    innerRef: Se,
    boxClassName: `${ye} ${I} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${N ? "whitespace-pre-wrap" : ""}`,
    boxStyle: Ye,
    innerStyle: Kt
  } : null;
  return /* @__PURE__ */ O(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...ae ? { "data-testid": ae } : {},
      className: `relative inline-flex flex-col gap-1 ${H}`,
      onMouseDown: (A) => {
        A.target !== Ke.current && A.preventDefault();
      },
      children: [
        /* @__PURE__ */ m(
          lu,
          {
            anchorRef: ke,
            fieldBoxRef: V,
            leading: C,
            useTextarea: N,
            bare: w,
            fieldChrome: ye,
            inputClassName: I,
            fieldInlineStyle: Fe,
            mirror: ht,
            input: {
              value: Ne,
              readOnly: k,
              ariaLabel: D,
              placeholder: $,
              suggestionsOpen: Lt,
              previewError: Ot,
              previewDescribesError: ri,
              errorId: $e,
              onChange: W,
              onKeyDown: J,
              onKeyUp: Ft,
              onClick: Ft,
              onSelect: Ft,
              onScroll: Bt,
              onCompositionStart: () => {
                le.current = !0, ve(!0), P(null);
              },
              onCompositionEnd: () => {
                le.current = !1, ve(!1), Ft();
              },
              onFocus: () => {
                Pn(), !k && (ce.current = !0, Me(!0), P(null), Mt.current = null, Ae.current = !1, a !== !0 && (xe.current = !1), Ft());
              },
              onBlur: he
            },
            setInputNode: ni,
            icon: Ve,
            showBookButton: !!s,
            readOnly: k,
            onBookClick: Ln
          }
        ),
        p === "below" && gn && tt && /* @__PURE__ */ m(
          Ur,
          {
            preview: tt,
            errorId: $e,
            errorIsResult: hr,
            placement: "below"
          }
        ),
        /* @__PURE__ */ m(
          $r,
          {
            open: yn,
            anchorRef: ke,
            preview: tt,
            errorId: $e,
            errorIsResult: hr
          }
        ),
        Lt && _e && /* @__PURE__ */ m(
          uu,
          {
            menuKey: Bn,
            menuRef: me,
            anchorRef: ke,
            suggestionResult: _e,
            searchItems: pn,
            searchGroups: ur,
            panelWidth: B,
            menuMaxHeight: q,
            renderSuggestion: u,
            onSelectSuggestion: cr,
            onDismiss: () => P(Ne)
          }
        )
      ]
    }
  );
}
const be = 8, Ts = "[data-modal-stack]", Rr = 0.94;
function uo({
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
      className: "ui-focus-fill cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] focus-visible:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ m(ss, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function vn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function _t(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function du(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${Rr})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${tn}ms ${zr}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, tn + 60));
    });
  });
}
function fo(n, e, t) {
  const r = ++n.current, i = e.getBoundingClientRect(), o = 1 - Rr, s = { left: i.left + i.width * o / 2, top: i.top + i.height * o / 2, width: i.width * Rr, height: i.height * Rr };
  e.style.transition = `transform ${tn}ms ${zr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Za(i, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, tn + 60);
}
function ai(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Qo(t) && t !== n && t.matches(Ts) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function xr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Qo(t) && t !== n && t.matches(Ts) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Pr({
  open: n,
  onClose: e,
  title: t,
  icon: r,
  width: i,
  footer: o,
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
  const v = Ct(), x = Ya(
    { mode: f, accent: g, surface: p, context: "surface" },
    v
  ), y = x.mode, b = x.surface, S = x.accent, w = z(null), C = z(null), R = z(null), k = Nt(), M = U(20, 24, k), D = U(10, 12, k), $ = U(12, 14, k), K = U(14, 16, k), H = U(20, 24, k), I = U(20, 24, k), B = U(20, 24, k), q = U(14, 16, k), Q = U(16, 20, k), F = U(36, 44, k), ee = -(F - Math.round($ * 1.42)) / 2, ae = -(F - Math.round(K * 1.42)) / 2, _ = -(F - q) / 2, X = -(F - Q) / 2, Me = U(10, 12, k), qe = U(12, 14, k), ve = U(8, 10, k), Z = U(4, 6, k), P = { padding: `${D}px ${M}px` }, Y = { fontSize: $ }, ie = { padding: `${I}px ${H}px 16px ${H}px` }, ke = { fontSize: K }, V = { padding: `0 ${H}px 16px` }, de = { padding: `${B}px ${H}px` }, Se = { fontSize: Me, padding: `${Z}px ${ve}px` }, [me, Ae] = se(!1), xe = z(null), E = oe((N) => {
    w.current = N, N && (xe.current = N), Ae(N !== null);
  }, []), te = Oi(), pe = Zo(), ce = z(pe);
  ce.current = pe;
  const le = z(null), Te = z(!1), [Re, $e] = se(null), Ve = z(null), Ne = z(!1), et = z(!1), lt = z(0), Ue = z({ w: 0, h: 0 }), T = z(!1), [j, ge] = se(!1), [fe, gt] = se(!1), Mt = z(0), Ke = z(!1), [lr, Ft] = se(!1), fn = z(l);
  fn.current = l;
  const Pn = z(!1), Jt = z(!1), Vt = () => {
    Jt.current = !0, ge(!0);
  }, Rt = () => {
    Jt.current = !1, ge(!1);
  };
  ue(() => {
    n || ($e(null), T.current = !1, Ne.current = !1, gt(!1));
  }, [n]), dt(() => {
    if (n && !Te.current) {
      const N = ce.current ?? (typeof window < "u" ? window : null), W = (N == null ? void 0 : N.document) ?? (typeof document < "u" ? document : null);
      W && (xe.current = null, le.current = Ga(W, w.current));
    }
    Te.current = n;
  }, [n]);
  const ni = oe((N) => {
    N.preventDefault();
    const W = le.current;
    if (!W) return;
    const J = xe.current;
    J && (J.isConnected || (le.current = null, Ja(W, J)));
  }, []);
  dt(() => {
    if (!n || T.current || !me || !w.current) return;
    T.current = !0;
    const N = w.current.getBoundingClientRect(), W = ce.current ?? null, J = (W == null ? void 0 : W.innerWidth) ?? 0, he = _t(W);
    $e({
      left: Math.max(be, Math.min((J - N.width) / 2, J - N.width - be)),
      top: Math.max(he.top + be, Math.min(he.top + (he.height - N.height) / 2, he.bottom - N.height - be))
    });
  }, [n, me]), dt(() => {
    if (!n || !me || !l || vn() || !w.current) return;
    const N = w.current, W = ai(N), J = W[W.length - 1];
    Vt(), J ? Zi(Mt, N, J.getBoundingClientRect(), Rt) : du(Mt, N, Rt);
  }, [n, me]);
  const Ln = oe(() => {
    if (!d || Ke.current) return;
    const N = w.current, W = !!N && ai(N).length > 0;
    if (!N || !l || vn() || W) {
      e();
      return;
    }
    Ke.current = !0, Ft(!0), Pn.current = !0, Vt(), fo(Mt, N, () => {
      Ke.current = !1, Ft(!1), Rt(), e();
    });
  }, [l, e, d]), Pt = oe(() => {
    const N = w.current;
    if (!N || Pn.current || !fn.current || vn() || ai(N).length > 0) return;
    const W = N.ownerDocument, J = N.cloneNode(!0);
    J.removeAttribute("data-modal-stack"), J.removeAttribute("data-state"), J.removeAttribute("role"), J.removeAttribute("data-aria-hidden"), J.removeAttribute("tabindex"), J.setAttribute("aria-hidden", "true"), J.style.pointerEvents = "none", W.body.appendChild(J), fo({ current: 0 }, J, () => {
      J.isConnected && J.remove();
    });
  }, []);
  dt(() => () => Pt(), [Pt]);
  const cr = z(n);
  dt(() => {
    const N = cr.current;
    cr.current = n, N && !n && Pt();
  }, [n, me, Pt]), ue(() => {
    if (!n || !me || !l || !w.current) return;
    const N = w.current, W = N.parentNode;
    if (!W) return;
    let J = 0, he = null, ye = !1;
    const Ee = () => {
      J = 0;
      const Fe = xr(N);
      if (Fe.length > 0)
        N.style.opacity = "", N.style.pointerEvents = "", he = Fe[Fe.length - 1].getBoundingClientRect(), ye = !0, J = requestAnimationFrame(Ee);
      else if (ye) {
        ye = !1, he && !vn() && (Vt(), Zi(Mt, N, he, Rt)), he = null;
        const Ye = ce.current ?? null;
        Ye == null || Ye.setTimeout(() => {
          !N || !N.isConnected || getComputedStyle(N).opacity !== "1" && (N.style.opacity = "1", N.style.pointerEvents = "");
        }, 240);
      }
    }, ze = new MutationObserver(() => {
      !J && xr(N).length > 0 && (J = requestAnimationFrame(Ee));
    });
    return ze.observe(W, { childList: !0 }), () => {
      ze.disconnect(), J && cancelAnimationFrame(J);
    };
  }, [n, me]), ue(() => {
    if (!me || !l || vn() || !w.current) return;
    const N = w.current;
    let W = Math.round(N.getBoundingClientRect().height), J = !1;
    const he = new ResizeObserver(() => {
      if (!N.isConnected) return;
      const ye = Math.round(N.getBoundingClientRect().height);
      if (!J) {
        J = !0, W = ye;
        return;
      }
      if (Math.abs(ye - W) < 1) return;
      if (Ve.current || Ke.current || xr(N).length > 0) {
        W = ye;
        return;
      }
      if (Jt.current) return;
      const Ee = W;
      W = ye, Vt();
      const ze = N.getBoundingClientRect(), Fe = _t(ce.current ?? null), Ye = !Ne.current && !et.current, Kt = Ye ? Fe.top + (Fe.height - Ee) / 2 : ze.top, ht = Ye ? Fe.top + (Fe.height - ye) / 2 : ze.top;
      N.style.transition = "none", N.style.height = `${Ee}px`, Ye && (N.style.top = `${Kt}px`), C.current && (C.current.style.overflow = "hidden"), N.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          N.style.height === `${Ee}px` && (N.style.transition = `height ${tn}ms ${zr}${Ye ? `, top ${tn}ms ${zr}` : ""}`, N.style.height = `${ye}px`, Ye && (N.style.top = `${ht}px`), window.setTimeout(() => {
            N.style.height === `${ye}px` && (N.style.transition = "", N.style.height = "", C.current && (C.current.style.overflow = ""), Ye && $e({ left: ze.left, top: ht }), Rt());
          }, tn + 60));
        });
      });
    });
    return he.observe(N), () => he.disconnect();
  }, [me]), ue(() => {
    if (!me || !w.current || l && !vn()) return;
    const N = w.current, W = new ResizeObserver(() => {
      if (!N.isConnected || Ve.current || Ke.current || et.current || xr(N).length > 0) return;
      const J = ce.current ?? null, he = _t(J), ye = (J == null ? void 0 : J.innerWidth) ?? 0, Ee = N.getBoundingClientRect(), ze = Math.max(he.top + be, Math.min(Ee.top, he.bottom - Ee.height - be)), Fe = Math.max(be, Math.min(Ee.left, ye - Ee.width - be));
      (Math.abs(ze - Ee.top) > 0.5 || Math.abs(Fe - Ee.left) > 0.5) && $e({ left: Fe, top: ze });
    });
    return W.observe(N), () => W.disconnect();
  }, [me, l]);
  const hn = oe(() => {
    const N = w.current;
    if (!N) return null;
    const W = N.getBoundingClientRect();
    return { left: W.left, top: W.top, width: W.width, height: W.height };
  }, []), It = oe((N, W) => {
    const J = ce.current ?? null, he = (J == null ? void 0 : J.innerWidth) ?? 0, ye = _t(J), Ee = hn(), ze = Ee ? Ee.width : Math.min(he - be * 2, 576), Fe = Ee ? Ee.height : Math.min(ye.height - be * 2, 400);
    return {
      left: Math.max(be, Math.min(N, he - ze - be)),
      top: Math.max(ye.top + be, Math.min(W, ye.bottom - Fe - be))
    };
  }, [hn]);
  ue(() => {
    if (!n) return;
    const N = ce.current ?? null, W = (N == null ? void 0 : N.visualViewport) ?? null;
    if (!N || !W) return;
    const J = 120;
    et.current = !1, Ue.current = { w: N.innerWidth, h: N.innerHeight };
    let he = 0;
    const ye = () => {
      if (Ke.current || Ve.current) return;
      const ze = (N == null ? void 0 : N.innerHeight) ?? 0, Fe = (N == null ? void 0 : N.innerWidth) ?? 0, Kt = _t(N).height < ze - J, ht = ze < Ue.current.h - J && Fe === Ue.current.w;
      Kt || ht ? (et.current = !0, lt.current && (clearTimeout(lt.current), lt.current = 0)) : lt.current || (lt.current = (N == null ? void 0 : N.setTimeout(() => {
        et.current = !1, lt.current = 0, gt(!1);
      }, 600)) ?? 0), gt(et.current), !he && (he = requestAnimationFrame(() => {
        var ut;
        he = 0;
        const A = w.current;
        if (!A) return;
        const ne = _t(ce.current ?? null), re = A.getBoundingClientRect(), Pe = ((ut = ce.current) == null ? void 0 : ut.innerWidth) ?? 0, ct = (N == null ? void 0 : N.innerHeight) ?? 0, Ce = ne.height < ct - J || ct < Ue.current.h - J && (N == null ? void 0 : N.innerWidth) === Ue.current.w;
        Ue.current = { w: (N == null ? void 0 : N.innerWidth) ?? 0, h: ct };
        const Ge = re.top >= ne.top + be && re.bottom <= ne.bottom - be, je = () => {
          $e({
            left: Math.max(be, Math.min((Pe - re.width) / 2, Pe - re.width - be)),
            top: Math.max(ne.top + be, Math.min(ne.top + (ne.height - re.height) / 2, ne.bottom - re.height - be))
          });
        };
        if (Ce && !Qe) {
          if (Ne.current) {
            Ge || $e(It(re.left, re.top));
            return;
          }
          if (Ge) return;
          je();
          return;
        }
        if (!et.current) {
          if (Ne.current) {
            Ge || $e(It(re.left, re.top));
            return;
          }
          Ge || je();
        }
      }));
    };
    W.addEventListener("resize", ye), W.addEventListener("scroll", ye);
    const Ee = () => {
      Ke.current || Ve.current || he || (he = requestAnimationFrame(() => {
        he = 0;
        const ze = w.current;
        if (!ze) return;
        const Fe = ce.current ?? null, Ye = _t(Fe), Kt = (Fe == null ? void 0 : Fe.innerWidth) ?? 0, ht = ze.getBoundingClientRect();
        if (Ne.current) {
          $e(It(ht.left, ht.top));
          return;
        }
        $e({
          left: Math.max(be, Math.min((Kt - ht.width) / 2, Kt - ht.width - be)),
          top: Math.max(Ye.top + be, Math.min(Ye.top + (Ye.height - ht.height) / 2, Ye.bottom - ht.height - be))
        });
      }));
    };
    return N.addEventListener("orientationchange", Ee), () => {
      W.removeEventListener("resize", ye), W.removeEventListener("scroll", ye), N.removeEventListener("orientationchange", Ee), he && cancelAnimationFrame(he), lt.current && clearTimeout(lt.current);
    };
  }, [n, It]);
  const _e = oe((N) => {
    if (N.target.closest("button")) return;
    Ne.current = !0;
    const W = hn();
    W && ($e(It(W.left, W.top)), Ve.current = { startX: N.clientX, startY: N.clientY, posX: W.left, posY: W.top }, N.target.setPointerCapture(N.pointerId));
  }, [hn, It]), pn = oe((N) => {
    const W = Ve.current;
    W && (N.preventDefault(), $e(It(W.posX + N.clientX - W.startX, W.posY + N.clientY - W.startY)));
  }, [It]), ur = oe(() => {
    Ve.current = null;
  }, []), Lt = Ve.current !== null, dr = oe(() => {
    Ne.current = !1;
    const N = ce.current ?? null, W = _t(N), J = (N == null ? void 0 : N.innerWidth) ?? 0, he = w.current, ye = he ? he.getBoundingClientRect() : { width: 0, height: 0 };
    $e({
      left: Math.max(be, Math.min((J - ye.width) / 2, J - ye.width - be)),
      top: Math.max(W.top + be, Math.min(W.top + (W.height - ye.height) / 2, W.bottom - ye.height - be))
    });
  }, []), Bn = z(0), tt = oe(() => {
    const N = Date.now();
    N - Bn.current < 300 ? (Bn.current = 0, dr()) : Bn.current = N;
  }, [dr]), Ot = Re !== null, fr = Ot ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", mn = `${i ? `${i} w-full` : "max-w-xl w-full"}`, [hr, gn] = se(null);
  ue(() => {
    if (!n || u !== "visible-if-needed") {
      gn(null);
      return;
    }
    const N = ce.current ?? null;
    if (N)
      return Va(N, (W) => {
        gn((J) => {
          const he = Math.max(0, Math.floor(W.usable.height - be * 2));
          return J === he ? J : he;
        });
      });
  }, [n, u]);
  const yn = u === "visible-if-needed", ri = yn ? hr ?? (() => {
    const N = ce.current ?? null;
    return N ? Math.max(0, Math.floor(Ua(N).usable.height - be * 2)) : 0;
  })() : null, Bt = {
    ...Ot ? { left: Re.left, top: Re.top } : {},
    width: `min(100%, calc(100dvw - ${be * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...yn ? { maxHeight: `${ri}px`, overflowY: "auto" } : fe ? {} : { maxHeight: `calc(100dvh - ${be * 2}px)` }
  }, pr = oe((N) => {
    if (N.key !== "Enter" || N.shiftKey || N.metaKey || N.ctrlKey || N.altKey) return;
    const W = N.target, J = R.current;
    if (!(!!W.closest("[data-modal-close]") || !!J && J.contains(W) && !!W.closest('button, a, [role="button"]')) && W.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !J) return;
    const ye = Array.from(J.querySelectorAll("button[data-modal-confirm]")), Ee = ye.length > 0 ? ye : Array.from(J.querySelectorAll("button")), ze = Ee[Ee.length - 1];
    !ze || ze.disabled || (N.preventDefault(), ze.click());
  }, []);
  return /* @__PURE__ */ m(Xa, { theme: x, children: /* @__PURE__ */ m(Ut.Root, { open: n, onOpenChange: (N) => {
    N || Ln();
  }, children: /* @__PURE__ */ O(Ut.Portal, { container: te ?? void 0, children: [
    /* @__PURE__ */ m(
      Ut.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${lr ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (N) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (N.preventDefault(), h && Ln());
        }
      }
    ),
    /* @__PURE__ */ O(
      Ut.Content,
      {
        ref: E,
        "aria-modal": "true",
        onCloseAutoFocus: ni,
        onKeyDown: pr,
        onInteractOutside: (N) => {
          h || N.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": yn ? "visible-if-needed" : void 0,
        "data-mode": y,
        "data-accent": S,
        "data-surface": b,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${fr} ${mn}`,
        style: { touchAction: "manipulation", colorScheme: y, ...Object.keys(Bt).length > 0 ? Bt : {} },
        children: [
          c ? /* @__PURE__ */ O(
            "div",
            {
              style: ie,
              className: `flex items-center justify-between ${Lt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (N) => {
                j || _e(N);
              },
              onPointerMove: pn,
              onPointerUp: ur,
              onClick: tt,
              children: [
                /* @__PURE__ */ m(Ut.Title, { style: ke, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                d && /* @__PURE__ */ m(
                  uo,
                  {
                    iconSize: Q,
                    boxSize: F,
                    marginY: ae,
                    marginRight: X
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ O(
            "div",
            {
              style: P,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Lt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (N) => {
                j || _e(N);
              },
              onPointerMove: pn,
              onPointerUp: ur,
              onClick: tt,
              children: [
                /* @__PURE__ */ O("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ m(Ut.Title, { style: Y, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ O("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ O("button", { onClick: a, style: Se, className: "ui-focus-fill cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] focus-visible:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] focus-visible:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ m(Un, { style: { width: qe, height: qe } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ m(
                    uo,
                    {
                      iconSize: q,
                      boxSize: F,
                      marginY: ee,
                      marginRight: _
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ m("div", { ref: C, "data-testid": "modal-body", style: c ? V : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          o && /* @__PURE__ */ m("div", { ref: R, style: c ? de : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-2", children: o }) : o })
        ]
      }
    )
  ] }) }) });
}
function bi({ children: n }) {
  const e = Nt(), t = U(20, 24, e), r = U(8, 12, e);
  return /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const fu = "ui-focus-fill inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", hu = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] focus-visible:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] focus-visible:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] focus-visible:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] focus-visible:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, pu = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] focus-visible:bg-[var(--ui-footer-ghost-hover-bg)] focus-visible:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] focus-visible:bg-[var(--ui-danger-hover-bg)] focus-visible:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] focus-visible:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function Wt({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...i
}) {
  const o = zi({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ m(
    "button",
    {
      type: r,
      style: o,
      className: `${fu} ${n === "hero" ? hu[e] : pu[n]} ${t}`,
      ...i
    }
  );
}
function mu(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function gu(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function xm({
  open: n,
  onClose: e,
  entries: t,
  onInsert: r,
  closeOnInsert: i = !0,
  title: o = "Formula browser",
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
  const [b, S] = se(""), [w, C] = se("all"), [R, k] = se(null), [M, D] = se(null), $ = z(null), K = z(null), H = z(null), I = An().replace(/[^a-zA-Z0-9_-]/g, ""), B = Ie(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), q = Ie(() => Es(t, b), [t, b]), Q = Ie(() => xi(q, B), [B, q]), F = Ie(() => xi(t, B), [t, B]), ee = Ie(
    () => [
      { key: "all", label: f },
      ...F.map((E) => ({ key: E.key, label: E.label }))
    ],
    [F, f]
  ), ae = Ie(() => {
    const E = { all: q.length };
    for (const te of q) {
      const pe = Nn(te);
      E[pe] = (E[pe] ?? 0) + 1;
    }
    return E;
  }, [q]), _ = Ie(
    () => w === "all" ? q : q.filter((E) => Nn(E) === w),
    [w, q]
  ), X = Ie(
    () => _.find((E) => E.key === R) ?? _[0] ?? null,
    [R, _]
  ), Me = X ? _.findIndex((E) => E.key === X.key) : -1, qe = p && !!g;
  if (ue(() => {
    n && (S(""), C("all"), k(null), D(null));
  }, [n]), ue(() => {
    h === "book" && (!R && _.length > 0 || R && _.length > 0 && !_.some((E) => E.key === R)) && k(_[0].key);
  }, [R, h, _]), ue(() => {
    var te, pe;
    if (h !== "book" || Me < 0) return;
    const E = (te = K.current) == null ? void 0 : te.querySelector(`[data-formula-browser-index="${Me}"]`);
    (pe = E == null ? void 0 : E.scrollIntoView) == null || pe.call(E, { block: "nearest" });
  }, [w, b, Me, h]), ue(() => () => {
    H.current && window.clearTimeout(H.current);
  }, []), !n) return null;
  const ve = (E) => {
    E.disabled || r(E) === !1 || i && e();
  };
  if (h === "simple")
    return /* @__PURE__ */ m(
      Pr,
      {
        open: !0,
        onClose: e,
        title: o,
        icon: s,
        width: d,
        footer: /* @__PURE__ */ m(bi, { children: /* @__PURE__ */ m(Wt, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ O("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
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
              className: `w-full ${kn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          Q.length === 0 ? /* @__PURE__ */ m("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ m("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: Q.map((E) => /* @__PURE__ */ O("section", { "data-formula-browser-group": E.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ m("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: E.label }),
            /* @__PURE__ */ m("ul", { role: "list", className: "flex flex-col gap-0.5", children: E.entries.map((te) => /* @__PURE__ */ m("li", { children: /* @__PURE__ */ m(
              "button",
              {
                type: "button",
                disabled: te.disabled,
                "data-formula-browser-entry": te.key,
                onClick: () => ve(te),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ O("span", { className: "min-w-0 flex-1", children: [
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
  const Z = (E) => x ? E.disabled ? "none" : x(E) : iu(E, { showInsert: p, canReferenceLine: qe }), P = (E) => {
    if (!E) return null;
    const te = Z(E);
    if (te === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ m(Qi, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (te === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ m(Qi, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (te === "copy") {
      const pe = M === E.key;
      return {
        kind: "copy",
        label: pe ? "Copied" : "Copy syntax",
        icon: pe ? /* @__PURE__ */ m(Vr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ m(is, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, Y = (E, te = P(E)) => {
    var pe;
    if (!(!E || !te)) {
      if (te.kind === "insert") {
        if (y || r(E) === !1) return;
        i && e();
        return;
      }
      if (te.kind === "reference") {
        if (y) return;
        g == null || g(), i && e();
        return;
      }
      if (te.kind === "copy") {
        const ce = E.copyText ?? E.insert ?? E.key;
        v ? v(ce, E) : typeof navigator < "u" && ((pe = navigator.clipboard) != null && pe.writeText) && navigator.clipboard.writeText(ce).catch(() => {
        }), D(E.key), H.current && window.clearTimeout(H.current), H.current = window.setTimeout(() => D(null), 1500);
      }
    }
  }, ie = () => {
    var E;
    (E = $.current) == null || E.focus();
  }, ke = (E) => {
    k(E.key), ie();
  }, V = (E) => {
    if (_.length === 0) return;
    const te = Me >= 0 ? Me : 0, pe = Math.max(0, Math.min(_.length - 1, te + E));
    k(_[pe].key);
  }, de = (E) => {
    if (!$t(E)) {
      if (E.key === "ArrowDown") {
        E.preventDefault(), V(1);
        return;
      }
      if (E.key === "ArrowUp") {
        E.preventDefault(), V(-1);
        return;
      }
      if (E.key === "Home" && E.target === $.current) {
        E.preventDefault(), _.length > 0 && k(_[0].key);
        return;
      }
      if (E.key === "End" && E.target === $.current) {
        E.preventDefault(), _.length > 0 && k(_[_.length - 1].key);
        return;
      }
      if (E.key === "Enter") {
        if (E.target.tagName === "BUTTON") return;
        E.preventDefault(), Y(X);
      }
    }
  }, Se = (E) => `${I}-row-${E}`, me = (E) => {
    var pe;
    const te = Nn(E);
    return ((pe = ee.find((ce) => ce.key === te)) == null ? void 0 : pe.label) ?? te;
  }, Ae = P(X), xe = X ? /* @__PURE__ */ O(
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
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${gu(X.result.tone)}`,
            "data-formula-browser-result": !0,
            children: X.result.text
          }
        ),
        X.detail && /* @__PURE__ */ m("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: X.detail }),
        X.example && /* @__PURE__ */ O(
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
    Pr,
    {
      open: !0,
      onClose: e,
      title: o,
      icon: s,
      width: d,
      footer: /* @__PURE__ */ m(bi, { children: /* @__PURE__ */ O("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
        /* @__PURE__ */ O("div", { className: "hidden min-w-0 flex-1 items-center gap-3 text-[10.5px] text-[color:var(--ui-text-faint)] sm:flex", children: [
          /* @__PURE__ */ O("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "↑↓" }),
            " Select"
          ] }),
          /* @__PURE__ */ O("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "↵" }),
            " ",
            p ? "Insert" : "Copy"
          ] }),
          /* @__PURE__ */ O("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "Esc" }),
            " Close"
          ] })
        ] }),
        /* @__PURE__ */ O("div", { className: "ml-auto flex items-center gap-2", children: [
          /* @__PURE__ */ m(Wt, { variant: "ghost", onClick: e, children: "Close" }),
          Ae && /* @__PURE__ */ O(
            Wt,
            {
              variant: "hero",
              onClick: () => Y(X, Ae),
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
      children: /* @__PURE__ */ O(
        "div",
        {
          className: "flex h-[min(560px,72dvh)] min-h-0 flex-col outline-none",
          "data-formula-browser": !0,
          "data-formula-browser-variant": "book",
          onKeyDown: de,
          children: [
            /* @__PURE__ */ O("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ m(
                "input",
                {
                  ref: $,
                  className: `${kn("md")} w-full`,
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
                  className: `${kn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: ee.map((E) => /* @__PURE__ */ O("option", { value: E.key, children: [
                    E.label,
                    " (",
                    ae[E.key] ?? 0,
                    ")"
                  ] }, E.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ O("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              _.length,
              " ",
              _.length === 1 ? "result" : "results",
              b.trim() ? ` for ${b.trim()}` : ""
            ] }),
            /* @__PURE__ */ O("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ m(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: ee.map((E) => {
                    const te = w === E.key;
                    return /* @__PURE__ */ O(
                      "button",
                      {
                        type: "button",
                        onClick: () => C(E.key),
                        "aria-pressed": te,
                        "data-formula-browser-category": E.key,
                        className: `flex h-8 shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left text-[11.5px] ${te ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                        children: [
                          /* @__PURE__ */ m("span", { className: "truncate", children: E.label }),
                          /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: ae[E.key] ?? 0 })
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
                  ref: K,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${I}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: _.length === 0 ? /* @__PURE__ */ O("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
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
                  ] }) : _.map((E, te) => {
                    var Te, Re;
                    const pe = (X == null ? void 0 : X.key) === E.key, ce = E.summary ?? ((Te = E.result) == null ? void 0 : Te.text) ?? "", le = E.summaryTone ?? ((Re = E.result) == null ? void 0 : Re.tone) ?? "normal";
                    return /* @__PURE__ */ O(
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
                        onDoubleClick: () => Y(E),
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
                          ce && /* @__PURE__ */ m(
                            "span",
                            {
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${mu(le)}`,
                              title: ce,
                              children: ce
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
const As = hl(null);
function bm() {
  const n = fl(As);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function wm({ children: n, theme: e, accent: t, surface: r }) {
  const [i, o] = se(null), [s, a] = se(!1), l = z(null), c = Nt(), u = U(16, 20, c), d = U(12, 14, c), h = es(), f = z(i);
  f.current = i;
  const p = oe(() => {
    const w = f.current;
    w && (w.kind === "confirm" ? w.resolve(!1) : w.kind === "prompt" ? w.resolve(null) : w.resolve());
  }, []), g = oe((w) => {
    if (w.suppressKey) {
      const C = localStorage.getItem(w.suppressKey);
      if (C && Date.now() < parseInt(C, 10))
        return Promise.resolve(!0);
    }
    return new Promise((C) => {
      p(), a(!1), o({ kind: "confirm", options: w, resolve: C });
    });
  }, [p]), v = oe((w) => new Promise((C) => {
    p(), o({ kind: "prompt", options: w, resolve: C });
  }), [p]), x = oe((w) => new Promise((C) => {
    p(), o({ kind: "alert", options: w, resolve: C });
  }), [p]);
  ue(() => {
    if (i) {
      const w = setTimeout(() => {
        var C;
        return (C = l.current) == null ? void 0 : C.focus();
      }, 50);
      return () => clearTimeout(w);
    }
  }, [i]);
  const y = oe(() => {
    var w, C;
    if (i) {
      if (i.kind === "confirm") {
        const R = i.options;
        R.suppressKey && s && localStorage.setItem(R.suppressKey, String(Date.now() + 864e5)), i.resolve(!0);
      } else i.kind === "prompt" ? i.resolve(((C = (w = l.current) == null ? void 0 : w.value) == null ? void 0 : C.trim()) || null) : i.resolve();
      o(null);
    }
  }, [i, s]), b = i !== null;
  ue(() => {
    if (!b) return;
    const w = (C) => {
      C.key !== "Enter" || C.shiftKey || C.metaKey || C.ctrlKey || C.altKey || (C.preventDefault(), C.stopImmediatePropagation(), !$t(C) && y());
    };
    return document.addEventListener("keydown", w, !0), () => document.removeEventListener("keydown", w, !0);
  }, [b, y]);
  const S = oe(() => {
    i && (i.kind === "confirm" ? i.resolve(!1) : i.kind === "prompt" ? i.resolve(null) : i.resolve(), o(null));
  }, [i]);
  return /* @__PURE__ */ O(As.Provider, { value: { confirm: g, prompt: v, alert: x }, children: [
    n,
    b && /* @__PURE__ */ m(
      Pr,
      {
        open: !0,
        onClose: S,
        closable: (i == null ? void 0 : i.kind) !== "alert",
        dismissOnBackdrop: (i == null ? void 0 : i.kind) !== "alert",
        title: (i == null ? void 0 : i.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: i && /* @__PURE__ */ O(Yt, { children: [
          i.kind !== "alert" && /* @__PURE__ */ m(Wt, { variant: "ghost", onClick: S, children: "Cancel" }),
          i.kind === "alert" ? /* @__PURE__ */ m(Wt, { onClick: y, children: "OK" }) : i.kind === "confirm" ? /* @__PURE__ */ m(
            Wt,
            {
              "data-modal-confirm": !0,
              variant: i.options.danger ? "danger-solid" : "hero",
              onClick: y,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ m(Wt, { "data-modal-confirm": !0, onClick: y, children: "Save" })
        ] }),
        children: /* @__PURE__ */ O("div", { className: "flex flex-col", style: { gap: u }, children: [
          (i == null ? void 0 : i.options.message) && /* @__PURE__ */ m("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: i.options.message }),
          (i == null ? void 0 : i.kind) === "confirm" && i.options.suppressKey && /* @__PURE__ */ m(
            ts,
            {
              block: !0,
              checked: s,
              onChange: a,
              tone: "danger",
              label: "Don't ask again (24 hours)"
            }
          ),
          (i == null ? void 0 : i.kind) === "prompt" && /* @__PURE__ */ m(
            "input",
            {
              ref: l,
              type: "text",
              defaultValue: i.options.defaultValue || "",
              placeholder: i.options.placeholder,
              style: h,
              className: "w-full ui-input"
            }
          )
        ] })
      }
    )
  ] });
}
const yu = 500, vu = 250, xu = 5, yt = 88, ho = 4;
function bu(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const i = performance.now(), o = (s) => {
    const a = s - i, l = Math.min(a / e, 1);
    t.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(o);
  };
  requestAnimationFrame(o);
}
function wu({ x: n, y: e, ms: t }) {
  const r = z(null), i = Oi();
  return ue(() => {
    r.current && bu(r.current, t);
  }, [t]), $i(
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
        children: /* @__PURE__ */ O("svg", { ref: r, width: yt, height: yt, viewBox: `0 0 ${yt} ${yt}`, children: [
          /* @__PURE__ */ m(
            "circle",
            {
              cx: yt / 2,
              cy: yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: ho + 2,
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
              strokeWidth: ho,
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
function km() {
  return { "data-no-longpress": "true" };
}
function ku(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Sm({
  children: n,
  showRing: e = !0,
  longPressMs: t = yu,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: i,
  onLongPress: o
}) {
  const [s, a] = se(null), l = Xo(), c = z(null), u = z(null), d = z({ x: 0, y: 0, target: null }), h = z(!1), f = Math.min(vu, t * 0.5), p = z(i);
  p.current = i;
  const g = z(o);
  return g.current = o, ue(() => {
    if (!Qe || !l) return;
    const v = (S) => {
      if (!yi(S.pointerType) || S.button !== 0) return;
      const w = S.target;
      if (!w.closest(r) || (p.current ? !p.current(w) : ku(w))) return;
      const C = S.clientX, R = S.clientY;
      d.current = { x: C, y: R, target: S.target }, h.current = !0, e && (u.current = setTimeout(() => a({ x: C, y: R }), f)), c.current = setTimeout(() => {
        if (!h.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const k = d.current.target;
        if (!k) return;
        const M = g.current;
        if (M) {
          M(k, C, R);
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
      Math.sqrt(w * w + C * C) > xu && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), h.current = !1, a(null));
    }, y = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), h.current = !1, a(null);
    }, b = (S) => {
      yi(S.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), h.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", v), l.addEventListener("pointermove", x), l.addEventListener("pointerup", y), l.addEventListener("pointercancel", y), l.addEventListener("pointerleave", b), () => {
      l.removeEventListener("pointerdown", v), l.removeEventListener("pointermove", x), l.removeEventListener("pointerup", y), l == null || l.removeEventListener("pointercancel", y), l == null || l.removeEventListener("pointerleave", b), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, t, f, r]), /* @__PURE__ */ O(Yt, { children: [
    n,
    e && s && /* @__PURE__ */ m(wu, { x: s.x, y: s.y, ms: t - f })
  ] });
}
function Cm() {
  const n = Qa();
  return el ? n === null || yi(n) : !1;
}
const Su = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Cu = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Nu = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Nm({
  active: n = !1,
  warn: e = !1,
  style: t,
  className: r = "",
  type: i = "button",
  children: o,
  ...s
}) {
  return /* @__PURE__ */ m(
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
        ...e ? Nu : n ? Cu : Su,
        ...t
      },
      ...s,
      children: o
    }
  );
}
const Mu = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Eu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Mm({ selected: n, onChange: e, theme: t, showChips: r = !0, className: i = "", initialView: o }) {
  const s = Ct(), a = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!o) return l;
    const T = /* @__PURE__ */ new Date(o + "T00:00:00");
    return isNaN(T.getTime()) ? l : T;
  })(), u = Et(l.getFullYear(), l.getMonth(), l.getDate()), [d, h] = se(c.getFullYear()), [f, p] = se(c.getMonth()), [g, v] = se("days"), [x, y] = se(null), [b, S] = se(() => Et(c.getFullYear(), c.getMonth(), c.getDate())), w = z(/* @__PURE__ */ new Map()), C = z(/* @__PURE__ */ new Map()), R = z(/* @__PURE__ */ new Map()), k = z(null), M = z(null), D = z(null), $ = Ie(() => new Set(n), [n]), K = (T) => {
    $.has(T) ? e(n.filter((j) => j !== T)) : e([...n, T]);
  }, H = (T) => {
    const j = n.indexOf(T);
    D.current = { index: Math.max(j, 0), removedKey: T }, K(T);
  }, I = Ie(() => {
    const T = an(d, f), j = new Date(d, f, 1).getDay(), ge = [];
    for (let fe = 0; fe < j; fe++) ge.push({ key: `pad-${fe}`, day: 0, empty: !0 });
    for (let fe = 1; fe <= T; fe++) ge.push({ key: Et(d, f, fe), day: fe, empty: !1 });
    return ge;
  }, [d, f]), B = `${d}-${String(f + 1).padStart(2, "0")}-`, q = (T) => T.startsWith(B), Q = n.find(q), F = q(b) ? b : q(u) ? u : Q ?? Et(d, f, 1), ee = (T) => {
    const j = w.current.get(T);
    return j ? (j.focus(), !0) : !1;
  };
  ue(() => {
    if (g !== "days") return;
    const T = k.current;
    if (!T) return;
    const j = w.current.get(T);
    j && (k.current = null, j.focus());
  }, [g, d, f, I]), ue(() => {
    if (g !== "months") return;
    const T = M.current;
    if (T == null) return;
    const j = C.current.get(T);
    j && (M.current = null, j.focus());
  }, [g, d, f]), ue(() => {
    const T = D.current;
    if (!T || n.includes(T.removedKey)) return;
    D.current = null;
    const j = n[Math.min(T.index, n.length - 1)], ge = j != null ? R.current.get(j) : void 0;
    if (ge) {
      ge.focus();
      return;
    }
    if (g === "days") {
      const fe = q(T.removedKey) ? T.removedKey : F;
      fe !== b && S(fe);
      const gt = w.current.get(fe);
      gt && gt.focus();
    } else {
      const fe = C.current.get(f);
      fe && fe.focus();
    }
  }, [n, g, d, f, b, F]);
  const ae = (T) => h((j) => Math.max(vt, Math.min(xt, j + T))), _ = (T) => {
    const j = bs(d, f, T);
    if (j.year === d && j.month === f) return;
    const ge = nn(F), fe = Math.min((ge == null ? void 0 : ge.day) ?? 1, an(j.year, j.month));
    h(j.year), p(j.month), S(Et(j.year, j.month, fe));
  }, X = () => {
    if (x === null) return;
    const T = parseInt(x, 10);
    !isNaN(T) && T >= vt && T <= xt && h(T), y(null);
  }, Me = () => {
    M.current = f, v("months");
  }, qe = (T) => {
    p(T), v("days");
    const j = `${d}-${String(T + 1).padStart(2, "0")}-`;
    let fe = n.find((gt) => gt.startsWith(j)) ?? (d === l.getFullYear() && T === l.getMonth() ? u : Et(d, T, 1));
    nn(fe) || (fe = Et(d, T, 1)), S(fe), k.current = fe;
  }, ve = () => {
    h(l.getFullYear()), p(l.getMonth()), v("days"), S(u), k.current = u;
  }, Z = (T) => {
    const j = nn(T);
    j && (S(T), j.year !== d || j.month !== f ? (k.current = T, h(j.year), p(j.month)) : ee(T));
  }, P = (T, j) => {
    if (T.altKey || T.ctrlKey || T.metaKey || !Oc(T.key)) return;
    T.preventDefault();
    const ge = Dc(j, T.key, { shiftKey: T.shiftKey });
    ge !== j && Z(ge);
  }, Y = (T) => n.some((j) => j.startsWith(`${d}-${String(T + 1).padStart(2, "0")}`)), ie = Nt(), ke = U(4, 8, ie), V = U(16, 20, ie), de = U(10, 11, ie), Se = U(6, 8, ie), me = U(12, 14, ie), Ae = U(6, 10, ie), xe = U(12, 14, ie), E = U(8, 12, ie), te = U(10, 12, ie), pe = U(6, 10, ie), ce = U(2, 6, ie), le = U(64, 80, ie), Te = { padding: ke }, Re = { width: V, height: V }, $e = { fontSize: de, paddingTop: Se, paddingBottom: Se }, Ve = { fontSize: me, paddingTop: Ae, paddingBottom: Ae }, Ne = { fontSize: xe, paddingTop: E, paddingBottom: E }, et = { fontSize: te, padding: `${ce}px ${pe}px` }, lt = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Ue = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ O("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${i}`, children: [
    /* @__PURE__ */ O("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ae(-1) : _(-1),
          style: Te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ m(ml, { style: Re })
        }
      ),
      g === "days" ? /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: Me,
          "aria-label": `${_n(d, f)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: _n(d, f)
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
          style: { width: le },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ae(1) : _(1),
          style: Te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ m(as, { style: Re })
        }
      )
    ] }),
    /* @__PURE__ */ m("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: _n(d, f) }),
    g === "months" ? /* @__PURE__ */ O("div", { children: [
      /* @__PURE__ */ m("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Eu.map((T, j) => /* @__PURE__ */ O(
        "button",
        {
          ref: (ge) => {
            ge ? C.current.set(j, ge) : C.current.delete(j);
          },
          type: "button",
          onClick: () => qe(j),
          "aria-label": _n(d, j),
          "aria-current": j === f ? "true" : void 0,
          style: Ne,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${j === f ? lt : Ue}`,
          children: [
            T,
            Y(j) && /* @__PURE__ */ m("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${j === f ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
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
    ] }) : /* @__PURE__ */ O(
      "div",
      {
        role: "group",
        "aria-label": _n(d, f),
        className: "grid grid-cols-7 text-center",
        children: [
          Mu.map((T) => /* @__PURE__ */ m("div", { "aria-hidden": "true", style: $e, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: T }, T)),
          I.map((T) => T.empty ? /* @__PURE__ */ m("div", {}, T.key) : /* @__PURE__ */ m(
            "button",
            {
              ref: (j) => {
                j ? w.current.set(T.key, j) : w.current.delete(T.key);
              },
              type: "button",
              onClick: () => K(T.key),
              onFocus: () => S(T.key),
              onKeyDown: (j) => P(j, T.key),
              tabIndex: T.key === F ? 0 : -1,
              "aria-pressed": $.has(T.key),
              "aria-current": T.key === u ? "date" : void 0,
              "aria-label": Pc(d, f, T.day, { today: T.key === u }),
              style: Ve,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${$.has(T.key) ? lt : Ue}`,
              children: T.day
            },
            T.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ O("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ O("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ m("div", { className: "flex flex-wrap gap-1", children: n.map((T) => {
        const j = /* @__PURE__ */ new Date(T + "T00:00:00"), ge = j.getFullYear() === l.getFullYear() ? j.toLocaleString("default", { month: "short", day: "numeric" }) : j.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ O(
          "button",
          {
            ref: (fe) => {
              fe ? R.current.set(T, fe) : R.current.delete(T);
            },
            type: "button",
            onClick: () => H(T),
            "aria-label": `Remove ${ge} — ${$c(T)}`,
            style: et,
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
function Em({
  items: n,
  selected: e,
  onToggle: t,
  title: r,
  onToggleAll: i,
  allSelected: o = !1,
  toggleAllLabel: s,
  emptyHint: a = "Nothing here",
  maxHeight: l,
  disabled: c = !1,
  checkPosition: u = "leading",
  theme: d,
  className: h = ""
}) {
  const f = (S) => e instanceof Set ? e.has(S) : e.includes(S), p = Nt(), g = U(12, 16, p), v = U(8, 12, p), x = U(12, 14, p), y = U(16, 20, p), b = r != null || i != null;
  return /* @__PURE__ */ O("div", { className: h, ...d ? { "data-theme": d } : {}, children: [
    b && /* @__PURE__ */ O("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ m("span", { className: "ui-checklist-title", children: r }),
      i != null && /* @__PURE__ */ m("button", { type: "button", disabled: c, onClick: i, className: "ui-checklist-toggleall", children: s ?? (o ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ O(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((S) => {
            const w = f(S.id), C = /* @__PURE__ */ m(tl, { checked: w, size: y });
            return /* @__PURE__ */ O(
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
function Tm({
  items: n,
  value: e,
  onChange: t,
  title: r,
  "aria-label": i,
  "aria-labelledby": o,
  emptyHint: s = "Nothing here",
  maxHeight: a,
  compact: l = !1,
  disabled: c = !1,
  theme: u,
  className: d = ""
}) {
  const h = Nt(), f = l ? 10 : U(12, 16, h), p = l ? 6 : U(8, 12, h), g = l ? 12 : U(12, 14, h), v = l ? 14 : U(16, 20, h), x = An(), y = An(), b = o ?? (r != null ? y : void 0);
  return /* @__PURE__ */ O("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ m("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ m("span", { id: y, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ O(
      "div",
      {
        role: "radiogroup",
        "aria-label": b ? void 0 : i,
        "aria-labelledby": b,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((S) => {
            const w = e === S.id;
            return /* @__PURE__ */ O(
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
const Am = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: i = "visible",
  offset: o = 8
}) => {
  const s = Zo(), { refs: a, floatingStyles: l } = Rl({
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
          if (i !== "visible") return {};
          const u = (y = c.elements.floating.ownerDocument) == null ? void 0 : y.defaultView;
          if (!u) return {};
          const d = c.rects.reference, h = Math.max(d.x, 0), f = Math.max(d.y, 0), p = Math.min(d.x + d.width, u.innerWidth), g = Math.min(d.y + d.height, u.innerHeight);
          if (p <= h || g <= f) return {};
          const v = r === "left" ? p - (d.x + d.width) : r === "right" ? h - d.x : 0, x = r === "top" ? f - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: c.x + v, y: c.y + x };
        }
      },
      Ol(o),
      Dl({ padding: 8 }),
      zl({ padding: 8 }),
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
    whileElementsMounted: Il
  });
  return dt(() => {
    t && a.setReference(t);
  }, [t, a]), /* @__PURE__ */ O(Yt, { children: [
    !t && /* @__PURE__ */ m("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && $i(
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
}, Tu = 250;
function Au(n, e, t) {
  const [r, i] = ot.useState(null), [o, s] = ot.useState(!1), a = ot.useRef(null), l = ot.useRef(t);
  l.current = t;
  const c = ot.useCallback(() => {
    var h;
    const d = (h = e.current) == null ? void 0 : h[l.current];
    d && i({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  ot.useLayoutEffect(() => {
    c();
  }, [t, c]), ot.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const h = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), Tu), c();
    }, f = new ResizeObserver(h);
    f.observe(d);
    for (const p of e.current ?? []) p && f.observe(p);
    return () => {
      f.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [n, e, c]);
  const u = ot.useMemo(
    () => {
      var d;
      return typeof window < "u" && !!((d = window.matchMedia) != null && d.call(window, "(prefers-reduced-motion: reduce)").matches);
    },
    []
  );
  return {
    style: r ? { left: 0, width: r.width, transform: `translateX(${r.left}px)` } : null,
    motionClass: u || o ? "" : "transition-[transform,width] duration-200 ease-out"
  };
}
function Xr() {
  const n = Nt(), e = Qe, t = e ? U(28, 40, n) : 28, r = e ? U(28, 40, n) : 28, i = e ? U(10, 14, n) : 10, o = e ? U(10, 14, n) : 10, s = e ? U(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${i}px`, fontSize: o },
    input: { height: r, padding: `0 ${s}px`, fontSize: Qe ? "max(16px, 1rem)" : o }
  };
}
const Rm = Qe ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Ru = Qe ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", br = Qe ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Iu = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Im = Qe ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Om = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Dm = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", Ou = Qe ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", zm = Qe ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Rs = Qe ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Du = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", zu = Qe ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", wr = ({ onClick: n, disabled: e, title: t, className: r = Ru, children: i }) => {
  const o = Xr();
  return /* @__PURE__ */ m(Zt, { content: t, children: /* @__PURE__ */ m("button", { onClick: n, disabled: e, "aria-label": t, style: o.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: i }) });
}, kr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, $m = ({ value: n, options: e, onChange: t, disabled: r, active: i, stretch: o, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: h }) => {
  const f = Ct(), p = l ?? nl(f), g = l === "blue" || l === "emerald" ? l : (f == null ? void 0 : f.accent) ?? "zinc", v = { "data-mode": p === "dark" ? "dark" : "light", "data-accent": g }, x = Xr(), y = Nt(), b = s && !Qe ? 24 : x.control.height, S = zi({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), w = Qe ? S : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, C = ($) => i ? i($) : n === $, R = ot.useRef(null), k = ot.useRef([]), M = Math.max(0, e.findIndex(($) => C($.v))), D = Au(R, k, M);
  return a === "track" ? /* @__PURE__ */ O(
    "div",
    {
      ref: R,
      role: c ? "tablist" : "group",
      "aria-label": h,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Qe ? "" : s ? "h-[26px]" : "h-[30px]"} ${o ? "w-full" : ""} ${kr.wrap}`,
      children: [
        D.style && /* @__PURE__ */ m(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${kr.pill} ${D.motionClass}`,
            style: { ...D.style, top: 2, bottom: 2 }
          }
        ),
        e.map(($, K) => {
          const H = C($.v), I = u && !!$.icon;
          return /* @__PURE__ */ m(
            "button",
            {
              ref: (B) => {
                k.current[K] = B;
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
              className: `ui-focus-fill relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${I ? "group gap-0" : "gap-1.5"} ${o ? "flex-1" : ""} ${H ? kr.active : `${kr.idle} focus-visible:bg-[var(--ui-accent-hover-bg)]`}`,
              children: /* @__PURE__ */ m(
                rl,
                {
                  icon: $.icon,
                  collapse: I,
                  iconWithLabel: d,
                  active: H,
                  gap: U(6, 8, y),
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
    /* @__PURE__ */ O("div", { ref: R, ...v, className: `relative ${Du} bg-[var(--ui-seg-track-bg)]${o ? " w-full" : ""}`, children: [
      D.style && /* @__PURE__ */ m(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${D.motionClass}`,
          style: { ...D.style, top: 0, bottom: 0 }
        }
      ),
      e.map(($, K) => {
        const H = C($.v);
        return /* @__PURE__ */ O(
          "button",
          {
            ref: (I) => {
              k.current[K] = I;
            },
            ...$.dataProps,
            disabled: r,
            onClick: () => t($.v),
            title: $.title,
            style: { ...x.control, height: b },
            className: `ui-focus-fill relative z-10 font-medium transition-colors disabled:opacity-30 ${o ? "flex-1" : ""} ${H ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)] focus-visible:bg-[var(--ui-accent-hover-bg)]"} ${$.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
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
}, Fm = ({ children: n }) => /* @__PURE__ */ O("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ m("span", { className: Qe ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ m("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), $u = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", Fu = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Pm = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ O("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ m("span", { className: t ? $u : Fu, children: n }),
  e
] }), Lm = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ O("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ m("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Bm = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: i }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ O("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ m(wr, { onClick: () => r(-1), disabled: n, title: "Move up", className: br, children: /* @__PURE__ */ m(gl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m(wr, { onClick: () => r(1), disabled: n, title: "Move down", className: br, children: /* @__PURE__ */ m(yl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m(wr, { onClick: e, disabled: n, title: "Duplicate", className: br, children: /* @__PURE__ */ m(vl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m("div", { className: Rs }),
    /* @__PURE__ */ m(wr, { onClick: t, disabled: n, title: "Delete", className: `${br} ${Iu}`, children: /* @__PURE__ */ m(xl, { className: "w-2.5 h-2.5" }) })
  ] })
);
var po = Object.defineProperty, Pu = (n, e) => {
  let t = {};
  for (var r in n) po(t, r, {
    get: n[r],
    enumerable: !0
  });
  return po(t, Symbol.toStringTag, { value: "Module" }), t;
};
function Xe(n) {
  this.content = n;
}
Xe.prototype = {
  constructor: Xe,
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
    return i == -1 ? o.push(t || n, e) : (o[i + 1] = e, t && (o[i] = t)), new Xe(o);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Xe(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Xe([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Xe(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), o = r.find(n);
    return i.splice(o == -1 ? i.length : o, 0, e, t), new Xe(i);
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
    return n = Xe.from(n), n.size ? new Xe(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Xe.from(n), n.size ? new Xe(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Xe.from(n);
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
Xe.from = function(n) {
  if (n instanceof Xe) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Xe(e);
};
function Is(n, e, t) {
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
      let s = i.text, a = o.text, l = 0;
      for (; s[l] == a[l]; l++)
        t++;
      return l && l < s.length && l < a.length && zs(s.charCodeAt(l - 1)) && Ds(s.charCodeAt(l)) && t--, t;
    }
    if (i.content.size || o.content.size) {
      let s = Is(i.content, o.content, t + 1);
      if (s != null)
        return s;
    }
    t += i.nodeSize;
  }
}
function Os(n, e, t, r) {
  for (let i = n.childCount, o = e.childCount; ; ) {
    if (i == 0 || o == 0)
      return i == o ? null : { a: t, b: r };
    let s = n.child(--i), a = e.child(--o), l = s.nodeSize;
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
      return d && h && d < c.length && zs(c.charCodeAt(d - 1)) && Ds(c.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = Os(s.content, a.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= l, r -= l;
  }
}
function Ds(n) {
  return n >= 56320 && n < 57344;
}
function zs(n) {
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
  nodesBetween(e, t, r, i = 0, o) {
    for (let s = 0, a = 0; a < t; s++) {
      let l = this.content[s], c = a + l.nodeSize;
      if (c > e && r(l, i + a, o || null, s) !== !1 && l.content.size) {
        let u = a + 1;
        l.nodesBetween(Math.max(0, e - u), Math.min(l.content.size, t - u), r, i + u);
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
  textBetween(e, t, r, i) {
    let o = "", s = !0;
    return this.nodesBetween(e, t, (a, l) => {
      let c = a.isText ? a.text.slice(Math.max(e, l) - l, t - l) : a.isLeaf ? i ? typeof i == "function" ? i(a) : i : a.type.spec.leafText ? a.type.spec.leafText(a) : "" : "";
      a.isBlock && (a.isLeaf && c || a.isTextblock) && r && (s ? s = !1 : o += r), o += c;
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
    return new L(i, this.size + e.size);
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
        let a = this.content[o], l = s + a.nodeSize;
        l > e && ((s < e || l > t) && (a.isText ? a = a.cut(Math.max(0, e - s), Math.min(a.text.length, t - s)) : a = a.cut(Math.max(0, e - s - 1), Math.min(a.content.size, t - s - 1))), r.push(a), i += a.nodeSize), s = l;
      }
    return new L(r, i);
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
    let i = this.content.slice(), o = this.size + t.nodeSize - r.nodeSize;
    return i[e] = t, new L(i, o);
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
      let i = this.content[t];
      e(i, r, t), r += i.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, t = 0) {
    return Is(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return Os(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Sr(0, e);
    if (e == this.size)
      return Sr(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), o = r + i.nodeSize;
      if (o >= e)
        return o == e ? Sr(t + 1, o) : Sr(t, r);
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
    for (let i = 0; i < e.length; i++) {
      let o = e[i];
      r += o.nodeSize, i && o.isText && e[i - 1].sameMarkup(o) ? (t || (t = e.slice(0, i)), t[t.length - 1] = o.withText(t[t.length - 1].text + o.text)) : t && t.push(o);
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
const li = { index: 0, offset: 0 };
function Sr(n, e) {
  return li.index = n, li.offset = e, li;
}
function Lr(n, e) {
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
      if (!Lr(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !Lr(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let Oe = class wi {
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
    return this == e || this.type == e.type && Lr(this.attrs, e.attrs);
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
      return wi.none;
    if (e instanceof wi)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
Oe.none = [];
class Xn extends Error {
}
class G {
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
    let r = Fs(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new G(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new G($s(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return G.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new G(L.fromJSON(e, t.content), r, i);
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
    return new G(e, r, i);
  }
}
G.empty = new G(L.empty, 0, 0);
function $s(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), o = n.maybeChild(r), { index: s, offset: a } = n.findIndex(t);
  if (i == e || o.isText) {
    if (a != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, o.copy($s(o.content, e - i - 1, t - i - 1)));
}
function Fs(n, e, t, r, i, o) {
  let { index: s, offset: a } = n.findIndex(e), l = n.maybeChild(s);
  if (a == e || l.isText)
    return o && r <= 0 && i <= 0 && !o.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = Fs(l.content, e - a - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? i - 1 : 0, l);
  return c && n.replaceChild(s, l.copy(c));
}
function Lu(n, e, t) {
  if (t.openStart > n.depth)
    throw new Xn("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Xn("Inconsistent open depths");
  return Ps(n, e, t, 0);
}
function Ps(n, e, t, r) {
  let i = n.index(r), o = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let s = Ps(n, e, t, r + 1);
    return o.copy(o.content.replaceChild(i, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, a = s.content;
      return on(s, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = Bu(t, n);
      return on(o, Bs(n, s, a, e, r));
    }
  else return on(o, Br(n, e, r));
}
function Ls(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Xn("Cannot join " + e.type.name + " onto " + n.type.name);
}
function ki(n, e, t) {
  let r = n.node(t);
  return Ls(r, e.node(t)), r;
}
function rn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Jn(n, e, t, r) {
  let i = (e || n).node(t), o = 0, s = e ? e.index(t) : i.childCount;
  n && (o = n.index(t), n.depth > t ? o++ : n.textOffset && (rn(n.nodeAfter, r), o++));
  for (let a = o; a < s; a++)
    rn(i.child(a), r);
  e && e.depth == t && e.textOffset && rn(e.nodeBefore, r);
}
function on(n, e) {
  if (!n.type.validContent(e))
    throw new Xn("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Bs(n, e, t, r, i) {
  let o = n.depth > i && ki(n, e, i + 1), s = r.depth > i && ki(t, r, i + 1), a = [];
  return Jn(null, n, i, a), o && s && e.index(i) == t.index(i) ? (Ls(o, s), rn(on(o, Bs(n, e, t, r, i + 1)), a)) : (o && rn(on(o, Br(n, e, i + 1)), a), Jn(e, t, i, a), s && rn(on(s, Br(t, r, i + 1)), a)), Jn(r, null, i, a), new L(a);
}
function Br(n, e, t) {
  let r = [];
  if (Jn(null, n, t, r), n.depth > t) {
    let i = ki(n, e, t + 1);
    rn(on(i, Br(n, e, t + 1)), r);
  }
  return Jn(e, null, t, r), new L(r);
}
function Bu(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let o = t - 1; o >= 0; o--)
    i = e.node(o).copy(L.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class Zn {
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
      return Oe.none;
    if (this.textOffset)
      return e.child(t).marks;
    let r = e.maybeChild(t - 1), i = e.maybeChild(t);
    if (!r) {
      let a = r;
      r = i, i = a;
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
        return new Kr(this, e, r);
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
      let { index: a, offset: l } = s.content.findIndex(o), c = o - l;
      if (r.push(s, a, i + l), !c || (s = s.child(a), s.isText))
        break;
      o = c - 1, i += l + 1;
    }
    return new Zn(t, r, o);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = mo.get(e);
    if (r)
      for (let o = 0; o < r.elts.length; o++) {
        let s = r.elts[o];
        if (s.pos == t)
          return s;
      }
    else
      mo.set(e, r = new Ku());
    let i = r.elts[r.i] = Zn.resolve(e, t);
    return r.i = (r.i + 1) % _u, i;
  }
}
class Ku {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const _u = 12, mo = /* @__PURE__ */ new WeakMap();
class Kr {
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
const ju = /* @__PURE__ */ Object.create(null);
let Mn = class Si {
  /**
  @internal
  */
  constructor(e, t, r, i = Oe.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || L.empty;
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
    return this.type == e && Lr(this.attrs, t || e.defaultAttrs || ju) && Oe.sameSet(this.marks, r || Oe.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Si(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Si(this.type, this.attrs, this.content, e);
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
      return G.empty;
    let i = this.resolve(e), o = this.resolve(t), s = r ? 0 : i.sharedDepth(t), a = i.start(s), c = i.node(s).content.cut(i.pos - a, o.pos - a);
    return new G(c, i.depth - s, o.depth - s);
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
    return Zn.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return Zn.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Ks(this.marks, e);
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
  canReplace(e, t, r = L.empty, i = 0, o = r.childCount) {
    let s = this.contentMatchAt(e).matchFragment(r, i, o), a = s && s.matchFragment(this.content, t);
    if (!a || !a.validEnd)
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
    this.type.checkContent(this.content), go(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Oe.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      go(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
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
    let i = L.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
Mn.prototype.text = void 0;
class _r extends Mn {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Ks(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new _r(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new _r(this.type, this.attrs, e, this.marks);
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
function Ks(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function go(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class ln {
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
    let r = new Wu(e, t);
    if (r.next == null)
      return ln.empty;
    let i = _s(r);
    r.next && r.err("Unexpected trailing text");
    let o = Uu(Vu(i));
    return Xu(o, r), o;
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
    function o(s, a) {
      let l = s.matchFragment(e, r);
      if (l && (!t || l.validEnd))
        return L.from(a.map((c) => c.createAndFill()));
      for (let c = 0; c < s.next.length; c++) {
        let { type: u, next: d } = s.next[c];
        if (!(u.isText || u.hasRequiredAttrs()) && i.indexOf(d) == -1) {
          i.push(d);
          let h = o(d, a.concat(u));
          if (h)
            return h;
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
        for (let a = i; a.type; a = a.via)
          s.push(a.type);
        return s.reverse();
      }
      for (let s = 0; s < o.next.length; s++) {
        let { type: a, next: l } = o.next[s];
        !a.isLeaf && !a.hasRequiredAttrs() && !(a.name in t) && (!i.type || l.validEnd) && (r.push({ match: a.contentMatch, type: a, via: i }), t[a.name] = !0);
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
ln.empty = new ln(!0);
class Wu {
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
    e.push(Hu(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Hu(n) {
  let e = [];
  do
    e.push(qu(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function qu(n) {
  let e = Ju(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = Yu(n, e);
    else
      break;
  return e;
}
function yo(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Yu(n, e) {
  let t = yo(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = yo(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function Gu(n, e) {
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
function Ju(n) {
  if (n.eat("(")) {
    let e = _s(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Gu(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Vu(n) {
  let e = [[]];
  return i(o(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function r(s, a, l) {
    let c = { term: l, to: a };
    return e[s].push(c), c;
  }
  function i(s, a) {
    s.forEach((l) => l.to = a);
  }
  function o(s, a) {
    if (s.type == "choice")
      return s.exprs.reduce((l, c) => l.concat(o(c, a)), []);
    if (s.type == "seq")
      for (let l = 0; ; l++) {
        let c = o(s.exprs[l], a);
        if (l == s.exprs.length - 1)
          return c;
        i(c, a = t());
      }
    else if (s.type == "star") {
      let l = t();
      return r(a, l), i(o(s.expr, l), l), [r(l)];
    } else if (s.type == "plus") {
      let l = t();
      return i(o(s.expr, a), l), i(o(s.expr, l), l), [r(l)];
    } else {
      if (s.type == "opt")
        return [r(a)].concat(o(s.expr, a));
      if (s.type == "range") {
        let l = a;
        for (let c = 0; c < s.min; c++) {
          let u = t();
          i(o(s.expr, l), u), l = u;
        }
        if (s.max == -1)
          i(o(s.expr, l), l);
        else
          for (let c = s.min; c < s.max; c++) {
            let u = t();
            r(l, u), i(o(s.expr, l), u), l = u;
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
function js(n, e) {
  return e - n;
}
function vo(n, e) {
  let t = [];
  return r(e), t.sort(js);
  function r(i) {
    let o = n[i];
    if (o.length == 1 && !o[0].term)
      return r(o[0].to);
    t.push(i);
    for (let s = 0; s < o.length; s++) {
      let { term: a, to: l } = o[s];
      !a && t.indexOf(l) == -1 && r(l);
    }
  }
}
function Uu(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(vo(n, 0));
  function t(r) {
    let i = [];
    r.forEach((s) => {
      n[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < i.length; u++)
          i[u][0] == a && (c = i[u][1]);
        vo(n, l).forEach((u) => {
          c || i.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let o = e[r.join(",")] = new ln(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < i.length; s++) {
      let a = i[s][1].sort(js);
      o.next.push({ type: i[s][0], next: e[a.join(",")] || t(a) });
    }
    return o;
  }
}
function Xu(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], o = !i.validEnd, s = [];
    for (let a = 0; a < i.next.length; a++) {
      let { type: l, next: c } = i.next[a];
      s.push(l.name), o && !(l.isText || l.hasRequiredAttrs()) && (o = !1), r.indexOf(c) == -1 && r.push(c);
    }
    o && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Ws(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Hs(n, e) {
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
function qs(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new Qu(n, r, e[r]);
  return t;
}
class jr {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = qs(e, r.attrs), this.defaultAttrs = Ws(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == ln.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Hs(this.attrs, e);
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
    return new Mn(this, this.computeAttrs(e), L.from(t), Oe.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = L.from(t), this.checkContent(t), new Mn(this, this.computeAttrs(e), t, Oe.setFrom(r));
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
    let i = this.contentMatch.matchFragment(t), o = i && i.fillBefore(L.empty, !0);
    return o ? new Mn(this, e, t.append(o), Oe.setFrom(r)) : null;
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
    e.forEach((o, s) => r[o] = new jr(o, t, s));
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
function Zu(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let o = i === null ? "null" : typeof i;
    if (r.indexOf(o) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${o}`);
  };
}
class Qu {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Zu(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Zr {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = qs(e, i.attrs), this.excluded = null;
    let o = Ws(this.attrs);
    this.instance = o ? new Oe(this, o) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Oe(this, Hs(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((o, s) => r[o] = new Zr(o, i++, t, s)), r;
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
class ed {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = Xe.from(e.nodes), t.marks = Xe.from(e.marks || {}), this.nodes = jr.compile(this.spec.nodes, this), this.marks = Zr.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let o = this.nodes[i], s = o.spec.content || "", a = o.spec.marks;
      if (o.contentMatch = r[s] || (r[s] = ln.parse(s, this.nodes)), o.inlineContent = o.contentMatch.inlineContent, o.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!o.isInline || !o.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = o;
      }
      o.markSet = a == "_" ? null : a ? xo(this, a.split(" ")) : a == "" || !o.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let o = this.marks[i], s = o.spec.excludes;
      o.excluded = s == null ? [o] : s == "" ? [] : xo(this, s.split(" "));
    }
    this.nodeFromJSON = (i) => Mn.fromJSON(this, i), this.markFromJSON = (i) => Oe.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof jr) {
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
    return new _r(r, r.defaultAttrs, e, Oe.setFrom(t));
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
function xo(n, e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], o = n.marks[i], s = o;
    if (o)
      t.push(o);
    else
      for (let a in n.marks) {
        let l = n.marks[a];
        (i == "_" || l.spec.group && l.spec.group.split(" ").indexOf(i) > -1) && t.push(s = l);
      }
    if (!s)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return t;
}
function td(n) {
  return n.tag != null;
}
function nd(n) {
  return n.style != null;
}
class En {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (td(i))
        this.tags.push(i);
      else if (nd(i)) {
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
    let r = new wo(this, t, !1);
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
    let r = new wo(this, t, !0);
    return r.addAll(e, Oe.none, t.from, t.to), G.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let o = this.tags[i];
      if (od(e, o.tag) && (o.namespace === void 0 || e.namespaceURI == o.namespace) && (!o.context || t.matchesContext(o.context))) {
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
      let s = this.styles[o], a = s.style;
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
    function r(i) {
      let o = i.priority == null ? 50 : i.priority, s = 0;
      for (; s < t.length; s++) {
        let a = t[s];
        if ((a.priority == null ? 50 : a.priority) < o)
          break;
      }
      t.splice(s, 0, i);
    }
    for (let i in e.marks) {
      let o = e.marks[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = ko(s)), s.mark || s.ignore || s.clearMark || (s.mark = i);
      });
    }
    for (let i in e.nodes) {
      let o = e.nodes[i].spec.parseDOM;
      o && o.forEach((s) => {
        r(s = ko(s)), s.node || s.ignore || s.mark || (s.node = i);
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
    return e.cached.domParser || (e.cached.domParser = new En(e, En.schemaRules(e)));
  }
}
const Ys = {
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
}, rd = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Gs = { ol: !0, ul: !0 }, Qn = 1, Ci = 2, Vn = 4;
function bo(n, e, t) {
  return e != null ? (e ? Qn : 0) | (e === "full" ? Ci : 0) : n && n.whitespace == "pre" ? Qn | Ci : t & ~Vn;
}
class Cr {
  constructor(e, t, r, i, o, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = s, this.content = [], this.activeMarks = Oe.none, this.match = o || (s & Vn ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(L.from(e));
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
    if (!(this.options & Qn)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let o = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = o.withText(o.text.slice(0, o.text.length - i[0].length));
      }
    }
    let t = L.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(L.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Ys.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class wo {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, o, s = bo(null, t.preserveWhitespace, 0) | (r ? Vn : 0);
    i ? o = new Cr(i.type, i.attrs, Oe.none, !0, t.topMatch || i.type.contentMatch, s) : r ? o = new Cr(null, null, Oe.none, !0, null, s) : o = new Cr(e.schema.topNodeType, null, Oe.none, !0, null, s), this.nodes = [o], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, i = this.top, o = i.options & Ci ? "full" : this.localPreserveWS || (i.options & Qn) > 0, { schema: s } = this.parser;
    if (o === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (o)
        if (o === "full")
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
        let a = i.content[i.content.length - 1], l = e.previousSibling;
        (!a || l && l.nodeName == "BR" || a.isText && /[ \t\r\n\u000c]$/.test(a.text)) && (r = r.slice(1));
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
    let s = e.nodeName.toLowerCase(), a;
    Gs.hasOwnProperty(s) && this.parser.normalizeLists && id(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : rd.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (Ys.hasOwnProperty(s))
        o.content.length && o.content[0].isInline && this.open && (this.open--, o = this.top), c = !0, o.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let d = l && l.skip ? t : this.readStyles(e, t);
      d && this.addAll(e, d), c && this.sync(o), this.needsBlock = u;
    } else {
      let c = this.readStyles(e, t);
      c && this.addElementByRule(e, l, c, l.consuming === !1 ? a : void 0);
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
          for (let a = void 0; ; ) {
            let l = this.parser.matchStyle(o, s, this, a);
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
    let a = this.top;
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
    o && this.sync(a) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, t, r, i) {
    let o = r || 0;
    for (let s = r ? e.childNodes[r] : e.firstChild, a = i == null ? null : e.childNodes[i]; s != a; s = s.nextSibling, ++o)
      this.findAtPoint(e, o), this.addDOM(s, t);
    this.findAtPoint(e, o);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, t, r) {
    let i, o;
    for (let s = this.open, a = 0; s >= 0; s--) {
      let l = this.nodes[s], c = l.findWrapping(e);
      if (c && (!i || i.length > c.length + a) && (i = c, o = l, !c.length))
        break;
      if (l.solid) {
        if (r)
          break;
        a += 2;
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
      let s = Oe.none;
      for (let a of i.concat(e.marks))
        (o.type ? o.type.allowsMarkType(a.type) : So(a.type, e.type)) && (s = a.addToSet(s));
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
    let a = bo(e, o, s.options);
    s.options & Vn && s.content.length == 0 && (a |= Vn);
    let l = Oe.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : So(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new Cr(e, t, l, i, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= Qn);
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
    let t = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), o = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), s = (a, l) => {
      for (; a >= 0; a--) {
        let c = t[a];
        if (c == "") {
          if (a == t.length - 1 || a == 0)
            continue;
          for (; l >= o; l--)
            if (s(a - 1, l))
              return !0;
          return !1;
        } else {
          let u = l > 0 || l == 0 && i ? this.nodes[l].type : r && l >= o ? r.node(l - o).type : null;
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
function id(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Gs.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function od(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function ko(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function So(n, e) {
  let t = e.schema.nodes;
  for (let r in t) {
    let i = t[r];
    if (!i.allowsMarkType(n))
      continue;
    let o = [], s = (a) => {
      o.push(a);
      for (let l = 0; l < a.edgeCount; l++) {
        let { type: c, next: u } = a.edge(l);
        if (c == e || o.indexOf(u) < 0 && s(u))
          return !0;
      }
    };
    if (s(i.contentMatch))
      return !0;
  }
}
const Js = 65535, Vs = Math.pow(2, 16);
function sd(n, e) {
  return n + e * Vs;
}
function Co(n) {
  return n & Js;
}
function ad(n) {
  return (n - (n & Js)) / Vs;
}
const Us = 1, Xs = 2, Ir = 4, Zs = 8;
class Ni {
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
    return (this.delInfo & Zs) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Us | Ir)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Xs | Ir)) > 0;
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
    let t = 0, r = Co(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + ad(e);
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
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? i : 0);
      if (l > e)
        break;
      let c = this.ranges[a + o], u = this.ranges[a + s], d = l + c;
      if (e <= d) {
        let h = c ? e == l ? -1 : e == d ? 1 : t : t, f = l + i + (h < 0 ? 0 : u);
        if (r)
          return f;
        let p = e == (t < 0 ? l : d) ? null : sd(a / 3, e - l), g = e == l ? Xs : e == d ? Us : Ir;
        return (t < 0 ? e != l : e != d) && (g |= Zs), new Ni(f, g, p);
      }
      i += u - c;
    }
    return r ? e + i : new Ni(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = Co(t), o = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
    for (let a = 0; a < this.ranges.length; a += 3) {
      let l = this.ranges[a] - (this.inverted ? r : 0);
      if (l > e)
        break;
      let c = this.ranges[a + o], u = l + c;
      if (e <= u && a == i * 3)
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
    for (let i = 0, o = 0; i < this.ranges.length; i += 3) {
      let s = this.ranges[i], a = s - (this.inverted ? o : 0), l = s + (this.inverted ? 0 : o), c = this.ranges[i + t], u = this.ranges[i + r];
      e(a, a + c, l, l + u), o += u - c;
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
class Wr {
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
    return new Wr(this._maps, this.mirror, e, t);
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
    let e = new Wr();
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
      let s = this._maps[o], a = s.mapResult(e, t);
      if (a.recover != null) {
        let l = this.getMirror(o);
        if (l != null && l > o && l < this.to) {
          o = l, e = this._maps[l].recover(a.recover);
          continue;
        }
      }
      i |= a.delInfo, e = a.pos;
    }
    return r ? e : new Ni(e, i, null);
  }
}
const ci = /* @__PURE__ */ Object.create(null);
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
    let r = ci[t.stepType];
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
    if (e in ci)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return ci[e] = t, t.prototype.jsonID = e, t;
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
  static fromReplace(e, t, r, i) {
    try {
      return He.ok(e.replace(t, r, i));
    } catch (o) {
      if (o instanceof Xn)
        return He.fail(o.message);
      throw o;
    }
  }
}
function Bi(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let o = n.child(i);
    o.content.size && (o = o.copy(Bi(o.content, e, o))), o.isInline && (o = e(o, t, i)), r.push(o);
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
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), o = new G(Bi(t.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), i), t.openStart, t.openEnd);
    return He.fromReplace(e, this.from, this.to, o);
  }
  invert() {
    return new kt(this.from, this.to, this.mark);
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
class kt extends it {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new G(Bi(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return He.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Ht(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new kt(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof kt && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new kt(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new kt(t.from, t.to, e.markFromJSON(t.mark));
  }
}
it.jsonID("removeMark", kt);
class qt extends it {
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
    return He.fromReplace(e, this.pos, this.pos + 1, new G(L.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new qt(this.pos, t.marks[i]);
        return new qt(this.pos, this.mark);
      }
    }
    return new cn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new qt(t.pos, this.mark);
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
    return new qt(t.pos, e.markFromJSON(t.mark));
  }
}
it.jsonID("addNodeMark", qt);
class cn extends it {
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
    return He.fromReplace(e, this.pos, this.pos + 1, new G(L.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new qt(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new cn(t.pos, this.mark);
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
    return new cn(t.pos, e.markFromJSON(t.mark));
  }
}
it.jsonID("removeNodeMark", cn);
class We extends it {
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
    return this.structure && Mi(e, this.from, this.to) ? He.fail("Structure replace would overwrite content") : He.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new pt([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new We(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && We.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new We(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof We) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? G.empty : new G(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new We(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? G.empty : new G(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new We(e.from, this.to, t, this.structure);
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
    return new We(t.from, t.to, G.fromJSON(e, t.slice), !!t.structure);
  }
}
We.MAP_BIAS = 1;
it.jsonID("replace", We);
class Je extends it {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, t, r, i, o, s, a = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = r, this.gapTo = i, this.slice = o, this.insert = s, this.structure = a;
  }
  apply(e) {
    if (this.structure && (Mi(e, this.from, this.gapFrom) || Mi(e, this.gapTo, this.to)))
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
    return new Je(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), o = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || o > r.pos ? null : new Je(t.pos, r.pos, i, o, this.slice, this.insert, this.structure);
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
    return new Je(t.from, t.to, t.gapFrom, t.gapTo, G.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
it.jsonID("replaceAround", Je);
function Mi(n, e, t) {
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
function ld(n, e, t, r) {
  let i = [], o = [], s, a;
  n.doc.nodesBetween(e, t, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let h = Math.max(c, e), f = Math.min(c + l.nodeSize, t), p = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(p) || (s && s.to == h && s.mark.eq(d[g]) ? s.to = f : i.push(s = new kt(h, f, d[g])));
      a && a.to == h ? a.to = f : o.push(a = new Ht(h, f, r));
    }
  }), i.forEach((l) => n.step(l)), o.forEach((l) => n.step(l));
}
function cd(n, e, t, r) {
  let i = [], o = 0;
  n.doc.nodesBetween(e, t, (s, a) => {
    if (!s.isInline)
      return;
    o++;
    let l = null;
    if (r instanceof Zr) {
      let c = s.marks, u;
      for (; u = r.isInSet(c); )
        (l || (l = [])).push(u), c = u.removeFromSet(c);
    } else r ? r.isInSet(s.marks) && (l = [r]) : l = s.marks;
    if (l && l.length) {
      let c = Math.min(a + s.nodeSize, t);
      for (let u = 0; u < l.length; u++) {
        let d = l[u], h;
        for (let f = 0; f < i.length; f++) {
          let p = i[f];
          p.step == o - 1 && d.eq(i[f].style) && (h = p);
        }
        h ? (h.to = c, h.step = o) : i.push({ style: d, from: Math.max(a, e), to: c, step: o });
      }
    }
  }), i.forEach((s) => n.step(new kt(s.from, s.to, s.style)));
}
function Ki(n, e, t, r = t.contentMatch, i = !0) {
  let o = n.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < o.childCount; l++) {
    let c = o.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new We(a, u, G.empty));
    else {
      r = d;
      for (let h = 0; h < c.marks.length; h++)
        t.allowsMarkType(c.marks[h].type) || n.step(new kt(a, u, c.marks[h]));
      if (i && c.isText && t.whitespace != "pre") {
        let h, f = /\r?\n|\r/g, p;
        for (; h = f.exec(c.text); )
          p || (p = new G(L.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), s.push(new We(a + h.index, a + h.index + h[0].length, p));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(L.empty, !0);
    n.replace(a, a, new G(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    n.step(s[l]);
}
function ud(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Fn(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, o = 0; ; --r) {
    let s = n.$from.node(r), a = n.$from.index(r) + i, l = n.$to.indexAfter(r) - o;
    if (r < n.depth && s.canReplace(a, l, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !ud(s, a, l))
      break;
    a && (i = 1), l < s.childCount && (o = 1);
  }
  return null;
}
function dd(n, e, t) {
  let { $from: r, $to: i, depth: o } = e, s = r.before(o + 1), a = i.after(o + 1), l = s, c = a, u = L.empty, d = 0;
  for (let p = o, g = !1; p > t; p--)
    g || r.index(p) > 0 ? (g = !0, u = L.from(r.node(p).copy(u)), d++) : l--;
  let h = L.empty, f = 0;
  for (let p = o, g = !1; p > t; p--)
    g || i.after(p + 1) < i.end(p) ? (g = !0, h = L.from(i.node(p).copy(h)), f++) : c++;
  n.step(new Je(l, c, s, a, new G(u.append(h), d, f), u.size - d, !0));
}
function Qs(n, e, t = null, r = n) {
  let i = fd(n, e), o = i && hd(r, e);
  return o ? i.map(No).concat({ type: e, attrs: t }).concat(o.map(No)) : null;
}
function No(n) {
  return { type: n, attrs: null };
}
function fd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.contentMatchAt(r).findWrapping(e);
  if (!o)
    return null;
  let s = o.length ? o[0] : e;
  return t.canReplaceWith(r, i, s) ? o : null;
}
function hd(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, o = t.child(r), s = e.contentMatch.findWrapping(o.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < i; c++)
    l = l.matchType(t.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function pd(n, e, t) {
  let r = L.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = t[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = L.from(t[s].type.create(t[s].attrs, r));
  }
  let i = e.start, o = e.end;
  n.step(new Je(i, o, i, o, new G(r, 0, 0), t.length, !0));
}
function md(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let o = n.steps.length;
  n.doc.nodesBetween(e, t, (s, a) => {
    let l = typeof i == "function" ? i(s) : i;
    if (s.isTextblock && !s.hasMarkup(r, l) && gd(n.doc, n.mapping.slice(o).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let f = r.whitespace == "pre", p = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        f && !p ? c = !1 : !f && p && (c = !0);
      }
      c === !1 && ta(n, s, a, o), Ki(n, n.mapping.slice(o).map(a, 1), r, void 0, c === null);
      let u = n.mapping.slice(o), d = u.map(a, 1), h = u.map(a + s.nodeSize, 1);
      return n.step(new Je(d, h, d + 1, h - 1, new G(L.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && ea(n, s, a, o), !1;
    }
  });
}
function ea(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.isText) {
      let s, a = /\r?\n|\r/g;
      for (; s = a.exec(i.text); ) {
        let l = n.mapping.slice(r).map(t + 1 + o + s.index);
        n.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function ta(n, e, t, r) {
  e.forEach((i, o) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + o);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function gd(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function yd(n, e, t, r, i) {
  let o = n.doc.nodeAt(e);
  if (!o)
    throw new RangeError("No node at given position");
  t || (t = o.type);
  let s = t.create(r, null, i || o.marks);
  if (o.isLeaf)
    return n.replaceWith(e, e + o.nodeSize, s);
  if (!t.validContent(o.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Je(e, e + o.nodeSize, e + 1, e + o.nodeSize - 1, new G(L.from(s), 0, 0), 1, !0));
}
function zt(n, e, t = 1, r) {
  let i = n.resolve(e), o = i.depth - t, s = r && r[r.length - 1] || i.parent;
  if (o < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !s.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let c = i.depth - 1, u = t - 2; c > o; c--, u--) {
    let d = i.node(c), h = i.index(c);
    if (d.type.spec.isolating)
      return !1;
    let f = d.content.cutByIndex(h, d.childCount), p = r && r[u + 1];
    p && (f = f.replaceChild(0, p.type.create(p.attrs)));
    let g = r && r[u] || d;
    if (!d.canReplace(h + 1, d.childCount) || !g.type.validContent(f))
      return !1;
  }
  let a = i.indexAfter(o), l = r && r[0];
  return i.node(o).canReplaceWith(a, a, l ? l.type : i.node(o + 1).type);
}
function vd(n, e, t = 1, r) {
  let i = n.doc.resolve(e), o = L.empty, s = L.empty;
  for (let a = i.depth, l = i.depth - t, c = t - 1; a > l; a--, c--) {
    o = L.from(i.node(a).copy(o));
    let u = r && r[c];
    s = L.from(u ? u.type.create(u.attrs, s) : i.node(a).copy(s));
  }
  n.step(new We(e, e, new G(o.append(s), t, t), !0));
}
function dn(n, e) {
  let t = n.resolve(e), r = t.index();
  return na(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function xd(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let o = e.child(i), s = o.type == r ? n.type.schema.nodes.text : o.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(o.marks))
      return !1;
  }
  return t.validEnd;
}
function na(n, e) {
  return !!(n && e && !n.isLeaf && xd(n, e));
}
function Qr(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let o, s, a = r.index(i);
    if (i == r.depth ? (o = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (o = r.node(i + 1), a++, s = r.node(i).maybeChild(a)) : (o = r.node(i).maybeChild(a - 1), s = r.node(i + 1)), o && !o.isTextblock && na(o, s) && r.node(i).canReplace(a, a + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function bd(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, o = n.doc.resolve(e - t), s = o.node().type;
  if (i && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(i);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = n.steps.length;
  if (r === !1) {
    let u = n.doc.resolve(e + t);
    ta(n, u.node(), u.before(), a);
  }
  s.inlineContent && Ki(n, e + t - 1, s, o.node().contentMatchAt(o.index()), r == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new We(c, l.map(e + t, -1), G.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    ea(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function wd(n, e, t) {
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
function ei(n, e, t = e, r = G.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), o = n.resolve(t);
  return ra(i, o, r) ? new We(e, t, r) : new kd(i, o, r).fit();
}
function ra(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class kd {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = L.empty;
    for (let i = 0; i <= e.depth; i++) {
      let o = e.node(i);
      this.frontier.push({
        type: o.type,
        match: o.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = L.from(e.node(i).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let c = this.findFittable();
      c ? this.placeNodes(c) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, r = this.$from, i = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!i)
      return null;
    let o = this.placed, s = r.depth, a = i.depth;
    for (; s && a && o.childCount == 1; )
      o = o.firstChild.content, s--, a--;
    let l = new G(o, s, a);
    return e > -1 ? new Je(r.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || r.pos != this.$to.pos ? new We(r.pos, i.pos, l) : null;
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
        r ? (o = ui(this.unplaced.content, r - 1).firstChild, i = o.content) : i = this.unplaced.content;
        let s = i.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, d = null;
          if (t == 1 && (s ? c.matchType(s.type) || (d = c.fillBefore(L.from(s), !1)) : o && l.compatibleContent(o.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, inject: d };
          if (t == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: o, wrap: u };
          if (o && c.matchType(o.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = ui(e, t);
    return !i.childCount || i.firstChild.isLeaf ? !1 : (this.unplaced = new G(e, t + 1, Math.max(r, i.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = ui(e, t);
    if (i.childCount <= 1 && t > 0) {
      let o = e.size - t <= t + i.size;
      this.unplaced = new G(qn(e, t - 1, 1), t - 1, o ? t - 1 : r);
    } else
      this.unplaced = new G(qn(e, t, 1), t, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: r, inject: i, wrap: o }) {
    for (; this.depth > t; )
      this.closeFrontierNode();
    if (o)
      for (let g = 0; g < o.length; g++)
        this.openFrontierNode(o[g]);
    let s = this.unplaced, a = r ? r.content : s.content, l = s.openStart - e, c = 0, u = [], { match: d, type: h } = this.frontier[t];
    if (i) {
      for (let g = 0; g < i.childCount; g++)
        u.push(i.child(g));
      d = d.matchFragment(i);
    }
    let f = a.size + e - (s.content.size - s.openEnd);
    for (; c < a.childCount; ) {
      let g = a.child(c), v = d.matchType(g.type);
      if (!v)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (d = v, u.push(ia(g.mark(h.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? f : -1)));
    }
    let p = c == a.childCount;
    p || (f = -1), this.placed = Yn(this.placed, t, L.from(u)), this.frontier[t].match = d, p && f < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = a; g < f; g++) {
      let x = v.lastChild;
      this.frontier.push({ type: x.type, match: x.contentMatchAt(x.childCount) }), v = x.content;
    }
    this.unplaced = p ? e == 0 ? G.empty : new G(qn(s.content, e - 1, 1), e - 1, f < 0 ? s.openEnd : e - 1) : new G(qn(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !di(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], o = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = di(e, t, i, r, o);
      if (s) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = di(e, a, c, l, !0);
          if (!u || u.childCount)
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
    t.fit.childCount && (this.placed = Yn(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), o = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, o);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = Yn(this.placed, this.depth, L.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(L.empty, !0);
    t.childCount && (this.placed = Yn(this.placed, this.frontier.length, t));
  }
}
function qn(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(qn(n.firstChild.content, e - 1, t)));
}
function Yn(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Yn(n.lastChild.content, e - 1, t)));
}
function ui(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function ia(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, ia(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(L.empty, !0)))), n.copy(r);
}
function di(n, e, t, r, i) {
  let o = n.node(e), s = i ? n.indexAfter(e) : n.index(e);
  if (s == o.childCount && !t.compatibleContent(o.type))
    return null;
  let a = r.fillBefore(o.content, !0, s);
  return a && !Sd(t, o.content, s) ? a : null;
}
function Sd(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Cd(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Nd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), o = n.doc.resolve(t);
  if (ra(i, o, r))
    return n.step(new We(e, t, r));
  let s = sa(i, o);
  s[s.length - 1] == 0 && s.pop();
  let a = -(i.depth + 1);
  s.unshift(a);
  for (let h = i.depth, f = i.pos - 1; h > 0; h--, f--) {
    let p = i.node(h).type.spec;
    if (p.defining || p.definingAsContext || p.isolating)
      break;
    s.indexOf(h) > -1 ? a = h : i.before(h) == f && s.splice(1, 0, -h);
  }
  let l = s.indexOf(a), c = [], u = r.openStart;
  for (let h = r.content, f = 0; ; f++) {
    let p = h.firstChild;
    if (c.push(p), f == r.openStart)
      break;
    h = p.content;
  }
  for (let h = u - 1; h >= 0; h--) {
    let f = c[h], p = Cd(f.type);
    if (p && !f.sameMarkup(i.node(Math.abs(a) - 1)))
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
        let y = i.node(v - 1), b = i.index(v - 1);
        if (y.canReplaceWith(b, b, p.type, p.marks))
          return n.replace(i.before(v), x ? o.after(v) : t, new G(oa(r.content, 0, r.openStart, f), f, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let h = s.length - 1; h >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); h--) {
    let f = s[h];
    f < 0 || (e = i.before(f), t = o.after(f));
  }
}
function oa(n, e, t, r, i) {
  if (e < t) {
    let o = n.firstChild;
    n = n.replaceChild(0, o.copy(oa(o.content, e + 1, t, r, o)));
  }
  if (e > r) {
    let o = i.contentMatchAt(0), s = o.fillBefore(n).append(n);
    n = s.append(o.matchFragment(s).fillBefore(L.empty, !0));
  }
  return n;
}
function Md(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = wd(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new G(L.from(r), 0, 0));
}
function Ed(n, e, t) {
  let r = n.doc.resolve(e), i = n.doc.resolve(t);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let s = r.sharedDepth(t), a = !1;
    for (let l = r.depth; l > s; l--)
      r.node(l).type.spec.isolating && (a = !0);
    for (let l = i.depth; l > s; l--)
      i.node(l).type.spec.isolating && (a = !0);
    if (!a) {
      for (let l = r.depth; l > 0 && e == r.start(l); l--)
        e = r.before(l);
      for (let l = i.depth; l > 0 && t == i.start(l); l--)
        t = i.before(l);
      r = n.doc.resolve(e), i = n.doc.resolve(t);
    }
  }
  let o = sa(r, i);
  for (let s = 0; s < o.length; s++) {
    let a = o[s], l = s == o.length - 1;
    if (l && a == 0 || r.node(a).type.contentMatch.validEnd)
      return n.delete(r.start(a), i.end(a));
    if (a > 0 && (l || r.node(a - 1).canReplace(r.index(a - 1), i.indexAfter(a - 1))))
      return n.delete(r.before(a), i.after(a));
  }
  for (let s = 1; s <= r.depth && s <= i.depth; s++)
    if (e - r.start(s) == r.depth - s && t > r.end(s) && i.end(s) - t != i.depth - s && r.start(s - 1) == i.start(s - 1) && r.node(s - 1).canReplace(r.index(s - 1), i.index(s - 1)))
      return n.delete(r.before(s), t);
  n.delete(e, t);
}
function sa(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let o = n.start(i);
    if (o < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (o == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == o - 1) && t.push(i);
  }
  return t;
}
class Tn extends it {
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
    for (let o in t.attrs)
      r[o] = t.attrs[o];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return He.fromReplace(e, this.pos, this.pos + 1, new G(L.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return pt.empty;
  }
  invert(e) {
    return new Tn(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Tn(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Tn(t.pos, t.attr, t.value);
  }
}
it.jsonID("attr", Tn);
class er extends it {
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
    return He.ok(r);
  }
  getMap() {
    return pt.empty;
  }
  invert(e) {
    return new er(this.attr, e.attrs[this.attr]);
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
    return new er(t.attr, t.value);
  }
}
it.jsonID("docAttr", er);
let Rn = class extends Error {
};
Rn = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
Rn.prototype = Object.create(Error.prototype);
Rn.prototype.constructor = Rn;
Rn.prototype.name = "TransformError";
class Td {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Wr();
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
      throw new Rn(t.failed);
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
      r && (e = i.map(e, 1), t = i.map(t, -1)), i.forEach((o, s, a, l) => {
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
  replace(e, t = e, r = G.empty) {
    let i = ei(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new G(L.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, G.empty);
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
    return Nd(this, e, t, r), this;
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
    return Md(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Ed(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return dd(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return bd(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return pd(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return md(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return yd(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new Tn(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new er(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new qt(e, t)), this;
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
      t.isInSet(r.marks) && this.step(new cn(e, t));
    else {
      let i = r.marks, o, s = [];
      for (; o = t.isInSet(i); )
        s.push(new cn(e, o)), i = o.removeFromSet(i);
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
    return vd(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return ld(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return cd(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return Ki(this, e, t, r), this;
  }
}
const fi = /* @__PURE__ */ Object.create(null);
class Le {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Ad(e.min(t), e.max(t))];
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
  replace(e, t = G.empty) {
    let r = t.content.lastChild, i = null;
    for (let a = 0; a < t.openEnd; a++)
      i = r, r = r.lastChild;
    let o = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(o);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? G.empty : t), a == 0 && To(e, o, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let r = e.steps.length, i = this.ranges;
    for (let o = 0; o < i.length; o++) {
      let { $from: s, $to: a } = i[o], l = e.mapping.slice(r), c = l.map(s.pos), u = l.map(a.pos);
      o ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, t), To(e, r, t.isInline ? -1 : 1));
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
    let i = e.parent.inlineContent ? new ft(e) : xn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let o = e.depth - 1; o >= 0; o--) {
      let s = t < 0 ? xn(e.node(0), e.node(o), e.before(o + 1), e.index(o), t, r) : xn(e.node(0), e.node(o), e.after(o + 1), e.index(o) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new St(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return xn(e, e, 0, 0, 1) || new St(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return xn(e, e, e.content.size, e.childCount, -1) || new St(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = fi[t.type];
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
    if (e in fi)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return fi[e] = t, t.prototype.jsonID = e, t;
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
class Ad {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Mo = !1;
function Eo(n) {
  !Mo && !n.parent.inlineContent && (Mo = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class ft extends Le {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Eo(e), Eo(t), super(e, t);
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
    let i = e.resolve(t.map(this.anchor));
    return new ft(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = G.empty) {
    if (super.replace(e, t), t == G.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof ft && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new ti(this.anchor, this.head);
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
      let o = Le.findFrom(t, r, !0) || Le.findFrom(t, -r, !0);
      if (o)
        t = o.$head;
      else
        return Le.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (Le.findFrom(e, -r, !0) || Le.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new ft(e, t);
  }
}
Le.jsonID("text", ft);
class ti {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new ti(e.map(this.anchor), e.map(this.head));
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
    let { deleted: r, pos: i } = t.mapResult(this.anchor), o = e.resolve(i);
    return r ? Le.near(o) : new De(o);
  }
  content() {
    return new G(L.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof De && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new _i(this.anchor);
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
class _i {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new ti(r, r) : new _i(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && De.isSelectable(r) ? new De(t) : Le.near(t);
  }
}
class St extends Le {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = G.empty) {
    if (t == G.empty) {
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
    return new St(e);
  }
  map(e) {
    return new St(e);
  }
  eq(e) {
    return e instanceof St;
  }
  getBookmark() {
    return Rd;
  }
}
Le.jsonID("all", St);
const Rd = {
  map() {
    return this;
  },
  resolve(n) {
    return new St(n);
  }
};
function xn(n, e, t, r, i, o = !1) {
  if (e.inlineContent)
    return ft.create(n, t);
  for (let s = r - (i > 0 ? 0 : 1); i > 0 ? s < e.childCount : s >= 0; s += i) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!o && De.isSelectable(a))
        return De.create(n, t - (i < 0 ? a.nodeSize : 0));
    } else {
      let l = xn(n, a, t + i, i < 0 ? a.childCount : 0, i, o);
      if (l)
        return l;
    }
    t += a.nodeSize * i;
  }
  return null;
}
function To(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof We || i instanceof Je))
    return;
  let o = n.mapping.maps[r], s;
  o.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), n.setSelection(Le.near(n.doc.resolve(s), t));
}
function Ao(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Nr {
  constructor(e, t, r) {
    this.name = e, this.init = Ao(t.init, r), this.apply = Ao(t.apply, r);
  }
}
new Nr("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Nr("selection", {
  init(n, e) {
    return n.selection || Le.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Nr("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Nr("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const aa = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function la(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const ca = (n, e, t) => {
  let r = la(n, t);
  if (!r)
    return !1;
  let i = ji(r);
  if (!i) {
    let s = r.blockRange(), a = s && Fn(s);
    return a == null ? !1 : (e && e(n.tr.lift(s, a).scrollIntoView()), !0);
  }
  let o = i.nodeBefore;
  if (va(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (In(o, "end") || De.isSelectable(o)))
    for (let s = r.depth; ; s--) {
      let a = ei(n.doc, r.before(s), r.after(s), G.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(In(o, "end") ? Le.findFrom(l.doc.resolve(l.mapping.map(i.pos, -1)), -1) : De.create(l.doc, i.pos - o.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - o.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, Id = (n, e, t) => {
  let r = la(n, t);
  if (!r)
    return !1;
  let i = ji(r);
  return i ? ua(n, i, e) : !1;
}, Od = (n, e, t) => {
  let r = fa(n, t);
  if (!r)
    return !1;
  let i = Wi(r);
  return i ? ua(n, i, e) : !1;
};
function ua(n, e, t) {
  let r = e.nodeBefore, i = r, o = e.pos - 1;
  for (; !i.isTextblock; o--) {
    if (i.type.spec.isolating)
      return !1;
    let u = i.lastChild;
    if (!u)
      return !1;
    i = u;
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
  let c = ei(n.doc, o, l, G.empty);
  if (!c || c.from != o || c instanceof We && c.slice.size >= l - o)
    return !1;
  if (t) {
    let u = n.tr.step(c);
    u.setSelection(ft.create(u.doc, o)), t(u.scrollIntoView());
  }
  return !0;
}
function In(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const da = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    o = ji(r);
  }
  let s = o && o.nodeBefore;
  return !s || !De.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(De.create(n.doc, o.pos - s.nodeSize)).scrollIntoView()), !0);
};
function ji(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function fa(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const ha = (n, e, t) => {
  let r = fa(n, t);
  if (!r)
    return !1;
  let i = Wi(r);
  if (!i)
    return !1;
  let o = i.nodeAfter;
  if (va(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (In(o, "start") || De.isSelectable(o))) {
    let s = ei(n.doc, r.before(), r.after(), G.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = n.tr.step(s);
        a.setSelection(In(o, "start") ? Le.findFrom(a.doc.resolve(a.mapping.map(i.pos)), 1) : De.create(a.doc, a.mapping.map(i.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return o.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + o.nodeSize).scrollIntoView()), !0) : !1;
}, pa = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, o = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    o = Wi(r);
  }
  let s = o && o.nodeAfter;
  return !s || !De.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(De.create(n.doc, o.pos)).scrollIntoView()), !0);
};
function Wi(n) {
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
const Dd = (n, e) => {
  let t = n.selection, r = t instanceof De, i;
  if (r) {
    if (t.node.isTextblock || !dn(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = Qr(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let o = n.tr.join(i);
    r && o.setSelection(De.create(o.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(o.scrollIntoView());
  }
  return !0;
}, zd = (n, e) => {
  let t = n.selection, r;
  if (t instanceof De) {
    if (t.node.isTextblock || !dn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Qr(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, $d = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), o = i && Fn(i);
  return o == null ? !1 : (e && e(n.tr.lift(i, o).scrollIntoView()), !0);
}, ma = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Hi(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const Fd = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), o = t.indexAfter(-1), s = Hi(i.contentMatchAt(o));
  if (!s || !i.canReplaceWith(o, o, s))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Le.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, ga = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof St || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let o = Hi(i.parent.contentMatchAt(i.indexAfter()));
  if (!o || !o.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, a = n.tr.insert(s, o.createAndFill());
    a.setSelection(ft.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, ya = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let o = t.before();
    if (zt(n.doc, o))
      return e && e(n.tr.split(o).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && Fn(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function Pd(n) {
  return (e, t) => {
    if (e.selection instanceof De && e.selection.node.isBlock) {
      let { $from: f } = e.selection;
      return !f.parentOffset || !zt(e.doc, f.pos) ? !1 : (t && t(e.tr.split(f.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof ft || e.selection instanceof St) && r.deleteSelection();
    let { $from: i } = r.selection, o = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let f = i.depth; ; f--)
      if (i.node(f).isBlock) {
        c = i.end(f) == i.pos + (i.depth - f), u = i.start(f) == i.pos - (i.depth - f), l = Hi(i.node(f - 1).contentMatchAt(i.indexAfter(f - 1))), s.unshift(c && l ? { type: l } : null), a = f;
        break;
      } else {
        if (f == 1)
          return !1;
        s.unshift(null);
      }
    let d = i.pos, h = zt(r.doc, d, s.length, s);
    if (h || (s[0] = l ? { type: l } : null, h = zt(r.doc, d, s.length, s)), !h)
      return !1;
    if (r.split(d, s.length, s), !c && u && i.node(a).type != l) {
      let f = r.mapping.slice(o), p = f.map(i.before(a)), g = r.doc.resolve(p);
      l && i.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(f.map(i.before(a)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Ld = Pd(), Bd = (n, e) => {
  let { $from: t, to: r } = n.selection, i, o = t.sharedDepth(r);
  return o == 0 ? !1 : (i = t.before(o), e && e(n.tr.setSelection(De.create(n.doc, i))), !0);
};
function Kd(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, o = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(o - 1, o) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(o, o + 1) || !(i.isTextblock || dn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function va(n, e, t, r) {
  let i = e.nodeBefore, o = e.nodeAfter, s, a, l = i.type.spec.isolating || o.type.spec.isolating;
  if (!l && Kd(n, e, t))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = i.contentMatchAt(i.childCount)).findWrapping(o.type)) && a.matchType(s[0] || o.type).validEnd) {
    if (t) {
      let f = e.pos + o.nodeSize, p = L.empty;
      for (let x = s.length - 1; x >= 0; x--)
        p = L.from(s[x].create(null, p));
      p = L.from(i.copy(p));
      let g = n.tr.step(new Je(e.pos - 1, f, e.pos, f, new G(p, 1, 0), s.length, !0)), v = g.doc.resolve(f + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == i.type && dn(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let u = o.type.spec.isolating || r > 0 && l ? null : Le.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), h = d && Fn(d);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(d, h).scrollIntoView()), !0;
  if (c && In(o, "start", !0) && In(i, "end")) {
    let f = i, p = [];
    for (; p.push(f), !f.isTextblock; )
      f = f.lastChild;
    let g = o, v = 1;
    for (; !g.isTextblock; g = g.firstChild)
      v++;
    if (f.canReplace(f.childCount, f.childCount, g.content)) {
      if (t) {
        let x = L.empty;
        for (let b = p.length - 1; b >= 0; b--)
          x = L.from(p[b].copy(x));
        let y = n.tr.step(new Je(e.pos - p.length, e.pos + o.nodeSize, e.pos + v, e.pos + o.nodeSize - v, new G(x, p.length, 0), 0, !0));
        t(y.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function xa(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, o = i.depth;
    for (; i.node(o).isInline; ) {
      if (!o)
        return !1;
      o--;
    }
    return i.node(o).isTextblock ? (t && t(e.tr.setSelection(ft.create(e.doc, n < 0 ? i.start(o) : i.end(o)))), !0) : !1;
  };
}
const _d = xa(-1), jd = xa(1);
function Wd(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o), a = s && Qs(s, n, e);
    return a ? (r && r(t.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function Ro(n, e = null) {
  return function(t, r) {
    let i = !1;
    for (let o = 0; o < t.selection.ranges.length && !i; o++) {
      let { $from: { pos: s }, $to: { pos: a } } = t.selection.ranges[o];
      t.doc.nodesBetween(s, a, (l, c) => {
        if (i)
          return !1;
        if (!(!l.isTextblock || l.hasMarkup(n, e)))
          if (l.type == n)
            i = !0;
          else {
            let u = t.doc.resolve(c), d = u.index();
            i = u.parent.canReplaceWith(d, d + 1, n);
          }
      });
    }
    if (!i)
      return !1;
    if (r) {
      let o = t.tr;
      for (let s = 0; s < t.selection.ranges.length; s++) {
        let { $from: { pos: a }, $to: { pos: l } } = t.selection.ranges[s];
        o.setBlockType(a, l, n, e);
      }
      r(o.scrollIntoView());
    }
    return !0;
  };
}
function qi(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
qi(aa, ca, da);
qi(aa, ha, pa);
qi(ma, ga, ya, Ld);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Hd(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: o } = t.selection, s = i.blockRange(o);
    if (!s)
      return !1;
    let a = r ? t.tr : null;
    return qd(a, s, n, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function qd(n, e, t, r = null) {
  let i = !1, o = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    o = new Kr(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Kr(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let a = Qs(o, t, r, e);
  return a ? (n && Yd(n, e, a, i, t), !0) : !1;
}
function Yd(n, e, t, r, i) {
  let o = L.empty;
  for (let u = t.length - 1; u >= 0; u--)
    o = L.from(t[u].type.create(t[u].attrs, o));
  n.step(new Je(e.start - (r ? 2 : 0), e.end, e.start, e.end, new G(o, 0, 0), t.length, !0));
  let s = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == i && (s = u + 1);
  let a = t.length - s, l = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, h = !0; u < d; u++, h = !1)
    !h && zt(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return n;
}
function Gd(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (s) => s.childCount > 0 && s.firstChild.type == n);
    return o ? t ? r.node(o.depth - 1).type == n ? Jd(e, t, n, o) : Vd(e, t, o) : !0 : !1;
  };
}
function Jd(n, e, t, r) {
  let i = n.tr, o = r.end, s = r.$to.end(r.depth);
  o < s && (i.step(new Je(o - 1, s, o, s, new G(L.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Kr(i.doc.resolve(r.$from.pos), i.doc.resolve(s), r.depth));
  const a = Fn(r);
  if (a == null)
    return !1;
  i.lift(r, a);
  let l = i.doc.resolve(i.mapping.map(o, -1) - 1);
  return dn(i.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && i.join(l.pos), e(i.scrollIntoView()), !0;
}
function Vd(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let f = t.end, p = t.endIndex - 1, g = t.startIndex; p > g; p--)
    f -= i.child(p).nodeSize, r.delete(f - 1, f + 1);
  let o = r.doc.resolve(t.start), s = o.nodeAfter;
  if (r.mapping.map(t.end) != t.start + o.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == i.childCount, c = o.node(-1), u = o.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? L.empty : L.from(i))))
    return !1;
  let d = o.pos, h = d + s.nodeSize;
  return r.step(new Je(d - (a ? 1 : 0), h + (l ? 1 : 0), d + 1, h - 1, new G((a ? L.empty : L.from(i.copy(L.empty))).append(l ? L.empty : L.from(i.copy(L.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Ud(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, o = r.blockRange(i, (c) => c.childCount > 0 && c.firstChild.type == n);
    if (!o)
      return !1;
    let s = o.startIndex;
    if (s == 0)
      return !1;
    let a = o.parent, l = a.child(s - 1);
    if (l.type != n)
      return !1;
    if (t) {
      let c = l.lastChild && l.lastChild.type == a.type, u = L.from(c ? n.create() : null), d = new G(L.from(n.create(null, L.from(a.type.create(null, u)))), c ? 3 : 1, 0), h = o.start, f = o.end;
      t(e.tr.step(new Je(h - (c ? 3 : 1), f, h, f, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function ba(n) {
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
var Xd = class wa {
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
    return Object.fromEntries(Object.entries(e).map(([a, l]) => [a, (...u) => {
      const d = l(...u)(s);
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
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, a = [], l = !!e, c = e || o.tr, u = () => (!l && t && !c.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(c), a.every((h) => h === !0)), d = {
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
    const { rawCommands: t, state: r } = this, i = !1, o = e || r.tr, s = this.buildProps(o, i);
    return {
      ...Object.fromEntries(Object.entries(t).map(([a, l]) => [a, (...c) => l(...c)({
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
    const e = wa.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (t, r) => {
      if (r !== "then")
        return r === "chain" ? t.chain : () => !1;
    } });
  }
  buildProps(e, t = !0) {
    const { rawCommands: r, editor: i, state: o } = this, { view: s } = i, a = {
      tr: e,
      editor: i,
      view: s,
      state: ba({
        state: o,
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
const Zd = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), Qd = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), ef = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: i } = r;
  return t && i.forEach(({ $from: o, $to: s }) => {
    n.doc.nodesBetween(o.pos, s.pos, (a, l) => {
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
}, tf = (n) => (e) => n(e), nf = () => ({ state: n, dispatch: e }) => ga(n, e), rf = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, o = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, o.content), r.setSelection(new Ze(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, of = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, r = t.$anchor.node();
  if (r.content.size > 0) return !1;
  const i = n.selection.$anchor;
  for (let o = i.depth; o > 0; o -= 1) if (i.node(o).type === r.type) {
    if (e) {
      const s = i.before(o), a = i.after(o);
      n.delete(s, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function rt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const sf = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = rt(n, t.schema), o = e.selection.$anchor;
  for (let s = o.depth; s > 0; s -= 1) if (o.node(s).type === i) {
    if (r) {
      const a = o.before(s), l = o.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, af = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, lf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Io = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return lf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, cf = (n, e, t) => ({
  from: Io(n, t, "left"),
  to: Io(e, t, "right")
}), uf = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = t.steps.length;
    r.forEach((o) => {
      const s = t.mapping.slice(i), a = t.doc.resolve(s.map(o.$from.pos)), l = t.doc.resolve(s.map(o.$to.pos)), { from: c, to: u } = cf(a, l, n.schema);
      t.deleteRange(c, u);
    }), t.selection.empty || t.setSelection(Ze.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, df = () => ({ commands: n }) => n.keyboardShortcut("Enter"), ff = () => ({ state: n, dispatch: e }) => Fd(n, e);
function hf(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Hr(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : hf(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function ka(n, e, t = {}) {
  return n.find((r) => r.type === e && Hr(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function Oo(n, e, t = {}) {
  return !!ka(n, e, t);
}
function Sa(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!ka([...r.node.marks], e, t)) return;
  let i = r.index, o = n.start() + r.offset, s = i + 1, a = o + r.node.nodeSize;
  for (; i > 0 && Oo([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, o -= n.parent.child(i).nodeSize;
  for (; s < n.parent.childCount && Oo([...n.parent.child(s).marks], e, t); )
    a += n.parent.child(s).nodeSize, s += 1;
  return {
    from: o,
    to: a
  };
}
function Gt(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const pf = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const o = Gt(n, r.schema), { doc: s, selection: a } = t, { $from: l, from: c, to: u } = a;
  if (i) {
    const d = Sa(l, o, e);
    if (d && d.from <= c && d.to >= u) {
      const h = Ze.create(s, d.from, d.to);
      t.setSelection(h);
    }
  }
  return !0;
}, mf = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Ca(n) {
  return n instanceof Ze;
}
function en(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function gf(n, e = null) {
  if (!e) return null;
  const t = Sn.atStart(n), r = Sn.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, o = r.to;
  return e === "all" ? Ze.create(n, en(0, i, o), en(n.content.size, i, o)) : Ze.create(n, en(e, i, o), en(e, i, o));
}
function Do() {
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
function yf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const vf = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: o }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (qr() || Do()) && r.dom.focus(), yf() && !qr() && !Do() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (o && n === null && !Ca(t.state.selection))
    return s(), !0;
  const a = gf(i.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return o && (l || i.setSelection(a), l && i.storedMarks && i.setStoredMarks(i.storedMarks), s()), !0;
}, xf = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), bf = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), Na = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && Na(r);
  }
  return n;
};
function Mr(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Na(t);
}
function Ma(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function On(n, e, t) {
  if (Ma(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return L.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const o = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && o.check(), o;
  } catch (o) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: o });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", o), On("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new ed({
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
      if (t.slice ? En.fromSchema(l).parseSlice(Mr(n), t.parseOptions) : En.fromSchema(l).parse(Mr(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const o = En.fromSchema(e);
    return t.slice ? o.parseSlice(Mr(n), t.parseOptions).content : o.parse(Mr(n), t.parseOptions);
  }
  return On("", e, t);
}
function Ea(n) {
  return !("type" in n);
}
function Ta(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof We || i instanceof Je)) return;
  const o = n.mapping.maps[r];
  let s = 0;
  o.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), n.setSelection(Sn.near(n.doc.resolve(s), t));
}
const wf = (n, e, t) => ({ tr: r, dispatch: i, editor: o }) => {
  if (i) {
    t = {
      parseOptions: o.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let a;
    const l = (v) => {
      o.emit("contentError", {
        editor: o,
        error: v,
        disableCollaboration: () => {
          "collaboration" in o.storage && typeof o.storage.collaboration == "object" && o.storage.collaboration && (o.storage.collaboration.isDisabled = !0);
        }
      });
    }, c = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !o.options.enableContentCheck && o.options.emitContentError) try {
      On(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      l(v);
    }
    try {
      var s;
      a = On(e, o.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : o.options.enableContentCheck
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
    const p = Ea(a) ? a.content : [a];
    if (p.forEach((v) => {
      v.check(), h = h ? v.isText && v.marks.length === 0 : !1, f = f ? v.isBlock : !1;
    }), u === d && f) {
      const { parent: v } = r.doc.resolve(u);
      v.isTextblock && !v.type.spec.code && !v.childCount && (u -= 1, d += 1);
    }
    let g;
    if (h)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : Ma(e) ? g = p.map((v) => {
        var x;
        return (x = v.text) !== null && x !== void 0 ? x : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = L.from(p);
      const v = r.doc.resolve(u), x = v.node(), y = v.parentOffset === 0, b = x.isText || x.isTextblock, S = x.content.size > 0;
      y && b && S && f && (u = Math.max(0, u - 1)), r.replaceWith(u, d, p);
    }
    t.updateSelection && Ta(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function Aa(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const kf = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: o, content: s, updateSelection: a = !0 } = n;
  let l;
  typeof i == "number" ? l = e.doc.resolve(i) : i ? l = i : l = e.selection.$from;
  const c = Aa(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = o ? Object.fromEntries(Object.entries(o).filter(([f]) => u.includes(f))) : {};
  let h;
  if (s) {
    const f = On(s, r.schema);
    h = c.createAndFill(d, f);
  } else h = c.createAndFill(d);
  return h ? (t && (e.insert(l.pos, h), a && Ta(e, e.steps.length - 1, -1)), !0) : !1;
}, Sf = () => ({ state: n, dispatch: e }) => Dd(n, e), Cf = () => ({ state: n, dispatch: e }) => zd(n, e), Nf = () => ({ state: n, dispatch: e }) => ca(n, e), Mf = () => ({ state: n, dispatch: e }) => ha(n, e), Ef = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Qr(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Tf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Qr(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Af = () => ({ state: n, dispatch: e }) => Id(n, e), Rf = () => ({ state: n, dispatch: e }) => Od(n, e);
function Ra() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function If(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, i, o, s;
  for (let a = 0; a < e.length - 1; a += 1) {
    const l = e[a];
    if (/^(cmd|meta|m)$/i.test(l)) s = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) i = !0;
    else if (/^s(hift)?$/i.test(l)) o = !0;
    else if (/^mod$/i.test(l))
      qr() || Ra() ? s = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), o && (t = `Shift-${t}`), t;
}
const Of = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const o = If(n).split(/-(?!$)/), s = o.find((c) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(c)), a = new KeyboardEvent("keydown", {
    key: s === "Space" ? " " : s,
    altKey: o.includes("Alt"),
    ctrlKey: o.includes("Ctrl"),
    metaKey: o.includes("Meta"),
    shiftKey: o.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), l = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (c) => c(t, a));
  });
  return l == null || l.steps.forEach((c) => {
    const u = c.map(r.mapping);
    u && i && r.maybeStep(u);
  }), !0;
};
function Yi(n, e, t = {}) {
  const { from: r, to: i, empty: o } = n.selection, s = e ? rt(e, n.schema) : null, a = [];
  n.doc.nodesBetween(r, i, (u, d) => {
    if (u.isText) return;
    const h = Math.max(r, d), f = Math.min(i, d + u.nodeSize);
    a.push({
      node: u,
      from: h,
      to: f
    });
  });
  const l = i - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => Hr(u.node.attrs, t, { strict: !1 }));
  return o ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const Df = (n, e = {}) => ({ state: t, dispatch: r }) => Yi(t, rt(n, t.schema), e) ? $d(t, r) : !1, zf = () => ({ state: n, dispatch: e }) => ya(n, e), $f = (n) => ({ state: e, dispatch: t }) => {
  const r = rt(n, e.schema);
  return Gd(r)(e, t);
}, Ff = () => ({ state: n, dispatch: e }) => ma(n, e);
function Ia(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function zo(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const Pf = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = Ia(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = rt(n, r.schema)), a === "mark" && (s = Gt(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      o && o === u.type && (l = !0, i && t.setNodeMarkup(d, void 0, zo(u.attrs, e))), s && u.marks.length && u.marks.forEach((h) => {
        s === h.type && (l = !0, i && t.addMark(d, d + u.nodeSize, s.create(zo(h.attrs, e))));
      });
    });
  }), l;
}, Lf = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Bf = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Kl(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Kf = () => ({ state: n, dispatch: e }) => da(n, e), _f = () => ({ state: n, dispatch: e }) => pa(n, e), jf = () => ({ state: n, dispatch: e }) => Bd(n, e), Wf = () => ({ state: n, dispatch: e }) => jd(n, e), Hf = () => ({ state: n, dispatch: e }) => _d(n, e);
function qf(n, e, t = {}, r = {}) {
  return On(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Yf = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: o, dispatch: s, commands: a }) => {
  const { doc: l } = o;
  if (r.preserveWhitespace !== "full") {
    const c = qf(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (s) {
      const u = Ea(c) ? c.content : [c];
      o.replaceWith(0, l.content.size, u).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return s && o.setMeta("preventUpdate", !t), a.insertContentAt({
    from: 0,
    to: l.content.size
  }, n, {
    parseOptions: r,
    errorOnInvalidContent: e ?? i.options.enableContentCheck
  });
};
function Gf(n, e) {
  const t = Gt(e, n.schema), { from: r, to: i, empty: o } = n.selection, s = [];
  o ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function Jf(n, e) {
  const t = new Td(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function Vf(n, e) {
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
function Gi(n) {
  return (e) => Vf(e.$from, n);
}
function tr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? tr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? tr(n.parent, e, t) : null
  }) : n.config[e];
}
function Uf(n) {
  return typeof n == "function";
}
function Ei(n, e = void 0, ...t) {
  return Uf(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Oa(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function Xf(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: o = `

`, textSerializers: s = {} } = t || {};
  let a = "";
  return n.nodesBetween(r, i, (l, c, u, d) => {
    l.isBlock && c > r && (a += o);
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
      a += l == null || (f = l.text) === null || f === void 0 ? void 0 : f.slice(Math.max(r, c) - c, i - c);
    }
  }), a;
}
function Zf(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Qf(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function eh(n) {
  const e = Qf(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, o) => o !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function th(n) {
  const { mapping: e, steps: t } = n, r = [];
  return e.maps.forEach((i, o) => {
    const s = [];
    if (i.ranges.length)
      i.forEach((a, l) => {
        s.push({
          from: a,
          to: l
        });
      });
    else {
      const { from: a, to: l } = t[o];
      if (a === void 0 || l === void 0) return;
      s.push({
        from: a,
        to: l
      });
    }
    s.forEach(({ from: a, to: l }) => {
      const c = e.slice(o).map(a, -1), u = e.slice(o).map(l), d = e.invert().map(c, -1), h = e.invert().map(u);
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
  }), eh(r);
}
function Or(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((o) => o.type === e && o.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
function nh(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, o = e ? Gt(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => o ? o.name === u.type.name : !0).find((u) => Hr(u.attrs, t, { strict: !1 }));
  let s = 0;
  const a = [];
  if (i.forEach(({ $from: u, $to: d }) => {
    const h = u.pos, f = d.pos;
    n.doc.nodesBetween(h, f, (p, g) => {
      if (o && p.inlineContent && !p.type.allowsMarkType(o)) return !1;
      if (!p.isText && !p.marks.length) return;
      const v = Math.max(h, g), x = Math.min(f, g + p.nodeSize), y = x - v;
      s += y, a.push(...p.marks.map((b) => ({
        mark: b,
        from: v,
        to: x
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => o ? o.name === u.mark.type.name : !0).filter((u) => Hr(u.mark.attrs, t, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => o ? u.mark.type !== o && u.mark.type.excludes(o) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function hi(n, e) {
  const { nodeExtensions: t } = Oa(e), r = t.find((o) => o.name === n);
  if (!r) return !1;
  const i = Ei(tr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function Da(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      i !== !1 && (Da(o, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function rh(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (Ca(r) && (i = r.$cursor), i) {
    var o;
    const a = (o = n.storedMarks) !== null && o !== void 0 ? o : i.marks();
    return i.parent.type.allowsMarkType(t) && (!!t.isInSet(a) || !a.some((l) => l.type.excludes(t)));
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
const ih = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = t, { empty: s, ranges: a } = o, l = Gt(n, r.schema);
  if (i)
    if (s) {
      const c = Gf(r, l);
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
  return rh(r, t, l);
}, oh = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), sh = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const o = rt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), o.isTextblock ? i().command(({ commands: a }) => Ro(o, {
    ...s,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => Ro(o, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, ah = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = en(n, 0, r.content.size), o = st.create(r, i);
    e.setSelection(o);
  }
  return !0;
}, lh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: o } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = o.from, a = o.to), i && t.doc.nodesBetween(s, a, (l, c) => {
    l.isText || t.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, ch = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: o } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Ze.atStart(r).from, a = Ze.atEnd(r).to, l = en(i, s, a), c = en(o, s, a), u = Ze.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, uh = (n) => ({ state: e, dispatch: t }) => {
  const r = rt(n, e.schema);
  return Ud(r)(e, t);
};
function $o(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e == null ? void 0 : e.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const dh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: o, doc: s } = e, { $from: a, $to: l } = o, c = i.extensionManager.attributes, u = Or(c, a.node().type.name, a.node().attrs);
  if (o instanceof st && o.node.isBlock)
    return !a.parentOffset || !zt(s, a.pos) ? !1 : (r && (n && $o(t, i.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, h = a.depth === 0 ? void 0 : Aa(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let f = d && h ? [{
    type: h,
    attrs: u
  }] : void 0, p = zt(e.doc, e.mapping.map(a.pos), 1, f);
  if (!f && !p && zt(e.doc, e.mapping.map(a.pos), 1, h ? [{ type: h }] : void 0) && (p = !0, f = h ? [{
    type: h,
    attrs: u
  }] : void 0), r) {
    if (p && (o instanceof Ze && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, f), h && !d && !a.parentOffset && a.parent.type !== h)) {
      const g = e.mapping.map(a.before()), v = e.doc.resolve(g);
      a.node(-1).canReplaceWith(v.index(), v.index() + 1, h) && e.setNodeMarkup(e.mapping.map(a.before()), h);
    }
    n && $o(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return p;
}, fh = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: o }) => {
  const s = rt(n, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = o.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (i) {
      var h;
      let x = L.empty;
      const y = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let k = a.depth - y; k >= a.depth - 3; k -= 1) x = L.from(a.node(k).copy(x));
      const b = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, S = {
        ...Or(d, a.node().type.name, a.node().attrs),
        ...e
      }, w = ((h = s.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(S)) || void 0;
      x = x.append(L.from(s.createAndFill(null, w) || void 0));
      const C = a.before(a.depth - (y - 1));
      t.replace(C, a.after(-b), new G(x, 4 - y, 0));
      let R = -1;
      t.doc.nodesBetween(C, t.doc.content.size, (k, M) => {
        if (R > -1) return !1;
        k.isTextblock && k.content.size === 0 && (R = M + 1);
      }), R > -1 && t.setSelection(Ze.near(t.doc.resolve(R))), t.scrollIntoView();
    }
    return !0;
  }
  const f = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, p = {
    ...Or(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...Or(d, a.node().type.name, a.node().attrs),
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
  if (i) {
    const { selection: x, storedMarks: y } = r, { splittableMarks: b } = o.extensionManager, S = y || x.$to.parentOffset && x.$from.marks();
    if (t.split(a.pos, 2, v).scrollIntoView(), !S || !i) return !0;
    const w = S.filter((C) => b.includes(C.type.name));
    t.ensureMarks(w);
  }
  return !0;
};
function Fo(n) {
  return !n || n === "1" ? null : n;
}
function za(n, e) {
  return Fo(n) === Fo(e);
}
const pi = (n, e) => {
  const t = Gi((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && dn(n.doc, t.pos)) || !za(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(t.pos), !0;
}, mi = (n, e) => {
  const t = Gi((o) => o.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === (i == null ? void 0 : i.type) && dn(n.doc, r)) || !za(t.node.attrs.type, i == null ? void 0 : i.attrs.type) || n.join(r), !0;
};
function hh(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return Ze.between(r, i);
}
const ph = (n, e, t, r = {}) => ({ editor: i, tr: o, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: h } = i.extensionManager, f = rt(n, s.schema), p = rt(e, s.schema), { selection: g, storedMarks: v } = s, { $from: x, $to: y } = g, b = x.blockRange(y), S = v || g.$to.parentOffset && g.$from.marks();
  if (!b) return !1;
  const w = Gi((H) => hi(H.type.name, d))(g), C = g.from === 0 && g.to === s.doc.content.size, R = s.doc.content.content, k = R.length === 1 ? R[0] : null, M = C && k && hi(k.type.name, d) ? {
    node: k,
    pos: 0
  } : null, D = w ?? M, $ = !!w && b.depth >= 1 && b.depth - w.depth <= 1, K = !!M;
  if (($ || K) && D) {
    if (D.node.type === f)
      return C && K ? l().command(({ tr: H, dispatch: I }) => {
        const B = hh(H);
        return B ? (H.setSelection(B), I && I(H), !0) : !1;
      }).liftListItem(p).run() : c.liftListItem(p);
    if (hi(D.node.type.name, d) && f.validContent(D.node.content)) return l().command(() => (o.setNodeMarkup(D.pos, f), !0)).command(() => pi(o, f)).command(() => mi(o, f)).run();
  }
  return !t || !S || !a ? l().command(() => u().wrapInList(f, r) ? !0 : c.clearNodes()).wrapInList(f, r).command(() => pi(o, f)).command(() => mi(o, f)).run() : l().command(() => {
    const H = u().wrapInList(f, r), I = S.filter((B) => h.includes(B.type.name));
    return o.ensureMarks(I), H ? !0 : c.clearNodes();
  }).wrapInList(f, r).command(() => pi(o, f)).command(() => mi(o, f)).run();
}, mh = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: o = !1 } = t, s = Gt(n, r.schema);
  return nh(r, s, e) ? i.unsetMark(s, { extendEmptyMarkRange: o }) : i.setMark(s, e);
}, gh = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const o = rt(n, r.schema), s = rt(e, r.schema), a = Yi(r, o, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? i.setNode(s, l) : i.setNode(o, {
    ...l,
    ...t
  });
}, yh = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = rt(n, t.schema);
  return Yi(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, vh = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const i = t[r];
    let o;
    if (i.spec.isInputRules && (o = i.getState(n))) {
      if (e) {
        const s = n.tr, a = o.transform;
        for (let l = a.steps.length - 1; l >= 0; l -= 1) s.step(a.steps[l].invert(a.docs[l]));
        if (o.text) {
          const l = s.doc.resolve(o.from).marks();
          s.replaceWith(o.from, o.to, n.schema.text(o.text, l));
        } else s.delete(o.from, o.to);
      }
      return !0;
    }
  }
  return !1;
}, xh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { ignoreClearable: i = !1 } = n, { selection: o } = e, { empty: s, ranges: a } = o;
  if (s) return !0;
  const { nonClearableMarks: l } = r.extensionManager;
  if (t) {
    const c = Object.values(r.schema.marks).filter((u) => i || !l.includes(u.name));
    a.forEach((u) => {
      for (const d of c) e.removeMark(u.$from.pos, u.$to.pos, d);
    });
  }
  return !0;
}, bh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: o = !1 } = e, { selection: s } = t, a = Gt(n, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!i) return !0;
  if (c && o) {
    var d;
    let { from: h, to: f } = s;
    const p = Sa(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    p && (h = p.from, f = p.to), t.removeMark(h, f, a);
  } else u.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, wh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let o, s;
  return typeof n == "number" ? (o = n, s = n) : n && "from" in n && "to" in n ? (o = n.from, s = n.to) : (o = i.from, s = i.to), r && e.doc.nodesBetween(o, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, kh = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let o = null, s = null;
  const a = Ia(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (o = rt(n, r.schema)), a === "mark" && (s = Gt(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    const u = c.$from.pos, d = c.$to.pos;
    let h, f, p, g;
    t.selection.empty ? r.doc.nodesBetween(u, d, (v, x) => {
      o && o === v.type && (l = !0, p = Math.max(x, u), g = Math.min(x + v.nodeSize, d), h = x, f = v);
    }) : r.doc.nodesBetween(u, d, (v, x) => {
      x < u && o && o === v.type && (l = !0, p = Math.max(x, u), g = Math.min(x + v.nodeSize, d), h = x, f = v), x >= u && x <= d && (o && o === v.type && (l = !0, i && t.setNodeMarkup(x, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((y) => {
        if (s === y.type && (l = !0, i)) {
          const b = Math.max(x, u), S = Math.min(x + v.nodeSize, d);
          t.addMark(b, S, s.create({
            ...y.attrs,
            ...e
          }));
        }
      }));
    }), f && (h !== void 0 && i && t.setNodeMarkup(h, void 0, {
      ...f.attrs,
      ...e
    }), s && f.marks.length && f.marks.forEach((v) => {
      s === v.type && i && t.addMark(p, g, s.create({
        ...v.attrs,
        ...e
      }));
    }));
  }), l;
}, Sh = new wt("__tiptap_decorations__"), Ch = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Sh, {
  type: "force",
  name: n
}), !0), Nh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = rt(n, t.schema);
  return Wd(i, e)(t, r);
}, Mh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = rt(n, t.schema);
  return Hd(i, e)(t, r);
};
var Eh = /* @__PURE__ */ Pu({
  blur: () => Zd,
  clearContent: () => Qd,
  clearNodes: () => ef,
  command: () => tf,
  createParagraphNear: () => nf,
  cut: () => rf,
  deleteCurrentNode: () => of,
  deleteNode: () => sf,
  deleteRange: () => af,
  deleteSelection: () => uf,
  enter: () => df,
  exitCode: () => ff,
  extendMarkRange: () => pf,
  first: () => mf,
  focus: () => vf,
  forEach: () => xf,
  insertContent: () => bf,
  insertContentAt: () => wf,
  insertDefaultBlock: () => kf,
  joinBackward: () => Nf,
  joinDown: () => Cf,
  joinForward: () => Mf,
  joinItemBackward: () => Ef,
  joinItemForward: () => Tf,
  joinTextblockBackward: () => Af,
  joinTextblockForward: () => Rf,
  joinUp: () => Sf,
  keyboardShortcut: () => Of,
  lift: () => Df,
  liftEmptyBlock: () => zf,
  liftListItem: () => $f,
  newlineInCode: () => Ff,
  resetAttributes: () => Pf,
  scrollIntoView: () => Lf,
  selectAll: () => Bf,
  selectNodeBackward: () => Kf,
  selectNodeForward: () => _f,
  selectParentNode: () => jf,
  selectTextblockEnd: () => Wf,
  selectTextblockStart: () => Hf,
  setContent: () => Yf,
  setMark: () => ih,
  setMeta: () => oh,
  setNode: () => sh,
  setNodeSelection: () => ah,
  setTextDirection: () => lh,
  setTextSelection: () => ch,
  sinkListItem: () => uh,
  splitBlock: () => dh,
  splitListItem: () => fh,
  toggleList: () => ph,
  toggleMark: () => mh,
  toggleNode: () => gh,
  toggleWrap: () => yh,
  undoInputRule: () => vh,
  unsetAllMarks: () => xh,
  unsetMark: () => bh,
  unsetTextDirection: () => wh,
  updateAttributes: () => kh,
  updateDecorations: () => Ch,
  wrapIn: () => Nh,
  wrapInList: () => Mh
});
typeof process < "u" && process.env.NODE_ENV;
function Th(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Er(n) {
  return Th(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function $a(n, e) {
  const t = { ...n };
  return Er(n) && Er(e) && Object.keys(e).forEach((r) => {
    Er(e[r]) && Er(n[r]) ? t[r] = $a(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Fa = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Ei(tr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Ei(tr(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => $a(this.options, n)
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
}, Ah = class Pa extends Fa {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Pa(t);
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: r } = e.state, i = e.state.selection.$from;
    if (i.pos === i.end()) {
      const o = i.marks();
      if (!o.find((a) => (a == null ? void 0 : a.type.name) === t.name)) return !1;
      const s = o.find((a) => (a == null ? void 0 : a.type.name) === t.name);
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
}, mt = class La extends Fa {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new La(t);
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
      key: new wt("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, o = Zf(t), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: o
        };
        return [...i.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => Xf(r, {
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
    return { ...Eh };
  }
});
mt.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var o, s, a;
      if ((o = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, n)) !== null && o !== void 0 ? o : n.getMeta("y-sync$")) return;
      const l = Jf(n.before, [n, ...e]);
      th(l).forEach((u) => {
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
        if (u instanceof kt) {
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
    !((t = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && t !== void 0) || t ? setTimeout(i, 0) : i();
  }
});
mt.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new At({
      key: new wt("tiptapDrop"),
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
      key: new wt("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Rh = new wt("focusEvents");
mt.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new At({
      key: Rh,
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
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: h, parent: f } = d, p = d.parent.isTextblock && h > 0 ? a.doc.resolve(h - 1) : d, g = p.parent.type.spec.isolating, v = d.pos - d.parentOffset, x = g && p.parent.childCount === 1 ? v === d.pos : Sn.atStart(c).from === h;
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
    return qr() || Ra() ? o : i;
  },
  addProseMirrorPlugins() {
    return [new At({
      key: new wt("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((f) => f.getMeta("composition"))) return;
        const r = n.some((f) => f.docChanged) && !e.doc.eq(t.doc), i = n.some((f) => f.getMeta("preventClearDocument"));
        if (!r || i) return;
        const { empty: o, from: s, to: a } = e.selection, l = Sn.atStart(e.doc).from, c = Sn.atEnd(e.doc).to;
        if (o || !(s === l && a === c) || !Da(t.doc)) return;
        const u = t.tr, d = ba({
          state: t,
          transaction: u
        }), { commands: h } = new Xd({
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
      key: new wt("tiptapPaste"),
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
      key: new wt("tabindex"),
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
    const { nodeExtensions: n } = Oa(this.extensions);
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
      key: new wt("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const Ih = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), Oh = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Dh = /^(https?:\/\/|mailto:)/i;
function zh(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const i = t.slice(0, r).trim().toLowerCase(), o = t.slice(r + 1).trim();
    Oh.has(i) && o && e.push(`${i}: ${o}`);
  }
  return e.join("; ");
}
function Ti(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(Ti(l));
    return a;
  };
  if (!Ih.has(t)) return r();
  if (t === "a") {
    const a = e.getAttribute("href") || "";
    if (!Dh.test(a)) return r();
  }
  const i = document.createElement(t), o = e.getAttribute("style"), s = zh(o || "");
  if (s && i.setAttribute("style", s), t === "span") {
    const a = e.getAttribute("data-text-style");
    a && i.setAttribute("data-text-style", a);
  }
  if (t === "a") {
    i.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && i.setAttribute("target", a), l && i.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) i.appendChild(Ti(a));
  return i;
}
function Ba(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function $h(n) {
  const e = Ba(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(Ti(s));
  const i = document.createElement("div");
  return i.appendChild(r), i.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Km(n) {
  const e = Ba(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function _m(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Fh(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Po(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const Ph = { text: "#52525b" }, Lh = ({ node: n, selected: e, extension: t, editor: r, view: i, getPos: o }) => {
  var h;
  const s = n.attrs.field ?? "", a = t.options, l = ((h = a.resolve) == null ? void 0 : h.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? Ph, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ m(
    Pl,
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
        const p = typeof o == "function" ? o() : null;
        if (p == null) return;
        const g = f.currentTarget.getBoundingClientRect();
        if (i.state.selection instanceof st && i.state.selection.from === p) {
          const w = r.commands.activateTokenPart;
          if (w != null && w(p)) {
            (b = a.onTokenClick) == null || b.call(a, s, g, p);
            return;
          }
        }
        const x = i.state.doc.resolve(p), y = x.nodeAfter;
        y && st.isSelectable(y) && i.dispatch(i.state.tr.setSelection(new st(x))), (S = a.onTokenClick) == null || S.call(a, s, g, p);
      },
      children: d ? /* @__PURE__ */ m("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, Bh = Ul.extend({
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
    return Fl(Lh);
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
    return ["span", $l({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
});
function Be(n) {
  var e;
  return !!n && ((e = n.type) == null ? void 0 : e.name) === "token";
}
function nr(n) {
  var e;
  return Be(n) ? String(((e = n.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function Kh(n, e) {
  const t = n.resolve(e);
  if (!Be(t.nodeAfter)) return null;
  const r = t.parent;
  let i = t.parentOffset, o = 0;
  for (; o < r.childCount && i !== 0; ) {
    const a = r.child(o);
    if (i < a.nodeSize) return null;
    i -= a.nodeSize, o++;
  }
  if (i !== 0) return null;
  const s = r.maybeChild(o);
  return Be(s) ? { parent: r, index: o, node: s } : null;
}
function un(n, e, t) {
  return Be(n) && Be(e) && t(nr(n), nr(e));
}
function Dt(n, e, t) {
  const r = Kh(n, e);
  if (!r) return null;
  const { parent: i, index: o } = r;
  let s = o, a = o;
  for (; s > 0; ) {
    const f = i.maybeChild(s - 1), p = i.maybeChild(s);
    if (!un(f, p, t)) break;
    s--;
  }
  for (; a + 1 < i.childCount; ) {
    const f = i.maybeChild(a), p = i.maybeChild(a + 1);
    if (!un(f, p, t)) break;
    a++;
  }
  let l = e;
  for (let f = o - 1; f >= s; f--) l -= i.child(f).nodeSize;
  let c = e + i.child(o).nodeSize;
  for (let f = o + 1; f <= a; f++) c += i.child(f).nodeSize;
  const u = [], d = [];
  let h = l;
  for (let f = s; f <= a; f++)
    u.push(h), d.push(nr(i.child(f))), h += i.child(f).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function bn(n, e, t) {
  const r = n.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : un(r.nodeBefore, r.nodeAfter, t);
}
function wn(n, e, t) {
  const r = n.resolve(e), i = r.nodeBefore, o = r.nodeAfter;
  return un(i, o, t) ? Dt(n, e - i.nodeSize, t) : Be(o) ? Dt(n, e, t) : Be(i) ? Dt(n, e - i.nodeSize, t) : null;
}
function Ai(n, e, t) {
  const r = n.resolve(e), i = r.nodeAfter, o = r.nodeBefore;
  return !Be(i) || !un(o, i, t) ? null : nr(o);
}
function _h(n, e) {
  const t = /* @__PURE__ */ new Map();
  return n.descendants((r, i, o, s) => {
    if (r.type.name !== "token") return;
    const a = o == null ? void 0 : o.maybeChild(s - 1), l = o == null ? void 0 : o.maybeChild(s + 1);
    return t.set(i, {
      linkedPrev: un(a, r, e),
      linkedNext: un(r, l, e)
    }), !1;
  }), t;
}
function jh(n, e, t, r) {
  if (e == null || !t || !r || t.left === 0 && t.right === 0 && r.left === 0 && r.right === 0) return n.start;
  const i = Math.min(t.left, r.left), o = Math.max(t.right, r.right);
  return e < (i + o) / 2 ? n.start : n.end;
}
function Wh(n, e, t, r, i) {
  var l, c, u, d;
  if (e.kind === "node") {
    const h = n.nodeAt(e.pos);
    if (!Be(h)) return null;
    const f = Dt(n, e.pos, i);
    if (!f || f.positions.length <= 1) return null;
    const p = f.positions.indexOf(e.pos);
    return p < 0 ? null : r ? t === "ArrowLeft" ? { kind: "text", anchor: e.pos + h.nodeSize, head: f.start } : { kind: "text", anchor: e.pos, head: f.end } : t === "ArrowLeft" ? p > 0 ? { kind: "node", pos: f.positions[p - 1] } : { kind: "text", anchor: f.start, head: f.start } : p < f.positions.length - 1 ? { kind: "node", pos: f.positions[p + 1] } : { kind: "text", anchor: f.end, head: f.end };
  }
  const { anchor: o, head: s } = e;
  if (!r) {
    if (!e.empty) return null;
    const h = e.from;
    let f = null;
    if (t === "ArrowLeft")
      if (bn(n, h, i))
        f = ((l = wn(n, h, i)) == null ? void 0 : l.start) ?? null;
      else {
        const p = n.resolve(h).nodeBefore;
        if (Be(p)) {
          const g = Dt(n, h - p.nodeSize, i);
          g && g.positions.length > 1 && g.end === h && (f = g.start);
        }
      }
    else if (bn(n, h, i))
      f = ((c = wn(n, h, i)) == null ? void 0 : c.end) ?? null;
    else {
      const p = n.resolve(h).nodeAfter;
      if (Be(p)) {
        const g = Dt(n, h, i);
        g && g.positions.length > 1 && g.start === h && (f = g.end);
      }
    }
    return f == null ? null : { kind: "text", anchor: f, head: f };
  }
  let a = null;
  if (t === "ArrowLeft")
    if (bn(n, s, i))
      a = ((u = wn(n, s, i)) == null ? void 0 : u.start) ?? null;
    else {
      const h = n.resolve(s).nodeBefore;
      if (Be(h)) {
        const f = Dt(n, s - h.nodeSize, i);
        f && f.positions.length > 1 && f.end === s && (a = f.start);
      }
    }
  else if (bn(n, s, i))
    a = ((d = wn(n, s, i)) == null ? void 0 : d.end) ?? null;
  else {
    const h = n.resolve(s).nodeAfter;
    if (Be(h)) {
      const f = Dt(n, s, i);
      f && f.positions.length > 1 && f.start === s && (a = f.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: o, head: a };
}
function Lo(n, e, t) {
  if (e.kind === "node") {
    const a = n.nodeAt(e.pos);
    return Be(a) && Ai(n, e.pos, t) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: i } = e;
  if (r >= i) return null;
  const o = n.nodeAt(r);
  if (!Be(o)) return null;
  if (r + o.nodeSize === i)
    return Ai(n, r, t) != null ? r : null;
  const s = Dt(n, r, t);
  return s && s.start === r && s.end === i && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Hh(n, e, t = !0) {
  if (!t || !e) return [];
  const r = /* @__PURE__ */ new Map(), i = (o, s) => r.set(`${o}:${s}`, { from: o, to: s });
  return n.descendants((o, s) => {
    var c;
    if (((c = o.type) == null ? void 0 : c.name) !== "token") return;
    const a = s + o.nodeSize;
    let l = !1;
    if (e.kind === "node" ? l = e.pos === s : e.empty ? l = e.from === s || e.from === a : l = e.from === s || e.to === s || e.from === a || e.to === a || e.from <= s && e.to >= a, l) {
      const u = n.resolve(s).nodeBefore;
      u != null && u.isText && String(u.text ?? "").endsWith(" ") && i(s - 1, s);
      const d = n.resolve(a).nodeAfter;
      d != null && d.isText && String(d.text ?? "").startsWith(" ") && i(a, a + 1);
    }
    return !1;
  }), [...r.values()];
}
const jt = new wt("tokenCompounds"), gi = { activePos: null, savedSelection: null, savedDoc: null };
function Bo() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function Ri(n) {
  var t, r;
  const e = n;
  return !e || e.nodeType !== 1 ? null : (t = e.classList) != null && t.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function Tr(n) {
  return n instanceof st && Be(n.node) ? { kind: "node", pos: n.from } : n instanceof Ze ? {
    kind: "text",
    anchor: n.anchor,
    head: n.head,
    from: n.from,
    to: n.to,
    empty: n.empty
  } : null;
}
function Ko(n, e, t) {
  const r = n.nodeAt(e);
  if (!Be(r)) return null;
  const i = Ai(n, e, t);
  return i == null ? null : { key: nr(r), parentKey: i };
}
function qh(n, e) {
  const t = _h(n.state.doc, e);
  for (const [r, i] of t) {
    const o = Ri(n.nodeDOM(r));
    o && (i.linkedPrev ? o.dataset.linkedPrev = "true" : delete o.dataset.linkedPrev, i.linkedNext ? o.dataset.linkedNext = "true" : delete o.dataset.linkedNext);
  }
}
const Yh = mt.create({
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
    const n = this.editor, e = this.options, t = (i, o) => {
      var s;
      return ((s = e.related) == null ? void 0 : s.call(e, i, o)) ?? !1;
    }, r = (i, o, s) => {
      var l;
      const a = Ri(n.view.nodeDOM(i));
      (l = e.onActivate) == null || l.call(e, {
        pos: i,
        key: o,
        parentKey: s,
        anchor: a,
        rect: (a == null ? void 0 : a.getBoundingClientRect()) ?? null
      });
    };
    return {
      activateTokenPart: (i) => ({ state: o, tr: s, dispatch: a }) => {
        let l = i ?? null;
        if (l == null) {
          const u = Tr(o.selection);
          l = u ? Lo(o.doc, u, t) : null;
        }
        if (l == null) return !1;
        const c = Ko(o.doc, l, t);
        return c ? (a && (s.setMeta(jt, {
          type: "activate",
          pos: l,
          selection: o.selection,
          doc: o.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: i, tr: o, dispatch: s }) => {
        var l;
        const a = jt.getState(i);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === i.doc && a.savedSelection)
            o.setSelection(a.savedSelection);
          else {
            const c = i.doc.nodeAt(a.activePos);
            Be(c) && st.isSelectable(c) && o.setSelection(st.create(i.doc, a.activePos));
          }
          o.setMeta(jt, { type: "cancel" }), s(o), n.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (i, o) => ({ state: s, tr: a, dispatch: l }) => {
        var h, f;
        const c = ((h = jt.getState(s)) == null ? void 0 : h.activePos) ?? null;
        let u = o ?? c;
        if (u == null && s.selection instanceof st && Be(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const d = s.doc.nodeAt(u);
        if (!Be(d)) return !1;
        if (String(((f = d.attrs) == null ? void 0 : f.field) ?? "") !== i) {
          a.setNodeMarkup(u, void 0, { ...d.attrs, field: i });
          const p = a.doc.resolve(u);
          Be(p.nodeAfter) && st.isSelectable(p.nodeAfter) && a.setSelection(st.create(a.doc, u));
        }
        return a.setMeta(jt, { type: "clear" }), l && l(a), !0;
      }
    };
  },
  addProseMirrorPlugins() {
    const n = this.options, e = (c, u) => {
      var d;
      return ((d = n.related) == null ? void 0 : d.call(n, c, u)) ?? !1;
    };
    let t = null, r = null;
    const i = (c) => {
      const u = c, d = c.target;
      !t || typeof u.clientX != "number" || !(d instanceof Node) || !t.dom.contains(d) || (r = { x: u.clientX, at: Bo() });
    }, o = () => r && Bo() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, d) => {
      const h = s(c.nodeDOM(u.positions[0])), f = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return jh(u, d, h, f);
    }, l = (c, u) => {
      var f;
      const d = Ko(c.state.doc, u, e);
      if (!d) return !1;
      c.dispatch(
        c.state.tr.setMeta(jt, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const h = Ri(c.nodeDOM(u));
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
        key: jt,
        state: {
          init: () => gi,
          apply(c, u) {
            const d = c.getMeta(jt);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return gi;
            if (u.activePos != null && c.docChanged) {
              const h = c.mapping.mapResult(u.activePos, 1);
              return h.deleted ? gi : { ...u, activePos: h.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof n.spaceMarkers == "function" ? n.spaceMarkers() === !0 : n.spaceMarkers === !0;
            if (!u) return null;
            const d = Tr(c.selection), h = Hh(c.doc, d, u);
            return h.length === 0 ? null : Wn.create(
              c.doc,
              h.map((f) => cs.inline(f.from, f.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || $t(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = Tr(c.state.selection);
              if (!d) return !1;
              const h = Wh(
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
                f.setSelection(Ze.create(c.state.doc, h.anchor, h.head));
              return c.dispatch(f), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const d = Tr(c.state.selection);
              if (!d) return !1;
              const h = Lo(c.state.doc, d, e);
              return h == null ? !1 : l(c, h);
            }
            return !1;
          },
          handleDOMEvents: {
            pointerdown(c, u) {
              return i(u), !1;
            },
            mousedown(c, u) {
              if (i(u), !c.editable) return !1;
              const d = u;
              if (d.button !== 0 || d.metaKey || d.ctrlKey || d.altKey) return !1;
              const h = d.target instanceof Element ? d.target : null;
              if (!h || !c.dom.contains(h) || h.closest(".rt-token")) return !1;
              const f = c.posAtCoords({ left: d.clientX, top: d.clientY });
              if (!f || !bn(c.state.doc, f.pos, e)) return !1;
              const p = wn(c.state.doc, f.pos, e);
              if (!p) return !1;
              d.preventDefault(), d.stopPropagation();
              const g = a(c, p, d.clientX);
              return c.focus(), c.dispatch(
                c.state.tr.setSelection(Ze.create(c.state.doc, g, g))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, d) {
          if (!t || t.composing || !t.editable || !c.some((g) => g.selectionSet || g.docChanged)) return null;
          const h = d.selection;
          if (!(h instanceof Ze) || !h.empty || !bn(d.doc, h.from, e)) return null;
          const f = wn(d.doc, h.from, e);
          if (!f) return null;
          const p = a(t, f, o());
          return p === h.from ? null : d.tr.setSelection(Ze.create(d.doc, p, p));
        },
        view(c) {
          t = c;
          let u = !1, d = null;
          const h = () => {
            u || c.isDestroyed || qh(c, e);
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
}), Gh = 240, Jh = 280, Vh = ({ props: n, onApi: e }) => {
  const t = il();
  ol(typeof document < "u" ? document : null);
  const r = z(e);
  r.current = e, ue(() => {
    r.current(t);
  }, [t]);
  const i = z(null);
  ue(() => {
    var s;
    t.pointerDriven || sl((s = i.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), ue(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const o = ns();
  return /* @__PURE__ */ m(al.Provider, { value: t, children: /* @__PURE__ */ m(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Jh, maxHeight: Gh },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ m("div", { ref: i, children: n.items.map((s) => /* @__PURE__ */ m(
        Uh,
        {
          item: s,
          d: o,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, Uh = ({ item: n, d: e, command: t }) => {
  const { highlighted: r, pointerMove: i } = ll({
    label: () => n.label,
    activate: t
  }), o = Nt(), s = { padding: `${U(8, 12, o)}px ${U(12, 16, o)}px`, fontSize: U(12, 14, o) };
  return /* @__PURE__ */ O(
    "div",
    {
      role: "option",
      "aria-selected": r,
      style: s,
      className: `w-full text-left rounded flex items-center gap-2 outline-none cursor-pointer select-none ${e.itemDefault} ${r ? "ui-item-highlighted" : ""}`,
      onPointerMove: i,
      onClick: t,
      children: [
        /* @__PURE__ */ m("span", { className: `${e.icon} shrink-0 flex items-center`, children: /* @__PURE__ */ m("span", { className: "block w-2 h-2 rounded-full", style: { background: n.color.text } }) }),
        /* @__PURE__ */ m("span", { className: "flex-1 truncate", children: n.label }),
        n.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[9px] uppercase tracking-wider", style: { color: n.color.text }, children: n.group })
      ]
    }
  );
}, _o = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ m(Vh, { props: r, onApi: (i) => {
        n.api = i;
      } })
    ));
  }, t = () => {
    var r;
    n != null && n.props && ((r = n.unmount) == null || r.call(n), n.unmount = n.props.mount(n.holder, {
      // The plugin anchors to the `@`-decoration's start; the caret sits at
      // its END, so shift the popup right by the anchor width — matches the
      // pre-TipTap popup, which anchored exactly at the caret.
      onPosition: ({ x: i, y: o, placement: s, strategy: a }) => {
        var u, d;
        if (!n) return;
        const l = (d = (u = n.props) == null ? void 0 : u.clientRect) == null ? void 0 : d.call(u), c = l && !s.endsWith("-end") ? l.width : 0;
        n.holder.style.position = a, n.holder.style.left = `${i + c}px`, n.holder.style.top = `${o}px`;
      }
    }));
  };
  return {
    onStart(r) {
      const i = document.createElement("div");
      i.style.zIndex = "10002";
      const o = Xl(i);
      n = { holder: i, root: o, unmount: null, props: r, api: null }, t(), e(r);
    },
    onUpdate(r) {
      n && (e(r), t());
    },
    onKeyDown({ event: r }) {
      if (!(n != null && n.props) || !n.api) return !1;
      const { items: i, command: o } = n.props;
      if (i.length === 0) return !1;
      const s = n.api, a = r.key;
      if (a === "ArrowDown" || a === "ArrowUp") {
        r.preventDefault();
        const l = s.highlightedIndex, c = a === "ArrowDown" ? 1 : -1;
        return s.setHighlighted((l + c + i.length) % i.length, "keyboard"), !0;
      }
      if (a === "Enter" || a === "Tab") {
        if (a === "Enter" && $t(r)) return !1;
        r.preventDefault();
        const l = s.highlightedIndex, c = l >= 0 ? l : 0, u = s.items[c];
        return u ? u.activate() : i[c] && o({ field: i[c].key }), !0;
      }
      return !1;
    },
    onExit() {
      var r;
      n && ((r = n.unmount) == null || r.call(n), n.root.unmount(), n.holder.remove(), n = null);
    }
  };
}, Xh = Ah.create({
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
}), Dr = new wt("retainedSelectionHighlight"), Zh = mt.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new At({
        key: Dr,
        state: {
          init: () => ({ held: !1, decorations: Wn.empty }),
          apply(n, e) {
            const t = n.getMeta(Dr), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Wn.empty };
            const { from: i, to: o, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Wn.empty : Wn.create(n.doc, [cs.inline(i, o, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = Dr.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), jm = {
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
function Ka(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function Qh(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", i = r.lastIndexOf(".");
  if (i < 0) return null;
  const o = e.pos - r.length + i, s = Ka(n, o);
  return s == null ? null : { chipKey: s, dotPos: o };
}
const ep = ot.forwardRef(({
  value: n,
  onChange: e,
  placeholder: t,
  disabled: r,
  className: i,
  label: o,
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
  const y = Ct(), b = (y == null ? void 0 : y.mode) ?? "dark", S = (y == null ? void 0 : y.accent) ?? "zinc", w = z(l);
  w.current = l;
  const C = z(c);
  C.current = c;
  const R = z(u);
  R.current = u;
  const k = z(d);
  k.current = d;
  const M = z(h);
  M.current = h;
  const D = z(f);
  D.current = f;
  const $ = z(p);
  $.current = p;
  const K = z(g);
  K.current = g;
  const H = z(v);
  H.current = v;
  const I = z(null), B = z(null), q = z(e);
  q.current = e;
  const Q = z(r);
  Q.current = r;
  const F = z(a);
  F.current = a;
  const ee = z(null), ae = (P) => {
    var te;
    const Y = P.getAttributes("textStyle"), ie = P.getAttributes("reportTextStyle"), { from: ke, to: V, empty: de } = P.state.selection;
    let Se = !1, me = !1, Ae = !1;
    if (!de) {
      const pe = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Set();
      P.state.doc.nodesBetween(ke, V, (Te) => {
        if (!Te.isText) return;
        const Re = Te.marks.find((Ve) => Ve.type.name === "textStyle");
        pe.add((Re == null ? void 0 : Re.attrs.fontFamily) || ""), ce.add((Re == null ? void 0 : Re.attrs.fontSize) || "");
        const $e = Te.marks.find((Ve) => Ve.type.name === "reportTextStyle");
        le.add(($e == null ? void 0 : $e.attrs.styleId) || "");
      }), Se = pe.size > 1, me = ce.size > 1, Ae = le.size > 1;
    }
    const xe = {
      bold: P.isActive("bold"),
      italic: P.isActive("italic"),
      underline: P.isActive("underline"),
      strike: P.isActive("strike"),
      link: P.isActive("link"),
      color: Y.color || "",
      fontFamily: Y.fontFamily || "",
      fontSize: Y.fontSize || "",
      textStyle: ie.styleId || "",
      hasSelection: !de,
      fontFamilyMixed: Se,
      fontSizeMixed: me,
      textStyleMixed: Ae
    }, E = ee.current;
    E && E.bold === xe.bold && E.italic === xe.italic && E.underline === xe.underline && E.strike === xe.strike && E.link === xe.link && E.color === xe.color && E.fontFamily === xe.fontFamily && E.fontSize === xe.fontSize && E.textStyle === xe.textStyle && E.hasSelection === xe.hasSelection && E.fontFamilyMixed === xe.fontFamilyMixed && E.fontSizeMixed === xe.fontSizeMixed && E.textStyleMixed === xe.textStyleMixed || (ee.current = xe, (te = F.current) == null || te.call(F, xe));
  }, _ = (P) => {
    var de;
    const Y = P.state.selection;
    let ie = null;
    Y instanceof st && Y.node.type.name === "token" ? (ie = { key: Y.node.attrs.field ?? "", pos: Y.from }, I.current = Y.from) : I.current != null && (I.current = P.state.tr.mapping.map(I.current));
    const ke = B.current, V = ke && ie && ke.key === ie.key && ke.pos === ie.pos;
    !ke && !ie || V || (B.current = ie, (de = M.current) == null || de.call(M, ie));
  }, X = (P) => {
    const Y = $h(Fh(P));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(Y) ? "" : Y;
  }, Me = ot.useMemo(() => {
    const P = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: V }) => {
        var de;
        return ((de = C.current) == null ? void 0 : de.call(C, V)) ?? [];
      },
      command: ({ editor: V, range: de, props: Se }) => {
        V.chain().focus().insertContentAt(de, { type: "token", attrs: { field: Se.field } }).run();
      },
      render: _o
    }, Y = Bh.configure({
      resolve: w.current ?? null,
      suggestion: P,
      onTokenClick: (V, de, Se) => {
        var me;
        I.current = Se, (me = k.current) == null || me.call(k, V, de, Se);
      }
    }), ie = mt.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Vl({
            pluginKey: new wt("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: V, range: de }) => Ka(V, de.from) != null,
            items: ({ editor: V, query: de }) => {
              var me;
              const Se = Qh(V);
              return Se ? ((me = R.current) == null ? void 0 : me.call(R, Se.chipKey, de)) ?? [] : [];
            },
            command: ({ editor: V, range: de, props: Se }) => {
              V.chain().focus().insertContentAt(de, { type: "token", attrs: { field: Se.field } }).run();
            },
            render: _o
          })
        ];
      }
    }), ke = Yh.configure({
      related: (V, de) => {
        var Se;
        return ((Se = D.current) == null ? void 0 : Se.call(D, V, de)) ?? !1;
      },
      onActivate: (V) => {
        var de;
        return (de = $.current) == null ? void 0 : de.call($, V);
      },
      onCancel: () => {
        var V;
        return (V = K.current) == null ? void 0 : V.call(K);
      },
      spaceMarkers: () => H.current === !0
    });
    return [Y, ie, ke];
  }, []), qe = ot.useMemo(() => {
    if (!(!o && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": o ?? "" }
      };
  }, [o, s]), ve = ot.useMemo(
    () => qe ? { attributes: qe } : void 0,
    [qe]
  ), Z = Ll({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...ve ? { editorProps: ve } : {},
    extensions: [
      _l,
      jl.configure({ placeholder: t }),
      Wl,
      Hl,
      ql,
      Xh,
      Zh,
      Yl,
      Jl,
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
    content: Po(n || ""),
    editable: !r,
    onUpdate: ({ editor: P }) => {
      q.current(X(P.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: P }) => {
      ae(P), _(P);
    }
  });
  return ue(() => {
    if (!Z || Z.isFocused) return;
    X(Z.getHTML()) !== n && (ee.current = null, Z.commands.setContent(Po(n || ""), { emitUpdate: !1 }), ae(Z));
  }, [n, Z]), ue(() => {
    Z && Z.setEditable(!r);
  }, [r, Z]), ue(() => {
    Z && (ee.current = null, ae(Z), _(Z));
  }, [Z]), rs(x, () => ({
    exec: (P, Y, ie) => {
      if (!Z || Q.current) return;
      const ke = Z.chain(), V = (ie == null ? void 0 : ie.focus) === !1 ? ke : ke.focus();
      switch (P) {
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
          Y && V.setColor(Y).run();
          break;
        case "unsetColor":
          V.unsetColor().run();
          break;
        case "fontFamily":
          Y && V.setFontFamily(Y).run();
          break;
        case "unsetFontFamily":
          V.unsetFontFamily().run();
          break;
        case "fontSize":
          Y && V.setFontSize(Y).run();
          break;
        case "unsetFontSize":
          V.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          Y && V.setMark("reportTextStyle", { styleId: Y }).unsetFontFamily().unsetFontSize().run();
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
          Y && V.extendMarkRange("link").setLink({ href: Y }).run();
          break;
        case "unlink":
          V.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (P) => Z == null ? void 0 : Z.commands.focus(P),
    insertToken: (P) => {
      !Z || Q.current || Z.chain().focus().insertContent({ type: "token", attrs: { field: P } }).run();
    },
    replaceToken: (P) => {
      if (!Z || Q.current) return;
      const Y = I.current;
      Y != null && Z.commands.command(({ tr: ie }) => {
        const ke = ie.doc.nodeAt(Y);
        if (!ke || ke.type.name !== "token") return !1;
        ie.setNodeMarkup(Y, void 0, { field: P });
        const V = ie.doc.resolve(Y);
        return V.nodeAfter && V.nodeAfter.type.name === "token" && ie.setSelection(new st(V)), !0;
      });
    },
    holdSelectionHighlight: (P) => {
      !Z || Z.isDestroyed || Z.view.dispatch(Z.state.tr.setMeta(Dr, { held: P }));
    },
    activateTokenPart: (P) => !Z || Z.isDestroyed || Q.current ? !1 : Z.commands.activateTokenPart(P),
    cancelTokenActivation: () => {
      !Z || Z.isDestroyed || Q.current || Z.commands.cancelTokenActivation();
    },
    replaceTokenPart: (P, Y) => !Z || Z.isDestroyed || Q.current ? !1 : Z.commands.replaceTokenPart(P, Y)
  }), [Z]), /* @__PURE__ */ m("div", { "data-mode": b, "data-accent": S, className: "contents", children: /* @__PURE__ */ m(Bl, { editor: Z, className: `richtext-editor ${i || ""}` }) });
});
ep.displayName = "RichTextEditor";
const tp = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], np = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], jo = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ m("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ m("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), rp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [i, o] = se(!1), s = Ct();
  s == null || s.mode;
  const a = Gr(s);
  return /* @__PURE__ */ m(
    Jr,
    {
      open: i,
      onOpenChange: o,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ O("button", { type: "button", disabled: e, className: `${zu} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ m("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ m("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ m(sn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: tp.map((l) => /* @__PURE__ */ m(jn, { onClick: () => {
        t(l), o(!1);
      }, icon: !r && l === n ? /* @__PURE__ */ m(Vr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ m("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, ip = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, i] = se(!1), o = Xr(), s = Ct(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Gr(s), [c, u] = se(""), d = () => {
    var f;
    const h = c.trim();
    h && ((f = n.current) == null || f.exec("link", h), i(!1));
  };
  return /* @__PURE__ */ m(
    Jr,
    {
      open: r,
      onOpenChange: i,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ m(
        nt,
        {
          theme: a,
          active: t,
          disabled: e,
          onMouseDown: (h) => h.preventDefault(),
          style: { ...o.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ m(Sl, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ O("div", { className: "p-2 flex flex-col gap-2", children: [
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
            style: o.input,
            className: Ou + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ O("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ m(nt, { theme: a, onClick: d, style: o.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ m(
            nt,
            {
              theme: a,
              onClick: () => {
                var h;
                (h = n.current) == null || h.exec("unlink"), i(!1);
              },
              style: o.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, Wm = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: i, font: o, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = se(!1), d = (b, S) => {
    var w;
    return (w = n.current) == null ? void 0 : w.exec(b, S);
  }, h = Xr(), f = Ct(), p = (f == null ? void 0 : f.mode) ?? "dark", g = Gr(f), v = (b) => !!(r != null && r[b]), x = "flex items-center gap-1 shrink-0", y = l ? /* @__PURE__ */ m("div", { className: Rs }) : null;
  return /* @__PURE__ */ O("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ O("div", { className: x, children: [
      /* @__PURE__ */ m(Zt, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ m(nt, { theme: p, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (b) => b.preventDefault(), onClick: () => d("bold"), style: { ...h.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ m(Zt, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ m(nt, { theme: p, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (b) => b.preventDefault(), onClick: () => d("italic"), style: { ...h.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ m(Zt, { content: "Underline", children: /* @__PURE__ */ m(nt, { theme: p, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (b) => b.preventDefault(), onClick: () => d("underline"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(bl, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ m(Zt, { content: "Strikethrough", children: /* @__PURE__ */ m(nt, { theme: p, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (b) => b.preventDefault(), onClick: () => d("strikeThrough"), style: { ...h.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(wl, { className: "w-3 h-3" }) }) })
    ] }),
    y,
    /* @__PURE__ */ m("div", { className: x, children: /* @__PURE__ */ m(ip, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    y,
    /* @__PURE__ */ m("div", { className: x, children: /* @__PURE__ */ m(
      Jr,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ O(nt, { theme: p, disabled: e, style: h.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ m("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ m(jo, {}),
          /* @__PURE__ */ m(sn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ O("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ m(
            "button",
            {
              onClick: () => {
                d("unsetColor"), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ m(jo, { className: "w-3.5 h-3.5" })
            }
          ),
          np.map((b) => /* @__PURE__ */ m(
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
    (o || s || a) && /* @__PURE__ */ O(Yt, { children: [
      y,
      /* @__PURE__ */ O("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        o && /* @__PURE__ */ m(rp, { value: o.value || "Helvetica", mixed: o.mixed, disabled: e, onChange: o.onChange }),
        /* @__PURE__ */ O("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ m(Zt, { content: "Clear formatting", children: /* @__PURE__ */ m(
            nt,
            {
              theme: p,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (b) => b.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...h.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ m(kl, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    i && /* @__PURE__ */ O(Yt, { children: [
      y,
      /* @__PURE__ */ m("div", { className: x, children: i })
    ] })
  ] });
};
function Ji(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function op(n, e, t, r, i) {
  return Ji(n + e * i, t, r);
}
const sp = 2;
function ap(n, e, t, r, i) {
  return Ji(n + Math.trunc(e / sp) * i, t, r);
}
const lp = 3;
function Hm({
  value: n,
  min: e,
  max: t,
  fallback: r,
  onCommit: i,
  step: o = 1,
  readOnly: s,
  disabled: a,
  ariaLabel: l,
  className: c,
  title: u,
  placeholder: d,
  theme: h
}) {
  const [f, p] = se(null), [g, v] = se(!1), x = z(!1), y = z(null), b = z(null), S = z(null), w = Nt(), C = es(), R = c === void 0;
  ue(() => () => {
    var F;
    return (F = y.current) == null ? void 0 : F.call(y);
  }, []), dt(() => {
    const F = S.current, ee = b.current;
    !R && F && ee && (ee.style.color = getComputedStyle(F).color);
  }, [R, c]), ue(() => {
    x.current || p(null);
  }, [n]);
  const k = n ?? r, M = f !== null ? f : n != null ? String(n) : d ? "" : String(r), D = (F) => Ji(F, e, t), $ = (F) => {
    const ee = op(k, F, e, t, o);
    ee !== k && (x.current && p(String(ee)), i(ee));
  }, K = (F) => {
    if (a || s || F.pointerType !== "mouse" || F.button !== 0) return;
    const ee = F.currentTarget, ae = F.clientY, _ = k;
    let X = _, Me = !1;
    const qe = (Z) => {
      const P = ae - Z.clientY;
      if (!Me) {
        if (Math.abs(P) < lp) return;
        Me = !0, ee.blur(), ee.style.userSelect = "none";
      }
      const Y = ap(_, P, e, t, o);
      Y !== X && (X = Y, i(Y));
    }, ve = () => {
      y.current = null, window.removeEventListener("pointermove", qe), window.removeEventListener("pointerup", ve), window.removeEventListener("pointercancel", ve), ee.style.userSelect = "", Me && ee.blur();
    };
    y.current = ve, window.addEventListener("pointermove", qe), window.addEventListener("pointerup", ve), window.addEventListener("pointercancel", ve);
  }, H = (F) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": F === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (F === 1 ? k >= t : k <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (ee) => ee.preventDefault(),
    onClick: () => $(F)
  }), I = R ? U(22, 30, w) : U(16, 22, w), B = R ? U(14, 18, w) : U(11, 15, w), q = Math.max(0, Math.ceil((24 - (I - 2)) / 2)), Q = Math.round(U(11, 5, w));
  return /* @__PURE__ */ O(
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
            value: M,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...R ? { ...C, minHeight: U(28, 36, w) } : {},
              paddingRight: I + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              x.current = !0, v(!0);
            },
            onChange: (F) => {
              const ee = F.target.value;
              p(ee);
              const ae = parseInt(ee, 10);
              ee !== "" && !Number.isNaN(ae) && i(D(ae));
            },
            onBlur: () => {
              if (x.current = !1, v(!1), f === null) return;
              const F = parseInt(f, 10);
              Number.isNaN(F) || i(D(F)), p(null);
            },
            onKeyDown: (F) => {
              if (F.key === "Enter") {
                if ($t(F)) return;
                F.target.blur();
              }
              F.key === "Escape" && (p(null), F.target.blur()), !s && !a && (F.key === "ArrowUp" || F.key === "ArrowDown") && (F.preventDefault(), $(F.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: K
          }
        ),
        /* @__PURE__ */ O(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: I,
              "--ui-number-step-hit-x": `${q}px`,
              "--ui-number-step-overhang": `${Q}px`
            },
            children: [
              /* @__PURE__ */ m("button", { ...H(1), className: "ui-number-step", children: /* @__PURE__ */ m(Cl, { style: { width: B, height: B } }) }),
              /* @__PURE__ */ m("button", { ...H(-1), className: "ui-number-step", children: /* @__PURE__ */ m(sn, { style: { width: B, height: B } }) })
            ]
          }
        )
      ]
    }
  );
}
function qm({ title: n, icon: e, count: t, tone: r = "default", collapsed: i, onToggle: o, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = Nt(), h = zi({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), f = U(14, 16, d), p = { width: f, height: f }, g = U(10, 12, d);
  return /* @__PURE__ */ O("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ O("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: h, children: [
      /* @__PURE__ */ O(
        "button",
        {
          type: "button",
          onClick: o,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            i ? /* @__PURE__ */ m(as, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: p }) : /* @__PURE__ */ m(sn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: p }),
            e && /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-card-header-icon)] shrink-0 inline-flex", children: e }),
            /* @__PURE__ */ m("span", { className: "font-semibold text-[color:var(--ui-card-header-text)] truncate", children: n }),
            t && /* @__PURE__ */ m("span", { className: "ui-card-count shrink-0", style: { fontSize: g }, children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ m("div", { className: "shrink-0", children: s })
    ] }),
    !i && u && /* @__PURE__ */ m("div", { className: a || "ui-card-band border-t p-1.5 space-y-1", children: u })
  ] });
}
function cp({
  label: n,
  disabled: e = !1,
  title: t = "Drag to reorder",
  className: r = "",
  style: i,
  ref: o,
  ...s
}) {
  return /* @__PURE__ */ m(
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
      children: /* @__PURE__ */ m(Nl, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const _a = 4;
function up(n, e, t = _a) {
  return Math.hypot(n, e) >= t;
}
function Wo(n, e, t) {
  const r = n.find((s) => s.key === e);
  if (!r || !r.draggable) return null;
  let i = null, o = 1 / 0;
  for (const s of n) {
    if (!s.draggable || s.zone !== r.zone) continue;
    const a = s.top + s.height / 2, l = Math.abs(a - t);
    l < o && (o = l, i = s.key);
  }
  return i;
}
function dp(n, e, t, r, i) {
  const o = /* @__PURE__ */ new Map(), s = n.find((u) => u.key === e);
  if (!s || !s.draggable) return o;
  o.set(e, { translateY: r, kind: "active" });
  const a = n.filter((u) => u.draggable && u.zone === s.zone).map((u) => u.key), l = a.indexOf(e), c = a.indexOf(t);
  if (l < 0 || c < 0 || l === c) return o;
  if (l < c)
    for (let u = l + 1; u <= c; u++) o.set(a[u], { translateY: -i, kind: "shifted" });
  else
    for (let u = c; u < l; u++) o.set(a[u], { translateY: i, kind: "shifted" });
  return o;
}
function fp({
  rows: n,
  rowElement: e,
  onReorder: t
}) {
  const r = z(n);
  r.current = n;
  const i = z(e);
  i.current = e;
  const o = z(t);
  o.current = t;
  const s = z(null), [a, l] = se(null), c = oe((h) => {
    const f = h.grip.ownerDocument.defaultView ?? window;
    f.removeEventListener("pointermove", h.onMove, !0), f.removeEventListener("pointerup", h.onUp, !0), f.removeEventListener("pointercancel", h.onCancel, !0), f.removeEventListener("keydown", h.onKey, !0), h.grip.removeEventListener("lostpointercapture", h.onLost), h.activated && h.doc && (h.doc.body.style.userSelect = h.prevUserSelect);
    try {
      h.grip.hasPointerCapture(h.pointerId) && h.grip.releasePointerCapture(h.pointerId);
    } catch {
    }
    s.current === h && (s.current = null), l(null);
  }, []);
  ue(() => () => {
    const h = s.current;
    h && c(h);
  }, [c]);
  const u = oe((h) => ({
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
          if (!up(S, w, _a)) return;
          const D = y.rows.map((K) => {
            var B;
            if (!(K.draggable !== !1)) return { key: K.key, zone: K.zone, draggable: !1, top: 0, height: 0 };
            const I = (B = i.current(K.key)) == null ? void 0 : B.getBoundingClientRect();
            return {
              key: K.key,
              zone: K.zone,
              draggable: !0,
              top: (I == null ? void 0 : I.top) ?? 0,
              height: (I == null ? void 0 : I.height) ?? 0
            };
          }), $ = D.find((K) => K.key === y.key);
          if (!$ || $.height <= 0) {
            c(y);
            return;
          }
          y.activated = !0, y.geometry = D, y.doc = v, y.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        b.preventDefault();
        const C = y.geometry, R = C.find((D) => D.key === y.key), k = R.top + R.height / 2 + (b.clientY - y.startY), M = Wo(C, y.key, k) ?? y.key;
        l({ key: y.key, overKey: M, deltaY: b.clientY - y.startY, geometry: C });
      }, y.onUp = (b) => {
        if (s.current !== y || b.pointerId !== y.pointerId) return;
        if (!y.activated) {
          c(y);
          return;
        }
        b.preventDefault();
        const S = y.geometry, w = S.find((k) => k.key === y.key), C = w ? Wo(S, y.key, w.top + w.height / 2 + (b.clientY - y.startY)) ?? y.key : y.key, R = y.key;
        c(y), C !== R && o.current(R, C);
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
  }), [c]), d = oe((h) => {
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
    const g = dp(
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
const at = "all", Dn = "All columns", Vi = 1, hp = "glide-column-view:v1";
function Ui(n) {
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
function zn(n) {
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
function Yr(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function Ho(n) {
  const e = Ui(n);
  if (!e.some((i) => i.defaultVisible === !1 && !i.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((i) => i.locked || i.defaultVisible !== !1).map((i) => i.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((i) => i.key), visible: r, frozen: [] };
}
function bt(n, e, t) {
  const r = Ui(n), i = new Map(r.map((M) => [M.key, M])), o = r.map((M) => M.key), s = new Set(o), a = r.filter((M) => M.locked).map((M) => M.key), l = new Set(a), c = new Set(r.filter((M) => M.identity && !M.locked).map((M) => M.key)), u = e ?? (t == null ? void 0 : t.defaultLayout) ?? Ho(r), d = (M, D, $, K, H) => {
    const I = o.filter((ee) => !l.has(ee)), B = I.filter((ee) => K.includes(ee) && c.has(ee)), q = I.filter((ee) => !B.includes(ee)), Q = [...a, ...B, ...q], F = [...Q];
    return qo(
      r,
      i,
      a,
      c,
      F,
      Q,
      B,
      { mode: M, order: [], visible: null, frozen: B, ...H ? { widths: H } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const M = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter(($) => typeof $ == "string") : [], D = zn(u == null ? void 0 : u.widths);
    return d("all", [], null, M, D);
  }
  const h = Array.isArray(u.order) ? u.order.filter((M) => typeof M == "string") : [], f = Array.isArray(u.visible) ? u.visible.filter((M) => typeof M == "string") : [], p = Array.isArray(u.frozen) ? u.frozen.filter((M) => typeof M == "string") : [], g = zn(u.widths), v = /* @__PURE__ */ new Set([...h, ...f]), x = [], y = /* @__PURE__ */ new Set();
  for (const M of h)
    s.has(M) && !y.has(M) && (x.push(M), y.add(M));
  for (const M of f)
    s.has(M) && !y.has(M) && (x.push(M), y.add(M));
  for (const M of o)
    y.has(M) || (x.push(M), y.add(M), v.has(M) || v.add(M));
  const b = /* @__PURE__ */ new Set();
  for (const M of f) s.has(M) && b.add(M);
  for (const M of a) b.add(M);
  if (b.size === 0)
    return bt(r, Ho(r));
  const S = /* @__PURE__ */ new Set();
  for (const M of p)
    c.has(M) && b.has(M) && S.add(M);
  const w = pp(x, a, b, S, c), C = w.filter((M) => b.has(M)), R = w.filter((M) => S.has(M) && b.has(M) && !l.has(M)), k = w;
  return qo(
    r,
    i,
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
function pp(n, e, t, r, i) {
  const o = e.filter((d) => t.has(d)), s = new Set(o), a = n.filter((d) => r.has(d) && i.has(d) && t.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    i.has(d) && t.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...o, ...a]), u = n.filter((d) => !c.has(d));
  return [...o, ...a, ...u];
}
function qo(n, e, t, r, i, o, s, a) {
  const l = new Set(i), c = new Set(s), u = new Set(t), d = o.map((x, y) => {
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
function Ym(n, e) {
  const t = zn(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function sr(n, e, t, r, i) {
  return bt(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...i ? { widths: i } : {}
  }).layout;
}
function ar(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function Gm(n, e, t, r) {
  const i = bt(e, n), o = i.ordered.find((u) => u.spec.key === t);
  if (!o) return i.layout;
  if (o.spec.locked && r !== !0) return n ?? i.layout;
  const s = r ?? !o.visible;
  if (s === o.visible || !s && i.visibleKeys.length <= 1) return n ?? i.layout;
  const a = new Set(i.visibleKeys);
  s ? a.add(t) : a.delete(t);
  const l = ar(i), c = l.filter((u) => a.has(u));
  return sr(e, l, c, i.frozenKeys, n == null ? void 0 : n.widths);
}
function Jm(n, e, t) {
  const r = bt(e, n), i = new Set(t), o = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && i.has(c.spec.key) && (o.add(c.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const a = ar(r), l = a.filter((c) => o.has(c));
  return sr(e, a, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function mp(n, e) {
  const t = bt(e, n);
  return bt(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function gp(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], i = [], o = [];
  for (const a of n.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : t.has(l) ? i.push(a) : o.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), i.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: i }), o.length > 0 && s.push({ zone: "rest", label: "Columns", columns: o }), s;
}
function rr(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function $n(n, e) {
  const t = rr(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), i = new Set(n.frozenKeys), o = ar(n);
  return t === "frozen" ? o.filter((s) => i.has(s)) : o.filter((s) => !r.has(s) && !i.has(s));
}
function yp(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = rr(n, e), i = rr(n, t);
  if (!r || r !== i || r === "locked") return -1;
  const o = $n(n, e), s = o.indexOf(e), a = o.indexOf(t);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function vp(n, e, t) {
  const r = $n(n, e), i = r.indexOf(e);
  return i < 0 || t < 0 || t >= r.length || i === t ? 0 : t > i ? 1 : -1;
}
function xp(n, e, t, r) {
  const i = bt(e, n);
  if (!t || !r || t === r) return n ?? i.layout;
  const o = rr(i, t), s = rr(i, r);
  if (!o || o !== s || o === "locked") return n ?? i.layout;
  const a = $n(i, t), l = a.indexOf(t), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return n ?? i.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, t);
  const d = new Set(i.lockedKeys), h = new Set(i.frozenKeys);
  let f = 0;
  const p = ar(i).map((x) => (o === "frozen" ? h.has(x) : !d.has(x) && !h.has(x)) ? u[f++] : x), g = new Set(i.visibleKeys), v = p.filter((x) => g.has(x));
  return sr(e, p, v, i.frozenKeys, n == null ? void 0 : n.widths);
}
function Vm(n, e, t, r) {
  const i = bt(e, n), o = i.ordered.find((c) => c.spec.key === t);
  if (!o || o.spec.locked) return n ?? i.layout;
  const s = $n(i, t), a = s.indexOf(t), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? n ?? i.layout : xp(n, e, t, s[l]);
}
function Um(n, e, t, r) {
  const i = bt(e, n), o = i.ordered.find((l) => l.spec.key === t);
  if (!o || !o.spec.identity || o.spec.locked || !o.visible || o.frozen === r) return n ?? i.layout;
  const s = new Set(i.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const a = ar(i);
  return sr(e, a, i.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function Xm(n, e) {
  const t = bt(e, n), r = Ui(e).map((s) => s.key), i = new Set(t.visibleKeys), o = r.filter((s) => i.has(s));
  return sr(e, r, o, t.frozenKeys, n == null ? void 0 : n.widths);
}
function bp() {
  return {
    id: at,
    name: Dn,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function wp(n) {
  return [bp(), ...n.presets.map((e) => ({ ...e, layout: Yr(e.layout) }))];
}
function kp(n) {
  return wp({ presets: [...n] });
}
let Yo = 0;
function Sp(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Yo += 1, t = `preset-${Date.now().toString(36)}-${Yo.toString(36)}`;
  while (e.has(t));
  return t;
}
function Cp(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const i = r.toLowerCase();
  if (i === Dn.toLowerCase())
    return `“${Dn}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const o = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === i);
    if (o) return `A preset named “${o.name}” already exists.`;
  }
  return null;
}
function Zm(n, e, t, r) {
  const i = e.trim();
  if (!i || i.toLowerCase() === Dn.toLowerCase())
    return { store: n, preset: null };
  const o = i.toLowerCase(), s = n.presets.find((u) => u.name.trim().toLowerCase() === o), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== at && !n.presets.some((u) => u.id === r) ? r : Sp(n)),
    name: i,
    layout: Yr(t)
  }, c = s ? n.presets.map((u) => u.id === s.id ? l : u) : [...n.presets, l];
  return { store: { ...n, presets: c }, preset: l };
}
function Qm(n, e, t) {
  const r = t.trim();
  if (!r || e === at || r.toLowerCase() === Dn.toLowerCase()) return n;
  const i = n.presets.find((s) => s.id === e);
  if (!i) return n;
  const o = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === o) || i.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function eg(n, e) {
  return e === at || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function tg(n, e, t) {
  if (e === at) {
    const o = mp(n.layout, t);
    return { ...n, layout: Go(o), activePresetId: at };
  }
  const r = n.presets.find((o) => o.id === e);
  if (!r) return n;
  const i = bt(t, r.layout).layout;
  return { ...n, layout: Go(i), activePresetId: e };
}
function Go(n) {
  const { widths: e, ...t } = n;
  return t;
}
function Np(n) {
  if (!n || n.builtin) return;
  const e = zn(n.layout.widths);
  return e ? { ...e } : void 0;
}
function Mp(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const i of t) if (n[i] !== e[i]) return !1;
  return !0;
}
function Jo(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function ng(n, e, t, r) {
  const i = n.layout;
  if (i.mode === "all") return at;
  const o = Jo(i), s = zn(r);
  for (const a of e) {
    if (a.builtin || a.id === at) continue;
    const l = bt(t, a.layout).layout;
    if (l.mode === "custom" && Jo(l) === o && Mp(Np(a), s))
      return a.id;
  }
  return null;
}
function Ep(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function rg(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const i of n) {
    const o = ((r = i.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(o);
    s || (s = { group: o, columns: [] }, t.set(o, s), e.push(s)), s.columns.push(i);
  }
  return e;
}
const Ii = () => ({
  version: Vi,
  layout: null,
  activePresetId: null,
  presets: []
});
function ig() {
  return Ii();
}
function Vo(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], i = t === "all" ? [] : r(e.order), o = t === "all" ? null : r(e.visible), s = r(e.frozen), a = zn(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: i,
    visible: o,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function og(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return Ii();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return Ii();
  const t = e, r = Vo(t.layout), i = [], o = /* @__PURE__ */ new Set([at]);
  if (Array.isArray(t.presets))
    for (const l of t.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || o.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === Dn.toLowerCase()) continue;
      const u = Vo(c.layout);
      u && (o.add(c.id), i.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = t.activePresetId, a = typeof s == "string" && (s === at || i.some((l) => l.id === s)) ? s : null;
  return { version: Vi, layout: r, activePresetId: a, presets: i };
}
function sg(n) {
  const e = {
    version: Vi,
    layout: n.layout ? Yr(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Yr(t.layout) }))
  };
  return JSON.stringify(e);
}
function ag(n) {
  var o, s;
  const e = (a) => encodeURIComponent(a || ""), t = e(((o = n.userId) == null ? void 0 : o.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), i = e(n.gridKey.trim());
  return `${hp}:${t}:${r}:${i}`;
}
function lg(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), i = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), o = Math.min(r, i), s = Math.max(r, i), a = new Set(e.slice(o, s + 1)), l = [];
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
function Tp({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: i, reorderColumn: o } = n, s = z(null), a = Ie(() => new Set(r.lockedKeys), [r.lockedKeys]), l = Ie(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = Ie(() => gp(r), [r]), h = Ie(() => {
    if (!e.trim()) return d;
    const M = new Set(
      Ep(r.ordered.map((D) => D.spec), e).map((D) => D.key)
    );
    return d.map((D) => ({ ...D, columns: D.columns.filter(($) => M.has($.spec.key)) })).filter((D) => D.columns.length > 0);
  }, [d, r.ordered, e]), f = oe((k, M) => {
    if (a.has(k)) return !1;
    const D = $n(r, k), $ = D.indexOf(k), K = $ + M;
    return $ >= 0 && K >= 0 && K < D.length;
  }, [a, r]), p = z(/* @__PURE__ */ new Map()), g = z(/* @__PURE__ */ new Map()), v = oe((k) => p.current.get(k) ?? null, []), [x, y] = se(null), b = oe((k, M) => {
    if (o) {
      o(k, M);
      return;
    }
    const D = yp(r, k, M);
    D < 0 || y({ key: k, targetIndex: D, lastLayout: null, lastIndex: null });
  }, [o, r]);
  ue(() => {
    if (!x || x.lastLayout === r.layout) return;
    const M = $n(r, x.key).indexOf(x.key);
    if (M < 0) {
      y(null);
      return;
    }
    if (x.lastIndex !== null && M === x.lastIndex) {
      y(null);
      return;
    }
    const D = vp(r, x.key, x.targetIndex);
    if (D === 0) {
      y(null);
      return;
    }
    y({ ...x, lastLayout: r.layout, lastIndex: M }), i(x.key, D);
  }, [x, r, i]);
  const [S, w] = se(null);
  ue(() => {
    if (!S) return;
    const k = g.current.get(S);
    if (!k) {
      w(null);
      return;
    }
    k.focus({ preventScroll: !0 }), w(null);
  }, [S, r.visibleKeys]);
  const C = Ie(() => h.flatMap(
    (k) => k.columns.map((M) => ({
      key: M.spec.key,
      zone: k.zone,
      draggable: !a.has(M.spec.key)
    }))
  ), [h, a]), R = fp({
    rows: C,
    rowElement: v,
    onReorder: b
  });
  return /* @__PURE__ */ O("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ O("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ O("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ m(Ml, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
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
            className: `w-full pl-8 pr-8 ${kn("sm")}`,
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
            children: /* @__PURE__ */ m(ss, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ O("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ m(
          nt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: u === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ m(Ar, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ m(
          nt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ m(Un, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ m(
          nt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ m(Un, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: h.length === 0 ? /* @__PURE__ */ m("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : h.map((k) => /* @__PURE__ */ O(ot.Fragment, { children: [
          /* @__PURE__ */ m(
            "div",
            {
              "data-glide-zone": k.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: k.label
            }
          ),
          k.columns.map((M) => {
            const D = M.spec.key, $ = M.spec.label, K = M.visible, H = a.has(D), I = l.has(D), B = K && c <= 1, q = R.draggingKey === D;
            return /* @__PURE__ */ O(
              "div",
              {
                ref: (Q) => {
                  Q ? p.current.set(D, Q) : p.current.delete(D);
                },
                "data-glide-order-row": D,
                "data-glide-column-row": D,
                "data-column-zone": k.zone,
                "data-column-visible": K ? "true" : "false",
                "data-dragging": q ? "true" : void 0,
                "data-drop-target": R.draggingKey && R.overKey === D ? "true" : void 0,
                style: R.rowStyle(D),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${q ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : K ? "" : "opacity-60"}`,
                children: [
                  H ? /* @__PURE__ */ m("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ m(
                    cp,
                    {
                      ref: (Q) => {
                        Q ? g.current.set(D, Q) : g.current.delete(D);
                      },
                      label: $,
                      ...R.gripProps(D),
                      onKeyDown: (Q) => {
                        if (Q.key !== "ArrowUp" && Q.key !== "ArrowDown") return;
                        Q.preventDefault(), Q.stopPropagation();
                        const F = Q.key === "ArrowUp" ? -1 : 1;
                        f(D, F) && (i(D, F), w(D));
                      }
                    }
                  ),
                  H ? /* @__PURE__ */ O("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ m("span", { className: "truncate", title: $, children: $ }),
                    M.spec.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: M.spec.group })
                  ] }) : /* @__PURE__ */ m(
                    ts,
                    {
                      variant: "plain",
                      checked: K,
                      disabled: B,
                      onChange: (Q) => n.toggleColumn(D, Q),
                      label: /* @__PURE__ */ O("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ m("span", { className: `truncate ${K ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: $, children: $ }),
                        M.spec.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: M.spec.group }),
                        !K && /* @__PURE__ */ m("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  H ? /* @__PURE__ */ O("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ m(El, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : M.spec.identity && /* @__PURE__ */ m(
                    nt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: I,
                      disabled: !K,
                      onClick: () => n.setFrozen(D, !I),
                      "aria-label": I ? `Unfreeze ${$}` : `Freeze ${$}`,
                      title: I ? `Unfreeze ${$}` : `Freeze ${$}`,
                      children: I ? /* @__PURE__ */ m(Tl, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ m(Al, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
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
function ja(n) {
  const e = kp(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === at && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = at);
  const i = r ? e.find((o) => o.id === r) ?? null : null;
  return i ? { presets: e, activeId: i.id, label: i.name } : { presets: e, activeId: null, label: "Custom" };
}
function Ap(n, e, t) {
  const r = n.trim(), i = r.toLowerCase(), o = e.find((s) => s.builtin && s.name.trim().toLowerCase() === i);
  return o && o.id !== at ? `“${o.name}” is reserved for the built-in view.` : Cp(r, e, { excludeId: t });
}
function Rp({ open: n, onClose: e, model: t, theme: r }) {
  const i = Ct(), o = r ?? (i == null ? void 0 : i.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = t, [d, h] = se(""), [f, p] = se(!1), g = z(null), v = z(0), x = Ie(
    () => ja(t),
    [t.resolved, t.presets, t.activePresetId]
  ), y = a.hiddenCount, b = a.visibleKeys.length, S = Ie(
    () => x.presets.map((K) => ({
      id: K.id,
      name: K.name,
      builtin: !!K.builtin
    })),
    [x.presets]
  );
  ue(() => {
    n && (h(""), p(!1), g.current = null);
  }, [n]);
  const w = oe((K) => {
    p(K), K || (g.current = null);
  }, []), C = oe((K) => {
    t.applyPreset(K);
  }, [t]), R = oe(() => {
    v.current += 1;
    const K = `draft-view-${Date.now().toString(36)}-${v.current}`;
    return g.current = K, K;
  }, []), k = oe((K, H) => {
    const I = x.presets.find((Q) => Q.id === K);
    if (I && (I.builtin || I.id === at))
      return "Built-in views cannot be renamed.";
    const B = K === g.current && !I, q = Ap(H, x.presets, B ? null : K);
    if (q) return q;
    B ? (g.current = null, t.savePreset(H.trim())) : t.renamePreset(K, H.trim());
  }, [x.presets, t]), M = oe((K) => {
    const H = x.presets.find((I) => I.id === K);
    !H || H.builtin || K === at || t.deletePreset(K);
  }, [x.presets, t]), D = /* @__PURE__ */ O(bi, { children: [
    /* @__PURE__ */ m(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": y,
        children: y > 0 ? `${y} hidden · ${b} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ m(Wt, { variant: "hero", onClick: e, children: "Done" })
  ] }), $ = /* @__PURE__ */ O(
    nt,
    {
      variant: "subtle",
      size: "minimal",
      theme: o,
      "data-glide-current-view-trigger": !0,
      "data-glide-current-view": x.activeId ?? "custom",
      "aria-label": `Current view: ${x.label}`,
      title: "Column views",
      children: [
        /* @__PURE__ */ m("span", { className: "max-w-[220px] truncate", children: x.label }),
        /* @__PURE__ */ m(sn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ m(
    Pr,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ m(ls, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: D,
      children: /* @__PURE__ */ O("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ O("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ m("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ m(
            cl,
            {
              open: f,
              onClose: w,
              items: S,
              activeId: x.activeId ?? "",
              onSelect: C,
              onRename: k,
              onDelete: M,
              onCreate: R,
              closeOnSelect: !0,
              theme: o,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: $
            }
          )
        ] }),
        /* @__PURE__ */ m(
          Tp,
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
function Uo() {
  const n = ns(dl());
  return /* @__PURE__ */ m(Zl.Separator, { className: n.separator });
}
function cg({
  model: n,
  extraItems: e,
  reveal: t = !1,
  compact: r = !1,
  theme: i,
  align: o = "left",
  presenceAnchor: s,
  className: a = "",
  label: l = "View columns",
  testId: c
}) {
  const u = Ct(), d = i ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), h = d === "dark" ? "dark" : "light", [f, p] = se(!1), [g, v] = se(!1), x = z(null), { resolved: y, canResetWidths: b } = n, S = y.hiddenCount, w = Ie(
    () => ja(n),
    [n.resolved, n.presets, n.activePresetId]
  ), C = w.presets, R = w.activeId, k = S > 0 ? /* @__PURE__ */ m(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: S
    }
  ) : null, M = S > 0 ? `${l} — ${S} hidden` : l, D = oe(() => {
    p(!1), v(!0);
  }, []), $ = oe(() => {
    var I;
    const H = (I = x.current) == null ? void 0 : I.querySelector('button, [role="button"]');
    H == null || H.focus(), D();
  }, [D]), K = t ? /* @__PURE__ */ O(
    nt,
    {
      theme: h,
      variant: "subtle",
      title: M,
      "aria-label": M,
      icon: /* @__PURE__ */ m(Ar, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: S === 0,
      revealOnHover: S === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        k,
        /* @__PURE__ */ m(sn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ O(
    nt,
    {
      theme: h,
      variant: "subtle",
      size: "minimal",
      title: M,
      "aria-label": M,
      icon: /* @__PURE__ */ m(Ar, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        k,
        /* @__PURE__ */ m(sn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ O("span", { ref: x, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ O(
      Jr,
      {
        open: f,
        onOpenChange: p,
        width: "w-64",
        theme: d,
        align: o,
        trigger: K,
        children: [
          /* @__PURE__ */ m(
            jn,
            {
              onClick: $,
              icon: /* @__PURE__ */ m(ls, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: S > 0 ? /* @__PURE__ */ O("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                S,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ m(
            jn,
            {
              onClick: () => {
                n.showAll(), p(!1);
              },
              disabled: S === 0 && y.layout.mode === "all",
              icon: /* @__PURE__ */ m(Ar, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ m(
            jn,
            {
              onClick: () => {
                n.resetOrder(), b && n.resetWidths(), p(!1);
              },
              icon: /* @__PURE__ */ m(Un, { className: "w-3.5 h-3.5 shrink-0" }),
              children: b ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ m(Uo, {}),
          /* @__PURE__ */ m(ul, { id: "glide-column-views", label: "Column views", width: "w-64", children: C.map((H) => {
            const I = R === H.id;
            return /* @__PURE__ */ m(
              jn,
              {
                selected: I,
                onClick: () => {
                  n.applyPreset(H.id), p(!1);
                },
                trailing: I ? /* @__PURE__ */ m(Vr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: H.name
              },
              H.id
            );
          }) }),
          e ? /* @__PURE__ */ O(Yt, { children: [
            /* @__PURE__ */ m(Uo, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ m(
      Rp,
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
  Dn as ALL_COLUMNS_PRESET_NAME,
  nt as Button,
  qm as CardSection,
  tl as CheckMark,
  ts as Checkbox,
  Em as Checklist,
  Lm as ChromeHeader,
  Pm as ContentRow,
  fg as ContextMenu,
  hg as ContextMenuDivider,
  pg as ContextMenuItem,
  mg as ContextMenuSub,
  Fi as DATE_TIME_SUPPORTED_OPERATORS,
  pc as DEFAULT_STAT_EXCLUDED_ROLES,
  _a as DRAG_ACTIVATION_DISTANCE,
  gg as DROPDOWN_MAX_HEIGHT,
  Mm as DatePicker,
  mm as DateTimeEntryField,
  wm as DialogProvider,
  cp as DragGrip,
  jn as DropdownItem,
  Jr as DropdownMenu,
  ul as DropdownSubmenu,
  yg as DropdownThemeContext,
  tp as FONTS,
  Am as FloatingChrome,
  Nm as FloatingToggle,
  rp as FontMenu,
  Wm as FormatToolbar,
  xm as FormulaBrowserDialog,
  vm as FormulaInput,
  Ur as FormulaPreviewContent,
  $r as FormulaPreviewPopover,
  vg as GLIDE_ANNOTATION_FILL_GUARD,
  xg as GLIDE_ANNOTATION_KINDS,
  bg as GLIDE_ANNOTATION_LANE,
  wg as GLIDE_ANNOTATION_SEVERITIES,
  hp as GLIDE_COLUMN_STORE_PREFIX,
  Vi as GLIDE_COLUMN_STORE_VERSION,
  kg as GLIDE_DEFAULT_FONT_SIZE,
  Sg as GLIDE_DEFAULT_HEADER_HEIGHT,
  Cg as GLIDE_DEFAULT_ROW_HEIGHT,
  Ng as GLIDE_FOCUS_QUIET_FILL,
  sm as GhostValueText,
  Mg as GlideAnnotationIcon,
  Eg as GlideAnnotationSummaryView,
  Rp as GlideColumnManagerDialog,
  Tg as GlidePeekOverlay,
  Ag as GlideTableSection,
  cg as GlideViewMenu,
  Qe as IS_COARSE,
  el as IS_TOUCH_CAPABLE,
  cl as ItemManagerDropdown,
  Sm as LongPressMenuProvider,
  zr as MORPH_EASE,
  tn as MORPH_MS,
  Rg as MORPH_OPACITY_MS,
  al as MenuHighlightContext,
  Ig as MenuSearchContext,
  Pr as Modal,
  bi as ModalFooter,
  Wt as ModalFooterButton,
  Og as MorphActionField,
  Dg as MorphSearchField,
  zg as NO_SELECTION_IDS,
  Hm as NumberInput,
  Zp as NumericEntryField,
  ov as PENDING_DRAFT_ROW_FLAG,
  sv as PENDING_DRAFT_ROW_KEY,
  $g as PickerField,
  Fg as PopoutWindowContext,
  jm as RICH_TEXT_STATE_IDLE,
  Tm as RadioList,
  ep as RichTextEditor,
  Pg as RowDisclosureButton,
  sp as SCRUB_PX_PER_STEP,
  qa as SearchMenu,
  Fm as SectionHeader,
  $m as Seg,
  Lg as SelectionCheck,
  Bg as SelectionContext,
  Kg as SelectionFooter,
  rm as SelectionStatsBar,
  Bm as StructureControls,
  _g as SubmenuContext,
  jg as TAB_PILL,
  Ru as TB_BTN,
  br as TB_BTN_ICON,
  Iu as TB_DANGER,
  Rs as TB_DIVIDER,
  Ou as TB_INPUT,
  zm as TB_NUM,
  zu as TB_PICKER,
  Rm as TB_ROW_LABEL,
  Du as TB_SEG,
  Im as TB_TOGGLE,
  Dm as TB_TOGGLE_OFF,
  Om as TB_TOGGLE_ON,
  rl as TabFace,
  Wg as ThemeProvider,
  Hg as ThemeScope,
  Bh as Token,
  Lh as TokenChipView,
  Yh as TokenCompounds,
  wr as ToolButton,
  Zt as Tooltip,
  qg as ZOOM_FROM,
  ng as activeGlideColumnPresetId,
  Wc as addClockMinutes,
  ks as applyCalendarOffset,
  tg as applyGlideColumnPreset,
  Yg as buildEditCommitBatch,
  Gg as buildSearchMenuRows,
  bp as builtInAllColumnsPreset,
  Jg as buttonCloudOf,
  Vg as canEditRecordItem,
  Ji as clampNumber,
  ac as classifyNumericDraft,
  Ss as clockMinutes,
  Ug as cloneOverlayClose,
  U as coarsePx,
  Xg as commitEditOperation,
  Zg as composeEditedMultiText,
  av as composePendingDraftRows,
  vc as computeSelectionStats,
  Nc as computeSelectionStatsChunked,
  Qg as countHidden,
  xc as countReducer,
  ym as createCatalogSuggestionProvider,
  cm as createClockAdapter,
  lm as createDateAdapter,
  um as createDurationAdapter,
  ey as createEditSession,
  Xp as createNumericAdapter,
  ty as createPendingDraftRows,
  eu as dateTimeFieldPreview,
  Ho as defaultGlideColumnLayout,
  tm as defaultSelectionStatReducers,
  Mc as defaultSelectionStatView,
  eg as deleteGlideColumnPreset,
  ny as drawGlideAnnotationLane,
  ry as editCellKey,
  ig as emptyGlideColumnStore,
  Lo as enterTarget,
  _m as escapeHtml,
  jc as formatClockTime,
  Gn as formatDateTimeOperator,
  am as formatDateValue,
  Hc as formatDurationValue,
  iy as formatGlideAnnotationCount,
  ds as formatNumericOperator,
  oy as formatPickerValues,
  Nn as formulaCatalogCategory,
  xi as formulaCatalogGroups,
  ru as formulaDecorationSegments,
  Ms as formulaFragmentAt,
  sy as frameFromParts,
  ay as getCoarseScale,
  ns as getDropdownClasses,
  ly as getHardwareKeyboard,
  cy as getLastPointerType,
  Ac as ghostCanReset,
  om as ghostOriginLabel,
  Tc as ghostPresentation,
  Rc as ghostResetLabel,
  Ec as ghostValue,
  im as ghostValueFromLayer,
  uy as glideAnnotationColor,
  dy as glideAnnotationLaneGeometry,
  fy as glideAnnotationSeverity,
  wp as glideColumnPresetList,
  yp as glideColumnReorderTargetIndex,
  ag as glideColumnStoreKey,
  $n as glideColumnZoneKeys,
  rr as glideColumnZoneOfKey,
  gp as glideColumnZones,
  hy as glideFocusQuietFill,
  Cp as glidePresetNameError,
  Np as glidePresetWidths,
  Vp as glideRowTheme,
  py as glideVerticalMetrics,
  rg as groupGlideColumns,
  my as groupSelectionState,
  ir as hasNumericSnapshotToken,
  gy as hasPickerMatch,
  kn as inputCls,
  nu as insertFormulaText,
  up as isDragActivated,
  lv as isGlideCellSelectable,
  yy as isGlideFocusQuietRow,
  $t as isImeConfirm,
  ku as isInteractiveElement,
  bn as isLinkedBoundary,
  cv as isPendingDraftRow,
  vy as isPhoneViewport,
  yi as isTouchLike,
  ps as iterateSelectionCells,
  xy as lastPickerSegment,
  Ai as linkedParentOf,
  by as matchSearchItem,
  Sc as maxReducer,
  wc as meanReducer,
  Qp as medianReducer,
  wy as menuAttributesOf,
  Gr as menuThemeOf,
  kc as minReducer,
  Vm as moveGlideColumn,
  jh as nearestChainEdge,
  Wo as nearestDragTarget,
  ky as nearestOverlayOrigin,
  vp as nextGlideColumnMove,
  Sy as normalizeEditOperation,
  Cy as normalizeGlideAnnotationCount,
  Ui as normalizeGlideColumnSpecs,
  Tt as normalizeNumericExpression,
  uv as normalizePendingDraftValidation,
  Ba as normalizeSpaces,
  Va as observeFrame,
  Ny as orderByCatalogue,
  My as overlayMorphEnabled,
  Bc as parseCalendarOffset,
  _c as parseClockInput,
  Lc as parseDateInput,
  Pi as parseDurationInput,
  og as parseGlideColumnStore,
  Ey as parseSearchTags,
  Yc as parseTypedMathInput,
  dv as pendingDraftKeyOf,
  fv as pendingDraftRowPalette,
  Ty as pickerCommittedKeys,
  Ay as pickerItemKey,
  Ry as pickerItemLabel,
  Iy as pickerSegments,
  dm as planDateTimeEntry,
  Zc as planDateTimeFieldEntry,
  hm as planDateTimeMath,
  pm as planDateTimeMathAcrossTargets,
  fm as planDateTimePaste,
  Oy as planEditOperation,
  hs as planNumericEntry,
  Up as planNumericPaste,
  Dy as playOverlayClose,
  zy as playOverlayOpen,
  Po as preprocessTokenHtml,
  kp as presetListFor,
  Cs as previewTypedMath,
  Cc as rangeReducer,
  Ua as readFrame,
  lg as remapGlideSpan,
  Qm as renameGlideColumnPreset,
  xp as reorderGlideColumn,
  Xm as resetGlideColumnOrder,
  Wh as resolveCompoundArrow,
  iu as resolveFormulaBrowserAction,
  bt as resolveGlideColumns,
  $y as resolveGlideFocusRow,
  Fy as resolvePickerSegment,
  Py as resolvePickerText,
  Ly as resolveRecordEdit,
  Jm as revealGlideColumns,
  sl as revealRowInScroller,
  By as safeAreaInsets,
  Ky as sameSelection,
  $h as sanitizeRichText,
  Zm as saveGlideColumnPreset,
  ap as scrubbedValue,
  Es as searchFormulaCatalog,
  Ep as searchGlideColumns,
  _y as searchMenuContent,
  nl as segModeOf,
  gc as selectionStatsRanges,
  sg as serializeGlideColumnStore,
  jy as setCoarseScale,
  Um as setGlideColumnFrozen,
  Wy as setSelected,
  mp as showAllGlideColumns,
  Ym as snapshotGlideColumnLayout,
  gm as splitFormulaEntry,
  op as steppedValue,
  Qt as stripFormulaEntryPrefix,
  Km as stripRichText,
  Fh as stripTokenWrappers,
  to as substituteNumericSnapshotTokens,
  bc as sumReducer,
  Hy as summarizeGlideAnnotations,
  hv as summarizePendingDraftIssues,
  Gm as toggleGlideColumn,
  qy as toggleSelected,
  Dt as tokenChainAt,
  wn as tokenChainAtBoundary,
  Kh as tokenIndexAt,
  nr as tokenKey,
  _h as tokenLinkFlags,
  Hh as tokenSpaceMarkerRanges,
  em as uniqueCountReducer,
  Yy as unknownPickerValues,
  Gy as useCoarse,
  Jy as useCoarseItemTap,
  Nt as useCoarseScale,
  zi as useCoarseSize,
  Xo as useCurrentDocument,
  Zo as useCurrentWindow,
  bm as useDialog,
  Wa as useDropdownPosition,
  dl as useDropdownTheme,
  nm as useGlideSelectionStats,
  Vy as useHardwareKeyboard,
  es as useInputSize,
  Uy as useItemSize,
  Ct as useKitTheme,
  Qa as useLastPointerType,
  km as useLongPressOptOut,
  Xy as useMenuHighlight,
  Zy as useMenuSearch,
  Ha as useOverlayMorph,
  Qy as usePopoutWindow,
  Oi as usePortalTarget,
  ev as useRevealRowOnOpen,
  tv as useSelection,
  nv as useSelectionContext,
  Au as useSlidingPill,
  Cm as useTouchMode,
  fp as useVerticalDragReorder,
  dp as verticalDragTransforms,
  rv as visualViewportBox,
  pv as withGlideCellSelectable
};
