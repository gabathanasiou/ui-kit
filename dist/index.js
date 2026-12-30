"use client";
import { a as ns, c as Gr, u as bt, f as Ua, g as Ga, i as jt, I as Qe, h as Po, j as wt, k as Lo, l as U, m as Xr, S as Xa, n as Gn, r as Za, o as Qa, p as el, q as ri, s as Xt, t as Lr, v as tl, w as nl, x as rl, y as rs, z as ol, A as Bo, B as is, D as ss, E as bo, F as il, G as sl, H as al, J as ll, T as cl, K as ul, L as dl, N as fl, O as hl, Q as pl, U as as, V as Zr, W as _n, X as tt, Y as ml, Z as gl, _ as yl } from "./chunks/RowDisclosure-DX1V5Wf6.js";
import { C as kg, e as Sg, d as Cg, $ as Mg, a0 as Ng, a1 as Eg, a2 as Tg, a3 as Ag, b as Rg, M as Ig, a4 as zg, P as Og, a5 as Dg, R as $g, a6 as Fg, a7 as Pg, a8 as Lg, a9 as Bg, aa as Kg, ab as jg, ac as Wg, ad as Hg, ae as Vg, af as _g, ag as qg, ah as Yg, ai as Jg, aj as Ug, ak as Gg, al as Xg, am as Zg, an as Qg, ao as ey, ap as ty, aq as ny, ar as ry, as as oy, at as iy, au as sy, av as ay, aw as ly, ax as cy, ay as uy, az as dy, aA as fy, aB as hy, aC as py, aD as my, aE as gy, aF as yy, aG as vy, aH as xy, aI as by, aJ as wy, aK as ky, aL as Sy, aM as Cy, aN as My, aO as Ny, aP as Ey, aQ as Ty, aR as Ay, aS as Ry, aT as Iy, aU as zy, aV as Oy, aW as Dy, aX as $y, aY as Fy, aZ as Py } from "./chunks/RowDisclosure-DX1V5Wf6.js";
import { jsxs as O, jsx as m, Fragment as tn } from "react/jsx-runtime";
import He, { useState as te, useRef as D, useEffect as ie, useId as An, useMemo as Fe, useLayoutEffect as ft, useCallback as se, useImperativeHandle as ls, useContext as vl, createContext as xl } from "react";
import * as qt from "@radix-ui/react-dialog";
import { Check as Qr, Copy as cs, RotateCcw as Qn, BookOpen as bl, X as us, CornerDownLeft as oi, ChevronLeft as wl, ChevronRight as ds, ArrowUp as kl, ArrowDown as Sl, CopyPlus as Cl, Trash2 as Ml, ChevronDown as nn, Underline as Nl, Strikethrough as El, RemoveFormatting as Tl, Link as Al, ChevronUp as Rl, GripVertical as Il, Search as zl, Eye as Or, Lock as Ol, PinOff as Dl, Pin as $l, Columns3 as fs } from "lucide-react";
import { createPortal as eo } from "react-dom";
import { useFloating as Fl, autoUpdate as Pl, offset as Ll, flip as Bl, shift as Kl } from "@floating-ui/react-dom";
import { mergeAttributes as jl, ReactNodeViewRenderer as Wl, NodeViewWrapper as Hl, useEditor as Vl, EditorContent as _l } from "@tiptap/react";
import { PluginKey as kt, Plugin as Tt, Selection as Sn, TextSelection as Ze, NodeSelection as it, AllSelection as ql } from "@tiptap/pm/state";
import { DecorationSet as qn, Decoration as hs } from "@tiptap/pm/view";
import Yl from "@tiptap/starter-kit";
import Jl from "@tiptap/extension-placeholder";
import { TextStyle as Ul, FontFamily as Gl, FontSize as Xl } from "@tiptap/extension-text-style";
import Zl from "@tiptap/extension-color";
import Ql from "@tiptap/extension-link";
import ec from "@tiptap/extension-underline";
import tc from "@tiptap/suggestion";
import { Mention as nc } from "@tiptap/extension-mention";
import { createRoot as rc } from "react-dom/client";
import { j as By, k as Ky } from "./chunks/roles-BkDH3g0c.js";
import * as oc from "@radix-ui/react-dropdown-menu";
const ic = 0.88;
function ii(n) {
  const e = n.replace("#", ""), t = e.length === 3 ? e.split("").map((r) => r + r).join("") : e;
  return /^[0-9a-f]{6}$/i.test(t) ? [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)] : null;
}
function sc(n, e, t) {
  const r = ii(n), o = ii(e);
  if (!r || !o) return e;
  const i = (s) => Math.round(r[s] * t + o[s] * (1 - t));
  return `#${[0, 1, 2].map((s) => i(s).toString(16).padStart(2, "0")).join("")}`;
}
function om(n) {
  const e = typeof (n == null ? void 0 : n.background) == "string" ? n.background.trim() : "", t = typeof (n == null ? void 0 : n.color) == "string" ? n.color.trim() : "", r = e || "#ffffff", o = t || "#000000";
  return {
    bgCell: r,
    bgCellMedium: sc(r, o, ic),
    textDark: o
  };
}
const ac = /^[0-9\s.()+\-*/×÷−]*$/, ps = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/, lc = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)[eE][+-]?\d+$/;
function Et(n) {
  return String(n ?? "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
}
function ms(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n === "-" ? "−" : "+";
}
function lr(n) {
  return /\b(?:CELL|ME)\b/i.test(String(n ?? ""));
}
function cc(n) {
  const e = Math.round(n * 1e6) / 1e6;
  return String(Object.is(e, -0) ? 0 : e);
}
function si(n, e) {
  const t = String(n ?? "");
  if (!lr(t)) return { ok: !0, expression: t };
  if (typeof e != "number" || !Number.isFinite(e))
    return {
      ok: !1,
      error: { code: "missing-snapshot", message: "No current value is available for this cell." }
    };
  const r = cc(e);
  return { ok: !0, expression: t.replace(/\b(?:CELL|ME)\b/gi, `(${r})`) };
}
function xr(n) {
  const e = n.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e) || !ac.test(e) ? !1 : /\d/.test(e) || lr(n);
}
function uc(n) {
  return ps.test(Et(n).trim());
}
function dc(n) {
  return lr(n) || /[+\-*/()]/.test(n);
}
function ai(n) {
  const e = n[0];
  if (!e) return null;
  const t = e === "×" ? "*" : e === "÷" ? "/" : e === "−" ? "-" : e === "+" || e === "-" || e === "*" || e === "/" ? e : null;
  return t ? { operator: t, rest: n.slice(1).trim() } : null;
}
function li(n, e, t) {
  const r = Et(e).trim();
  return {
    kind: "arithmetic",
    raw: n,
    expression: r,
    usesSnapshot: lr(r),
    ...t ? { explicit: !0 } : {}
  };
}
function ci(n, e, t, r) {
  const o = Et(t).trim();
  return {
    kind: "adjustment",
    raw: n,
    operator: e,
    operand: o,
    usesSnapshot: lr(o),
    ...r ? { explicit: !0 } : {}
  };
}
function fc(n) {
  if (lc.test(Et(n))) return !1;
  const e = n.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e);
}
function hc(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { kind: "empty", raw: t };
  if (e.explicit === "formula")
    return { kind: "formula", raw: t, expression: t.replace(/^=\s*/, "").trim(), explicit: !0 };
  if (e.explicit === void 0 && t.startsWith("="))
    return { kind: "formula", raw: t, expression: t.replace(/^=\s*/, "").trim() };
  if (e.explicit === "adjustment") {
    const o = ai(t);
    return o ? !o.rest || xr(o.rest) ? ci(t, o.operator, o.rest, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 } : { kind: "formula", raw: t, expression: t, explicit: !0 };
  }
  if (e.explicit === "arithmetic")
    return xr(t) ? li(t, t, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 };
  const r = ai(t);
  if (r && r.operator !== "-")
    return e.directOperator === "literal" ? { kind: "literal", raw: t, text: t } : !r.rest || xr(r.rest) ? ci(t, r.operator, r.rest, !1) : { kind: "formula", raw: t, expression: Et(t) };
  if (xr(t)) {
    const o = Et(t).trim();
    return uc(o) ? { kind: "literal", raw: t, text: o } : dc(o) ? li(t, o, !1) : { kind: "literal", raw: t, text: t };
  }
  return fc(t) ? { kind: "formula", raw: t, expression: t } : { kind: "literal", raw: t, text: t };
}
function pc(n) {
  const e = Et(String(n ?? "")).trim();
  if (!e) return { ok: !1, code: "invalid-expression", message: "Enter a number." };
  if (!ps.test(e))
    return { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
}
function gs(n) {
  if (!Number.isFinite(n)) return String(n);
  const e = Math.round(n * 1e8) / 1e8;
  return String(Object.is(e, -0) ? 0 : e);
}
const mc = /* @__PURE__ */ new Set([
  "invalid-expression",
  "incomplete-expression",
  "division-by-zero",
  "non-finite",
  "missing-snapshot",
  "out-of-range",
  "host-rejected"
]);
function Hn(n, e) {
  var o;
  const t = n.code && mc.has(n.code) ? n.code : "host-rejected", r = ((o = n.message) == null ? void 0 : o.trim()) || e;
  return { code: t, message: r };
}
function so(n) {
  return n === 0 ? 0 : n;
}
function ui(n, e) {
  return n.serialize ? n.serialize(e) : gs(e);
}
function di(n) {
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
function gc(n) {
  return n === "*" ? "Type a number to multiply by." : n === "/" ? "Type a number to divide by." : n === "-" ? "Type an amount to subtract." : "Type an amount to add.";
}
function yc(n, e, t) {
  const r = e === "+" ? n + t : e === "-" ? n - t : e === "*" ? n * t : n / t;
  return Number.isFinite(r) ? r : null;
}
function vc(n, e, t, r) {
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
    const y = n.parseLiteral ? n.parseLiteral(e.raw) : pc(e.raw);
    if (!y.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: Hn(y, "Enter a valid number.")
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
    const b = so(y.value);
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
    const y = Et(e.expression).trim(), b = si(y, t.snapshot);
    if (!b.ok)
      return {
        draft: e,
        target: { ...o, status: "invalid", error: b.error, usesSnapshot: e.usesSnapshot }
      };
    const k = di(b.expression);
    if (k)
      return {
        draft: e,
        target: {
          ...o,
          status: k.status,
          error: k.error,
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
          error: Hn(w, "Enter a valid calculation."),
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
      const R = n.constrain(C, { kind: "arithmetic", targetKey: t.key });
      if (!R.ok)
        return {
          draft: e,
          target: {
            ...o,
            status: "invalid",
            error: Hn(R, "Enter a valid result."),
            usesSnapshot: e.usesSnapshot
          }
        };
      if (C = R.value, !Number.isFinite(C))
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
    C = so(C);
    const z = n.format(C), S = {
      left: y,
      right: "",
      result: z,
      text: `${y} → ${z}`
    }, M = typeof t.snapshot == "number" && Number.isFinite(t.snapshot), E = e.usesSnapshot && M ? `This cell = ${n.format(t.snapshot)}` : void 0;
    return {
      draft: e,
      target: {
        ...o,
        status: "valid",
        computed: !0,
        value: C,
        text: ui(n, C),
        display: z,
        equation: S,
        ...E ? { detail: E } : {},
        usesSnapshot: e.usesSnapshot
      }
    };
  }
  const i = e.operator, s = Et(e.operand).trim();
  if (!s)
    return {
      draft: e,
      target: {
        ...o,
        status: "incomplete",
        operator: i,
        error: { code: "incomplete-expression", message: gc(i) },
        usesSnapshot: e.usesSnapshot
      }
    };
  const a = si(s, t.snapshot);
  if (!a.ok)
    return {
      draft: e,
      target: { ...o, status: "invalid", operator: i, error: a.error, usesSnapshot: e.usesSnapshot }
    };
  const l = di(a.expression);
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
        error: Hn(u, "Enter a valid adjustment."),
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
  const d = yc(t.snapshot, i, u.value);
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
  let f = d;
  if (n.constrain) {
    const y = n.constrain(f, {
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
          error: Hn(y, "Enter a valid result."),
          usesSnapshot: e.usesSnapshot
        }
      };
    if (f = y.value, !Number.isFinite(f))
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
  f = so(f);
  const h = n.format(f), p = t.baseLabel ?? n.format(t.snapshot), g = `${ms(i)} ${s}`, x = {
    left: p,
    operator: i,
    right: g,
    result: h,
    text: `${p} ${g} → ${h}`
  }, v = e.usesSnapshot ? `This cell = ${n.format(t.snapshot)}` : void 0;
  return {
    draft: e,
    target: {
      ...o,
      status: "valid",
      computed: !0,
      value: f,
      text: ui(n, f),
      display: h,
      equation: x,
      ...v ? { detail: v } : {},
      operator: i,
      usesSnapshot: e.usesSnapshot
    }
  };
}
function ao(n, e, t) {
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
function ys(n, e, t, r = {}) {
  const o = String(e ?? "").trim(), i = r.directOperator ?? n.directOperator ?? "adjustment", s = hc(o, { ...r, directOperator: i });
  if (s.kind === "empty") return ao(s, o, "empty");
  if (s.kind === "formula") {
    const y = ao(s, o, "formula");
    return y.targets = t.map((b) => ({
      key: b.key,
      snapshot: b.snapshot,
      raw: o,
      kind: "formula",
      status: "formula",
      computed: !1
    })), y;
  }
  if (t.length === 0) return ao(s, o, "empty");
  const l = t.map((y) => vc(n, s, y, s.raw)).map((y) => y.target), c = l.find((y) => y.status === "invalid"), u = l.find((y) => y.status === "incomplete"), d = l.every((y) => y.status === "valid"), f = l[0], h = c ? "invalid" : u ? "incomplete" : d ? "valid" : "empty", p = {}, g = {};
  if (d)
    for (const y of l)
      y.value === void 0 || y.text === void 0 || (p[y.key] = y.value, g[y.key] = y.text);
  const x = c ?? u;
  return {
    ok: d,
    status: h,
    kind: s.kind,
    raw: o,
    ...s.kind === "arithmetic" || s.kind === "adjustment" ? { expression: s.kind === "arithmetic" ? s.expression : s.operand } : {},
    targets: l,
    updates: p,
    texts: g,
    ...f != null && f.display ? { display: f.display } : {},
    ...f != null && f.detail ? { detail: f.detail } : {},
    ...f != null && f.equation ? { equation: f.equation } : {},
    ...f != null && f.operator ? { operator: f.operator } : {},
    ...x != null && x.error ? { error: x.error } : {}
  };
}
function im(n, e, t = {}) {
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
    const f = ys(
      n,
      d,
      [{ key: u.key, snapshot: u.snapshot, ...u.baseLabel !== void 0 ? { baseLabel: u.baseLabel } : {} }],
      t
    ), h = f.targets[0];
    if (!f.ok || !h || h.status !== "valid") {
      const g = f.error ?? (h == null ? void 0 : h.error) ?? (f.status === "formula" ? { code: "invalid-expression", message: "Formulas are not available in a plain numeric grid." } : { code: "invalid-expression", message: (h == null ? void 0 : h.status) === "incomplete" ? "Finish the calculation." : "Enter a valid number." });
      o++, i || (i = g), s.push({
        key: u.key,
        raw: d,
        blank: !1,
        status: f.status === "formula" ? "formula" : f.status === "incomplete" ? "incomplete" : "invalid",
        error: g,
        ...h != null && h.operator ? { operator: h.operator } : {}
      });
      continue;
    }
    const p = {
      key: u.key,
      raw: d,
      blank: !1,
      status: "valid",
      ...h.value !== void 0 ? { value: h.value } : {},
      ...h.text !== void 0 ? { text: h.text } : {},
      ...h.display !== void 0 ? { display: h.display } : {},
      ...h.equation ? { equation: h.equation } : {}
    };
    s.push(p), h.value !== void 0 && (a[u.key] = h.value), h.text !== void 0 && (l[u.key] = h.text);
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
function sm(n = {}) {
  const e = {
    evaluate: n.evaluate ?? ((t) => {
      const r = Number(Et(t));
      return Number.isFinite(r) ? { ok: !0, value: r } : { ok: !1, code: "invalid-expression", message: "Enter a valid calculation." };
    }),
    format: n.format ?? gs
  };
  return n.parseLiteral && (e.parseLiteral = n.parseLiteral), n.constrain && (e.constrain = n.constrain), n.directOperator && (e.directOperator = n.directOperator), n.serialize && (e.serialize = n.serialize), e;
}
function Ko({ preview: n, errorId: e, errorIsResult: t, placement: r }) {
  const o = n.error;
  return /* @__PURE__ */ O(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": o ? "true" : "false",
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
function wo({ open: n, anchorRef: e, preview: t, errorId: r, errorIsResult: o }) {
  const [i, s] = te(null), a = D(null), l = ns(), u = Gr() ?? (l == null ? void 0 : l.body) ?? null, d = bt();
  ie(() => {
    n || s(null);
  }, [n]), Ua({
    anchorRef: e,
    panelRef: a,
    open: n,
    maxHeight: 220,
    gap: 10,
    onPosition: s
  });
  const f = Ga({
    visible: n,
    anchor: () => {
      var h;
      return ((h = e.current) == null ? void 0 : h.getBoundingClientRect()) ?? null;
    },
    ref: a,
    cloneOnUnmount: !1
  });
  return !n || !t || !u ? null : eo(
    /* @__PURE__ */ m(
      "div",
      {
        ref: f,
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
        onPointerDown: (h) => h.stopPropagation(),
        onMouseDown: (h) => {
          h.preventDefault(), h.stopPropagation();
        },
        onClick: (h) => h.stopPropagation(),
        children: /* @__PURE__ */ m(Ko, { preview: t, errorId: r, errorIsResult: o, placement: "popover" })
      }
    ),
    u
  );
}
function xc(n, e, t, r, o, i) {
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
        result: `${o ?? (typeof r == "number" && Number.isFinite(r) ? e.format(r) : "")} ${ms(d)} …`,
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
function am({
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
  readOnly: f = !1,
  disabled: h = !1,
  ariaLabel: p = "Numeric value",
  placeholder: g,
  bare: x = !1,
  className: v,
  inputClassName: y,
  inputStyle: b,
  previewPlacement: k = "popover",
  showLiteralPreview: w = !1,
  literalEnterMovement: C = "next-row",
  blockInvalidComputed: z = !0,
  commitOnBlur: S = !1,
  testId: M
}) {
  const E = D(null), R = D(!1), P = An(), W = i == null ? void 0 : i.explicit, j = i == null ? void 0 : i.directOperator, B = Fe(
    () => ys(
      t,
      n,
      [{
        key: "field",
        snapshot: r ?? null,
        ...o !== void 0 ? { baseLabel: o } : {}
      }],
      {
        ...W !== void 0 ? { explicit: W } : {},
        ...j !== void 0 ? { directOperator: j } : {}
      }
    ),
    [t, n, r, o, W, j]
  ), { preview: $, error: _ } = xc(
    B,
    t,
    n,
    r,
    o,
    w
  ), F = !!$ && !h && !f, X = !!($ != null && $.error) && $.error === $.result, ke = B.kind === "arithmetic" || B.kind === "adjustment", oe = z && ke && (B.status === "invalid" || B.status === "incomplete");
  ft(() => {
    if (!u || h || f) return;
    const K = E.current;
    K && (K.focus(), d ? K.select() : K.setSelectionRange(K.value.length, K.value.length));
  }, []);
  const Q = (K) => {
    if (h || f || oe || R.current) return;
    R.current = !0;
    const Y = B.targets[0];
    s == null || s({
      draft: n,
      kind: B.kind,
      status: B.status,
      ...(Y == null ? void 0 : Y.value) !== void 0 ? { value: Y.value } : {},
      ...(Y == null ? void 0 : Y.text) !== void 0 ? { text: Y.text } : {},
      computed: !!(Y != null && Y.computed),
      movement: K
    });
  }, Ne = (K) => {
    if (!(h || f) && (l == null ? void 0 : l(K)) !== !0) {
      if (K.key === "Escape") {
        K.preventDefault(), K.stopPropagation(), R.current = !0, a == null || a();
        return;
      }
      if (K.key === "Enter" && !K.shiftKey) {
        if (K.preventDefault(), K.stopPropagation(), jt(K) || oe) return;
        const Y = B.kind === "literal" || B.kind === "formula" || B.kind === "empty" ? C : "stay";
        Q(Y);
        return;
      }
      if (K.key === "Tab") {
        if (K.preventDefault(), K.stopPropagation(), oe) return;
        Q(K.shiftKey ? "prev-col" : "next-col");
      }
    }
  }, Ve = x ? `w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${y ?? ""}` : `w-full min-w-0 tabular-nums ui-input disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default ${Qe ? "ui-touch-editable" : ""} ${y ?? ""}`, We = x ? {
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
    ...h ? { opacity: 0.55, cursor: "not-allowed" } : {},
    ...f && !h ? { cursor: "default" } : {},
    ...b
  }, Z = /* @__PURE__ */ m(
    "textarea",
    {
      ref: E,
      rows: 1,
      wrap: "off",
      "data-numeric-entry": "",
      "data-numeric-kind": B.kind,
      "data-numeric-status": B.status,
      "data-testid": M,
      value: n,
      readOnly: f,
      disabled: h,
      autoFocus: u && !h && !f,
      autoComplete: "off",
      autoCorrect: "off",
      spellCheck: !1,
      inputMode: "decimal",
      "aria-label": p,
      "aria-invalid": F && _ ? !0 : void 0,
      "aria-describedby": F && ($ != null && $.error) ? P : void 0,
      placeholder: g,
      className: Ve,
      style: We,
      onChange: (K) => {
        R.current = !1, e(K.target.value);
      },
      onKeyDown: Ne,
      onBlur: () => {
        c == null || c(), S && !oe && Q("stay");
      }
    }
  );
  return x ? /* @__PURE__ */ O(tn, { children: [
    Z,
    k === "popover" && F && $ && /* @__PURE__ */ m(
      wo,
      {
        open: !0,
        anchorRef: E,
        preview: $,
        errorId: P,
        errorIsResult: X
      }
    )
  ] }) : /* @__PURE__ */ O("div", { className: `flex min-w-0 flex-col gap-1 ${v ?? ""}`, children: [
    Z,
    k === "below" && F && $ && /* @__PURE__ */ m(
      Ko,
      {
        preview: $,
        errorId: P,
        errorIsResult: X,
        placement: "below"
      }
    ),
    k === "popover" && F && $ && /* @__PURE__ */ m(
      wo,
      {
        open: !0,
        anchorRef: E,
        preview: $,
        errorId: P,
        errorIsResult: X
      }
    )
  ] });
}
function er(n) {
  return `${n.rowKey}\0${n.colKey}`;
}
function ko(n) {
  const e = /* @__PURE__ */ new Map(), t = [...n.rowKeys], r = n.columns.map((a) => ({ ...a })), o = n.locked, i = new Set(t), s = new Map(r.map((a) => [a.key, a]));
  return {
    revision: n.revision,
    rowKeys: t,
    columns: r,
    ...o !== void 0 ? { locked: o } : {},
    readValue(a, l) {
      const c = er({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = i.has(a) && s.has(l) ? n.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function vn(n) {
  const e = /* @__PURE__ */ new Map();
  for (const t of n) {
    const r = er(t);
    e.has(r) && e.delete(r), e.set(r, t);
  }
  return [...e.values()];
}
function vs(n, e) {
  const t = (c, u, d) => ({
    rowKey: c.rowKey,
    colKey: c.colKey,
    rawValue: u,
    provenance: d
  });
  if (n.kind === "edit")
    return [t(n, n.rawValue, "edit")];
  if (n.kind === "clear")
    return vn(n.cells.map((c) => t(c, "", "clear")));
  if (n.kind === "cut")
    return vn(n.cells.map((c) => t(c, "", "cut")));
  if (n.kind === "fill")
    return vn(n.cells.map((c) => t(c, n.rawValue, "fill")));
  if (n.kind === "relative")
    return vn(n.entries.map((c) => t(c, c.rawValue, "relative")));
  if (n.values.length === 0) return [];
  const r = e.rowKeys.indexOf(n.start.rowKey), o = e.columns.findIndex((c) => c.key === n.start.colKey);
  if (r < 0 || o < 0) return [];
  const i = Math.max(...n.values.map((c) => c.length)), s = n.rows !== void 0 ? Math.max(0, Math.trunc(n.rows)) : n.values.length, a = n.cols !== void 0 ? Math.max(0, Math.trunc(n.cols)) : i;
  if (s === 0 || a === 0) return [];
  const l = [];
  for (let c = 0; c < s; c++) {
    const u = r + c;
    if (u >= e.rowKeys.length) continue;
    const d = n.values[c % n.values.length] ?? [], f = d.length || 1;
    for (let h = 0; h < a; h++) {
      const p = o + h, g = e.columns[p];
      g && l.push({
        rowKey: e.rowKeys[u],
        colKey: g.key,
        rawValue: d[h % f] ?? "",
        provenance: "paste"
      });
    }
  }
  return vn(l);
}
function bc(n) {
  const e = n.drafts.map((s) => s.target), t = e.filter((s) => s.status === "valid"), r = e.filter((s) => s.status === "invalid"), o = e.filter((s) => s.status === "protected"), i = n.batchError === null && r.length === 0 && t.length > 0;
  return {
    kind: n.kind,
    revision: n.revision,
    targets: e,
    validTargets: t,
    invalidTargets: r,
    protectedTargets: o,
    diagnostics: n.diagnostics,
    batchError: n.batchError,
    ok: i
  };
}
function xs(n, e, t, r, o = (i) => e.readValue(i.rowKey, i.colKey)) {
  const i = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = vn(n);
  for (const f of l) {
    const h = er(f), p = o(f), g = s.get(f.colKey), x = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      key: h,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: p,
      status: "valid"
    };
    if (!i.has(f.rowKey) || !g) {
      const b = "Cell is no longer present.";
      a.drafts.push({
        target: { ...x, status: "invalid", code: "missing-target", message: b }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: "missing-target", message: b, rawValue: f.rawValue });
      continue;
    }
    if (e.locked) {
      a.drafts.push({
        target: { ...x, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (g.editable === !1) {
      a.drafts.push({
        target: { ...x, status: "protected", code: "column-readonly", message: "This column is protected." }
      });
      continue;
    }
    if (t.canEdit) {
      let b;
      try {
        b = t.canEdit(f, e);
      } catch {
        b = !1;
      }
      if (!(typeof b == "boolean" ? b : b.allowed)) {
        const w = typeof b == "boolean" ? "protected" : b.code ?? "protected", C = typeof b == "boolean" ? "This cell is protected." : b.message ?? "This cell is protected.";
        a.drafts.push({ target: { ...x, status: "protected", code: w, message: C } });
        continue;
      }
    }
    const v = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: p,
      snapshot: e
    }, y = t.parse ? t.parse(f.rawValue, v) : { ok: !0, value: f.rawValue };
    if (!y.ok) {
      const b = y.code ?? "invalid-value";
      a.drafts.push({
        target: { ...x, status: "invalid", code: b, message: y.error }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: b, message: y.error, rawValue: f.rawValue });
      continue;
    }
    a.drafts.push({
      target: { ...x, status: "valid", value: y.value },
      parsedEntry: { ...v, value: y.value }
    });
  }
  const c = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  if (t.validateBatch && c.length > 0) {
    let f;
    try {
      f = t.validateBatch(c, { snapshot: e, kind: r });
    } catch (h) {
      f = { ok: !1, message: h instanceof Error ? h.message : String(h) };
    }
    if (f && !f.ok) {
      const h = f.issues ?? [];
      let p = !1;
      for (const g of h) {
        const x = g.rowKey ?? null, v = g.colKey ?? null, y = x !== null && v !== null ? a.drafts.find((b) => b.parsedEntry && b.target.rowKey === x && b.target.colKey === v) : void 0;
        if (y && y.parsedEntry) {
          p = !0;
          const b = g.code ?? "rejected";
          y.target.status = "invalid", y.target.code = b, y.target.message = g.message, y.parsedEntry = void 0, a.diagnostics.push({
            rowKey: y.target.rowKey,
            colKey: y.target.colKey,
            code: b,
            message: g.message,
            rawValue: y.target.rawValue
          });
        } else
          a.batchError = f.message ?? g.message;
      }
      !p && !f.message && h.length === 0 ? a.batchError = "Edit operation rejected." : !p && f.message && (a.batchError = f.message);
    }
  }
  const u = bc(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return t.preview && d.length > 0 && u.batchError === null && (u.preview = t.preview(u, d)), u;
}
function wc(n, e, t = {}) {
  const r = ko(e), o = vs(n, r);
  return xs(o, r, t, n.kind, (i) => r.readValue(i.rowKey, i.colKey));
}
function bs(n) {
  return {
    revision: n.revision,
    kind: n.kind,
    protectedSkipped: n.protectedTargets.length,
    entries: n.validTargets.map((e) => ({
      rowKey: e.rowKey,
      colKey: e.colKey,
      rawValue: e.rawValue,
      value: e.value,
      baseline: e.baseline,
      provenance: e.provenance
    }))
  };
}
function lm(n, e, t) {
  var o;
  const r = wc(n, e, t);
  return r.ok ? (t.commit(bs(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((o = r.diagnostics[0]) == null ? void 0 : o.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function lo(n, e) {
  return {
    kind: e,
    revision: n,
    targets: [],
    validTargets: [],
    invalidTargets: [],
    protectedTargets: [],
    diagnostics: [],
    batchError: null,
    ok: !1
  };
}
function kc(n, e) {
  if (n.length !== e.length) return !1;
  for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return !1;
  return !0;
}
function cm(n, e) {
  let t = ko(n);
  const r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? lo(t.revision, i ?? "edit") : xs(
    [...r.values()],
    t,
    e,
    i ?? "edit",
    (x) => t.readValue(x.rowKey, x.colKey)
  ), u = (x) => {
    const v = [];
    for (const y of x.targets)
      y.status !== "protected" && v.push(y.key);
    return v;
  }, d = (x) => {
    var y;
    const v = u(x);
    return kc(v, s) ? s : (s = v, (y = e.onDirtyChange) == null || y.call(e, [...v]), v);
  }, f = () => {
    for (const x of [...o]) x();
  }, h = (x) => {
    l = { ...l, ...x };
  }, p = (x = l.status, v = l.conflict) => {
    const y = c(), b = d(y);
    return h({ plan: y, status: x, conflict: v, revision: t.revision, dirtyKeys: [...b] }), f(), y;
  };
  l = {
    status: "editing",
    revision: t.revision,
    plan: lo(t.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const g = (x) => ({
    ok: !1,
    reason: x,
    plan: l.plan,
    ...l.plan.batchError ? { error: l.plan.batchError } : {}
  });
  return {
    getState: () => l,
    subscribe(x) {
      return o.add(x), () => {
        o.delete(x);
      };
    },
    stage(x) {
      if (l.status === "committed" || l.status === "cancelled")
        throw new Error("Edit session is finished.");
      const v = vs(x, t);
      for (const y of v) {
        const b = er(y);
        r.has(b) && r.delete(b), r.set(b, y);
      }
      return i = i === null || i === x.kind ? x.kind : "mixed", p();
    },
    remove(x) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(er(x)) ? !1 : (p(), !0);
    },
    refresh(x) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (t = ko(x), p("editing", null));
    },
    confirm(x) {
      var W, j;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const v = l.plan;
      if (v.invalidTargets.length > 0 || v.batchError !== null) return g("invalid");
      if (v.validTargets.length === 0) return g("empty");
      const y = v.validTargets.map((B) => ({ rowKey: B.rowKey, colKey: B.colKey })), b = (B, $, _ = y, F) => ({
        kind: B,
        message: $,
        targets: _,
        expectedRevision: t.revision,
        ...F !== void 0 ? { actualRevision: F } : {}
      });
      let k, w = !1;
      try {
        k = x ?? ((W = e.getSnapshot) == null ? void 0 : W.call(e));
      } catch {
        w = !0;
      }
      if (!k) {
        const B = b(
          "unavailable",
          w ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), $ = l.status === "stale" && l.conflict ? l.conflict : B;
        return l = { ...l, status: "stale", conflict: $ }, f(), { ok: !1, reason: "conflict", conflict: $, plan: v };
      }
      const C = new Set(k.rowKeys), z = new Map(k.columns.map((B) => [B.key, B]));
      if (k.locked) {
        const B = b("locked", "This version is locked.", y, k.revision);
        return l = { ...l, status: "stale", conflict: B }, f(), { ok: !1, reason: "conflict", conflict: B, plan: v };
      }
      const S = [], M = [], E = [];
      for (const B of v.validTargets) {
        const $ = { rowKey: B.rowKey, colKey: B.colKey }, _ = z.get(B.colKey);
        if (!C.has(B.rowKey) || !_) {
          S.push($);
          continue;
        }
        if (_.editable === !1) {
          M.push($);
          continue;
        }
        if (e.canEdit) {
          let X;
          try {
            X = e.canEdit($, k);
          } catch {
            X = !1;
          }
          if (!(typeof X == "boolean" ? X : X.allowed)) {
            M.push($);
            continue;
          }
        }
        const F = k.readValue(B.rowKey, B.colKey);
        Object.is(F, B.baseline) || E.push($);
      }
      let R = null;
      if (S.length > 0 ? R = b("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", S, k.revision) : M.length > 0 ? R = b("permission", "Some target cells are no longer editable.", M, k.revision) : E.length > 0 ? R = b("baseline", "The underlying values changed since this edit began.", E, k.revision) : k.revision !== t.revision && (R = b("revision", "The grid changed since this edit began. Review the refreshed draft.", y, k.revision)), R)
        return l = { ...l, status: "stale", conflict: R }, f(), { ok: !1, reason: "conflict", conflict: R, plan: v };
      const P = bs(v);
      a = !0;
      try {
        e.commit(P);
      } catch (B) {
        a = !1;
        const $ = B instanceof Error ? B.message : String(B);
        return l = { ...l, error: $ }, f(), { ok: !1, reason: "commit-failed", error: $, plan: v };
      }
      return a = !1, s = [], (j = e.onDirtyChange) == null || j.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: P, plan: v };
    },
    cancel() {
      var v;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), i = null;
      const x = s.length > 0;
      s = [], x && ((v = e.onDirtyChange) == null || v.call(e, [])), l = {
        status: "cancelled",
        revision: t.revision,
        plan: lo(t.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, f();
    }
  };
}
const Sc = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function Cc(n) {
  return !!n && typeof n == "object" && typeof n.has == "function";
}
function br(n, e) {
  const t = [];
  if (!Cc(n)) {
    if (Array.isArray(n))
      for (const r of n)
        Number.isInteger(r) && r >= 0 && r < e && t.push(r);
    return t;
  }
  for (const r of n)
    Number.isInteger(r) && r >= 0 && r < e && t.push(r);
  return t;
}
function wr(n, e, t, r) {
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
function Mc(n, e, t) {
  if (!n || e <= 0 || t <= 0) return [];
  const r = [];
  if ("ranges" in n) {
    for (const i of n.ranges ?? []) r.push(i);
    r.push(...wr(br(n.rows, e), "rows", e, t)), r.push(...wr(br(n.columns, t), "columns", e, t));
  } else {
    const i = n, s = i.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...wr(br(i.rows, e), "rows", e, t)), r.push(...wr(br(i.columns, t), "columns", e, t));
  }
  const o = [];
  for (const i of r) {
    const s = Math.max(0, Math.trunc(i.x)), a = Math.max(0, Math.trunc(i.y)), l = Math.min(t, Math.trunc(i.x) + Math.trunc(i.width)) - s, c = Math.min(e, Math.trunc(i.y) + Math.trunc(i.height)) - a;
    l > 0 && c > 0 && o.push({ x: s, y: a, width: l, height: c });
  }
  return o;
}
function* ws(n, e) {
  const t = e.rowKeys.length, r = e.columns.length, o = Mc(n, t, r);
  if (o.length === 0) return;
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  for (const a of e.merged ?? []) {
    const l = Math.max(0, Math.trunc(a.x)), c = Math.max(0, Math.trunc(a.y)), u = Math.trunc(a.width), d = Math.trunc(a.height);
    if (u <= 0 || d <= 0 || l >= r || c >= t) continue;
    const f = c * r + l;
    for (let h = c; h < Math.min(t, c + d); h++)
      for (let p = l; p < Math.min(r, l + u); p++) {
        if (h === c && p === l) continue;
        const g = h * r + p;
        s.has(g) || s.set(g, f);
      }
  }
  for (const a of o) {
    const l = Math.min(t, a.y + a.height), c = Math.min(r, a.x + a.width);
    for (let u = a.y; u < l; u++)
      for (let d = a.x; d < c; d++) {
        const f = u * r + d;
        i.has(f) || (i.add(f), yield { rowIndex: u, colIndex: d, mergedCovered: s.has(f) });
      }
  }
}
function Nc(n, e) {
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
function ks(n, e) {
  const { bounds: t, revision: r, readCell: o, reducers: i } = n, s = t.hiddenRows instanceof Set ? t.hiddenRows : new Set(t.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Sc), l = i.map((x) => x.init()), c = new Array(i.length).fill(0), u = new Array(i.length).fill(0);
  let d = 0, f = 0, h = 0, p = 0, g = null;
  return {
    addCell(x) {
      d++;
      const v = t.columns[x.colIndex];
      if (s.has(x.rowIndex) || !t.includeHiddenColumns && (v == null ? void 0 : v.hidden) === !0 || x.mergedCovered)
        return f++, { ok: !0 };
      const b = {
        rowKey: t.rowKeys[x.rowIndex],
        colKey: v.key,
        rowIndex: x.rowIndex,
        colIndex: x.colIndex
      };
      let k;
      try {
        k = o(b);
      } catch (C) {
        return g = C instanceof Error ? C.message : String(C), { ok: !1, error: g };
      }
      const w = Nc(k, b);
      if (!w || w.role !== void 0 && a.has(w.role))
        return f++, { ok: !0 };
      h++, w.error !== void 0 && p++;
      for (let C = 0; C < i.length; C++) {
        const z = i[C];
        let S = !1;
        try {
          S = z.accepts(w);
        } catch {
          S = !1;
        }
        if (!S) {
          u[C]++;
          continue;
        }
        c[C]++;
        try {
          l[C] = z.add(l[C], w);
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
      const x = i.map((v, y) => {
        const b = v.id;
        try {
          const k = v.finish(l[y]), w = c[y], C = k.status ?? (k.value === null ? w === 0 ? "empty" : "error" : "ok");
          return {
            id: b,
            value: k.value,
            ...k.unit !== void 0 ? { unit: k.unit } : {},
            contributing: w,
            skipped: u[y],
            status: C,
            ...k.error !== void 0 ? { error: k.error } : {}
          };
        } catch (k) {
          return {
            id: b,
            value: null,
            contributing: c[y],
            skipped: u[y],
            status: "error",
            error: k instanceof Error ? k.message : String(k)
          };
        }
      });
      return {
        revision: r,
        status: h === 0 ? "empty" : "ready",
        selectedCells: d,
        eligibleCells: h,
        skippedCells: f,
        errorCells: p,
        stats: x
      };
    }
  };
}
function Ec(n, e = {}) {
  var a, l;
  const { selection: t, bounds: r } = n, o = Math.max(1, Math.trunc(e.checkEvery ?? 512)), i = ks(n, e);
  let s = 0;
  for (const c of ws(t, r)) {
    if (s++, s % o === 0 && ((a = e.shouldCancel) != null && a.call(e))) return i.cancelled();
    if (!i.addCell(c).ok) return i.result();
    if (s % o === 0 && ((l = e.shouldCancel) != null && l.call(e))) return i.cancelled();
  }
  return i.result();
}
function cr(n, e) {
  return n.error !== void 0 || n.blank === !0 || typeof n.value != "number" || !Number.isFinite(n.value) || e.kind !== void 0 && n.kind !== e.kind || e.unit !== void 0 && n.unit !== e.unit ? !1 : e.accepts ? e.accepts(n) : !0;
}
function Ss() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function Cs(n, e) {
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
function Tc(n = {}) {
  const e = n.accepts ?? ((t) => t.error === void 0 && t.blank !== !0 && t.value !== null && t.value !== void 0);
  return {
    id: n.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (t) => t + 1,
    finish: (t) => ({ value: t, status: t === 0 ? "empty" : "ok" })
  };
}
function Ac(n = {}) {
  return {
    id: n.id ?? "sum",
    accepts: (e) => cr(e, n),
    init: Ss,
    add: Cs,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function Rc(n = {}) {
  return {
    id: n.id ?? "mean",
    accepts: (e) => cr(e, n),
    init: Ss,
    add: Cs,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function Ms(n, e) {
  return {
    id: e.id ?? n,
    accepts: (t) => cr(t, e),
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
function Ic(n = {}) {
  return Ms("min", n);
}
function zc(n = {}) {
  return Ms("max", n);
}
function Oc(n = {}) {
  return {
    id: n.id ?? "range",
    accepts: (e) => cr(e, n),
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
function um(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxValues ?? 1e5));
  return {
    id: n.id ?? "median",
    accepts: (t) => cr(t, n),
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
function fi(n) {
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
function dm(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxDistinct ?? 5e4)), t = n.accepts ?? ((o) => o.error === void 0 && o.blank !== !0 && o.value !== null && o.value !== void 0), r = n.keyOf ?? ((o) => fi(o.value));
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
      const a = typeof s == "string" ? s : fi(s);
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
function fm(n = {}) {
  const e = [], t = (r, o) => r ?? o;
  return t(n.count, !0) && e.push(Tc()), t(n.sum, !0) && e.push(Ac()), t(n.mean, !0) && e.push(Rc()), t(n.min, !0) && e.push(Ic()), t(n.max, !0) && e.push(zc()), t(n.range, !0) && e.push(Oc()), e;
}
function Dc(n, e = {}) {
  const t = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let o = !1;
  const i = () => {
    var l;
    return o || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = ks(n, e);
  return {
    promise: new Promise((l) => {
      if (i()) {
        l(s.cancelled());
        return;
      }
      const c = ws(n.selection, n.bounds), u = () => {
        var h, p;
        if (i()) {
          l(s.cancelled());
          return;
        }
        const d = Date.now();
        let f = 0;
        for (; f < t; ) {
          const g = c.next();
          if (g.done) {
            const v = s.result();
            if (i()) {
              l(s.cancelled());
              return;
            }
            (h = e.onDone) == null || h.call(e, v), l(v);
            return;
          }
          if (f++, !s.addCell(g.value).ok) {
            const v = s.result();
            i() || (p = e.onDone) == null || p.call(e, v), l(v);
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
function hi(n) {
  return n.status === "cancelled" ? { status: "idle", result: null } : {
    status: n.status === "error" ? "error" : n.status === "empty" ? "empty" : "ready",
    result: n,
    ...n.error !== void 0 ? { error: n.error } : {}
  };
}
function hm(n, e = {}) {
  const t = e.enabled ?? !0, r = e.chunked ?? !0, o = e.chunkSize, [i, s] = te({ status: "idle", result: null });
  return ie(() => {
    if (!t || !n) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = Ec(n);
      return s(hi(c)), () => {
        a = !1;
      };
    }
    const l = Dc(n, {
      ...o !== void 0 ? { chunkSize: o } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(hi(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [n, t, r, o]), i;
}
function $c(n) {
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
const kr = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function pm({
  state: n,
  format: e = $c,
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
  var k;
  const { icon: d, box: f } = Po(), [h, p] = te(null), g = D(null);
  if (ie(() => () => {
    g.current && clearTimeout(g.current);
  }, []), n.status === "idle") return null;
  const x = u ? { "data-testid": u } : {};
  if (n.status === "pending")
    return /* @__PURE__ */ m(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": t,
        "aria-busy": "true",
        "data-stats-status": "pending",
        className: `${kr} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-text-faint)]", children: o })
      }
    );
  if (n.status === "error" || !n.result) {
    const w = n.error ?? ((k = n.result) == null ? void 0 : k.error) ?? i;
    return /* @__PURE__ */ m(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": t,
        "data-stats-status": "error",
        className: `${kr} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-red-600 dark:text-red-400", role: "alert", children: w })
      }
    );
  }
  const v = n.result, y = n.status === "empty" ? [] : v.stats.filter((w) => w.status !== "empty" && w.contributing > 0).map((w) => {
    const C = e(w, v);
    return { stat: w, view: typeof C == "string" ? { text: C } : C };
  }).filter((w) => w.view.text.trim().length > 0);
  if (y.length === 0)
    return /* @__PURE__ */ m(
      "div",
      {
        ...x,
        role: "status",
        "aria-label": t,
        "data-stats-status": "empty",
        className: `${kr} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const b = (w, C) => {
    var S;
    const z = C.copyText ?? C.text;
    try {
      a ? a(z, w) : (S = navigator.clipboard) == null || S.writeText(z).catch(() => {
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
      ...x,
      role: "status",
      "aria-label": t,
      "data-stats-status": "ready",
      className: `${kr} flex-wrap ${c}`,
      children: y.map(({ stat: w, view: C }) => {
        const z = !l && C.copyable !== !1 && (C.copyText ?? C.text).length > 0, S = h === w.id;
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
              z && /* @__PURE__ */ m(
                "button",
                {
                  type: "button",
                  "aria-label": S ? "Copied" : s ? s(w) : `Copy ${w.id}`,
                  title: S ? "Copied" : "Copy value",
                  "data-copy-stat": w.id,
                  onMouseDown: (M) => M.preventDefault(),
                  onClick: () => b(w, C),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: f, height: f },
                  children: S ? /* @__PURE__ */ m(Qr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ m(cs, { size: d, strokeWidth: 2, "aria-hidden": !0 })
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
function Fc(n) {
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
function mm(n) {
  const e = n.origin ?? (n.relative ? "relative" : n.overridden ? "explicit" : n.inherited ? "inherited" : "computed"), t = e === "explicit" || e === "relative", r = n.canReset ?? (n.overridden !== void 0 || n.relative !== void 0 ? n.overridden === !0 || n.relative === !0 : t);
  return Fc({
    value: n.value,
    origin: e,
    ...n.rawOverride !== void 0 ? { rawOverride: n.rawOverride } : {},
    ...n.explanation !== void 0 ? { explanation: n.explanation } : {},
    canReset: r,
    ...n.resetLabel !== void 0 ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey !== void 0 ? { sourceKey: n.sourceKey } : {}
  });
}
const Ns = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function gm(n) {
  return Ns[n];
}
function Pc(n) {
  var a, l;
  const e = n.origin === "computed" || n.origin === "inherited" || n.origin === "default", t = n.origin === "relative", r = Ns[n.origin], o = (a = n.explanation) == null ? void 0 : a.trim(), i = (l = n.rawOverride) == null ? void 0 : l.trim();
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
function Lc(n) {
  return n.canReset === !0;
}
function Bc(n) {
  var e;
  return ((e = n.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
const Kc = 100;
let bn = null;
function jc(n) {
  bn && bn !== n && bn(), bn = n;
}
function pi(n) {
  bn === n && (bn = null);
}
function Wc(n, e) {
  if (!e || !He.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const i = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return i ? { "aria-label": i } : {};
}
const Jt = ({ content: n, children: e }) => {
  const t = bt(), r = wt(), o = U(10, 12, r), i = U(6, 6, r), s = U(10, 12, r), a = { padding: `${i}px ${o}px`, fontSize: s }, l = Gr(), c = Lo(), u = An(), [d, f] = te(!1), [h, p] = te({ x: 0, y: 0 }), [g, x] = te(!1), v = D(null), y = D(null), b = D(null), k = D(!1), w = D(!1);
  ie(() => {
    x(!0);
  }, []);
  const C = () => {
    if (!v.current) return;
    const $ = v.current.getBoundingClientRect();
    p({ x: $.left + $.width / 2, y: $.top });
  }, z = () => {
    b.current && (clearTimeout(b.current), b.current = null);
  }, S = D(null);
  S.current || (S.current = () => {
    z(), k.current = !1, w.current = !1, f(!1), pi(S.current);
  });
  const M = S.current, E = () => {
    z(), C(), f(!0), jc(M);
  }, R = () => {
    z(), b.current = setTimeout(() => {
      b.current = null, !k.current && !w.current && M();
    }, Kc);
  };
  ie(() => () => {
    b.current && clearTimeout(b.current), pi(M);
  }, [M]), ie(() => (d && c && (C(), c.addEventListener("scroll", C, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", C, !0)), [d]), ie(() => {
    var F;
    if (!d) return;
    const $ = ((F = v.current) == null ? void 0 : F.ownerDocument) ?? document, _ = (X) => {
      var oe, Q;
      const ke = X.target;
      ke && ((oe = v.current) != null && oe.contains(ke) || (Q = y.current) != null && Q.contains(ke) || M());
    };
    return $.addEventListener("pointerdown", _, !0), () => $.removeEventListener("pointerdown", _, !0);
  }, [d, M]);
  const P = Wc(e, n), W = He.isValidElement(e) ? e.props : null, j = n && Object.keys(P).length === 0 && !(W != null && W["aria-describedby"]) ? { "aria-describedby": u } : {}, B = He.isValidElement(e) ? He.cloneElement(e, { ...P, ...j }) : e;
  return /* @__PURE__ */ O(
    "div",
    {
      ref: v,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, E();
      },
      onMouseLeave: () => {
        k.current = !1, w.current = !1, R();
      },
      onFocusCapture: ($) => {
        $.target !== $.currentTarget && (w.current = !0, E());
      },
      onBlurCapture: ($) => {
        $.relatedTarget && $.currentTarget.contains($.relatedTarget) || (w.current = !1, R());
      },
      onKeyDown: ($) => {
        $.key !== "Escape" || $.defaultPrevented || M();
      },
      children: [
        B,
        g && eo(
          /* @__PURE__ */ O(
            "div",
            {
              ref: y,
              id: u,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...a, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map(($, _) => /* @__PURE__ */ m("div", { className: _ > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: $ }, _)),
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
function Hc(n) {
  return n == null ? "" : String(n);
}
function ym({
  ghost: n,
  format: e = Hc,
  onReset: t,
  resetLabel: r,
  expressionIndicator: o = "±",
  ariaLabel: i,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Po(), u = Pc(n), d = e(n.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!t && Lc(n), p = r || Bc(n), g = /* @__PURE__ */ O(
    "span",
    {
      tabIndex: 0,
      "data-ghost-origin": n.origin,
      "data-ghost-tone": u.tone,
      "data-ghost-relative": u.showExpression ? "true" : void 0,
      ...i ? { "aria-label": i } : {},
      title: u.sourceText,
      className: `inline-flex items-center gap-1 rounded-[var(--ui-radius-btn)] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-focus)] ${f}`,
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
  return /* @__PURE__ */ O(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": n.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ m(Jt, { content: u.sourceText, children: g }) : g,
        h && /* @__PURE__ */ m(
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
            children: /* @__PURE__ */ m(Qn, { size: l, strokeWidth: 2, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
const yt = 1900, vt = 2100;
function rn(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Nt(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Zt(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, o = Number(e[3]);
  return r < 0 || r > 11 || o < 1 || o > rn(t, r) ? null : { year: t, month: r, day: o };
}
function Es(n, e, t) {
  const r = n * 12 + e + t;
  let o = Math.floor(r / 12), i = (r % 12 + 12) % 12;
  return o < yt && (o = yt, i = 0), o > vt && (o = vt, i = 11), { year: o, month: i };
}
function Yt(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < yt || r.year > vt ? null : r;
}
function So(n, e) {
  const t = Es(n.year, n.month, e);
  if (t.year < yt || t.year > vt) return null;
  const r = Math.min(n.day, rn(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function Vc(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function _c(n, e, t = {}) {
  const r = Zt(n);
  if (!r) return n;
  let o = r;
  switch (e) {
    case "ArrowLeft":
      o = Yt(r, -1);
      break;
    case "ArrowRight":
      o = Yt(r, 1);
      break;
    case "ArrowUp":
      o = Yt(r, -7);
      break;
    case "ArrowDown":
      o = Yt(r, 7);
      break;
    case "Home":
      o = Yt(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      o = Yt(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      o = So(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      o = So(r, t.shiftKey ? 12 : 1);
      break;
  }
  return o ? Nt(o.year, o.month, o.day) : n;
}
const qc = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Ts(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, qc);
}
function Yc(n, e) {
  const t = Zt(n);
  return t ? Ts(t.year, t.month, t.day, e) : n;
}
function Vn(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Jc(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Uc(n, e, t, r = {}) {
  const o = Ts(n, e, t, r.locale);
  return r.today ? `${o}, ${Jc(r.locale)}` : o;
}
const jo = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function be(n, e) {
  return { status: "invalid", code: n, message: e };
}
function mi(n, e, t) {
  return n < yt || n > vt ? be("out-of-range", `Date must be between ${yt} and ${vt}.`) : e < 0 || e > 11 || t < 1 || t > rn(n, e) ? be("invalid", "Enter a valid date.") : { status: "valid", value: Nt(n, e, t) };
}
function Gc(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (r) {
    const u = Number(r[1]), d = Number(r[2]) - 1, f = Number(r[3]);
    return d < 0 || d > 11 || f < 1 || f > rn(u, d) ? be("invalid", "Enter a valid date.") : mi(u, d, f);
  }
  const o = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t);
  if (!o) return be("invalid", "Enter a date as YYYY-MM-DD.");
  if (!e.order)
    return be("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.");
  const i = Number(o[1]), s = Number(o[2]), a = Number(o[3]), l = e.order === "dmy" ? i : s, c = e.order === "dmy" ? s - 1 : i - 1;
  return c < 0 || c > 11 || l < 1 || l > rn(a, c) ? be("invalid", "Enter a valid date.") : mi(a, c, l);
}
function vm(n, e = "iso") {
  const t = Zt(n);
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
function Xc(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (/^\s*[+-]/.test(e)) return be("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
  if (/\d\s*h(?!\w)|\d\s*m(?!o)/.test(e))
    return be("date-time-unit", "Dates accept calendar offsets (d, w, mo, y), not elapsed hours or minutes.");
  const t = e.replace(/\s+and\s+/g, " ").trim(), r = /(\d+)\s*(mo|[dwy])/g;
  let o = 0, i = 0, s = 0, a = 0, l;
  for (; (l = r.exec(t)) !== null; ) {
    if (t.slice(a, l.index).trim() !== "")
      return be("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
    s++;
    const c = Number(l[1]);
    if (!Number.isSafeInteger(c)) return be("invalid", "Enter a calendar offset like 1d, 2w or 1mo.");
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
  return s === 0 || t.slice(a).trim() !== "" ? be("invalid", "Enter a calendar offset like 1d, 2w or 1mo.") : !Number.isSafeInteger(o) || !Number.isSafeInteger(i) ? be("invalid", "Calendar offset is too large.") : { status: "valid", value: { months: o, days: i } };
}
function As(n, e) {
  const t = Zt(n);
  if (!t) return be("invalid", "Enter a valid ISO date.");
  if (t.year < yt || t.year > vt)
    return be("out-of-range", `Date must be between ${yt} and ${vt}.`);
  let r = t;
  if (e.months !== 0) {
    const o = So(r, e.months);
    if (!o) return be("out-of-range", `Date must be between ${yt} and ${vt}.`);
    r = o;
  }
  if (e.days !== 0) {
    const o = Yt(r, e.days);
    if (!o) return be("out-of-range", `Date must be between ${yt} and ${vt}.`);
    r = o;
  }
  return { status: "valid", value: Nt(r.year, r.month, r.day) };
}
const Zc = /^([01]\d|2[0-3]):([0-5]\d)$/;
function Qc(n) {
  const e = String(n ?? "").trim().toLowerCase();
  if (!e) return { status: "empty" };
  if (e.startsWith("+") || e.startsWith("-"))
    return be("invalid-clock", "Enter a concrete clock time like 7:30 or 19:30.");
  const t = /^(\d{1,2})(?:[:.]?(\d{2}))?\s*(am|pm|a|p)?$/.exec(e);
  if (!t) return be("invalid-clock", "Enter a clock time like 7:30, 730 or 19:30.");
  let r = Number(t[1]);
  const o = t[2] !== void 0 ? Number(t[2]) : 0;
  if (!Number.isInteger(r) || o > 59)
    return be("invalid-clock", "Enter a valid clock time.");
  const i = t[3];
  if (i) {
    if (r < 1 || r > 12) return be("invalid-clock", "AM/PM clock hours run 1–12.");
    i.startsWith("p") && r !== 12 && (r += 12), i.startsWith("a") && r === 12 && (r = 0);
  } else if (r > 23)
    return be("invalid-clock", "Enter a clock time between 00:00 and 23:59.");
  return { status: "valid", value: `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}` };
}
function Rs(n) {
  const e = Zc.exec(String(n ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function eu(n, e = "24h") {
  const t = Rs(n);
  if (t === null) return String(n ?? "");
  const r = Math.floor(t / 60), o = t % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(o).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}`;
}
function tu(n, e) {
  const t = Rs(n);
  if (t === null || !Number.isFinite(e)) return null;
  const r = t + e, o = Math.floor(r / 1440), i = (r % 1440 + 1440) % 1440, s = Math.floor(i / 60), a = i % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: o,
    totalMinutes: r
  };
}
function Wo(n, e = {}) {
  let t = String(n ?? "").trim().toLowerCase();
  if (!t) return { status: "empty" };
  let r = 1;
  if (t.startsWith("-") || t.startsWith("+")) {
    if (!e.allowNegative) return be("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
    if (r = t.startsWith("-") ? -1 : 1, t = t.slice(1).trim(), !t) return be("invalid-duration", "Enter an elapsed duration.");
  }
  if (e.allowElapsedColon) {
    const a = /^(\d+):([0-5]\d)$/.exec(t);
    if (a) {
      const l = Number(a[1]) * 60 + Number(a[2]);
      return { status: "valid", value: r * l };
    }
  }
  if (/\d\s*(?:mo|[dwy])/.test(t))
    return be("invalid-duration", "Use hours (h) and minutes (m) for elapsed durations.");
  const o = t.replace(/\s+and\s+/g, " ").trim();
  if (/^\d+$/.test(o)) {
    const a = Number(o);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : be("invalid-duration", "Duration is too large.");
  }
  const i = /^(\d+)\s*m$/.exec(o);
  if (i) {
    const a = Number(i[1]);
    return Number.isSafeInteger(a) ? { status: "valid", value: r * a } : be("invalid-duration", "Duration is too large.");
  }
  const s = /^(\d+)\s*h(?:\s*(\d+)\s*m?)?$/.exec(o);
  if (s) {
    const a = Number(s[1]), l = s[2] !== void 0 ? Number(s[2]) : 0;
    if (l > 59) return be("invalid-duration", "Enter minutes below 60 (use 1h 30m, not 1h 90m).");
    const c = a * 60 + l;
    return Number.isSafeInteger(c) ? { status: "valid", value: r * c } : be("invalid-duration", "Duration is too large.");
  }
  return be("invalid-duration", "Enter an elapsed duration like 1h 30m, 1h25 or 90m.");
}
function nu(n, e = {}) {
  if (!Number.isFinite(n)) return "";
  const t = n < 0, r = Math.round(Math.abs(n)), o = Math.floor(r / 60), i = r % 60, s = t ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${o}:${String(i).padStart(2, "0")}` : a === "compact" ? o > 0 && i > 0 ? `${s}${o}h${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m` : o > 0 && i > 0 ? `${s}${o}h ${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m`;
}
function ru(n) {
  return n === "×" ? "*" : n === "÷" ? "/" : n === "+" || n === "-" || n === "*" || n === "/" ? n : null;
}
function ou(n) {
  const e = String(n ?? "").trimStart();
  if (!e) return { status: "empty" };
  const t = ru(e[0]);
  if (!t)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: t, operand: r } : { status: "incomplete", operator: t };
}
function iu(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n;
}
function su(n) {
  const e = String(n ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function au(n, e, t, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const o = Xc(t);
  if (o.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (o.status === "invalid")
    return o.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: o.message } : { ok: !1, code: "unsupported-operand", message: o.message };
  const i = o.value, s = e === "-" ? { months: -i.months, days: -i.days } : i, l = (r ?? As)(n, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function lu(n, e, t) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = Wo(t);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const o = e === "-" ? -r.value : r.value, i = tu(n, o);
  return i ? { ok: !0, value: i.time, dayCarry: i.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function cu(n, e, t, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = Wo(t);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? n + l.value : n - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const o = su(t);
  if (!o.ok) return o;
  if (e === "/" && o.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const i = e === "*" ? n * o.value : n / o.value;
  if (!Number.isFinite(i)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(i);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function uu(n, e, t) {
  const r = ou(t);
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
  const a = n.format(e), l = n.format(s.value), c = iu(o);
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
function xm(n = {}) {
  const e = n.shift ?? As;
  return {
    kind: "date",
    supportedOperators: jo.date,
    parse: n.parse ?? ((t) => Gc(t, { ...n.order ? { order: n.order } : {} })),
    format: n.format ?? ((t) => t),
    adjust: n.adjust ?? ((t, r, o) => au(t, r, o, e)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function bm(n = {}) {
  const e = n.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: jo.clock,
    parse: n.parse ?? Qc,
    format: n.format ?? ((t) => eu(t, e)),
    adjust: n.adjust ?? lu,
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function wm(n = {}) {
  const e = n.style ?? "h-m", t = { ...n.round ? { round: n.round } : {} };
  return {
    kind: "duration",
    supportedOperators: jo.duration,
    parse: n.parse ?? Wo,
    format: n.format ?? ((r) => nu(r, { style: e })),
    adjust: n.adjust ?? ((r, o, i) => cu(r, o, i, t)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function km(n, e, t, r = {}) {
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
function Sm(n, e) {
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
function Is(n, e) {
  const t = String(e ?? "");
  if (n.length === 0)
    return {
      ok: !1,
      status: "empty",
      targets: [],
      updates: {}
    };
  if (new Set(n.map((h) => h.adapter.kind)).size > 1) {
    const h = {
      code: "incompatible-kind",
      message: "Select cells of one date/time kind before adjusting."
    };
    return {
      ok: !1,
      status: "invalid",
      error: h,
      targets: n.map((p) => ({ key: p.key, base: p.value, error: h })),
      updates: {}
    };
  }
  const o = [], i = {};
  let s, a, l, c = !1, u = !1, d = !1;
  for (const h of n) {
    const p = uu(h.adapter, h.value, t);
    if (p.status === "empty") {
      d = !0, o.push({ key: h.key, base: h.value });
      continue;
    }
    if (p.status === "incomplete") {
      c = !0, a = p.operator, o.push({ key: h.key, base: h.value });
      continue;
    }
    if (p.status === "invalid") {
      u = !0, a = p.operator;
      const g = { code: p.code, message: p.message };
      s || (s = g), o.push({ key: h.key, base: h.value, error: g });
      continue;
    }
    a = p.operator, l = p.operandRaw, i[h.key] = p.value, o.push({
      key: h.key,
      base: h.value,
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
  if (!o.every((h) => h.error === void 0 && h.value !== void 0)) {
    const h = { code: "unsupported-operand", message: "All selected targets must accept the same adjustment." };
    return {
      ok: !1,
      status: "invalid",
      error: h,
      targets: o.map((p) => ({ ...p, error: h })),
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
function Cm(n, e, t) {
  const r = e.map((o) => ({
    key: o.key,
    value: o.value,
    adapter: n
  }));
  return Is(r, t);
}
function Mm(n, e) {
  return Is(n, e);
}
function Ut(n) {
  return String(n ?? "").trim().replace(/^=/, "").trim();
}
function Nm(n) {
  const e = String(n ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: Ut(e),
    raw: e
  };
}
function Cn(n, e) {
  return Number.isFinite(n) ? Math.max(0, Math.min(Math.trunc(n), e)) : e;
}
function zs(n, e) {
  const t = String(n ?? ""), r = Cn(e, t.length), o = t.slice(0, r), i = /[A-Za-z_][A-Za-z0-9_]*$/.exec(o), s = i ? i[0] : "";
  return { start: o.length - s.length, end: r, text: s };
}
function du(n, e, t, r) {
  const o = String(n ?? ""), i = Cn(e, o.length);
  let s, a;
  return r ? (s = Cn(r.start, o.length), a = Math.max(s, Cn(r.end, o.length))) : (s = zs(o, i).start, a = i), { next: o.slice(0, s) + t + o.slice(a), caret: s + t.length };
}
function fu(n, e, t = {}) {
  const r = String(n ?? "");
  if (!r) return [];
  const o = t.valid !== !1, i = [];
  if (o && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: Cn(d.start, l),
      end: Cn(d.end, l)
    })).filter((d) => d.end > d.start).sort((d, f) => d.start - f.start || f.end - d.end);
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
function Mn(n) {
  return n.category ?? n.kind;
}
function Os(n, e) {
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
function hu(n, e = {}) {
  if (n.disabled) return "none";
  const t = n.action ?? "insert";
  return t === "none" ? "none" : e.showInsert !== !1 ? t === "copy" ? "none" : t === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function Co(n, e = {}) {
  const t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = Mn(o), s = t.get(i);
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
function Em(n, e = {}) {
  return (t) => {
    if (e.enabled && !e.enabled(t)) return null;
    const r = (e.query ? e.query(t) : t.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const o = r ? Os(n, r) : [...n];
    if (o.length === 0) return null;
    const i = Co(o, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(n.map(Mn)).size > 1 && i.length > 0, c = i.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: o.map((d) => ({
        id: d.key,
        label: d.label,
        ...d.detail ? { detail: d.detail } : {},
        ...l ? { group: Mn(d) } : {},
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
function pu(n) {
  return {
    id: n.id,
    label: n.label,
    ...n.detail ? { detail: n.detail } : {},
    ...n.group ? { group: n.group } : {},
    ...n.disabled ? { disabled: !0 } : {},
    ...n.keywords ? { keywords: n.keywords } : {}
  };
}
function Br(n) {
  const e = n.selectionStart ?? n.value.length, t = n.selectionEnd ?? e;
  return { start: e, end: t };
}
function Ho(n) {
  return n === "forward" || n === "backward" ? n : "none";
}
function Yn(n, e) {
  const t = Math.max(0, Math.min(Math.trunc(n.start) || 0, e)), r = Math.max(t, Math.min(Math.trunc(n.end) || 0, e));
  return { start: t, end: r };
}
function mu({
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
  const [c, u] = te(n), [d, f] = te(n.length), h = D(null), p = D(c);
  p.current = c;
  const g = D(d);
  g.current = d;
  const x = D({ start: n.length, end: n.length }), v = D("none"), y = D(n.length), b = D(null), k = se((E, R) => {
    x.current = E, g.current = E.start, f(E.start), i == null || i({ start: E.start, end: E.end, draft: R });
  }, [i]), w = () => {
    const E = h.current;
    if (!E) return;
    const R = Br(E);
    v.current = Ho(E.selectionDirection), x.current = R, g.current = R.start, f(R.start), i == null || i({ ...R, draft: p.current });
  }, C = se((E, R, P = "none") => {
    const W = p.current.length, j = Yn({ start: E, end: R ?? E }, W);
    y.current = j.end;
    const B = () => {
      const $ = h.current;
      if (!$) return;
      const _ = Yn(j, $.value.length);
      $.focus(), P === "none" ? $.setSelectionRange(_.start, _.end) : $.setSelectionRange(_.start, _.end, P), v.current = P, k(_, p.current);
    };
    B(), requestAnimationFrame(B);
  }, [k]), z = se((E, R, P = "none") => {
    if (t) return p.current;
    const W = h.current, j = W ? Br(W) : { start: g.current, end: g.current }, $ = Yn(R ?? j, E.length);
    return p.current = E, x.current = $, v.current = P, g.current = $.start, y.current = $.end, u(E), f($.start), a(), b.current = null, o == null || o(E), i == null || i({ start: $.start, end: $.end, draft: E }), requestAnimationFrame(() => {
      const _ = h.current;
      if (!_) return;
      _.focus();
      const F = Yn($, _.value.length);
      P === "none" ? _.setSelectionRange(F.start, F.end) : _.setSelectionRange(F.start, F.end, P), k(F, p.current);
    }), E;
  }, [a, k, o, i, t]), S = se(() => {
    const E = l ? String(e ?? "").trim() : Ut(e);
    p.current = E, g.current = E.length, x.current = { start: E.length, end: E.length }, v.current = "none", u(E), f(E.length), a(), b.current = null, o == null || o(E), i == null || i({ start: E.length, end: E.length, draft: E }), requestAnimationFrame(() => {
      const R = h.current;
      !R || R.ownerDocument.activeElement !== R || R.setSelectionRange(E.length, E.length);
    });
  }, [a, o, i, l, e]), M = se((E = "stay") => {
    if (s.current) return;
    const R = l ? p.current.trim() : Ut(p.current), P = R !== e;
    b.current = p.current, P && (p.current = R, u(R), o == null || o(R)), r(R, { changed: P, movement: E });
  }, [s, r, o, l, e]);
  return {
    draft: c,
    setDraft: u,
    caret: d,
    setCaret: f,
    draftRef: p,
    caretRef: g,
    selectionRef: x,
    selectionDirRef: v,
    savedBrowserCaretRef: y,
    lastCommittedDraftRef: b,
    inputRef: h,
    emitSelection: k,
    syncCaret: w,
    focusAt: C,
    applyDraft: z,
    resetDraft: S,
    commitDraft: M
  };
}
function gu({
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
function yu({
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
  showBookButton: f,
  readOnly: h,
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
        gu,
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
      f && /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          disabled: h,
          "aria-label": "Formula browser",
          title: "Formula browser (F1)",
          "aria-keyshortcuts": "F1",
          "data-formula-book": !0,
          onMouseDown: (x) => {
            h || (x.preventDefault(), x.stopPropagation());
          },
          onClick: (x) => {
            h || (x.preventDefault(), x.stopPropagation(), p());
          },
          className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
          style: { width: d.box, height: d.box },
          children: /* @__PURE__ */ m(bl, { size: d.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function vu({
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
  const [f, h] = te(!1), [p, g] = te(0), x = D(!1), v = D(null), y = n && f;
  return ft(() => {
    if (!n) return;
    const b = o.current;
    if (!b || typeof ResizeObserver > "u") return;
    let k = b.getBoundingClientRect().width;
    const w = new ResizeObserver((C) => {
      var S;
      const z = ((S = C[0]) == null ? void 0 : S.contentRect.width) ?? b.getBoundingClientRect().width;
      Math.abs(z - k) <= 0.5 || (k = z, g((M) => M + 1));
    });
    return w.observe(b), () => w.disconnect();
  }, [n, o]), ft(() => {
    if (!n) return;
    const b = r.current;
    if (!b) return;
    const k = () => {
      s.current = Br(b), a.current = Ho(b.selectionDirection);
    };
    if (b instanceof HTMLTextAreaElement) {
      const w = getComputedStyle(b), C = parseFloat(w.lineHeight) || 16, z = (parseFloat(w.paddingTop) || 0) + (parseFloat(w.paddingBottom) || 0), S = b.style.height, M = b.style.overflowY;
      b.style.height = "auto";
      const E = b.scrollHeight;
      b.style.height = S, b.style.overflowY = M, E <= C + z + 1 && (k(), x.current = !0, h(!1));
    } else b.scrollWidth > b.clientWidth + 1 && (k(), x.current = !0, h(!0));
  }, [n, t, y, p, e, l, c, u, r, s, a]), ft(() => {
    if (!n) return;
    const b = r.current;
    if (!(b instanceof HTMLTextAreaElement)) return;
    b.style.height = "auto";
    const k = getComputedStyle(b), w = parseFloat(k.lineHeight) || 16, C = (parseFloat(k.paddingTop) || 0) + (parseFloat(k.paddingBottom) || 0), z = w * Math.max(1, e) + C, S = b.scrollHeight, M = Math.min(z, Math.max(w + C, S));
    b.style.height = `${M}px`, b.style.overflowY = S > z ? "auto" : "hidden", d();
    const E = requestAnimationFrame(d);
    return () => cancelAnimationFrame(E);
  }, [n, y, t, e, l, c, u, d, r]), ft(() => {
    const b = r.current, k = b instanceof HTMLTextAreaElement ? "textarea" : "input", w = v.current;
    if (v.current = k, !n) {
      x.current = !1;
      return;
    }
    if (w === k) return;
    const C = x.current;
    if (x.current = !1, !C || !b || !i.current) return;
    const z = Yn(s.current, b.value.length);
    b.focus();
    const S = a.current;
    S === "none" ? b.setSelectionRange(z.start, z.end) : b.setSelectionRange(z.start, z.end, S);
  }, [n, y, t, r, i, s, a]), {
    useTextarea: y,
    isSwapping: () => x.current
  };
}
function xu({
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
  const d = r.query ?? "", f = Xr(bt());
  return /* @__PURE__ */ m(
    Xa,
    {
      ref: e,
      mode: "inline",
      theme: f,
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
      onOpenChange: (h) => {
        h || u();
      },
      onSelect: (h) => {
        const p = r.items.find((g) => g.id === h.id);
        p && c(p);
      },
      renderItem: l ? (h) => {
        const p = r.items.find((g) => g.id === h.id);
        return p ? l(p, {
          checked: r.selectedId === p.id,
          disabled: p.disabled === !0
        }) : h.label;
      } : void 0
    },
    n
  );
}
function Tm({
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
  decorate: f,
  showPreview: h = !0,
  previewPlacement: p = "below",
  clearDecorationsOnBlur: g = !0,
  blockCommitOnError: x = !0,
  commitOnTab: v = !1,
  containEscape: y = !1,
  wrap: b = !1,
  maxLines: k = 6,
  bare: w = !1,
  leading: C,
  inputStyle: z,
  readOnly: S = !1,
  preserveEntryPrefix: M = !1,
  ariaLabel: E,
  placeholder: R,
  autoFocus: P = !1,
  className: W = "",
  inputClassName: j = "",
  panelWidth: B = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: $ = 280,
  onKeyDown: _,
  onSelectionChange: F,
  onEditingDraftChange: X,
  testId: ke
}) {
  const oe = M ? String(e ?? "").trim() : Ut(e), [Q, Ne] = te(!1), [Ve, We] = te(!1), [Z, K] = te(null), [, Y] = te(0), ae = se(() => K(null), []), Ee = D(null), G = D(null), he = D(null), Se = D(null), ge = D(null), ze = D(!1), xe = D(a === !0), T = D(!1), ee = D(a === !0), ye = D("stay"), ue = D(!1);
  ue.current = Q;
  const at = D(!1), Ye = D(null), Te = D(X);
  Te.current = X;
  const Oe = An(), Je = Po(), {
    draft: we,
    setDraft: et,
    caret: lt,
    setCaret: Ue,
    draftRef: I,
    caretRef: H,
    selectionRef: de,
    selectionDirRef: ce,
    savedBrowserCaretRef: mt,
    lastCommittedDraftRef: Mt,
    inputRef: Be,
    emitSelection: fr,
    syncCaret: zt,
    focusAt: cn,
    applyDraft: un,
    resetDraft: dn,
    commitDraft: Ot
  } = mu({
    initial: oe,
    value: e,
    readOnly: S,
    onCommit: t,
    onDraftChange: r,
    onSelectionChange: F,
    cancelRef: ze,
    clearDismissedDraft: ae,
    preserveEntryPrefix: M
  }), Ht = se((A) => {
    Be.current = A;
  }, [Be]);
  ie(() => {
    if (!Q && !a) {
      const A = M ? String(e ?? "").trim() : Ut(e);
      et(A), Ue(A.length), de.current = { start: A.length, end: A.length }, ce.current = "none";
    }
  }, [e, Q, M]), ie(() => {
    if (S) {
      Ne(!1), ue.current = !1;
      const A = M ? String(e ?? "").trim() : Ut(e);
      et(A), Ue(A.length), de.current = { start: A.length, end: A.length }, ce.current = "none";
    }
  }, [S, M]), ie(() => {
    if (P && !S) {
      const A = Be.current;
      if (!A) return;
      A.focus(), A.setSelectionRange(we.length, we.length);
    }
  }, []), ie(() => {
    const A = a === !0;
    xe.current = A, ee.current && !A && (K(null), Ne(!0), Y((ne) => ne + 1)), ee.current && !A && T.current && (T.current = !1, requestAnimationFrame(() => {
      const ne = Be.current;
      if (!ne || !ne.isConnected) return;
      ne.focus();
      const re = Math.min(mt.current, ne.value.length);
      ne.setSelectionRange(re, re), de.current = { start: re, end: re }, ce.current = "none", H.current = re, Ue(re), F == null || F({ start: re, end: re, draft: I.current });
    })), ee.current = A;
  }, [a]), ie(() => {
    var ne;
    const A = !S && Q ? we : null;
    Ye.current !== A && (Ye.current = A, (ne = Te.current) == null || ne.call(Te, A));
  }, [we, Q, S]), ie(() => () => {
    var A;
    Ye.current !== null && (Ye.current = null, (A = Te.current) == null || A.call(Te, null));
  }, []);
  const hr = se(() => {
    S || !s || (mt.current = H.current, xe.current = !0, T.current = !0, s());
  }, [s, S]), fn = se((A, ne) => {
    if (S) return I.current;
    const re = I.current, ve = Be.current, dt = ve && ve.ownerDocument.activeElement === ve ? ve.selectionStart ?? H.current : H.current, pe = du(re, dt, A, ne ?? null);
    return I.current = pe.next, H.current = pe.caret, de.current = { start: pe.caret, end: pe.caret }, ce.current = "none", mt.current = pe.caret, et(pe.next), Ue(pe.caret), K(null), Mt.current = null, r == null || r(pe.next), F == null || F({ start: pe.caret, end: pe.caret, draft: pe.next }), requestAnimationFrame(() => {
      const ot = Be.current;
      if (!ot) return;
      ot.focus();
      const $e = Math.min(pe.caret, ot.value.length);
      ot.setSelectionRange($e, $e), fr({ start: $e, end: $e }, pe.next);
    }), pe.next;
  }, [fr, r, F, S]);
  ls(n, () => ({
    insert(A, ne) {
      fn(A, ne ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const A = Be.current;
        if (!A || !A.isConnected) return;
        A.focus();
        const ne = Math.min(H.current, A.value.length);
        A.setSelectionRange(ne, ne);
      });
    },
    getDraft: () => I.current,
    getCaret: () => H.current,
    getSelection: () => ({ ...de.current }),
    setDraft(A, ne, re) {
      un(A, ne, re ?? "none");
    },
    focusAt(A, ne, re) {
      cn(A, ne, re ?? "none");
    },
    dismissSuggestions() {
      K(I.current);
    },
    moveHighlight(A) {
      var ne;
      (ne = ge.current) == null || ne.moveHighlight(A);
    },
    activateHighlighted() {
      var A;
      return ((A = ge.current) == null ? void 0 : A.activateHighlighted()) ?? !1;
    }
  }), [un, fn, cn]);
  const hn = (A) => {
    if (S) return;
    const ne = fn(A.insert, A.replaceRange ?? null);
    c == null || c(A, ne);
  }, pr = zs(we, lt), Ce = !S && Q && !a && !xe.current && !Ve && Z !== we && l ? l({ draft: we, caret: lt, fragment: pr, empty: we.length === 0 }) : null, pn = Fe(
    () => ((Ce == null ? void 0 : Ce.items) ?? []).map(pu),
    [Ce]
  ), mr = Fe(
    () => ((Ce == null ? void 0 : Ce.groups) ?? []).map((A) => ({
      key: A.key,
      label: A.label,
      ...A.count !== void 0 ? { count: A.count } : {}
    })),
    [Ce]
  ), Dt = !!Ce && pn.length > 0, gr = (Ce == null ? void 0 : Ce.query) ?? "", yr = `${(Ce == null ? void 0 : Ce.key) ?? ""}:${gr}:${pn.map((A) => A.id).join("|")}`, Ge = !S && (Q || a) && d ? d(we) : null, At = Ge == null ? void 0 : Ge.error, Ln = Fe(() => !f || S || At || !we ? [] : g && !Q && !a ? [] : fu(we, f(we), { valid: !0 }), [a, g, f, we, Q, At, S]), mn = Ln.some((A) => A.kind === "reference"), vr = !!(Ge != null && Ge.error) && Ge.error === Ge.result, Bn = !!Ge && (h || !!Ge.error), Kn = p === "popover" && Bn && !Dt && !a, jn = !!At && (p === "below" ? Bn : Kn), Vt = se(() => {
    const A = Be.current, ne = Se.current, re = he.current;
    if (!A || !ne || !re) return;
    const ve = A.scrollLeft || 0, dt = A.scrollTop || 0;
    if (ne.style.transform = `translate(${-ve}px, ${-dt}px)`, A instanceof HTMLTextAreaElement) {
      const pe = getComputedStyle(re), ot = (parseFloat(pe.paddingLeft) || 0) + (parseFloat(pe.paddingRight) || 0), $e = Math.max(0, A.clientWidth - ot);
      $e > 0 && (ne.style.width = `${$e}px`);
    }
  }, []), Wn = vu({
    wrap: b,
    maxLines: k,
    draft: we,
    inputRef: Be,
    fieldBoxRef: G,
    focusedRef: ue,
    selectionRef: de,
    selectionDirRef: ce,
    inputClassName: j,
    bare: w,
    hasBrowserButton: !!s,
    syncMirrorScroll: Vt
  }), _t = Wn.useTextarea;
  ft(() => {
    if (!mn) return;
    Vt();
    const A = requestAnimationFrame(Vt);
    return () => cancelAnimationFrame(A);
  }, [mn, we, _t, b, Q, Vt]);
  const N = (A) => {
    if (S) return;
    const ne = A.target, re = b ? ne.value.replace(/[\r\n]+/g, " ") : ne.value, ve = Math.min(ne.selectionStart ?? re.length, re.length), dt = Math.min(ne.selectionEnd ?? ve, re.length);
    let pe = ve;
    if (K(null), Mt.current = null, !M && re.startsWith("=")) {
      const $e = re.slice(1), ct = Math.max(0, Math.min($e.length, pe - 1));
      I.current = $e, H.current = ct, de.current = { start: ct, end: ct }, ce.current = "none", et($e), Ue(ct), r == null || r($e), F == null || F({ start: ct, end: ct, draft: $e }), i == null || i(), requestAnimationFrame(() => {
        const gn = Be.current;
        if (!gn) return;
        const ni = Math.min(ct, gn.value.length);
        gn.setSelectionRange(ni, ni);
      });
      return;
    }
    pe = Math.max(0, Math.min(re.length, pe));
    const ot = Math.max(pe, Math.min(re.length, dt));
    I.current = re, H.current = pe, de.current = { start: pe, end: ot }, ce.current = Ho(ne.selectionDirection), et(re), Ue(pe), r == null || r(re), F == null || F({ start: pe, end: ot, draft: re });
  }, V = (A) => {
    var ne, re, ve;
    if (S) {
      A.key === "Escape" && y && A.stopPropagation();
      return;
    }
    if (!(jt(A.nativeEvent) || Ve || at.current)) {
      if (_) {
        const dt = Br(A.currentTarget), pe = {
          draft: I.current,
          selection: dt,
          suggestionsOpen: Dt,
          setDraft: (ot, $e, ct) => {
            un(ot, $e, ct ?? "none");
          },
          focusAt: (ot, $e, ct) => {
            cn(ot, $e, ct ?? "none");
          },
          dismissSuggestions: () => {
            K(I.current);
          }
        };
        if (_(A, pe) === !0) return;
      }
      if (A.key === "F1" && s) {
        A.preventDefault(), A.stopPropagation(), hr();
        return;
      }
      if (Dt) {
        if (A.key === "ArrowDown" || A.key === "ArrowUp") {
          A.preventDefault(), A.stopPropagation(), (ne = ge.current) == null || ne.moveHighlight(A.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((A.key === "Enter" || A.key === "Tab") && !A.shiftKey && (re = ge.current) != null && re.activateHighlighted()) {
          A.preventDefault(), A.stopPropagation();
          return;
        }
        if (A.key === "Escape") {
          A.preventDefault(), A.stopPropagation(), K(we);
          return;
        }
      }
      if (A.key === "Enter") {
        if (b && A.shiftKey) {
          A.preventDefault();
          return;
        }
        if (A.preventDefault(), A.stopPropagation(), At && x) return;
        Ot("stay");
        return;
      }
      if (A.key === "Tab") {
        const dt = A.shiftKey ? "shift-tab" : "tab";
        if (At && x) {
          A.preventDefault();
          return;
        }
        v ? (A.preventDefault(), A.stopPropagation(), Ot(dt)) : ye.current = dt;
        return;
      }
      A.key === "Escape" && (A.preventDefault(), y && A.stopPropagation(), ze.current = !0, Mt.current = null, dn(), o == null || o(), (ve = Be.current) == null || ve.blur());
    }
  }, J = () => {
    if (Wn.isSwapping() || xe.current || a === !0) return;
    if (ue.current = !1, Ne(!1), K(null), S) {
      dn();
      return;
    }
    if (ze.current) {
      ze.current = !1;
      const ve = M ? String(e ?? "").trim() : Ut(e);
      I.current = ve, H.current = ve.length, de.current = { start: ve.length, end: ve.length }, ce.current = "none", et(ve), Ue(ve.length);
      return;
    }
    if (Mt.current === I.current) return;
    const ne = ye.current;
    ye.current = "stay";
    const re = d ? d(I.current) : null;
    re != null && re.error && x || Ot(ne);
  }, le = w ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Gn("md"), fe = s ? { paddingRight: `${Je.box + 8}px` } : {}, Me = mn ? {
    color: "transparent",
    caretColor: (z == null ? void 0 : z.caretColor) ?? (z == null ? void 0 : z.color) ?? "var(--ui-input-text)"
  } : {}, Ie = {
    ...z,
    ...fe,
    ...Me,
    ..._t ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, De = {
    ...z,
    ...fe,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, _e = _t ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, $t = mn ? {
    segments: Ln,
    boxRef: he,
    innerRef: Se,
    boxClassName: `${le} ${j} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${_t ? "whitespace-pre-wrap" : ""}`,
    boxStyle: De,
    innerStyle: _e
  } : null;
  return /* @__PURE__ */ O(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...ke ? { "data-testid": ke } : {},
      className: `relative inline-flex flex-col gap-1 ${W}`,
      onMouseDown: (A) => {
        A.target !== Be.current && A.preventDefault();
      },
      children: [
        /* @__PURE__ */ m(
          yu,
          {
            anchorRef: Ee,
            fieldBoxRef: G,
            leading: C,
            useTextarea: _t,
            bare: w,
            fieldChrome: le,
            inputClassName: j,
            fieldInlineStyle: Ie,
            mirror: $t,
            input: {
              value: we,
              readOnly: S,
              ariaLabel: E,
              placeholder: R,
              suggestionsOpen: Dt,
              previewError: At,
              previewDescribesError: jn,
              errorId: Oe,
              onChange: N,
              onKeyDown: V,
              onKeyUp: zt,
              onClick: zt,
              onSelect: zt,
              onScroll: Vt,
              onCompositionStart: () => {
                at.current = !0, We(!0), K(null);
              },
              onCompositionEnd: () => {
                at.current = !1, We(!1), zt();
              },
              onFocus: () => {
                S || (ue.current = !0, Ne(!0), K(null), Mt.current = null, ze.current = !1, a !== !0 && (xe.current = !1), zt());
              },
              onBlur: J
            },
            setInputNode: Ht,
            icon: Je,
            showBookButton: !!s,
            readOnly: S,
            onBookClick: hr
          }
        ),
        p === "below" && Bn && Ge && /* @__PURE__ */ m(
          Ko,
          {
            preview: Ge,
            errorId: Oe,
            errorIsResult: vr,
            placement: "below"
          }
        ),
        /* @__PURE__ */ m(
          wo,
          {
            open: Kn,
            anchorRef: Ee,
            preview: Ge,
            errorId: Oe,
            errorIsResult: vr
          }
        ),
        Dt && Ce && /* @__PURE__ */ m(
          xu,
          {
            menuKey: yr,
            menuRef: ge,
            anchorRef: Ee,
            suggestionResult: Ce,
            searchItems: pn,
            searchGroups: mr,
            panelWidth: B,
            menuMaxHeight: $,
            renderSuggestion: u,
            onSelectSuggestion: hn,
            onDismiss: () => K(we)
          }
        )
      ]
    }
  );
}
const me = 8, Ds = "[data-modal-stack]", Dr = 0.94;
function gi({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ m(
    qt.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ m(us, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function yn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ft(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function bu(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${Dr})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Xt}ms ${Lr}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Xt + 60));
    });
  });
}
function yi(n, e, t) {
  const r = ++n.current, o = e.getBoundingClientRect(), i = 1 - Dr, s = { left: o.left + o.width * i / 2, top: o.top + o.height * i / 2, width: o.width * Dr, height: o.height * Dr };
  e.style.transition = `transform ${Xt}ms ${Lr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = ol(o, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Xt + 60);
}
function co(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => rs(t) && t !== n && t.matches(Ds) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Sr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => rs(t) && t !== n && t.matches(Ds) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Kr({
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
  dismissOnBackdrop: f = !0,
  theme: h,
  surface: p,
  accent: g
}) {
  const x = bt(), v = Za(
    { mode: h, accent: g, surface: p, context: "surface" },
    x
  ), y = v.mode, b = v.surface, k = v.accent, w = D(null), C = D(null), z = D(null), S = wt(), M = U(20, 24, S), E = U(10, 12, S), R = U(12, 14, S), P = U(14, 16, S), W = U(20, 24, S), j = U(20, 24, S), B = U(20, 24, S), $ = U(14, 16, S), _ = U(16, 20, S), F = U(36, 44, S), X = -(F - Math.round(R * 1.42)) / 2, ke = -(F - Math.round(P * 1.42)) / 2, oe = -(F - $) / 2, Q = -(F - _) / 2, Ne = U(10, 12, S), Ve = U(12, 14, S), We = U(8, 10, S), Z = U(4, 6, S), K = { padding: `${E}px ${M}px` }, Y = { fontSize: R }, ae = { padding: `${j}px ${W}px 16px ${W}px` }, Ee = { fontSize: P }, G = { padding: `0 ${W}px 16px` }, he = { padding: `${B}px ${W}px` }, Se = { fontSize: Ne, padding: `${Z}px ${We}px` }, [ge, ze] = te(!1), xe = D(null), T = se((N) => {
    w.current = N, N && (xe.current = N), ze(N !== null);
  }, []), ee = Gr(), ye = Lo(), ue = D(ye);
  ue.current = ye;
  const at = D(null), Ye = D(!1), [Te, Oe] = te(null), Je = D(null), we = D(!1), et = D(!1), lt = D(0), Ue = D({ w: 0, h: 0 }), I = D(!1), [H, de] = te(!1), [ce, mt] = te(!1), Mt = D(0), Be = D(!1), [fr, zt] = te(!1), cn = D(l);
  cn.current = l;
  const un = D(!1), dn = D(!1), Ot = () => {
    dn.current = !0, de(!0);
  }, Ht = () => {
    dn.current = !1, de(!1);
  };
  ie(() => {
    n || (Oe(null), I.current = !1, we.current = !1, mt(!1));
  }, [n]), ft(() => {
    if (n && !Ye.current) {
      const N = ue.current ?? (typeof window < "u" ? window : null), V = (N == null ? void 0 : N.document) ?? (typeof document < "u" ? document : null);
      V && (xe.current = null, at.current = Qa(V, w.current));
    }
    Ye.current = n;
  }, [n]);
  const hr = se((N) => {
    N.preventDefault();
    const V = at.current;
    if (!V) return;
    const J = xe.current;
    J && (J.isConnected || (at.current = null, el(V, J)));
  }, []);
  ft(() => {
    if (!n || I.current || !ge || !w.current) return;
    I.current = !0;
    const N = w.current.getBoundingClientRect(), V = ue.current ?? null, J = (V == null ? void 0 : V.innerWidth) ?? 0, le = Ft(V);
    Oe({
      left: Math.max(me, Math.min((J - N.width) / 2, J - N.width - me)),
      top: Math.max(le.top + me, Math.min(le.top + (le.height - N.height) / 2, le.bottom - N.height - me))
    });
  }, [n, ge]), ft(() => {
    if (!n || !ge || !l || yn() || !w.current) return;
    const N = w.current, V = co(N), J = V[V.length - 1];
    Ot(), J ? ri(Mt, N, J.getBoundingClientRect(), Ht) : bu(Mt, N, Ht);
  }, [n, ge]);
  const fn = se(() => {
    if (!d || Be.current) return;
    const N = w.current, V = !!N && co(N).length > 0;
    if (!N || !l || yn() || V) {
      e();
      return;
    }
    Be.current = !0, zt(!0), un.current = !0, Ot(), yi(Mt, N, () => {
      Be.current = !1, zt(!1), Ht(), e();
    });
  }, [l, e, d]), hn = se(() => {
    const N = w.current;
    if (!N || un.current || !cn.current || yn() || co(N).length > 0) return;
    const V = N.ownerDocument, J = N.cloneNode(!0);
    J.removeAttribute("data-modal-stack"), J.removeAttribute("data-state"), J.removeAttribute("role"), J.removeAttribute("data-aria-hidden"), J.removeAttribute("tabindex"), J.setAttribute("aria-hidden", "true"), J.style.pointerEvents = "none", V.body.appendChild(J), yi({ current: 0 }, J, () => {
      J.isConnected && J.remove();
    });
  }, []);
  ft(() => () => hn(), [hn]);
  const pr = D(n);
  ft(() => {
    const N = pr.current;
    pr.current = n, N && !n && hn();
  }, [n, ge, hn]), ie(() => {
    if (!n || !ge || !l || !w.current) return;
    const N = w.current, V = N.parentNode;
    if (!V) return;
    let J = 0, le = null, fe = !1;
    const Me = () => {
      J = 0;
      const De = Sr(N);
      if (De.length > 0)
        N.style.opacity = "", N.style.pointerEvents = "", le = De[De.length - 1].getBoundingClientRect(), fe = !0, J = requestAnimationFrame(Me);
      else if (fe) {
        fe = !1, le && !yn() && (Ot(), ri(Mt, N, le, Ht)), le = null;
        const _e = ue.current ?? null;
        _e == null || _e.setTimeout(() => {
          !N || !N.isConnected || getComputedStyle(N).opacity !== "1" && (N.style.opacity = "1", N.style.pointerEvents = "");
        }, 240);
      }
    }, Ie = new MutationObserver(() => {
      !J && Sr(N).length > 0 && (J = requestAnimationFrame(Me));
    });
    return Ie.observe(V, { childList: !0 }), () => {
      Ie.disconnect(), J && cancelAnimationFrame(J);
    };
  }, [n, ge]), ie(() => {
    if (!ge || !l || yn() || !w.current) return;
    const N = w.current;
    let V = Math.round(N.getBoundingClientRect().height), J = !1;
    const le = new ResizeObserver(() => {
      if (!N.isConnected) return;
      const fe = Math.round(N.getBoundingClientRect().height);
      if (!J) {
        J = !0, V = fe;
        return;
      }
      if (Math.abs(fe - V) < 1) return;
      if (Je.current || Be.current || Sr(N).length > 0) {
        V = fe;
        return;
      }
      if (dn.current) return;
      const Me = V;
      V = fe, Ot();
      const Ie = N.getBoundingClientRect(), De = Ft(ue.current ?? null), _e = !we.current && !et.current, $t = _e ? De.top + (De.height - Me) / 2 : Ie.top, A = _e ? De.top + (De.height - fe) / 2 : Ie.top;
      N.style.transition = "none", N.style.height = `${Me}px`, _e && (N.style.top = `${$t}px`), C.current && (C.current.style.overflow = "hidden"), N.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          N.style.height === `${Me}px` && (N.style.transition = `height ${Xt}ms ${Lr}${_e ? `, top ${Xt}ms ${Lr}` : ""}`, N.style.height = `${fe}px`, _e && (N.style.top = `${A}px`), window.setTimeout(() => {
            N.style.height === `${fe}px` && (N.style.transition = "", N.style.height = "", C.current && (C.current.style.overflow = ""), _e && Oe({ left: Ie.left, top: A }), Ht());
          }, Xt + 60));
        });
      });
    });
    return le.observe(N), () => le.disconnect();
  }, [ge]), ie(() => {
    if (!ge || !w.current || l && !yn()) return;
    const N = w.current, V = new ResizeObserver(() => {
      if (!N.isConnected || Je.current || Be.current || et.current || Sr(N).length > 0) return;
      const J = ue.current ?? null, le = Ft(J), fe = (J == null ? void 0 : J.innerWidth) ?? 0, Me = N.getBoundingClientRect(), Ie = Math.max(le.top + me, Math.min(Me.top, le.bottom - Me.height - me)), De = Math.max(me, Math.min(Me.left, fe - Me.width - me));
      (Math.abs(Ie - Me.top) > 0.5 || Math.abs(De - Me.left) > 0.5) && Oe({ left: De, top: Ie });
    });
    return V.observe(N), () => V.disconnect();
  }, [ge, l]);
  const Pn = se(() => {
    const N = w.current;
    if (!N) return null;
    const V = N.getBoundingClientRect();
    return { left: V.left, top: V.top, width: V.width, height: V.height };
  }, []), Ce = se((N, V) => {
    const J = ue.current ?? null, le = (J == null ? void 0 : J.innerWidth) ?? 0, fe = Ft(J), Me = Pn(), Ie = Me ? Me.width : Math.min(le - me * 2, 576), De = Me ? Me.height : Math.min(fe.height - me * 2, 400);
    return {
      left: Math.max(me, Math.min(N, le - Ie - me)),
      top: Math.max(fe.top + me, Math.min(V, fe.bottom - De - me))
    };
  }, [Pn]);
  ie(() => {
    if (!n) return;
    const N = ue.current ?? null, V = (N == null ? void 0 : N.visualViewport) ?? null;
    if (!N || !V) return;
    const J = 120;
    et.current = !1, Ue.current = { w: N.innerWidth, h: N.innerHeight };
    let le = 0;
    const fe = () => {
      if (Be.current || Je.current) return;
      const Ie = (N == null ? void 0 : N.innerHeight) ?? 0, De = (N == null ? void 0 : N.innerWidth) ?? 0, $t = Ft(N).height < Ie - J, A = Ie < Ue.current.h - J && De === Ue.current.w;
      $t || A ? (et.current = !0, lt.current && (clearTimeout(lt.current), lt.current = 0)) : lt.current || (lt.current = (N == null ? void 0 : N.setTimeout(() => {
        et.current = !1, lt.current = 0, mt(!1);
      }, 600)) ?? 0), mt(et.current), !le && (le = requestAnimationFrame(() => {
        var gn;
        le = 0;
        const ne = w.current;
        if (!ne) return;
        const re = Ft(ue.current ?? null), ve = ne.getBoundingClientRect(), dt = ((gn = ue.current) == null ? void 0 : gn.innerWidth) ?? 0, pe = (N == null ? void 0 : N.innerHeight) ?? 0, ot = re.height < pe - J || pe < Ue.current.h - J && (N == null ? void 0 : N.innerWidth) === Ue.current.w;
        Ue.current = { w: (N == null ? void 0 : N.innerWidth) ?? 0, h: pe };
        const $e = ve.top >= re.top + me && ve.bottom <= re.bottom - me, ct = () => {
          Oe({
            left: Math.max(me, Math.min((dt - ve.width) / 2, dt - ve.width - me)),
            top: Math.max(re.top + me, Math.min(re.top + (re.height - ve.height) / 2, re.bottom - ve.height - me))
          });
        };
        if (ot && !Qe) {
          if (we.current) {
            $e || Oe(Ce(ve.left, ve.top));
            return;
          }
          if ($e) return;
          ct();
          return;
        }
        if (!et.current) {
          if (we.current) {
            $e || Oe(Ce(ve.left, ve.top));
            return;
          }
          $e || ct();
        }
      }));
    };
    V.addEventListener("resize", fe), V.addEventListener("scroll", fe);
    const Me = () => {
      Be.current || Je.current || le || (le = requestAnimationFrame(() => {
        le = 0;
        const Ie = w.current;
        if (!Ie) return;
        const De = ue.current ?? null, _e = Ft(De), $t = (De == null ? void 0 : De.innerWidth) ?? 0, A = Ie.getBoundingClientRect();
        if (we.current) {
          Oe(Ce(A.left, A.top));
          return;
        }
        Oe({
          left: Math.max(me, Math.min(($t - A.width) / 2, $t - A.width - me)),
          top: Math.max(_e.top + me, Math.min(_e.top + (_e.height - A.height) / 2, _e.bottom - A.height - me))
        });
      }));
    };
    return N.addEventListener("orientationchange", Me), () => {
      V.removeEventListener("resize", fe), V.removeEventListener("scroll", fe), N.removeEventListener("orientationchange", Me), le && cancelAnimationFrame(le), lt.current && clearTimeout(lt.current);
    };
  }, [n, Ce]);
  const pn = se((N) => {
    if (N.target.closest("button")) return;
    we.current = !0;
    const V = Pn();
    V && (Oe(Ce(V.left, V.top)), Je.current = { startX: N.clientX, startY: N.clientY, posX: V.left, posY: V.top }, N.target.setPointerCapture(N.pointerId));
  }, [Pn, Ce]), mr = se((N) => {
    const V = Je.current;
    V && (N.preventDefault(), Oe(Ce(V.posX + N.clientX - V.startX, V.posY + N.clientY - V.startY)));
  }, [Ce]), Dt = se(() => {
    Je.current = null;
  }, []), gr = Je.current !== null, yr = se(() => {
    we.current = !1;
    const N = ue.current ?? null, V = Ft(N), J = (N == null ? void 0 : N.innerWidth) ?? 0, le = w.current, fe = le ? le.getBoundingClientRect() : { width: 0, height: 0 };
    Oe({
      left: Math.max(me, Math.min((J - fe.width) / 2, J - fe.width - me)),
      top: Math.max(V.top + me, Math.min(V.top + (V.height - fe.height) / 2, V.bottom - fe.height - me))
    });
  }, []), Ge = D(0), At = se(() => {
    const N = Date.now();
    N - Ge.current < 300 ? (Ge.current = 0, yr()) : Ge.current = N;
  }, [yr]), Ln = Te !== null, mn = Ln ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", vr = `${o ? `${o} w-full` : "max-w-xl w-full"}`, [Bn, Kn] = te(null);
  ie(() => {
    if (!n || u !== "visible-if-needed") {
      Kn(null);
      return;
    }
    const N = ue.current ?? null;
    if (N)
      return tl(N, (V) => {
        Kn((J) => {
          const le = Math.max(0, Math.floor(V.usable.height - me * 2));
          return J === le ? J : le;
        });
      });
  }, [n, u]);
  const jn = u === "visible-if-needed", Vt = jn ? Bn ?? (() => {
    const N = ue.current ?? null;
    return N ? Math.max(0, Math.floor(nl(N).usable.height - me * 2)) : 0;
  })() : null, Wn = {
    ...Ln ? { left: Te.left, top: Te.top } : {},
    width: `min(100%, calc(100dvw - ${me * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...jn ? { maxHeight: `${Vt}px`, overflowY: "auto" } : ce ? {} : { maxHeight: `calc(100dvh - ${me * 2}px)` }
  }, _t = se((N) => {
    if (N.key !== "Enter" || N.shiftKey || N.metaKey || N.ctrlKey || N.altKey) return;
    const V = N.target, J = z.current;
    if (!(!!V.closest("[data-modal-close]") || !!J && J.contains(V) && !!V.closest('button, a, [role="button"]')) && V.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !J) return;
    const fe = Array.from(J.querySelectorAll("button[data-modal-confirm]")), Me = fe.length > 0 ? fe : Array.from(J.querySelectorAll("button")), Ie = Me[Me.length - 1];
    !Ie || Ie.disabled || (N.preventDefault(), Ie.click());
  }, []);
  return /* @__PURE__ */ m(rl, { theme: v, children: /* @__PURE__ */ m(qt.Root, { open: n, onOpenChange: (N) => {
    N || fn();
  }, children: /* @__PURE__ */ O(qt.Portal, { container: ee ?? void 0, children: [
    /* @__PURE__ */ m(
      qt.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${fr ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (N) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (N.preventDefault(), f && fn());
        }
      }
    ),
    /* @__PURE__ */ O(
      qt.Content,
      {
        ref: T,
        "aria-modal": "true",
        onCloseAutoFocus: hr,
        onKeyDown: _t,
        onInteractOutside: (N) => {
          f || N.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": jn ? "visible-if-needed" : void 0,
        "data-mode": y,
        "data-accent": k,
        "data-surface": b,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${mn} ${vr}`,
        style: { touchAction: "manipulation", colorScheme: y, ...Object.keys(Wn).length > 0 ? Wn : {} },
        children: [
          c ? /* @__PURE__ */ O(
            "div",
            {
              style: ae,
              className: `flex items-center justify-between ${gr ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (N) => {
                H || pn(N);
              },
              onPointerMove: mr,
              onPointerUp: Dt,
              onClick: At,
              children: [
                /* @__PURE__ */ m(qt.Title, { style: Ee, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                d && /* @__PURE__ */ m(
                  gi,
                  {
                    iconSize: _,
                    boxSize: F,
                    marginY: ke,
                    marginRight: Q
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ O(
            "div",
            {
              style: K,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${gr ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (N) => {
                H || pn(N);
              },
              onPointerMove: mr,
              onPointerUp: Dt,
              onClick: At,
              children: [
                /* @__PURE__ */ O("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ m(qt.Title, { style: Y, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ O("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ O("button", { onClick: a, style: Se, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ m(Qn, { style: { width: Ve, height: Ve } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ m(
                    gi,
                    {
                      iconSize: $,
                      boxSize: F,
                      marginY: X,
                      marginRight: oe
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ m("div", { ref: C, "data-testid": "modal-body", style: c ? G : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          i && /* @__PURE__ */ m("div", { ref: z, style: c ? he : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-2", children: i }) : i })
        ]
      }
    )
  ] }) }) });
}
function Mo({ children: n }) {
  const e = wt(), t = U(20, 24, e), r = U(8, 12, e);
  return /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const wu = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", ku = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Su = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function Lt({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...o
}) {
  const i = Bo({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ m(
    "button",
    {
      type: r,
      style: i,
      className: `${wu} ${n === "hero" ? ku[e] : Su[n]} ${t}`,
      ...o
    }
  );
}
function Cu(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function Mu(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function Am({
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
  variant: f = "simple",
  allCategoryLabel: h = "All",
  showInsert: p = !0,
  onReferenceLine: g,
  onCopy: x,
  entryAction: v,
  readOnly: y = !1
}) {
  const [b, k] = te(""), [w, C] = te("all"), [z, S] = te(null), [M, E] = te(null), R = D(null), P = D(null), W = D(null), j = An().replace(/[^a-zA-Z0-9_-]/g, ""), B = Fe(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), $ = Fe(() => Os(t, b), [t, b]), _ = Fe(() => Co($, B), [B, $]), F = Fe(() => Co(t, B), [t, B]), X = Fe(
    () => [
      { key: "all", label: h },
      ...F.map((T) => ({ key: T.key, label: T.label }))
    ],
    [F, h]
  ), ke = Fe(() => {
    const T = { all: $.length };
    for (const ee of $) {
      const ye = Mn(ee);
      T[ye] = (T[ye] ?? 0) + 1;
    }
    return T;
  }, [$]), oe = Fe(
    () => w === "all" ? $ : $.filter((T) => Mn(T) === w),
    [w, $]
  ), Q = Fe(
    () => oe.find((T) => T.key === z) ?? oe[0] ?? null,
    [z, oe]
  ), Ne = Q ? oe.findIndex((T) => T.key === Q.key) : -1, Ve = p && !!g;
  if (ie(() => {
    n && (k(""), C("all"), S(null), E(null));
  }, [n]), ie(() => {
    f === "book" && (!z && oe.length > 0 || z && oe.length > 0 && !oe.some((T) => T.key === z)) && S(oe[0].key);
  }, [z, f, oe]), ie(() => {
    var ee, ye;
    if (f !== "book" || Ne < 0) return;
    const T = (ee = P.current) == null ? void 0 : ee.querySelector(`[data-formula-browser-index="${Ne}"]`);
    (ye = T == null ? void 0 : T.scrollIntoView) == null || ye.call(T, { block: "nearest" });
  }, [w, b, Ne, f]), ie(() => () => {
    W.current && window.clearTimeout(W.current);
  }, []), !n) return null;
  const We = (T) => {
    T.disabled || r(T) === !1 || o && e();
  };
  if (f === "simple")
    return /* @__PURE__ */ m(
      Kr,
      {
        open: !0,
        onClose: e,
        title: i,
        icon: s,
        width: d,
        footer: /* @__PURE__ */ m(Mo, { children: /* @__PURE__ */ m(Lt, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ O("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ m(
            "input",
            {
              type: "text",
              value: b,
              onChange: (T) => k(T.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              className: `w-full ${Gn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          _.length === 0 ? /* @__PURE__ */ m("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ m("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: _.map((T) => /* @__PURE__ */ O("section", { "data-formula-browser-group": T.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ m("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: T.label }),
            /* @__PURE__ */ m("ul", { role: "list", className: "flex flex-col gap-0.5", children: T.entries.map((ee) => /* @__PURE__ */ m("li", { children: /* @__PURE__ */ m(
              "button",
              {
                type: "button",
                disabled: ee.disabled,
                "data-formula-browser-entry": ee.key,
                onClick: () => We(ee),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ O("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ m("span", { className: "block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]", children: ee.label }),
                  ee.detail && /* @__PURE__ */ m("span", { className: "block text-xs text-[color:var(--ui-text-muted)]", children: ee.detail }),
                  ee.example && /* @__PURE__ */ m("code", { className: "mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]", children: ee.example })
                ] })
              }
            ) }, ee.key)) })
          ] }, T.key)) })
        ] })
      }
    );
  const Z = (T) => v ? T.disabled ? "none" : v(T) : hu(T, { showInsert: p, canReferenceLine: Ve }), K = (T) => {
    if (!T) return null;
    const ee = Z(T);
    if (ee === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ m(oi, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (ee === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ m(oi, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (ee === "copy") {
      const ye = M === T.key;
      return {
        kind: "copy",
        label: ye ? "Copied" : "Copy syntax",
        icon: ye ? /* @__PURE__ */ m(Qr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ m(cs, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, Y = (T, ee = K(T)) => {
    var ye;
    if (!(!T || !ee)) {
      if (ee.kind === "insert") {
        if (y || r(T) === !1) return;
        o && e();
        return;
      }
      if (ee.kind === "reference") {
        if (y) return;
        g == null || g(), o && e();
        return;
      }
      if (ee.kind === "copy") {
        const ue = T.copyText ?? T.insert ?? T.key;
        x ? x(ue, T) : typeof navigator < "u" && ((ye = navigator.clipboard) != null && ye.writeText) && navigator.clipboard.writeText(ue).catch(() => {
        }), E(T.key), W.current && window.clearTimeout(W.current), W.current = window.setTimeout(() => E(null), 1500);
      }
    }
  }, ae = () => {
    var T;
    (T = R.current) == null || T.focus();
  }, Ee = (T) => {
    S(T.key), ae();
  }, G = (T) => {
    if (oe.length === 0) return;
    const ee = Ne >= 0 ? Ne : 0, ye = Math.max(0, Math.min(oe.length - 1, ee + T));
    S(oe[ye].key);
  }, he = (T) => {
    if (!jt(T)) {
      if (T.key === "ArrowDown") {
        T.preventDefault(), G(1);
        return;
      }
      if (T.key === "ArrowUp") {
        T.preventDefault(), G(-1);
        return;
      }
      if (T.key === "Home" && T.target === R.current) {
        T.preventDefault(), oe.length > 0 && S(oe[0].key);
        return;
      }
      if (T.key === "End" && T.target === R.current) {
        T.preventDefault(), oe.length > 0 && S(oe[oe.length - 1].key);
        return;
      }
      if (T.key === "Enter") {
        if (T.target.tagName === "BUTTON") return;
        T.preventDefault(), Y(Q);
      }
    }
  }, Se = (T) => `${j}-row-${T}`, ge = (T) => {
    var ye;
    const ee = Mn(T);
    return ((ye = X.find((ue) => ue.key === ee)) == null ? void 0 : ye.label) ?? ee;
  }, ze = K(Q), xe = Q ? /* @__PURE__ */ O(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ m("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: ge(Q) }),
        /* @__PURE__ */ m("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: Q.label }),
        Q.result && /* @__PURE__ */ m(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${Mu(Q.result.tone)}`,
            "data-formula-browser-result": !0,
            children: Q.result.text
          }
        ),
        Q.detail && /* @__PURE__ */ m("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: Q.detail }),
        Q.example && /* @__PURE__ */ O(
          "div",
          {
            className: "mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2",
            "data-formula-browser-example": !0,
            children: [
              /* @__PURE__ */ m("div", { className: "text-[9.5px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Example" }),
              /* @__PURE__ */ m("code", { className: "mt-1 block whitespace-pre-wrap break-words font-mono text-[11.5px] leading-snug text-[color:var(--ui-text-strong)]", children: Q.example })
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
    Kr,
    {
      open: !0,
      onClose: e,
      title: i,
      icon: s,
      width: d,
      footer: /* @__PURE__ */ m(Mo, { children: /* @__PURE__ */ O("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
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
          /* @__PURE__ */ m(Lt, { variant: "ghost", onClick: e, children: "Close" }),
          ze && /* @__PURE__ */ O(
            Lt,
            {
              variant: "hero",
              onClick: () => Y(Q, ze),
              disabled: y && ze.kind !== "copy",
              "data-formula-browser-action": ze.kind,
              children: [
                ze.icon,
                " ",
                ze.label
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
          onKeyDown: he,
          children: [
            /* @__PURE__ */ O("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ m(
                "input",
                {
                  ref: R,
                  className: `${Gn("md")} w-full`,
                  value: b,
                  onChange: (T) => {
                    k(T.target.value), C("all"), S(null), E(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${j}-listbox`,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": Ne >= 0 ? Se(Ne) : void 0,
                  autoFocus: !0,
                  spellCheck: !1,
                  "data-formula-browser-search": !0
                }
              ),
              /* @__PURE__ */ m("div", { className: "mt-2 md:hidden", children: /* @__PURE__ */ m(
                "select",
                {
                  value: w,
                  onChange: (T) => C(T.target.value),
                  "aria-label": "Formula browser category",
                  className: `${Gn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: X.map((T) => /* @__PURE__ */ O("option", { value: T.key, children: [
                    T.label,
                    " (",
                    ke[T.key] ?? 0,
                    ")"
                  ] }, T.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ O("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              oe.length,
              " ",
              oe.length === 1 ? "result" : "results",
              b.trim() ? ` for ${b.trim()}` : ""
            ] }),
            /* @__PURE__ */ O("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ m(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: X.map((T) => {
                    const ee = w === T.key;
                    return /* @__PURE__ */ O(
                      "button",
                      {
                        type: "button",
                        onClick: () => C(T.key),
                        "aria-pressed": ee,
                        "data-formula-browser-category": T.key,
                        className: `flex h-8 shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left text-[11.5px] ${ee ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                        children: [
                          /* @__PURE__ */ m("span", { className: "truncate", children: T.label }),
                          /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: ke[T.key] ?? 0 })
                        ]
                      },
                      T.key
                    );
                  })
                }
              ),
              /* @__PURE__ */ m(
                "div",
                {
                  ref: P,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${j}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: oe.length === 0 ? /* @__PURE__ */ O("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ m("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: b.trim() ? `No matches for “${b.trim()}”.` : l }),
                    b.trim() && /* @__PURE__ */ m(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          k(""), C("all"), S(null), E(null), ae();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : oe.map((T, ee) => {
                    var Ye, Te;
                    const ye = (Q == null ? void 0 : Q.key) === T.key, ue = T.summary ?? ((Ye = T.result) == null ? void 0 : Ye.text) ?? "", at = T.summaryTone ?? ((Te = T.result) == null ? void 0 : Te.tone) ?? "normal";
                    return /* @__PURE__ */ O(
                      "button",
                      {
                        type: "button",
                        id: Se(ee),
                        role: "option",
                        "aria-selected": ye,
                        disabled: T.disabled,
                        "data-formula-browser-row": T.key,
                        "data-formula-browser-index": ee,
                        "data-formula-browser-entry": T.key,
                        onClick: () => Ee(T),
                        onDoubleClick: () => Y(T),
                        className: `flex h-[34px] w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${ye ? "bg-[var(--ui-item-hover-bg)]" : "hover:bg-[var(--ui-item-hover-bg)]"}`,
                        children: [
                          /* @__PURE__ */ m(
                            "span",
                            {
                              className: "min-w-0 flex-1 truncate font-mono text-[12px] text-[color:var(--ui-text-strong)]",
                              title: T.label,
                              children: T.label
                            }
                          ),
                          ue && /* @__PURE__ */ m(
                            "span",
                            {
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${Cu(at)}`,
                              title: ue,
                              children: ue
                            }
                          )
                        ]
                      },
                      T.key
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
const $s = xl(null);
function Rm() {
  const n = vl($s);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Im({ children: n, theme: e, accent: t, surface: r }) {
  const [o, i] = te(null), [s, a] = te(!1), l = D(null), c = wt(), u = U(16, 20, c), d = U(12, 14, c), f = is(), h = D(o);
  h.current = o;
  const p = se(() => {
    const w = h.current;
    w && (w.kind === "confirm" ? w.resolve(!1) : w.kind === "prompt" ? w.resolve(null) : w.resolve());
  }, []), g = se((w) => {
    if (w.suppressKey) {
      const C = localStorage.getItem(w.suppressKey);
      if (C && Date.now() < parseInt(C, 10))
        return Promise.resolve(!0);
    }
    return new Promise((C) => {
      p(), a(!1), i({ kind: "confirm", options: w, resolve: C });
    });
  }, [p]), x = se((w) => new Promise((C) => {
    p(), i({ kind: "prompt", options: w, resolve: C });
  }), [p]), v = se((w) => new Promise((C) => {
    p(), i({ kind: "alert", options: w, resolve: C });
  }), [p]);
  ie(() => {
    if (o) {
      const w = setTimeout(() => {
        var C;
        return (C = l.current) == null ? void 0 : C.focus();
      }, 50);
      return () => clearTimeout(w);
    }
  }, [o]);
  const y = se(() => {
    var w, C;
    if (o) {
      if (o.kind === "confirm") {
        const z = o.options;
        z.suppressKey && s && localStorage.setItem(z.suppressKey, String(Date.now() + 864e5)), o.resolve(!0);
      } else o.kind === "prompt" ? o.resolve(((C = (w = l.current) == null ? void 0 : w.value) == null ? void 0 : C.trim()) || null) : o.resolve();
      i(null);
    }
  }, [o, s]), b = o !== null;
  ie(() => {
    if (!b) return;
    const w = (C) => {
      C.key !== "Enter" || C.shiftKey || C.metaKey || C.ctrlKey || C.altKey || (C.preventDefault(), C.stopImmediatePropagation(), !jt(C) && y());
    };
    return document.addEventListener("keydown", w, !0), () => document.removeEventListener("keydown", w, !0);
  }, [b, y]);
  const k = se(() => {
    o && (o.kind === "confirm" ? o.resolve(!1) : o.kind === "prompt" ? o.resolve(null) : o.resolve(), i(null));
  }, [o]);
  return /* @__PURE__ */ O($s.Provider, { value: { confirm: g, prompt: x, alert: v }, children: [
    n,
    b && /* @__PURE__ */ m(
      Kr,
      {
        open: !0,
        onClose: k,
        closable: (o == null ? void 0 : o.kind) !== "alert",
        dismissOnBackdrop: (o == null ? void 0 : o.kind) !== "alert",
        title: (o == null ? void 0 : o.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: o && /* @__PURE__ */ O(tn, { children: [
          o.kind !== "alert" && /* @__PURE__ */ m(Lt, { variant: "ghost", onClick: k, children: "Cancel" }),
          o.kind === "alert" ? /* @__PURE__ */ m(Lt, { onClick: y, children: "OK" }) : o.kind === "confirm" ? /* @__PURE__ */ m(
            Lt,
            {
              "data-modal-confirm": !0,
              variant: o.options.danger ? "danger-solid" : "hero",
              onClick: y,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ m(Lt, { "data-modal-confirm": !0, onClick: y, children: "Save" })
        ] }),
        children: /* @__PURE__ */ O("div", { className: "flex flex-col", style: { gap: u }, children: [
          (o == null ? void 0 : o.options.message) && /* @__PURE__ */ m("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: o.options.message }),
          (o == null ? void 0 : o.kind) === "confirm" && o.options.suppressKey && /* @__PURE__ */ m(
            ss,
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
              style: f,
              className: "w-full ui-input"
            }
          )
        ] })
      }
    )
  ] });
}
const Nu = 500, Eu = 250, Tu = 5, gt = 88, vi = 4;
function Au(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const o = performance.now(), i = (s) => {
    const a = s - o, l = Math.min(a / e, 1);
    t.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(i);
  };
  requestAnimationFrame(i);
}
function Ru({ x: n, y: e, ms: t }) {
  const r = D(null), o = Gr();
  return ie(() => {
    r.current && Au(r.current, t);
  }, [t]), eo(
    /* @__PURE__ */ m(
      "div",
      {
        style: {
          position: "fixed",
          left: n - gt / 2,
          top: e - gt / 2,
          width: gt,
          height: gt,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ O("svg", { ref: r, width: gt, height: gt, viewBox: `0 0 ${gt} ${gt}`, children: [
          /* @__PURE__ */ m(
            "circle",
            {
              cx: gt / 2,
              cy: gt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: vi + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ m(
            "circle",
            {
              cx: gt / 2,
              cy: gt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: vi,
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
function zm() {
  return { "data-no-longpress": "true" };
}
function Iu(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Om({
  children: n,
  showRing: e = !0,
  longPressMs: t = Nu,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: o,
  onLongPress: i
}) {
  const [s, a] = te(null), l = ns(), c = D(null), u = D(null), d = D({ x: 0, y: 0, target: null }), f = D(!1), h = Math.min(Eu, t * 0.5), p = D(o);
  p.current = o;
  const g = D(i);
  return g.current = i, ie(() => {
    if (!Qe || !l) return;
    const x = (k) => {
      if (!bo(k.pointerType) || k.button !== 0) return;
      const w = k.target;
      if (!w.closest(r) || (p.current ? !p.current(w) : Iu(w))) return;
      const C = k.clientX, z = k.clientY;
      d.current = { x: C, y: z, target: k.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: C, y: z }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const S = d.current.target;
        if (!S) return;
        const M = g.current;
        if (M) {
          M(S, C, z);
          return;
        }
        const E = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: C,
          clientY: z,
          button: 2,
          view: window
        });
        S.dispatchEvent(E);
      }, t);
    }, v = (k) => {
      if (!f.current || c.current === null) return;
      const w = k.clientX - d.current.x, C = k.clientY - d.current.y;
      Math.sqrt(w * w + C * C) > Tu && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, y = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, b = (k) => {
      bo(k.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", x), l.addEventListener("pointermove", v), l.addEventListener("pointerup", y), l.addEventListener("pointercancel", y), l.addEventListener("pointerleave", b), () => {
      l.removeEventListener("pointerdown", x), l.removeEventListener("pointermove", v), l.removeEventListener("pointerup", y), l == null || l.removeEventListener("pointercancel", y), l == null || l.removeEventListener("pointerleave", b), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ O(tn, { children: [
    n,
    e && s && /* @__PURE__ */ m(Ru, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function Dm() {
  const n = il();
  return sl ? n === null || bo(n) : !1;
}
const zu = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Ou = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Du = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function $m({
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
        ...e ? Du : n ? Ou : zu,
        ...t
      },
      ...s,
      children: i
    }
  );
}
const $u = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Fu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Fm({ selected: n, onChange: e, theme: t, showChips: r = !0, className: o = "", initialView: i }) {
  const s = bt(), a = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!i) return l;
    const I = /* @__PURE__ */ new Date(i + "T00:00:00");
    return isNaN(I.getTime()) ? l : I;
  })(), u = Nt(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = te(c.getFullYear()), [h, p] = te(c.getMonth()), [g, x] = te("days"), [v, y] = te(null), [b, k] = te(() => Nt(c.getFullYear(), c.getMonth(), c.getDate())), w = D(/* @__PURE__ */ new Map()), C = D(/* @__PURE__ */ new Map()), z = D(/* @__PURE__ */ new Map()), S = D(null), M = D(null), E = D(null), R = Fe(() => new Set(n), [n]), P = (I) => {
    R.has(I) ? e(n.filter((H) => H !== I)) : e([...n, I]);
  }, W = (I) => {
    const H = n.indexOf(I);
    E.current = { index: Math.max(H, 0), removedKey: I }, P(I);
  }, j = Fe(() => {
    const I = rn(d, h), H = new Date(d, h, 1).getDay(), de = [];
    for (let ce = 0; ce < H; ce++) de.push({ key: `pad-${ce}`, day: 0, empty: !0 });
    for (let ce = 1; ce <= I; ce++) de.push({ key: Nt(d, h, ce), day: ce, empty: !1 });
    return de;
  }, [d, h]), B = `${d}-${String(h + 1).padStart(2, "0")}-`, $ = (I) => I.startsWith(B), _ = n.find($), F = $(b) ? b : $(u) ? u : _ ?? Nt(d, h, 1), X = (I) => {
    const H = w.current.get(I);
    return H ? (H.focus(), !0) : !1;
  };
  ie(() => {
    if (g !== "days") return;
    const I = S.current;
    if (!I) return;
    const H = w.current.get(I);
    H && (S.current = null, H.focus());
  }, [g, d, h, j]), ie(() => {
    if (g !== "months") return;
    const I = M.current;
    if (I == null) return;
    const H = C.current.get(I);
    H && (M.current = null, H.focus());
  }, [g, d, h]), ie(() => {
    const I = E.current;
    if (!I || n.includes(I.removedKey)) return;
    E.current = null;
    const H = n[Math.min(I.index, n.length - 1)], de = H != null ? z.current.get(H) : void 0;
    if (de) {
      de.focus();
      return;
    }
    if (g === "days") {
      const ce = $(I.removedKey) ? I.removedKey : F;
      ce !== b && k(ce);
      const mt = w.current.get(ce);
      mt && mt.focus();
    } else {
      const ce = C.current.get(h);
      ce && ce.focus();
    }
  }, [n, g, d, h, b, F]);
  const ke = (I) => f((H) => Math.max(yt, Math.min(vt, H + I))), oe = (I) => {
    const H = Es(d, h, I);
    if (H.year === d && H.month === h) return;
    const de = Zt(F), ce = Math.min((de == null ? void 0 : de.day) ?? 1, rn(H.year, H.month));
    f(H.year), p(H.month), k(Nt(H.year, H.month, ce));
  }, Q = () => {
    if (v === null) return;
    const I = parseInt(v, 10);
    !isNaN(I) && I >= yt && I <= vt && f(I), y(null);
  }, Ne = () => {
    M.current = h, x("months");
  }, Ve = (I) => {
    p(I), x("days");
    const H = `${d}-${String(I + 1).padStart(2, "0")}-`;
    let ce = n.find((mt) => mt.startsWith(H)) ?? (d === l.getFullYear() && I === l.getMonth() ? u : Nt(d, I, 1));
    Zt(ce) || (ce = Nt(d, I, 1)), k(ce), S.current = ce;
  }, We = () => {
    f(l.getFullYear()), p(l.getMonth()), x("days"), k(u), S.current = u;
  }, Z = (I) => {
    const H = Zt(I);
    H && (k(I), H.year !== d || H.month !== h ? (S.current = I, f(H.year), p(H.month)) : X(I));
  }, K = (I, H) => {
    if (I.altKey || I.ctrlKey || I.metaKey || !Vc(I.key)) return;
    I.preventDefault();
    const de = _c(H, I.key, { shiftKey: I.shiftKey });
    de !== H && Z(de);
  }, Y = (I) => n.some((H) => H.startsWith(`${d}-${String(I + 1).padStart(2, "0")}`)), ae = wt(), Ee = U(4, 8, ae), G = U(16, 20, ae), he = U(10, 11, ae), Se = U(6, 8, ae), ge = U(12, 14, ae), ze = U(6, 10, ae), xe = U(12, 14, ae), T = U(8, 12, ae), ee = U(10, 12, ae), ye = U(6, 10, ae), ue = U(2, 6, ae), at = U(64, 80, ae), Ye = { padding: Ee }, Te = { width: G, height: G }, Oe = { fontSize: he, paddingTop: Se, paddingBottom: Se }, Je = { fontSize: ge, paddingTop: ze, paddingBottom: ze }, we = { fontSize: xe, paddingTop: T, paddingBottom: T }, et = { fontSize: ee, padding: `${ue}px ${ye}px` }, lt = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Ue = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ O("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${o}`, children: [
    /* @__PURE__ */ O("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ke(-1) : oe(-1),
          style: Ye,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ m(wl, { style: Te })
        }
      ),
      g === "days" ? /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: Ne,
          "aria-label": `${Vn(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: Vn(d, h)
        }
      ) : /* @__PURE__ */ m(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: v ?? String(d),
          onChange: (I) => y(I.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (I) => I.target.select(),
          onBlur: Q,
          onKeyDown: (I) => {
            I.key === "Enter" && (I.preventDefault(), Q()), I.key === "Escape" && y(null);
          },
          style: { width: at },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? ke(1) : oe(1),
          style: Ye,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ m(ds, { style: Te })
        }
      )
    ] }),
    /* @__PURE__ */ m("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: Vn(d, h) }),
    g === "months" ? /* @__PURE__ */ O("div", { children: [
      /* @__PURE__ */ m("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Fu.map((I, H) => /* @__PURE__ */ O(
        "button",
        {
          ref: (de) => {
            de ? C.current.set(H, de) : C.current.delete(H);
          },
          type: "button",
          onClick: () => Ve(H),
          "aria-label": Vn(d, H),
          "aria-current": H === h ? "true" : void 0,
          style: we,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${H === h ? lt : Ue}`,
          children: [
            I,
            Y(H) && /* @__PURE__ */ m("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${H === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        I
      )) }),
      /* @__PURE__ */ m("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: We,
          style: { paddingTop: ze, paddingBottom: ze, fontSize: ge },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ O(
      "div",
      {
        role: "group",
        "aria-label": Vn(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          $u.map((I) => /* @__PURE__ */ m("div", { "aria-hidden": "true", style: Oe, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: I }, I)),
          j.map((I) => I.empty ? /* @__PURE__ */ m("div", {}, I.key) : /* @__PURE__ */ m(
            "button",
            {
              ref: (H) => {
                H ? w.current.set(I.key, H) : w.current.delete(I.key);
              },
              type: "button",
              onClick: () => P(I.key),
              onFocus: () => k(I.key),
              onKeyDown: (H) => K(H, I.key),
              tabIndex: I.key === F ? 0 : -1,
              "aria-pressed": R.has(I.key),
              "aria-current": I.key === u ? "date" : void 0,
              "aria-label": Uc(d, h, I.day, { today: I.key === u }),
              style: Je,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${R.has(I.key) ? lt : Ue}`,
              children: I.day
            },
            I.key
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
      /* @__PURE__ */ m("div", { className: "flex flex-wrap gap-1", children: n.map((I) => {
        const H = /* @__PURE__ */ new Date(I + "T00:00:00"), de = H.getFullYear() === l.getFullYear() ? H.toLocaleString("default", { month: "short", day: "numeric" }) : H.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ O(
          "button",
          {
            ref: (ce) => {
              ce ? z.current.set(I, ce) : z.current.delete(I);
            },
            type: "button",
            onClick: () => W(I),
            "aria-label": `Remove ${de} — ${Yc(I)}`,
            style: et,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              de,
              /* @__PURE__ */ m("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          I
        );
      }) })
    ] })
  ] });
}
function Pm({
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
  className: f = ""
}) {
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), p = wt(), g = U(12, 16, p), x = U(8, 12, p), v = U(12, 14, p), y = U(16, 20, p), b = r != null || o != null;
  return /* @__PURE__ */ O("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    b && /* @__PURE__ */ O("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ m("span", { className: "ui-checklist-title", children: r }),
      o != null && /* @__PURE__ */ m("button", { type: "button", disabled: c, onClick: o, className: "ui-checklist-toggleall", children: s ?? (i ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ O(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const w = h(k.id), C = /* @__PURE__ */ m(al, { checked: w, size: y });
            return /* @__PURE__ */ O(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => t(k.id),
                "aria-pressed": w,
                className: `ui-checklist-item ${w ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${x}px ${g}px`, fontSize: v },
                ...k.dataProps,
                children: [
                  u === "leading" && C,
                  k.leading != null && /* @__PURE__ */ m("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ m("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ m("span", { className: "ui-checklist-secondary", children: k.secondary }),
                  u === "trailing" && /* @__PURE__ */ m("span", { className: "ml-auto flex shrink-0", children: C })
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
function Lm({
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
  const f = wt(), h = l ? 10 : U(12, 16, f), p = l ? 6 : U(8, 12, f), g = l ? 12 : U(12, 14, f), x = l ? 14 : U(16, 20, f), v = An(), y = An(), b = i ?? (r != null ? y : void 0);
  return /* @__PURE__ */ O("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ m("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ m("span", { id: y, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ O(
      "div",
      {
        role: "radiogroup",
        "aria-label": b ? void 0 : o,
        "aria-labelledby": b,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const w = e === k.id;
            return /* @__PURE__ */ O(
              "label",
              {
                className: `ui-checklist-item ui-radio-item ${w ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${p}px ${h}px`, fontSize: g },
                children: [
                  /* @__PURE__ */ m(
                    "input",
                    {
                      type: "radio",
                      className: "ui-radio-input",
                      name: v,
                      value: String(k.id),
                      checked: w,
                      disabled: c,
                      onChange: () => t(k.id)
                    }
                  ),
                  /* @__PURE__ */ m("span", { className: "ui-radio-circle", style: { width: x, height: x }, "aria-hidden": !0, children: w && /* @__PURE__ */ m("span", { className: "ui-radio-dot" }) }),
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
const Bm = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: o = "visible",
  offset: i = 8
}) => {
  const s = Lo(), { refs: a, floatingStyles: l } = Fl({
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
          const d = c.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), p = Math.min(d.x + d.width, u.innerWidth), g = Math.min(d.y + d.height, u.innerHeight);
          if (p <= f || g <= h) return {};
          const x = r === "left" ? p - (d.x + d.width) : r === "right" ? f - d.x : 0, v = r === "top" ? h - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: c.x + x, y: c.y + v };
        }
      },
      Ll(i),
      Bl({ padding: 8 }),
      Kl({ padding: 8 }),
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
          const d = c.rects.floating.width, f = c.rects.floating.height, h = Math.max(8, Math.min(c.x, u.innerWidth - d - 8)), p = Math.max(8, Math.min(c.y, u.innerHeight - f - 8));
          return { x: h, y: p };
        }
      }
    ],
    whileElementsMounted: Pl
  });
  return ft(() => {
    t && a.setReference(t);
  }, [t, a]), /* @__PURE__ */ O(tn, { children: [
    !t && /* @__PURE__ */ m("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && eo(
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
}, Pu = 250;
function Lu(n, e, t) {
  const [r, o] = He.useState(null), [i, s] = He.useState(!1), a = He.useRef(null), l = He.useRef(t);
  l.current = t;
  const c = He.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[l.current];
    d && o({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  He.useLayoutEffect(() => {
    c();
  }, [t, c]), He.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), Pu), c();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const p of e.current ?? []) p && h.observe(p);
    return () => {
      h.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [n, e, c]);
  const u = He.useMemo(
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
function to() {
  const n = wt(), e = Qe, t = e ? U(28, 40, n) : 28, r = e ? U(28, 40, n) : 28, o = e ? U(10, 14, n) : 10, i = e ? U(10, 14, n) : 10, s = e ? U(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${o}px`, fontSize: i },
    input: { height: r, padding: `0 ${s}px`, fontSize: Qe ? "max(16px, 1rem)" : i }
  };
}
const Km = Qe ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Bu = Qe ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Cr = Qe ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Ku = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", jm = Qe ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Wm = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Hm = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", ju = Qe ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Vm = Qe ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Fs = Qe ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Wu = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Hu = Qe ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Mr = ({ onClick: n, disabled: e, title: t, className: r = Bu, children: o }) => {
  const i = to();
  return /* @__PURE__ */ m(Jt, { content: t, children: /* @__PURE__ */ m("button", { onClick: n, disabled: e, "aria-label": t, style: i.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: o }) });
}, Nr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, _m = ({ value: n, options: e, onChange: t, disabled: r, active: o, stretch: i, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = bt(), p = l ?? ll(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", x = { "data-mode": p === "dark" ? "dark" : "light", "data-accent": g }, v = to(), y = wt(), b = s && !Qe ? 24 : v.control.height, k = Bo({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), w = Qe ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, C = (R) => o ? o(R) : n === R, z = He.useRef(null), S = He.useRef([]), M = Math.max(0, e.findIndex((R) => C(R.v))), E = Lu(z, S, M);
  return a === "track" ? /* @__PURE__ */ O(
    "div",
    {
      ref: z,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...x,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${Qe ? "" : s ? "h-[26px]" : "h-[30px]"} ${i ? "w-full" : ""} ${Nr.wrap}`,
      children: [
        E.style && /* @__PURE__ */ m(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Nr.pill} ${E.motionClass}`,
            style: { ...E.style, top: 2, bottom: 2 }
          }
        ),
        e.map((R, P) => {
          const W = C(R.v), j = u && !!R.icon;
          return /* @__PURE__ */ m(
            "button",
            {
              ref: (B) => {
                S.current[P] = B;
              },
              ...R.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(R.v),
              title: R.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? W : void 0,
              "aria-pressed": c ? void 0 : W,
              "aria-label": R.ariaLabel ?? (R.l ? void 0 : R.title),
              style: w,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${j ? "group gap-0" : "gap-1.5"} ${i ? "flex-1" : ""} ${W ? Nr.active : Nr.idle}`,
              children: /* @__PURE__ */ m(
                cl,
                {
                  icon: R.icon,
                  collapse: j,
                  iconWithLabel: d,
                  active: W,
                  gap: U(6, 8, y),
                  children: R.l
                }
              )
            },
            R.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ O("div", { ref: z, ...x, className: `relative ${Wu} bg-[var(--ui-seg-track-bg)]${i ? " w-full" : ""}`, children: [
      E.style && /* @__PURE__ */ m(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${E.motionClass}`,
          style: { ...E.style, top: 0, bottom: 0 }
        }
      ),
      e.map((R, P) => {
        const W = C(R.v);
        return /* @__PURE__ */ O(
          "button",
          {
            ref: (j) => {
              S.current[P] = j;
            },
            ...R.dataProps,
            disabled: r,
            onClick: () => t(R.v),
            title: R.title,
            style: { ...v.control, height: b },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${i ? "flex-1" : ""} ${W ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${R.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              R.icon,
              R.l
            ]
          },
          R.v
        );
      })
    ] })
  );
}, qm = ({ children: n }) => /* @__PURE__ */ O("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ m("span", { className: Qe ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ m("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Vu = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", _u = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", Ym = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ O("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ m("span", { className: t ? Vu : _u, children: n }),
  e
] }), Jm = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ O("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ m("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), Um = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: o }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ O("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ m(Mr, { onClick: () => r(-1), disabled: n, title: "Move up", className: Cr, children: /* @__PURE__ */ m(kl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m(Mr, { onClick: () => r(1), disabled: n, title: "Move down", className: Cr, children: /* @__PURE__ */ m(Sl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m(Mr, { onClick: e, disabled: n, title: "Duplicate", className: Cr, children: /* @__PURE__ */ m(Cl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m("div", { className: Fs }),
    /* @__PURE__ */ m(Mr, { onClick: t, disabled: n, title: "Delete", className: `${Cr} ${Ku}`, children: /* @__PURE__ */ m(Ml, { className: "w-2.5 h-2.5" }) })
  ] })
);
var xi = Object.defineProperty, qu = (n, e) => {
  let t = {};
  for (var r in n) xi(t, r, {
    get: n[r],
    enumerable: !0
  });
  return xi(t, Symbol.toStringTag, { value: "Module" }), t;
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
    var r = t && t != n ? this.remove(t) : this, o = r.find(n), i = r.content.slice();
    return o == -1 ? i.push(t || n, e) : (i[o + 1] = e, t && (i[o] = t)), new Xe(i);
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
    var r = this.remove(e), o = r.content.slice(), i = r.find(n);
    return o.splice(i == -1 ? o.length : i, 0, e, t), new Xe(o);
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
function Ps(n, e, t) {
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
      return l && l < s.length && l < a.length && Ks(s.charCodeAt(l - 1)) && Bs(s.charCodeAt(l)) && t--, t;
    }
    if (o.content.size || i.content.size) {
      let s = Ps(o.content, i.content, t + 1);
      if (s != null)
        return s;
    }
    t += o.nodeSize;
  }
}
function Ls(n, e, t, r) {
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
      let c = s.text, u = a.text, d = c.length, f = u.length;
      for (; d > 0 && f > 0 && c[d - 1] == u[f - 1]; )
        d--, f--, t--, r--;
      return d && f && d < c.length && Ks(c.charCodeAt(d - 1)) && Bs(c.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = Ls(s.content, a.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= l, r -= l;
  }
}
function Bs(n) {
  return n >= 56320 && n < 57344;
}
function Ks(n) {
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
    return Ps(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return Ls(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return Er(0, e);
    if (e == this.size)
      return Er(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let o = this.child(t), i = r + o.nodeSize;
      if (i >= e)
        return i == e ? Er(t + 1, i) : Er(t, r);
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
const uo = { index: 0, offset: 0 };
function Er(n, e) {
  return uo.index = n, uo.offset = e, uo;
}
function jr(n, e) {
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
      if (!jr(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !jr(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let Ae = class No {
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
    return this == e || this.type == e.type && jr(this.attrs, e.attrs);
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
Ae.none = [];
class tr extends Error {
}
class q {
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
    let r = Ws(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new q(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new q(js(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return q.empty;
    let r = t.openStart || 0, o = t.openEnd || 0;
    if (typeof r != "number" || typeof o != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new q(L.fromJSON(e, t.content), r, o);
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
    return new q(e, r, o);
  }
}
q.empty = new q(L.empty, 0, 0);
function js(n, e, t) {
  let { index: r, offset: o } = n.findIndex(e), i = n.maybeChild(r), { index: s, offset: a } = n.findIndex(t);
  if (o == e || i.isText) {
    if (a != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, i.copy(js(i.content, e - o - 1, t - o - 1)));
}
function Ws(n, e, t, r, o, i) {
  let { index: s, offset: a } = n.findIndex(e), l = n.maybeChild(s);
  if (a == e || l.isText)
    return i && r <= 0 && o <= 0 && !i.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = Ws(l.content, e - a - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? o - 1 : 0, l);
  return c && n.replaceChild(s, l.copy(c));
}
function Yu(n, e, t) {
  if (t.openStart > n.depth)
    throw new tr("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new tr("Inconsistent open depths");
  return Hs(n, e, t, 0);
}
function Hs(n, e, t, r) {
  let o = n.index(r), i = n.node(r);
  if (o == e.index(r) && r < n.depth - t.openStart) {
    let s = Hs(n, e, t, r + 1);
    return i.copy(i.content.replaceChild(o, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, a = s.content;
      return en(s, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = Ju(t, n);
      return en(i, _s(n, s, a, e, r));
    }
  else return en(i, Wr(n, e, r));
}
function Vs(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new tr("Cannot join " + e.type.name + " onto " + n.type.name);
}
function Eo(n, e, t) {
  let r = n.node(t);
  return Vs(r, e.node(t)), r;
}
function Qt(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Xn(n, e, t, r) {
  let o = (e || n).node(t), i = 0, s = e ? e.index(t) : o.childCount;
  n && (i = n.index(t), n.depth > t ? i++ : n.textOffset && (Qt(n.nodeAfter, r), i++));
  for (let a = i; a < s; a++)
    Qt(o.child(a), r);
  e && e.depth == t && e.textOffset && Qt(e.nodeBefore, r);
}
function en(n, e) {
  if (!n.type.validContent(e))
    throw new tr("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function _s(n, e, t, r, o) {
  let i = n.depth > o && Eo(n, e, o + 1), s = r.depth > o && Eo(t, r, o + 1), a = [];
  return Xn(null, n, o, a), i && s && e.index(o) == t.index(o) ? (Vs(i, s), Qt(en(i, _s(n, e, t, r, o + 1)), a)) : (i && Qt(en(i, Wr(n, e, o + 1)), a), Xn(e, t, o, a), s && Qt(en(s, Wr(t, r, o + 1)), a)), Xn(r, null, o, a), new L(a);
}
function Wr(n, e, t) {
  let r = [];
  if (Xn(null, n, t, r), n.depth > t) {
    let o = Eo(n, e, t + 1);
    Qt(en(o, Wr(n, e, t + 1)), r);
  }
  return Xn(e, null, t, r), new L(r);
}
function Ju(n, e) {
  let t = e.depth - n.openStart, o = e.node(t).copy(n.content);
  for (let i = t - 1; i >= 0; i--)
    o = e.node(i).copy(L.from(o));
  return {
    start: o.resolveNoCache(n.openStart + t),
    end: o.resolveNoCache(o.content.size - n.openEnd - t)
  };
}
class nr {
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
      return Ae.none;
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
        return new Hr(this, e, r);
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
    return new nr(t, r, i);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = bi.get(e);
    if (r)
      for (let i = 0; i < r.elts.length; i++) {
        let s = r.elts[i];
        if (s.pos == t)
          return s;
      }
    else
      bi.set(e, r = new Uu());
    let o = r.elts[r.i] = nr.resolve(e, t);
    return r.i = (r.i + 1) % Gu, o;
  }
}
class Uu {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const Gu = 12, bi = /* @__PURE__ */ new WeakMap();
class Hr {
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
const Xu = /* @__PURE__ */ Object.create(null);
let Nn = class To {
  /**
  @internal
  */
  constructor(e, t, r, o = Ae.none) {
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
    return this.type == e && jr(this.attrs, t || e.defaultAttrs || Xu) && Ae.sameSet(this.marks, r || Ae.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new To(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new To(this.type, this.attrs, this.content, e);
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
      return q.empty;
    let o = this.resolve(e), i = this.resolve(t), s = r ? 0 : o.sharedDepth(t), a = o.start(s), c = o.node(s).content.cut(o.pos - a, i.pos - a);
    return new q(c, o.depth - s, i.depth - s);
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
    return Yu(this.resolve(e), this.resolve(t), r);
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
    return nr.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return nr.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), qs(this.marks, e);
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
    this.type.checkContent(this.content), wi(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Ae.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      wi(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!Ae.sameSet(e, this.marks))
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
Nn.prototype.text = void 0;
class Vr extends Nn {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    if (super(e, t, null, o), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : qs(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new Vr(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Vr(this.type, this.attrs, e, this.marks);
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
function qs(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function wi(n, e, t, r) {
  for (let o in e)
    if (!(o in n))
      throw new RangeError(`Unsupported attribute ${o} for ${t} of type ${r}`);
  for (let o in n)
    n[o].validate && n[o].validate(e[o]);
}
class on {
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
    let r = new Zu(e, t);
    if (r.next == null)
      return on.empty;
    let o = Ys(r);
    r.next && r.err("Unexpected trailing text");
    let i = id(od(o));
    return sd(i, r), i;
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
          let f = i(d, a.concat(u));
          if (f)
            return f;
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
on.empty = new on(!0);
class Zu {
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
function Ys(n) {
  let e = [];
  do
    e.push(Qu(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Qu(n) {
  let e = [];
  do
    e.push(ed(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function ed(n) {
  let e = rd(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = td(n, e);
    else
      break;
  return e;
}
function ki(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function td(n, e) {
  let t = ki(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = ki(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function nd(n, e) {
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
function rd(n) {
  if (n.eat("(")) {
    let e = Ys(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = nd(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function od(n) {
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
function Js(n, e) {
  return e - n;
}
function Si(n, e) {
  let t = [];
  return r(e), t.sort(Js);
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
function id(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Si(n, 0));
  function t(r) {
    let o = [];
    r.forEach((s) => {
      n[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < o.length; u++)
          o[u][0] == a && (c = o[u][1]);
        Si(n, l).forEach((u) => {
          c || o.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let i = e[r.join(",")] = new on(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < o.length; s++) {
      let a = o[s][1].sort(Js);
      i.next.push({ type: o[s][0], next: e[a.join(",")] || t(a) });
    }
    return i;
  }
}
function sd(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let o = r[t], i = !o.validEnd, s = [];
    for (let a = 0; a < o.next.length; a++) {
      let { type: l, next: c } = o.next[a];
      s.push(l.name), i && !(l.isText || l.hasRequiredAttrs()) && (i = !1), r.indexOf(c) == -1 && r.push(c);
    }
    i && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Us(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Gs(n, e) {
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
function Xs(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new ld(n, r, e[r]);
  return t;
}
class _r {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Xs(e, r.attrs), this.defaultAttrs = Us(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == on.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Gs(this.attrs, e);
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
    return new Nn(this, this.computeAttrs(e), L.from(t), Ae.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = L.from(t), this.checkContent(t), new Nn(this, this.computeAttrs(e), t, Ae.setFrom(r));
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
    return i ? new Nn(this, e, t.append(i), Ae.setFrom(r)) : null;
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
    return t ? t.length ? t : Ae.none : e;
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
function ad(n, e, t) {
  let r = t.split("|");
  return (o) => {
    let i = o === null ? "null" : typeof o;
    if (r.indexOf(i) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${i}`);
  };
}
class ld {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? ad(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class no {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    this.name = e, this.rank = t, this.schema = r, this.spec = o, this.attrs = Xs(e, o.attrs), this.excluded = null;
    let i = Us(this.attrs);
    this.instance = i ? new Ae(this, i) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Ae(this, Gs(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), o = 0;
    return e.forEach((i, s) => r[i] = new no(i, o++, t, s)), r;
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
class cd {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let o in e)
      t[o] = e[o];
    t.nodes = Xe.from(e.nodes), t.marks = Xe.from(e.marks || {}), this.nodes = _r.compile(this.spec.nodes, this), this.marks = no.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in this.nodes) {
      if (o in this.marks)
        throw new RangeError(o + " can not be both a node and a mark");
      let i = this.nodes[o], s = i.spec.content || "", a = i.spec.marks;
      if (i.contentMatch = r[s] || (r[s] = on.parse(s, this.nodes)), i.inlineContent = i.contentMatch.inlineContent, i.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!i.isInline || !i.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = i;
      }
      i.markSet = a == "_" ? null : a ? Ci(this, a.split(" ")) : a == "" || !i.inlineContent ? [] : null;
    }
    for (let o in this.marks) {
      let i = this.marks[o], s = i.spec.excludes;
      i.excluded = s == null ? [i] : s == "" ? [] : Ci(this, s.split(" "));
    }
    this.nodeFromJSON = (o) => Nn.fromJSON(this, o), this.markFromJSON = (o) => Ae.fromJSON(this, o), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    return new Vr(r, r.defaultAttrs, e, Ae.setFrom(t));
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
function Ci(n, e) {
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
function ud(n) {
  return n.tag != null;
}
function dd(n) {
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
    t.forEach((o) => {
      if (ud(o))
        this.tags.push(o);
      else if (dd(o)) {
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
    let r = new Ni(this, t, !1);
    return r.addAll(e, Ae.none, t.from, t.to), r.finish();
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
    let r = new Ni(this, t, !0);
    return r.addAll(e, Ae.none, t.from, t.to), q.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let o = r ? this.tags.indexOf(r) + 1 : 0; o < this.tags.length; o++) {
      let i = this.tags[o];
      if (pd(e, i.tag) && (i.namespace === void 0 || e.namespaceURI == i.namespace) && (!i.context || t.matchesContext(i.context))) {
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
        r(s = Ei(s)), s.mark || s.ignore || s.clearMark || (s.mark = o);
      });
    }
    for (let o in e.nodes) {
      let i = e.nodes[o].spec.parseDOM;
      i && i.forEach((s) => {
        r(s = Ei(s)), s.node || s.ignore || s.mark || (s.node = o);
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
const Zs = {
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
}, fd = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Qs = { ol: !0, ul: !0 }, rr = 1, Ao = 2, Zn = 4;
function Mi(n, e, t) {
  return e != null ? (e ? rr : 0) | (e === "full" ? Ao : 0) : n && n.whitespace == "pre" ? rr | Ao : t & ~Zn;
}
class Tr {
  constructor(e, t, r, o, i, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = o, this.options = s, this.content = [], this.activeMarks = Ae.none, this.match = i || (s & Zn ? null : e.contentMatch);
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
    if (!(this.options & rr)) {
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
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !Zs.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Ni {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let o = t.topNode, i, s = Mi(null, t.preserveWhitespace, 0) | (r ? Zn : 0);
    o ? i = new Tr(o.type, o.attrs, Ae.none, !0, t.topMatch || o.type.contentMatch, s) : r ? i = new Tr(null, null, Ae.none, !0, null, s) : i = new Tr(e.schema.topNodeType, null, Ae.none, !0, null, s), this.nodes = [i], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, o = this.top, i = o.options & Ao ? "full" : this.localPreserveWS || (o.options & rr) > 0, { schema: s } = this.parser;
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
    Qs.hasOwnProperty(s) && this.parser.normalizeLists && hd(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : fd.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (Zs.hasOwnProperty(s))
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
      let s = Ae.none;
      for (let a of o.concat(e.marks))
        (i.type ? i.type.allowsMarkType(a.type) : Ti(a.type, e.type)) && (s = a.addToSet(s));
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
    let a = Mi(e, i, s.options);
    s.options & Zn && s.content.length == 0 && (a |= Zn);
    let l = Ae.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : Ti(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new Tr(e, t, l, o, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= rr);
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
function hd(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Qs.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function pd(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function Ei(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Ti(n, e) {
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
const ea = 65535, ta = Math.pow(2, 16);
function md(n, e) {
  return n + e * ta;
}
function Ai(n) {
  return n & ea;
}
function gd(n) {
  return (n - (n & ea)) / ta;
}
const na = 1, ra = 2, $r = 4, oa = 8;
class Ro {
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
    return (this.delInfo & oa) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (na | $r)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (ra | $r)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & $r) > 0;
  }
}
class ht {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && ht.empty)
      return ht.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = Ai(e);
    if (!this.inverted)
      for (let o = 0; o < r; o++)
        t += this.ranges[o * 3 + 2] - this.ranges[o * 3 + 1];
    return this.ranges[r * 3] + t + gd(e);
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
        let f = c ? e == l ? -1 : e == d ? 1 : t : t, h = l + o + (f < 0 ? 0 : u);
        if (r)
          return h;
        let p = e == (t < 0 ? l : d) ? null : md(a / 3, e - l), g = e == l ? ra : e == d ? na : $r;
        return (t < 0 ? e != l : e != d) && (g |= oa), new Ro(h, g, p);
      }
      o += u - c;
    }
    return r ? e + o : new Ro(e + o, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, o = Ai(t), i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    return new ht(this.ranges, !this.inverted);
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
    return e == 0 ? ht.empty : new ht(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
ht.empty = new ht([]);
class qr {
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
    return r ? e : new Ro(e, o, null);
  }
}
const fo = /* @__PURE__ */ Object.create(null);
class rt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return ht.empty;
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
    let r = fo[t.stepType];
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
    if (e in fo)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return fo[e] = t, t.prototype.jsonID = e, t;
  }
}
class je {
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
    return new je(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new je(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, o) {
    try {
      return je.ok(e.replace(t, r, o));
    } catch (i) {
      if (i instanceof tr)
        return je.fail(i.message);
      throw i;
    }
  }
}
function Vo(n, e, t) {
  let r = [];
  for (let o = 0; o < n.childCount; o++) {
    let i = n.child(o);
    i.content.size && (i = i.copy(Vo(i.content, e, i))), i.isInline && (i = e(i, t, o)), r.push(i);
  }
  return L.fromArray(r);
}
class Bt extends rt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), o = r.node(r.sharedDepth(this.to)), i = new q(Vo(t.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), o), t.openStart, t.openEnd);
    return je.fromReplace(e, this.from, this.to, i);
  }
  invert() {
    return new St(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Bt(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Bt && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Bt(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Bt(t.from, t.to, e.markFromJSON(t.mark));
  }
}
rt.jsonID("addMark", Bt);
class St extends rt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new q(Vo(t.content, (o) => o.mark(this.mark.removeFromSet(o.marks)), e), t.openStart, t.openEnd);
    return je.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Bt(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new St(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof St && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new St(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new St(t.from, t.to, e.markFromJSON(t.mark));
  }
}
rt.jsonID("removeMark", St);
class Kt extends rt {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return je.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return je.fromReplace(e, this.pos, this.pos + 1, new q(L.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let o = 0; o < t.marks.length; o++)
          if (!t.marks[o].isInSet(r))
            return new Kt(this.pos, t.marks[o]);
        return new Kt(this.pos, this.mark);
      }
    }
    return new sn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Kt(t.pos, this.mark);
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
    return new Kt(t.pos, e.markFromJSON(t.mark));
  }
}
rt.jsonID("addNodeMark", Kt);
class sn extends rt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return je.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return je.fromReplace(e, this.pos, this.pos + 1, new q(L.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Kt(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new sn(t.pos, this.mark);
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
    return new sn(t.pos, e.markFromJSON(t.mark));
  }
}
rt.jsonID("removeNodeMark", sn);
class Ke extends rt {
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
    return this.structure && Io(e, this.from, this.to) ? je.fail("Structure replace would overwrite content") : je.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new ht([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new Ke(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && Ke.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new Ke(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof Ke) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? q.empty : new q(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Ke(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? q.empty : new q(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new Ke(e.from, this.to, t, this.structure);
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
    return new Ke(t.from, t.to, q.fromJSON(e, t.slice), !!t.structure);
  }
}
Ke.MAP_BIAS = 1;
rt.jsonID("replace", Ke);
class qe extends rt {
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
    if (this.structure && (Io(e, this.from, this.gapFrom) || Io(e, this.gapTo, this.to)))
      return je.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return je.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? je.fromReplace(e, this.from, this.to, r) : je.fail("Content does not fit in gap");
  }
  getMap() {
    return new ht([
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
    return new qe(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), o = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), i = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || o < t.pos || i > r.pos ? null : new qe(t.pos, r.pos, o, i, this.slice, this.insert, this.structure);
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
    return new qe(t.from, t.to, t.gapFrom, t.gapTo, q.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
rt.jsonID("replaceAround", qe);
function Io(n, e, t) {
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
function yd(n, e, t, r) {
  let o = [], i = [], s, a;
  n.doc.nodesBetween(e, t, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let f = Math.max(c, e), h = Math.min(c + l.nodeSize, t), p = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(p) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : o.push(s = new St(f, h, d[g])));
      a && a.to == f ? a.to = h : i.push(a = new Bt(f, h, r));
    }
  }), o.forEach((l) => n.step(l)), i.forEach((l) => n.step(l));
}
function vd(n, e, t, r) {
  let o = [], i = 0;
  n.doc.nodesBetween(e, t, (s, a) => {
    if (!s.isInline)
      return;
    i++;
    let l = null;
    if (r instanceof no) {
      let c = s.marks, u;
      for (; u = r.isInSet(c); )
        (l || (l = [])).push(u), c = u.removeFromSet(c);
    } else r ? r.isInSet(s.marks) && (l = [r]) : l = s.marks;
    if (l && l.length) {
      let c = Math.min(a + s.nodeSize, t);
      for (let u = 0; u < l.length; u++) {
        let d = l[u], f;
        for (let h = 0; h < o.length; h++) {
          let p = o[h];
          p.step == i - 1 && d.eq(o[h].style) && (f = p);
        }
        f ? (f.to = c, f.step = i) : o.push({ style: d, from: Math.max(a, e), to: c, step: i });
      }
    }
  }), o.forEach((s) => n.step(new St(s.from, s.to, s.style)));
}
function _o(n, e, t, r = t.contentMatch, o = !0) {
  let i = n.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < i.childCount; l++) {
    let c = i.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new Ke(a, u, q.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        t.allowsMarkType(c.marks[f].type) || n.step(new St(a, u, c.marks[f]));
      if (o && c.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, p;
        for (; f = h.exec(c.text); )
          p || (p = new q(L.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), s.push(new Ke(a + f.index, a + f.index + f[0].length, p));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(L.empty, !0);
    n.replace(a, a, new q(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    n.step(s[l]);
}
function xd(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Fn(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, o = 0, i = 0; ; --r) {
    let s = n.$from.node(r), a = n.$from.index(r) + o, l = n.$to.indexAfter(r) - i;
    if (r < n.depth && s.canReplace(a, l, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !xd(s, a, l))
      break;
    a && (o = 1), l < s.childCount && (i = 1);
  }
  return null;
}
function bd(n, e, t) {
  let { $from: r, $to: o, depth: i } = e, s = r.before(i + 1), a = o.after(i + 1), l = s, c = a, u = L.empty, d = 0;
  for (let p = i, g = !1; p > t; p--)
    g || r.index(p) > 0 ? (g = !0, u = L.from(r.node(p).copy(u)), d++) : l--;
  let f = L.empty, h = 0;
  for (let p = i, g = !1; p > t; p--)
    g || o.after(p + 1) < o.end(p) ? (g = !0, f = L.from(o.node(p).copy(f)), h++) : c++;
  n.step(new qe(l, c, s, a, new q(u.append(f), d, h), u.size - d, !0));
}
function ia(n, e, t = null, r = n) {
  let o = wd(n, e), i = o && kd(r, e);
  return i ? o.map(Ri).concat({ type: e, attrs: t }).concat(i.map(Ri)) : null;
}
function Ri(n) {
  return { type: n, attrs: null };
}
function wd(n, e) {
  let { parent: t, startIndex: r, endIndex: o } = n, i = t.contentMatchAt(r).findWrapping(e);
  if (!i)
    return null;
  let s = i.length ? i[0] : e;
  return t.canReplaceWith(r, o, s) ? i : null;
}
function kd(n, e) {
  let { parent: t, startIndex: r, endIndex: o } = n, i = t.child(r), s = e.contentMatch.findWrapping(i.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < o; c++)
    l = l.matchType(t.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function Sd(n, e, t) {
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
  n.step(new qe(o, i, o, i, new q(r, 0, 0), t.length, !0));
}
function Cd(n, e, t, r, o) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let i = n.steps.length;
  n.doc.nodesBetween(e, t, (s, a) => {
    let l = typeof o == "function" ? o(s) : o;
    if (s.isTextblock && !s.hasMarkup(r, l) && Md(n.doc, n.mapping.slice(i).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", p = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !p ? c = !1 : !h && p && (c = !0);
      }
      c === !1 && aa(n, s, a, i), _o(n, n.mapping.slice(i).map(a, 1), r, void 0, c === null);
      let u = n.mapping.slice(i), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return n.step(new qe(d, f, d + 1, f - 1, new q(L.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && sa(n, s, a, i), !1;
    }
  });
}
function sa(n, e, t, r) {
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
function aa(n, e, t, r) {
  e.forEach((o, i) => {
    if (o.type == o.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + i);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Md(n, e, t) {
  let r = n.resolve(e), o = r.index();
  return r.parent.canReplaceWith(o, o + 1, t);
}
function Nd(n, e, t, r, o) {
  let i = n.doc.nodeAt(e);
  if (!i)
    throw new RangeError("No node at given position");
  t || (t = i.type);
  let s = t.create(r, null, o || i.marks);
  if (i.isLeaf)
    return n.replaceWith(e, e + i.nodeSize, s);
  if (!t.validContent(i.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new qe(e, e + i.nodeSize, e + 1, e + i.nodeSize - 1, new q(L.from(s), 0, 0), 1, !0));
}
function It(n, e, t = 1, r) {
  let o = n.resolve(e), i = o.depth - t, s = r && r[r.length - 1] || o.parent;
  if (i < 0 || o.parent.type.spec.isolating || !o.parent.canReplace(o.index(), o.parent.childCount) || !s.type.validContent(o.parent.content.cutByIndex(o.index(), o.parent.childCount)))
    return !1;
  for (let c = o.depth - 1, u = t - 2; c > i; c--, u--) {
    let d = o.node(c), f = o.index(c);
    if (d.type.spec.isolating)
      return !1;
    let h = d.content.cutByIndex(f, d.childCount), p = r && r[u + 1];
    p && (h = h.replaceChild(0, p.type.create(p.attrs)));
    let g = r && r[u] || d;
    if (!d.canReplace(f + 1, d.childCount) || !g.type.validContent(h))
      return !1;
  }
  let a = o.indexAfter(i), l = r && r[0];
  return o.node(i).canReplaceWith(a, a, l ? l.type : o.node(i + 1).type);
}
function Ed(n, e, t = 1, r) {
  let o = n.doc.resolve(e), i = L.empty, s = L.empty;
  for (let a = o.depth, l = o.depth - t, c = t - 1; a > l; a--, c--) {
    i = L.from(o.node(a).copy(i));
    let u = r && r[c];
    s = L.from(u ? u.type.create(u.attrs, s) : o.node(a).copy(s));
  }
  n.step(new Ke(e, e, new q(i.append(s), t, t), !0));
}
function ln(n, e) {
  let t = n.resolve(e), r = t.index();
  return la(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Td(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let o = 0; o < e.childCount; o++) {
    let i = e.child(o), s = i.type == r ? n.type.schema.nodes.text : i.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(i.marks))
      return !1;
  }
  return t.validEnd;
}
function la(n, e) {
  return !!(n && e && !n.isLeaf && Td(n, e));
}
function ro(n, e, t = -1) {
  let r = n.resolve(e);
  for (let o = r.depth; ; o--) {
    let i, s, a = r.index(o);
    if (o == r.depth ? (i = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (i = r.node(o + 1), a++, s = r.node(o).maybeChild(a)) : (i = r.node(o).maybeChild(a - 1), s = r.node(o + 1)), i && !i.isTextblock && la(i, s) && r.node(o).canReplace(a, a + 1))
      return e;
    if (o == 0)
      break;
    e = t < 0 ? r.before(o) : r.after(o);
  }
}
function Ad(n, e, t) {
  let r = null, { linebreakReplacement: o } = n.doc.type.schema, i = n.doc.resolve(e - t), s = i.node().type;
  if (o && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(o);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = n.steps.length;
  if (r === !1) {
    let u = n.doc.resolve(e + t);
    aa(n, u.node(), u.before(), a);
  }
  s.inlineContent && _o(n, e + t - 1, s, i.node().contentMatchAt(i.index()), r == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new Ke(c, l.map(e + t, -1), q.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    sa(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function Rd(n, e, t) {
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
function oo(n, e, t = e, r = q.empty) {
  if (e == t && !r.size)
    return null;
  let o = n.resolve(e), i = n.resolve(t);
  return ca(o, i, r) ? new Ke(e, t, r) : new Id(o, i, r).fit();
}
function ca(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Id {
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
    let l = new q(i, s, a);
    return e > -1 ? new qe(r.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || r.pos != this.$to.pos ? new Ke(r.pos, o.pos, l) : null;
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
        r ? (i = ho(this.unplaced.content, r - 1).firstChild, o = i.content) : o = this.unplaced.content;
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
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = ho(e, t);
    return !o.childCount || o.firstChild.isLeaf ? !1 : (this.unplaced = new q(e, t + 1, Math.max(r, o.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = ho(e, t);
    if (o.childCount <= 1 && t > 0) {
      let i = e.size - t <= t + o.size;
      this.unplaced = new q(Jn(e, t - 1, 1), t - 1, i ? t - 1 : r);
    } else
      this.unplaced = new q(Jn(e, t, 1), t, r);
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
    let s = this.unplaced, a = r ? r.content : s.content, l = s.openStart - e, c = 0, u = [], { match: d, type: f } = this.frontier[t];
    if (o) {
      for (let g = 0; g < o.childCount; g++)
        u.push(o.child(g));
      d = d.matchFragment(o);
    }
    let h = a.size + e - (s.content.size - s.openEnd);
    for (; c < a.childCount; ) {
      let g = a.child(c), x = d.matchType(g.type);
      if (!x)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (d = x, u.push(ua(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let p = c == a.childCount;
    p || (h = -1), this.placed = Un(this.placed, t, L.from(u)), this.frontier[t].match = d, p && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, x = a; g < h; g++) {
      let v = x.lastChild;
      this.frontier.push({ type: v.type, match: v.contentMatchAt(v.childCount) }), x = v.content;
    }
    this.unplaced = p ? e == 0 ? q.empty : new q(Jn(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new q(Jn(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !po(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, o = this.$to.after(r);
    for (; r > 1 && o == this.$to.end(--r); )
      ++o;
    return o;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: o } = this.frontier[t], i = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = po(e, t, o, r, i);
      if (s) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = po(e, a, c, l, !0);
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
    t.fit.childCount && (this.placed = Un(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let o = e.node(r), i = o.type.contentMatch.fillBefore(o.content, !0, e.index(r));
      this.openFrontierNode(o.type, o.attrs, i);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let o = this.frontier[this.depth];
    o.match = o.match.matchType(e), this.placed = Un(this.placed, this.depth, L.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(L.empty, !0);
    t.childCount && (this.placed = Un(this.placed, this.frontier.length, t));
  }
}
function Jn(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(Jn(n.firstChild.content, e - 1, t)));
}
function Un(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Un(n.lastChild.content, e - 1, t)));
}
function ho(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function ua(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, ua(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(L.empty, !0)))), n.copy(r);
}
function po(n, e, t, r, o) {
  let i = n.node(e), s = o ? n.indexAfter(e) : n.index(e);
  if (s == i.childCount && !t.compatibleContent(i.type))
    return null;
  let a = r.fillBefore(i.content, !0, s);
  return a && !zd(t, i.content, s) ? a : null;
}
function zd(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Od(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Dd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let o = n.doc.resolve(e), i = n.doc.resolve(t);
  if (ca(o, i, r))
    return n.step(new Ke(e, t, r));
  let s = fa(o, i);
  s[s.length - 1] == 0 && s.pop();
  let a = -(o.depth + 1);
  s.unshift(a);
  for (let f = o.depth, h = o.pos - 1; f > 0; f--, h--) {
    let p = o.node(f).type.spec;
    if (p.defining || p.definingAsContext || p.isolating)
      break;
    s.indexOf(f) > -1 ? a = f : o.before(f) == h && s.splice(1, 0, -f);
  }
  let l = s.indexOf(a), c = [], u = r.openStart;
  for (let f = r.content, h = 0; ; h++) {
    let p = f.firstChild;
    if (c.push(p), h == r.openStart)
      break;
    f = p.content;
  }
  for (let f = u - 1; f >= 0; f--) {
    let h = c[f], p = Od(h.type);
    if (p && !h.sameMarkup(o.node(Math.abs(a) - 1)))
      u = f;
    else if (p || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + u + 1) % (r.openStart + 1), p = c[h];
    if (p)
      for (let g = 0; g < s.length; g++) {
        let x = s[(g + l) % s.length], v = !0;
        x < 0 && (v = !1, x = -x);
        let y = o.node(x - 1), b = o.index(x - 1);
        if (y.canReplaceWith(b, b, p.type, p.marks))
          return n.replace(o.before(x), v ? i.after(x) : t, new q(da(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = o.before(h), t = i.after(h));
  }
}
function da(n, e, t, r, o) {
  if (e < t) {
    let i = n.firstChild;
    n = n.replaceChild(0, i.copy(da(i.content, e + 1, t, r, i)));
  }
  if (e > r) {
    let i = o.contentMatchAt(0), s = i.fillBefore(n).append(n);
    n = s.append(i.matchFragment(s).fillBefore(L.empty, !0));
  }
  return n;
}
function $d(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let o = Rd(n.doc, e, r.type);
    o != null && (e = t = o);
  }
  n.replaceRange(e, t, new q(L.from(r), 0, 0));
}
function Fd(n, e, t) {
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
  let i = fa(r, o);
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
function fa(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let o = r; o >= 0; o--) {
    let i = n.start(o);
    if (i < n.pos - (n.depth - o) || e.end(o) > e.pos + (e.depth - o) || n.node(o).type.spec.isolating || e.node(o).type.spec.isolating)
      break;
    (i == e.start(o) || o == n.depth && o == e.depth && n.parent.inlineContent && e.parent.inlineContent && o && e.start(o - 1) == i - 1) && t.push(o);
  }
  return t;
}
class Tn extends rt {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return je.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in t.attrs)
      r[i] = t.attrs[i];
    r[this.attr] = this.value;
    let o = t.type.create(r, null, t.marks);
    return je.fromReplace(e, this.pos, this.pos + 1, new q(L.from(o), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return ht.empty;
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
rt.jsonID("attr", Tn);
class or extends rt {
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
    return je.ok(r);
  }
  getMap() {
    return ht.empty;
  }
  invert(e) {
    return new or(this.attr, e.attrs[this.attr]);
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
    return new or(t.attr, t.value);
  }
}
rt.jsonID("docAttr", or);
let Rn = class extends Error {
};
Rn = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
Rn.prototype = Object.create(Error.prototype);
Rn.prototype.constructor = Rn;
Rn.prototype.name = "TransformError";
class Pd {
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
  replace(e, t = e, r = q.empty) {
    let o = oo(this.doc, e, t, r);
    return o && this.step(o), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new q(L.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, q.empty);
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
    return Dd(this, e, t, r), this;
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
    return $d(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Fd(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return bd(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return Ad(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Sd(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, o = null) {
    return Cd(this, e, t, r, o), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, o) {
    return Nd(this, e, t, r, o), this;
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
    return this.step(new or(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Kt(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof Ae)
      t.isInSet(r.marks) && this.step(new sn(e, t));
    else {
      let o = r.marks, i, s = [];
      for (; i = t.isInSet(o); )
        s.push(new sn(e, i)), o = i.removeFromSet(o);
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
    return Ed(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return yd(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return vd(this, e, t, r), this;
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
const mo = /* @__PURE__ */ Object.create(null);
class Pe {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Ld(e.min(t), e.max(t))];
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
  replace(e, t = q.empty) {
    let r = t.content.lastChild, o = null;
    for (let a = 0; a < t.openEnd; a++)
      o = r, r = r.lastChild;
    let i = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(i);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? q.empty : t), a == 0 && Oi(e, i, (r ? r.isInline : o && o.isTextblock) ? -1 : 1);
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
      i ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, t), Oi(e, r, t.isInline ? -1 : 1));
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
    let o = e.parent.inlineContent ? new ut(e) : xn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (o)
      return o;
    for (let i = e.depth - 1; i >= 0; i--) {
      let s = t < 0 ? xn(e.node(0), e.node(i), e.before(i + 1), e.index(i), t, r) : xn(e.node(0), e.node(i), e.after(i + 1), e.index(i) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new Ct(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return xn(e, e, 0, 0, 1) || new Ct(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return xn(e, e, e.content.size, e.childCount, -1) || new Ct(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = mo[t.type];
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
    if (e in mo)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return mo[e] = t, t.prototype.jsonID = e, t;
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
    return ut.between(this.$anchor, this.$head).getBookmark();
  }
}
Pe.prototype.visible = !0;
class Ld {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Ii = !1;
function zi(n) {
  !Ii && !n.parent.inlineContent && (Ii = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class ut extends Pe {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    zi(e), zi(t), super(e, t);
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
      return Pe.near(r);
    let o = e.resolve(t.map(this.anchor));
    return new ut(o.parent.inlineContent ? o : r, r);
  }
  replace(e, t = q.empty) {
    if (super.replace(e, t), t == q.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof ut && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new io(this.anchor, this.head);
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
    return new ut(e.resolve(t.anchor), e.resolve(t.head));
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
      let i = Pe.findFrom(t, r, !0) || Pe.findFrom(t, -r, !0);
      if (i)
        t = i.$head;
      else
        return Pe.near(t, r);
    }
    return e.parent.inlineContent || (o == 0 ? e = t : (e = (Pe.findFrom(e, -r, !0) || Pe.findFrom(e, r, !0)).$anchor, e.pos < t.pos != o < 0 && (e = t))), new ut(e, t);
  }
}
Pe.jsonID("text", ut);
class io {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new io(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return ut.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class Re extends Pe {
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
    return r ? Pe.near(i) : new Re(i);
  }
  content() {
    return new q(L.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof Re && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new qo(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new Re(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new Re(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
Re.prototype.visible = !1;
Pe.jsonID("node", Re);
class qo {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new io(r, r) : new qo(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && Re.isSelectable(r) ? new Re(t) : Pe.near(t);
  }
}
class Ct extends Pe {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = q.empty) {
    if (t == q.empty) {
      e.delete(0, e.doc.content.size);
      let r = Pe.atStart(e.doc);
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
    return new Ct(e);
  }
  map(e) {
    return new Ct(e);
  }
  eq(e) {
    return e instanceof Ct;
  }
  getBookmark() {
    return Bd;
  }
}
Pe.jsonID("all", Ct);
const Bd = {
  map() {
    return this;
  },
  resolve(n) {
    return new Ct(n);
  }
};
function xn(n, e, t, r, o, i = !1) {
  if (e.inlineContent)
    return ut.create(n, t);
  for (let s = r - (o > 0 ? 0 : 1); o > 0 ? s < e.childCount : s >= 0; s += o) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!i && Re.isSelectable(a))
        return Re.create(n, t - (o < 0 ? a.nodeSize : 0));
    } else {
      let l = xn(n, a, t + o, o < 0 ? a.childCount : 0, o, i);
      if (l)
        return l;
    }
    t += a.nodeSize * o;
  }
  return null;
}
function Oi(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let o = n.steps[r];
  if (!(o instanceof Ke || o instanceof qe))
    return;
  let i = n.mapping.maps[r], s;
  i.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), n.setSelection(Pe.near(n.doc.resolve(s), t));
}
function Di(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Ar {
  constructor(e, t, r) {
    this.name = e, this.init = Di(t.init, r), this.apply = Di(t.apply, r);
  }
}
new Ar("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Ar("selection", {
  init(n, e) {
    return n.selection || Pe.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Ar("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Ar("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const ha = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function pa(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const ma = (n, e, t) => {
  let r = pa(n, t);
  if (!r)
    return !1;
  let o = Yo(r);
  if (!o) {
    let s = r.blockRange(), a = s && Fn(s);
    return a == null ? !1 : (e && e(n.tr.lift(s, a).scrollIntoView()), !0);
  }
  let i = o.nodeBefore;
  if (Ca(n, o, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (In(i, "end") || Re.isSelectable(i)))
    for (let s = r.depth; ; s--) {
      let a = oo(n.doc, r.before(s), r.after(s), q.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(In(i, "end") ? Pe.findFrom(l.doc.resolve(l.mapping.map(o.pos, -1)), -1) : Re.create(l.doc, o.pos - i.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos - i.nodeSize, o.pos).scrollIntoView()), !0) : !1;
}, Kd = (n, e, t) => {
  let r = pa(n, t);
  if (!r)
    return !1;
  let o = Yo(r);
  return o ? ga(n, o, e) : !1;
}, jd = (n, e, t) => {
  let r = va(n, t);
  if (!r)
    return !1;
  let o = Jo(r);
  return o ? ga(n, o, e) : !1;
};
function ga(n, e, t) {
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
  let c = oo(n.doc, i, l, q.empty);
  if (!c || c.from != i || c instanceof Ke && c.slice.size >= l - i)
    return !1;
  if (t) {
    let u = n.tr.step(c);
    u.setSelection(ut.create(u.doc, i)), t(u.scrollIntoView());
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
const ya = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    i = Yo(r);
  }
  let s = i && i.nodeBefore;
  return !s || !Re.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(Re.create(n.doc, i.pos - s.nodeSize)).scrollIntoView()), !0);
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
function va(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const xa = (n, e, t) => {
  let r = va(n, t);
  if (!r)
    return !1;
  let o = Jo(r);
  if (!o)
    return !1;
  let i = o.nodeAfter;
  if (Ca(n, o, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (In(i, "start") || Re.isSelectable(i))) {
    let s = oo(n.doc, r.before(), r.after(), q.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = n.tr.step(s);
        a.setSelection(In(i, "start") ? Pe.findFrom(a.doc.resolve(a.mapping.map(o.pos)), 1) : Re.create(a.doc, a.mapping.map(o.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos, o.pos + i.nodeSize).scrollIntoView()), !0) : !1;
}, ba = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    i = Jo(r);
  }
  let s = i && i.nodeAfter;
  return !s || !Re.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(Re.create(n.doc, i.pos)).scrollIntoView()), !0);
};
function Jo(n) {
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
const Wd = (n, e) => {
  let t = n.selection, r = t instanceof Re, o;
  if (r) {
    if (t.node.isTextblock || !ln(n.doc, t.from))
      return !1;
    o = t.from;
  } else if (o = ro(n.doc, t.from, -1), o == null)
    return !1;
  if (e) {
    let i = n.tr.join(o);
    r && i.setSelection(Re.create(i.doc, o - n.doc.resolve(o).nodeBefore.nodeSize)), e(i.scrollIntoView());
  }
  return !0;
}, Hd = (n, e) => {
  let t = n.selection, r;
  if (t instanceof Re) {
    if (t.node.isTextblock || !ln(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = ro(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, Vd = (n, e) => {
  let { $from: t, $to: r } = n.selection, o = t.blockRange(r), i = o && Fn(o);
  return i == null ? !1 : (e && e(n.tr.lift(o, i).scrollIntoView()), !0);
}, wa = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Uo(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const _d = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let o = t.node(-1), i = t.indexAfter(-1), s = Uo(o.contentMatchAt(i));
  if (!s || !o.canReplaceWith(i, i, s))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Pe.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, ka = (n, e) => {
  let t = n.selection, { $from: r, $to: o } = t;
  if (t instanceof Ct || r.parent.inlineContent || o.parent.inlineContent)
    return !1;
  let i = Uo(o.parent.contentMatchAt(o.indexAfter()));
  if (!i || !i.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && o.index() < o.parent.childCount ? r : o).pos, a = n.tr.insert(s, i.createAndFill());
    a.setSelection(ut.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, Sa = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let i = t.before();
    if (It(n.doc, i))
      return e && e(n.tr.split(i).scrollIntoView()), !0;
  }
  let r = t.blockRange(), o = r && Fn(r);
  return o == null ? !1 : (e && e(n.tr.lift(r, o).scrollIntoView()), !0);
};
function qd(n) {
  return (e, t) => {
    if (e.selection instanceof Re && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !It(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof ut || e.selection instanceof Ct) && r.deleteSelection();
    let { $from: o } = r.selection, i = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let h = o.depth; ; h--)
      if (o.node(h).isBlock) {
        c = o.end(h) == o.pos + (o.depth - h), u = o.start(h) == o.pos - (o.depth - h), l = Uo(o.node(h - 1).contentMatchAt(o.indexAfter(h - 1))), s.unshift(c && l ? { type: l } : null), a = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = o.pos, f = It(r.doc, d, s.length, s);
    if (f || (s[0] = l ? { type: l } : null, f = It(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !c && u && o.node(a).type != l) {
      let h = r.mapping.slice(i), p = h.map(o.before(a)), g = r.doc.resolve(p);
      l && o.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(h.map(o.before(a)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Yd = qd(), Jd = (n, e) => {
  let { $from: t, to: r } = n.selection, o, i = t.sharedDepth(r);
  return i == 0 ? !1 : (o = t.before(i), e && e(n.tr.setSelection(Re.create(n.doc, o))), !0);
};
function Ud(n, e, t) {
  let r = e.nodeBefore, o = e.nodeAfter, i = e.index();
  return !r || !o || !r.type.compatibleContent(o.type) ? !1 : !r.content.size && e.parent.canReplace(i - 1, i) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(i, i + 1) || !(o.isTextblock || ln(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Ca(n, e, t, r) {
  let o = e.nodeBefore, i = e.nodeAfter, s, a, l = o.type.spec.isolating || i.type.spec.isolating;
  if (!l && Ud(n, e, t))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = o.contentMatchAt(o.childCount)).findWrapping(i.type)) && a.matchType(s[0] || i.type).validEnd) {
    if (t) {
      let h = e.pos + i.nodeSize, p = L.empty;
      for (let v = s.length - 1; v >= 0; v--)
        p = L.from(s[v].create(null, p));
      p = L.from(o.copy(p));
      let g = n.tr.step(new qe(e.pos - 1, h, e.pos, h, new q(p, 1, 0), s.length, !0)), x = g.doc.resolve(h + 2 * s.length);
      x.nodeAfter && x.nodeAfter.type == o.type && ln(g.doc, x.pos) && g.join(x.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let u = i.type.spec.isolating || r > 0 && l ? null : Pe.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && Fn(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (c && In(i, "start", !0) && In(o, "end")) {
    let h = o, p = [];
    for (; p.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = i, x = 1;
    for (; !g.isTextblock; g = g.firstChild)
      x++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (t) {
        let v = L.empty;
        for (let b = p.length - 1; b >= 0; b--)
          v = L.from(p[b].copy(v));
        let y = n.tr.step(new qe(e.pos - p.length, e.pos + i.nodeSize, e.pos + x, e.pos + i.nodeSize - x, new q(v, p.length, 0), 0, !0));
        t(y.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Ma(n) {
  return function(e, t) {
    let r = e.selection, o = n < 0 ? r.$from : r.$to, i = o.depth;
    for (; o.node(i).isInline; ) {
      if (!i)
        return !1;
      i--;
    }
    return o.node(i).isTextblock ? (t && t(e.tr.setSelection(ut.create(e.doc, n < 0 ? o.start(i) : o.end(i)))), !0) : !1;
  };
}
const Gd = Ma(-1), Xd = Ma(1);
function Zd(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i), a = s && ia(s, n, e);
    return a ? (r && r(t.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function $i(n, e = null) {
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
function Go(...n) {
  return function(e, t, r) {
    for (let o = 0; o < n.length; o++)
      if (n[o](e, t, r))
        return !0;
    return !1;
  };
}
Go(ha, ma, ya);
Go(ha, xa, ba);
Go(wa, ka, Sa, Yd);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Qd(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i);
    if (!s)
      return !1;
    let a = r ? t.tr : null;
    return ef(a, s, n, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function ef(n, e, t, r = null) {
  let o = !1, i = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    i = new Hr(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Hr(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), o = !0;
  }
  let a = ia(i, t, r, e);
  return a ? (n && tf(n, e, a, o, t), !0) : !1;
}
function tf(n, e, t, r, o) {
  let i = L.empty;
  for (let u = t.length - 1; u >= 0; u--)
    i = L.from(t[u].type.create(t[u].attrs, i));
  n.step(new qe(e.start - (r ? 2 : 0), e.end, e.start, e.end, new q(i, 0, 0), t.length, !0));
  let s = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == o && (s = u + 1);
  let a = t.length - s, l = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && It(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return n;
}
function nf(n) {
  return function(e, t) {
    let { $from: r, $to: o } = e.selection, i = r.blockRange(o, (s) => s.childCount > 0 && s.firstChild.type == n);
    return i ? t ? r.node(i.depth - 1).type == n ? rf(e, t, n, i) : of(e, t, i) : !0 : !1;
  };
}
function rf(n, e, t, r) {
  let o = n.tr, i = r.end, s = r.$to.end(r.depth);
  i < s && (o.step(new qe(i - 1, s, i, s, new q(L.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Hr(o.doc.resolve(r.$from.pos), o.doc.resolve(s), r.depth));
  const a = Fn(r);
  if (a == null)
    return !1;
  o.lift(r, a);
  let l = o.doc.resolve(o.mapping.map(i, -1) - 1);
  return ln(o.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && o.join(l.pos), e(o.scrollIntoView()), !0;
}
function of(n, e, t) {
  let r = n.tr, o = t.parent;
  for (let h = t.end, p = t.endIndex - 1, g = t.startIndex; p > g; p--)
    h -= o.child(p).nodeSize, r.delete(h - 1, h + 1);
  let i = r.doc.resolve(t.start), s = i.nodeAfter;
  if (r.mapping.map(t.end) != t.start + i.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == o.childCount, c = i.node(-1), u = i.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? L.empty : L.from(o))))
    return !1;
  let d = i.pos, f = d + s.nodeSize;
  return r.step(new qe(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new q((a ? L.empty : L.from(o.copy(L.empty))).append(l ? L.empty : L.from(o.copy(L.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function sf(n) {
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
      let c = l.lastChild && l.lastChild.type == a.type, u = L.from(c ? n.create() : null), d = new q(L.from(n.create(null, L.from(a.type.create(null, u)))), c ? 3 : 1, 0), f = i.start, h = i.end;
      t(e.tr.step(new qe(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Na(n) {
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
var af = class Ea {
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
    const { rawCommands: r, editor: o, state: i } = this, { view: s } = o, a = [], l = !!e, c = e || i.tr, u = () => (!l && t && !c.getMeta("preventDispatch") && !this.hasCustomState && s.dispatch(c), a.every((f) => f === !0)), d = {
      ...Object.fromEntries(Object.entries(r).map(([f, h]) => [f, (...g) => {
        const x = this.buildProps(c, t), v = h(...g)(x);
        return a.push(v), d;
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
    const e = Ea.createFakeChain();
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
      state: Na({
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
const lf = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), cf = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), uf = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: o } = r;
  return t && o.forEach(({ $from: i, $to: s }) => {
    n.doc.nodesBetween(i.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(l)), f = c.resolve(u.map(l + a.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const p = Fn(h);
      if (a.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (p || p === 0) && e.lift(h, p);
    });
  }), !0;
}, df = (n) => (e) => n(e), ff = () => ({ state: n, dispatch: e }) => ka(n, e), hf = (n, e) => ({ editor: t, tr: r }) => {
  const { state: o } = t, i = o.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, i.content), r.setSelection(new Ze(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, pf = () => ({ tr: n, dispatch: e }) => {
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
function nt(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const mf = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const o = nt(n, t.schema), i = e.selection.$anchor;
  for (let s = i.depth; s > 0; s -= 1) if (i.node(s).type === o) {
    if (r) {
      const a = i.before(s), l = i.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, gf = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: o } = n;
  return t && e.delete(r, o), !0;
}, yf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Fi = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return yf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, vf = (n, e, t) => ({
  from: Fi(n, t, "left"),
  to: Fi(e, t, "right")
}), xf = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, o = t.steps.length;
    r.forEach((i) => {
      const s = t.mapping.slice(o), a = t.doc.resolve(s.map(i.$from.pos)), l = t.doc.resolve(s.map(i.$to.pos)), { from: c, to: u } = vf(a, l, n.schema);
      t.deleteRange(c, u);
    }), t.selection.empty || t.setSelection(Ze.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, bf = () => ({ commands: n }) => n.keyboardShortcut("Enter"), wf = () => ({ state: n, dispatch: e }) => _d(n, e);
function kf(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Yr(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((o) => t.strict ? e[o] === n[o] : kf(e[o]) ? e[o].test(n[o]) : e[o] === n[o]) : !0;
}
function Ta(n, e, t = {}) {
  return n.find((r) => r.type === e && Yr(Object.fromEntries(Object.keys(t).map((o) => [o, r.attrs[o]])), t));
}
function Pi(n, e, t = {}) {
  return !!Ta(n, e, t);
}
function Aa(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!Ta([...r.node.marks], e, t)) return;
  let o = r.index, i = n.start() + r.offset, s = o + 1, a = i + r.node.nodeSize;
  for (; o > 0 && Pi([...n.parent.child(o - 1).marks], e, t); )
    o -= 1, i -= n.parent.child(o).nodeSize;
  for (; s < n.parent.childCount && Pi([...n.parent.child(s).marks], e, t); )
    a += n.parent.child(s).nodeSize, s += 1;
  return {
    from: i,
    to: a
  };
}
function Wt(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Sf = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const i = Wt(n, r.schema), { doc: s, selection: a } = t, { $from: l, from: c, to: u } = a;
  if (o) {
    const d = Aa(l, i, e);
    if (d && d.from <= c && d.to >= u) {
      const f = Ze.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Cf = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Ra(n) {
  return n instanceof Ze;
}
function Gt(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Mf(n, e = null) {
  if (!e) return null;
  const t = Sn.atStart(n), r = Sn.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const o = t.from, i = r.to;
  return e === "all" ? Ze.create(n, Gt(0, o, i), Gt(n.content.size, o, i)) : Ze.create(n, Gt(e, o, i), Gt(e, o, i));
}
function Li() {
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
function Nf() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Ef = (n = null, e = {}) => ({ editor: t, view: r, tr: o, dispatch: i }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Jr() || Li()) && r.dom.focus(), Nf() && !Jr() && !Li() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (i && n === null && !Ra(t.state.selection))
    return s(), !0;
  const a = Mf(o.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return i && (l || o.setSelection(a), l && o.storedMarks && o.setStoredMarks(o.storedMarks), s()), !0;
}, Tf = (n, e) => (t) => n.every((r, o) => e(r, {
  ...t,
  index: o
})), Af = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), Ia = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && Ia(r);
  }
  return n;
};
function Rr(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Ia(t);
}
function za(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function zn(n, e, t) {
  if (za(n)) return n;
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
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", i), zn("", e, t);
  }
  if (o) {
    if (t.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new cd({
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
      if (t.slice ? En.fromSchema(l).parseSlice(Rr(n), t.parseOptions) : En.fromSchema(l).parse(Rr(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const i = En.fromSchema(e);
    return t.slice ? i.parseSlice(Rr(n), t.parseOptions).content : i.parse(Rr(n), t.parseOptions);
  }
  return zn("", e, t);
}
function Oa(n) {
  return !("type" in n);
}
function Da(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const o = n.steps[r];
  if (!(o instanceof Ke || o instanceof qe)) return;
  const i = n.mapping.maps[r];
  let s = 0;
  i.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), n.setSelection(Sn.near(n.doc.resolve(s), t));
}
const Rf = (n, e, t) => ({ tr: r, dispatch: o, editor: i }) => {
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
      zn(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (x) {
      l(x);
    }
    try {
      var s;
      a = zn(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : i.options.enableContentCheck
      });
    } catch (x) {
      return l(x), !1;
    }
    let { from: u, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, f = !0, h = !0;
    const p = Oa(a) ? a.content : [a];
    if (p.forEach((x) => {
      x.check(), f = f ? x.isText && x.marks.length === 0 : !1, h = h ? x.isBlock : !1;
    }), u === d && h) {
      const { parent: x } = r.doc.resolve(u);
      x.isTextblock && !x.type.spec.code && !x.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((x) => x.text || "").join("") : za(e) ? g = p.map((x) => {
        var v;
        return (v = x.text) !== null && v !== void 0 ? v : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = L.from(p);
      const x = r.doc.resolve(u), v = x.node(), y = x.parentOffset === 0, b = v.isText || v.isTextblock, k = v.content.size > 0;
      y && b && k && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, p);
    }
    t.updateSelection && Da(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function $a(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const If = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: o, attrs: i, content: s, updateSelection: a = !0 } = n;
  let l;
  typeof o == "number" ? l = e.doc.resolve(o) : o ? l = o : l = e.selection.$from;
  const c = $a(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = i ? Object.fromEntries(Object.entries(i).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = zn(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (t && (e.insert(l.pos, f), a && Da(e, e.steps.length - 1, -1)), !0) : !1;
}, zf = () => ({ state: n, dispatch: e }) => Wd(n, e), Of = () => ({ state: n, dispatch: e }) => Hd(n, e), Df = () => ({ state: n, dispatch: e }) => ma(n, e), $f = () => ({ state: n, dispatch: e }) => xa(n, e), Ff = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = ro(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Pf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = ro(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Lf = () => ({ state: n, dispatch: e }) => Kd(n, e), Bf = () => ({ state: n, dispatch: e }) => jd(n, e);
function Fa() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Kf(n) {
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
      Jr() || Fa() ? s = !0 : o = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (t = `Alt-${t}`), o && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), i && (t = `Shift-${t}`), t;
}
const jf = (n) => ({ editor: e, view: t, tr: r, dispatch: o }) => {
  const i = Kf(n).split(/-(?!$)/), s = i.find((c) => ![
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
function Xo(n, e, t = {}) {
  const { from: r, to: o, empty: i } = n.selection, s = e ? nt(e, n.schema) : null, a = [];
  n.doc.nodesBetween(r, o, (u, d) => {
    if (u.isText) return;
    const f = Math.max(r, d), h = Math.min(o, d + u.nodeSize);
    a.push({
      node: u,
      from: f,
      to: h
    });
  });
  const l = o - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => Yr(u.node.attrs, t, { strict: !1 }));
  return i ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const Wf = (n, e = {}) => ({ state: t, dispatch: r }) => Xo(t, nt(n, t.schema), e) ? Vd(t, r) : !1, Hf = () => ({ state: n, dispatch: e }) => Sa(n, e), Vf = (n) => ({ state: e, dispatch: t }) => {
  const r = nt(n, e.schema);
  return nf(r)(e, t);
}, _f = () => ({ state: n, dispatch: e }) => wa(n, e);
function Pa(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Bi(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, o) => (t.includes(o) || (r[o] = n[o]), r), {});
}
const qf = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = Pa(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = nt(n, r.schema)), a === "mark" && (s = Wt(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      i && i === u.type && (l = !0, o && t.setNodeMarkup(d, void 0, Bi(u.attrs, e))), s && u.marks.length && u.marks.forEach((f) => {
        s === f.type && (l = !0, o && t.addMark(d, d + u.nodeSize, s.create(Bi(f.attrs, e))));
      });
    });
  }), l;
}, Yf = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Jf = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new ql(n.doc);
    n.setSelection(t);
  }
  return !0;
}, Uf = () => ({ state: n, dispatch: e }) => ya(n, e), Gf = () => ({ state: n, dispatch: e }) => ba(n, e), Xf = () => ({ state: n, dispatch: e }) => Jd(n, e), Zf = () => ({ state: n, dispatch: e }) => Xd(n, e), Qf = () => ({ state: n, dispatch: e }) => Gd(n, e);
function eh(n, e, t = {}, r = {}) {
  return zn(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const th = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: o, tr: i, dispatch: s, commands: a }) => {
  const { doc: l } = i;
  if (r.preserveWhitespace !== "full") {
    const c = eh(n, o.schema, r, { errorOnInvalidContent: e ?? o.options.enableContentCheck });
    if (s) {
      const u = Oa(c) ? c.content : [c];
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
function nh(n, e) {
  const t = Wt(e, n.schema), { from: r, to: o, empty: i } = n.selection, s = [];
  i ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, o, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function rh(n, e) {
  const t = new Pd(n);
  return e.forEach((r) => {
    r.steps.forEach((o) => {
      t.step(o);
    });
  }), t;
}
function oh(n, e) {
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
function Zo(n) {
  return (e) => oh(e.$from, n);
}
function ir(n, e, t) {
  return n.config[e] === void 0 && n.parent ? ir(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? ir(n.parent, e, t) : null
  }) : n.config[e];
}
function ih(n) {
  return typeof n == "function";
}
function zo(n, e = void 0, ...t) {
  return ih(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function La(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function sh(n, e, t) {
  const { from: r, to: o } = e, { blockSeparator: i = `

`, textSerializers: s = {} } = t || {};
  let a = "";
  return n.nodesBetween(r, o, (l, c, u, d) => {
    l.isBlock && c > r && (a += i);
    const f = s == null ? void 0 : s[l.type.name];
    if (f)
      return u && (a += f({
        node: l,
        pos: c,
        parent: u,
        index: d,
        range: e
      })), !1;
    if (l.isText) {
      var h;
      a += l == null || (h = l.text) === null || h === void 0 ? void 0 : h.slice(Math.max(r, c) - c, o - c);
    }
  }), a;
}
function ah(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function lh(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const o = e(r);
    return Object.prototype.hasOwnProperty.call(t, o) ? !1 : t[o] = !0;
  });
}
function ch(n) {
  const e = lh(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((o, i) => i !== r).some((o) => t.oldRange.from >= o.oldRange.from && t.oldRange.to <= o.oldRange.to && t.newRange.from >= o.newRange.from && t.newRange.to <= o.newRange.to));
}
function uh(n) {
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
      const c = e.slice(i).map(a, -1), u = e.slice(i).map(l), d = e.invert().map(c, -1), f = e.invert().map(u);
      r.push({
        oldRange: {
          from: d,
          to: f
        },
        newRange: {
          from: c,
          to: u
        }
      });
    });
  }), ch(r);
}
function Fr(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const o = n.find((i) => i.type === e && i.name === r);
    return o ? o.attribute.keepOnSplit : !1;
  }));
}
function dh(n, e, t = {}) {
  const { empty: r, ranges: o } = n.selection, i = e ? Wt(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => i ? i.name === u.type.name : !0).find((u) => Yr(u.attrs, t, { strict: !1 }));
  let s = 0;
  const a = [];
  if (o.forEach(({ $from: u, $to: d }) => {
    const f = u.pos, h = d.pos;
    n.doc.nodesBetween(f, h, (p, g) => {
      if (i && p.inlineContent && !p.type.allowsMarkType(i)) return !1;
      if (!p.isText && !p.marks.length) return;
      const x = Math.max(f, g), v = Math.min(h, g + p.nodeSize), y = v - x;
      s += y, a.push(...p.marks.map((b) => ({
        mark: b,
        from: x,
        to: v
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => i ? i.name === u.mark.type.name : !0).filter((u) => Yr(u.mark.attrs, t, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => i ? u.mark.type !== i && u.mark.type.excludes(i) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function go(n, e) {
  const { nodeExtensions: t } = La(e), r = t.find((i) => i.name === n);
  if (!r) return !1;
  const o = zo(ir(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof o != "string" ? !1 : o.split(" ").includes("list");
}
function Ba(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      o !== !1 && (Ba(i, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (o = !1));
    }), o;
  }
  return !1;
}
function fh(n, e, t) {
  const { selection: r } = e;
  let o = null;
  if (Ra(r) && (o = r.$cursor), o) {
    var i;
    const a = (i = n.storedMarks) !== null && i !== void 0 ? i : o.marks();
    return o.parent.type.allowsMarkType(t) && (!!t.isInSet(a) || !a.some((l) => l.type.excludes(t)));
  }
  const { ranges: s } = r;
  return s.some(({ $from: a, $to: l }) => {
    let c = a.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(a.pos, l.pos, (u, d, f) => {
      if (c) return !1;
      if (u.isInline) {
        const h = !f || f.type.allowsMarkType(t), p = !!t.isInSet(u.marks) || !u.marks.some((g) => g.type.excludes(t));
        c = h && p;
      }
      return !c;
    }), c;
  });
}
const hh = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = t, { empty: s, ranges: a } = i, l = Wt(n, r.schema);
  if (o)
    if (s) {
      const c = nh(r, l);
      t.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const u = c.$from.pos, d = c.$to.pos;
      r.doc.nodesBetween(u, d, (f, h) => {
        const p = Math.max(h, u), g = Math.min(h + f.nodeSize, d);
        f.marks.find((x) => x.type === l) ? f.marks.forEach((x) => {
          l === x.type && t.addMark(p, g, l.create({
            ...x.attrs,
            ...e
          }));
        }) : t.addMark(p, g, l.create(e));
      });
    });
  return fh(r, t, l);
}, ph = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), mh = (n, e = {}) => ({ state: t, dispatch: r, chain: o }) => {
  const i = nt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), i.isTextblock ? o().command(({ commands: a }) => $i(i, {
    ...s,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => $i(i, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, gh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, o = Gt(n, 0, r.content.size), i = it.create(r, o);
    e.setSelection(i);
  }
  return !0;
}, yh = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = i.from, a = i.to), o && t.doc.nodesBetween(s, a, (l, c) => {
    l.isText || t.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, vh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: o, to: i } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Ze.atStart(r).from, a = Ze.atEnd(r).to, l = Gt(o, s, a), c = Gt(i, s, a), u = Ze.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, xh = (n) => ({ state: e, dispatch: t }) => {
  const r = nt(n, e.schema);
  return sf(r)(e, t);
};
function Ki(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((o) => e == null ? void 0 : e.includes(o.type.name));
    n.tr.ensureMarks(r);
  }
}
const bh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: o }) => {
  const { selection: i, doc: s } = e, { $from: a, $to: l } = i, c = o.extensionManager.attributes, u = Fr(c, a.node().type.name, a.node().attrs);
  if (i instanceof it && i.node.isBlock)
    return !a.parentOffset || !It(s, a.pos) ? !1 : (r && (n && Ki(t, o.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : $a(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: u
  }] : void 0, p = It(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !p && It(e.doc, e.mapping.map(a.pos), 1, f ? [{ type: f }] : void 0) && (p = !0, h = f ? [{
    type: f,
    attrs: u
  }] : void 0), r) {
    if (p && (i instanceof Ze && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), f && !d && !a.parentOffset && a.parent.type !== f)) {
      const g = e.mapping.map(a.before()), x = e.doc.resolve(g);
      a.node(-1).canReplaceWith(x.index(), x.index() + 1, f) && e.setNodeMarkup(e.mapping.map(a.before()), f);
    }
    n && Ki(t, o.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return p;
}, wh = (n, e = {}) => ({ tr: t, state: r, dispatch: o, editor: i }) => {
  const s = nt(n, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = i.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (o) {
      var f;
      let v = L.empty;
      const y = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let S = a.depth - y; S >= a.depth - 3; S -= 1) v = L.from(a.node(S).copy(v));
      const b = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, k = {
        ...Fr(d, a.node().type.name, a.node().attrs),
        ...e
      }, w = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      v = v.append(L.from(s.createAndFill(null, w) || void 0));
      const C = a.before(a.depth - (y - 1));
      t.replace(C, a.after(-b), new q(v, 4 - y, 0));
      let z = -1;
      t.doc.nodesBetween(C, t.doc.content.size, (S, M) => {
        if (z > -1) return !1;
        S.isTextblock && S.content.size === 0 && (z = M + 1);
      }), z > -1 && t.setSelection(Ze.near(t.doc.resolve(z))), t.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, p = {
    ...Fr(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...Fr(d, a.node().type.name, a.node().attrs),
    ...e
  };
  t.delete(a.pos, l.pos);
  const x = h ? [{
    type: s,
    attrs: p
  }, {
    type: h,
    attrs: g
  }] : [{
    type: s,
    attrs: p
  }];
  if (!It(t.doc, a.pos, 2)) return !1;
  if (o) {
    const { selection: v, storedMarks: y } = r, { splittableMarks: b } = i.extensionManager, k = y || v.$to.parentOffset && v.$from.marks();
    if (t.split(a.pos, 2, x).scrollIntoView(), !k || !o) return !0;
    const w = k.filter((C) => b.includes(C.type.name));
    t.ensureMarks(w);
  }
  return !0;
};
function ji(n) {
  return !n || n === "1" ? null : n;
}
function Ka(n, e) {
  return ji(n) === ji(e);
}
const yo = (n, e) => {
  const t = Zo((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && ln(n.doc, t.pos)) || !Ka(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(t.pos), !0;
}, vo = (n, e) => {
  const t = Zo((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && ln(n.doc, r)) || !Ka(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(r), !0;
};
function kh(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), o = e.resolve(t.nodeSize - 1);
  return Ze.between(r, o);
}
const Sh = (n, e, t, r = {}) => ({ editor: o, tr: i, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = o.extensionManager, h = nt(n, s.schema), p = nt(e, s.schema), { selection: g, storedMarks: x } = s, { $from: v, $to: y } = g, b = v.blockRange(y), k = x || g.$to.parentOffset && g.$from.marks();
  if (!b) return !1;
  const w = Zo((W) => go(W.type.name, d))(g), C = g.from === 0 && g.to === s.doc.content.size, z = s.doc.content.content, S = z.length === 1 ? z[0] : null, M = C && S && go(S.type.name, d) ? {
    node: S,
    pos: 0
  } : null, E = w ?? M, R = !!w && b.depth >= 1 && b.depth - w.depth <= 1, P = !!M;
  if ((R || P) && E) {
    if (E.node.type === h)
      return C && P ? l().command(({ tr: W, dispatch: j }) => {
        const B = kh(W);
        return B ? (W.setSelection(B), j && j(W), !0) : !1;
      }).liftListItem(p).run() : c.liftListItem(p);
    if (go(E.node.type.name, d) && h.validContent(E.node.content)) return l().command(() => (i.setNodeMarkup(E.pos, h), !0)).command(() => yo(i, h)).command(() => vo(i, h)).run();
  }
  return !t || !k || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => yo(i, h)).command(() => vo(i, h)).run() : l().command(() => {
    const W = u().wrapInList(h, r), j = k.filter((B) => f.includes(B.type.name));
    return i.ensureMarks(j), W ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => yo(i, h)).command(() => vo(i, h)).run();
}, Ch = (n, e = {}, t = {}) => ({ state: r, commands: o }) => {
  const { extendEmptyMarkRange: i = !1 } = t, s = Wt(n, r.schema);
  return dh(r, s, e) ? o.unsetMark(s, { extendEmptyMarkRange: i }) : o.setMark(s, e);
}, Mh = (n, e, t = {}) => ({ state: r, commands: o }) => {
  const i = nt(n, r.schema), s = nt(e, r.schema), a = Xo(r, i, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? o.setNode(s, l) : o.setNode(i, {
    ...l,
    ...t
  });
}, Nh = (n, e = {}) => ({ state: t, commands: r }) => {
  const o = nt(n, t.schema);
  return Xo(t, o, e) ? r.lift(o) : r.wrapIn(o, e);
}, Eh = () => ({ state: n, dispatch: e }) => {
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
}, Th = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, Ah = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { extendEmptyMarkRange: i = !1 } = e, { selection: s } = t, a = Wt(n, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!o) return !0;
  if (c && i) {
    var d;
    let { from: f, to: h } = s;
    const p = Aa(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    p && (f = p.from, h = p.to), t.removeMark(f, h, a);
  } else u.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, Rh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: o } = t;
  let i, s;
  return typeof n == "number" ? (i = n, s = n) : n && "from" in n && "to" in n ? (i = n.from, s = n.to) : (i = o.from, s = o.to), r && e.doc.nodesBetween(i, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, Ih = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = Pa(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = nt(n, r.schema)), a === "mark" && (s = Wt(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    const u = c.$from.pos, d = c.$to.pos;
    let f, h, p, g;
    t.selection.empty ? r.doc.nodesBetween(u, d, (x, v) => {
      i && i === x.type && (l = !0, p = Math.max(v, u), g = Math.min(v + x.nodeSize, d), f = v, h = x);
    }) : r.doc.nodesBetween(u, d, (x, v) => {
      v < u && i && i === x.type && (l = !0, p = Math.max(v, u), g = Math.min(v + x.nodeSize, d), f = v, h = x), v >= u && v <= d && (i && i === x.type && (l = !0, o && t.setNodeMarkup(v, void 0, {
        ...x.attrs,
        ...e
      })), s && x.marks.length && x.marks.forEach((y) => {
        if (s === y.type && (l = !0, o)) {
          const b = Math.max(v, u), k = Math.min(v + x.nodeSize, d);
          t.addMark(b, k, s.create({
            ...y.attrs,
            ...e
          }));
        }
      }));
    }), h && (f !== void 0 && o && t.setNodeMarkup(f, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((x) => {
      s === x.type && o && t.addMark(p, g, s.create({
        ...x.attrs,
        ...e
      }));
    }));
  }), l;
}, zh = new kt("__tiptap_decorations__"), Oh = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(zh, {
  type: "force",
  name: n
}), !0), Dh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = nt(n, t.schema);
  return Zd(o, e)(t, r);
}, $h = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = nt(n, t.schema);
  return Qd(o, e)(t, r);
};
var Fh = /* @__PURE__ */ qu({
  blur: () => lf,
  clearContent: () => cf,
  clearNodes: () => uf,
  command: () => df,
  createParagraphNear: () => ff,
  cut: () => hf,
  deleteCurrentNode: () => pf,
  deleteNode: () => mf,
  deleteRange: () => gf,
  deleteSelection: () => xf,
  enter: () => bf,
  exitCode: () => wf,
  extendMarkRange: () => Sf,
  first: () => Cf,
  focus: () => Ef,
  forEach: () => Tf,
  insertContent: () => Af,
  insertContentAt: () => Rf,
  insertDefaultBlock: () => If,
  joinBackward: () => Df,
  joinDown: () => Of,
  joinForward: () => $f,
  joinItemBackward: () => Ff,
  joinItemForward: () => Pf,
  joinTextblockBackward: () => Lf,
  joinTextblockForward: () => Bf,
  joinUp: () => zf,
  keyboardShortcut: () => jf,
  lift: () => Wf,
  liftEmptyBlock: () => Hf,
  liftListItem: () => Vf,
  newlineInCode: () => _f,
  resetAttributes: () => qf,
  scrollIntoView: () => Yf,
  selectAll: () => Jf,
  selectNodeBackward: () => Uf,
  selectNodeForward: () => Gf,
  selectParentNode: () => Xf,
  selectTextblockEnd: () => Zf,
  selectTextblockStart: () => Qf,
  setContent: () => th,
  setMark: () => hh,
  setMeta: () => ph,
  setNode: () => mh,
  setNodeSelection: () => gh,
  setTextDirection: () => yh,
  setTextSelection: () => vh,
  sinkListItem: () => xh,
  splitBlock: () => bh,
  splitListItem: () => wh,
  toggleList: () => Sh,
  toggleMark: () => Ch,
  toggleNode: () => Mh,
  toggleWrap: () => Nh,
  undoInputRule: () => Eh,
  unsetAllMarks: () => Th,
  unsetMark: () => Ah,
  unsetTextDirection: () => Rh,
  updateAttributes: () => Ih,
  updateDecorations: () => Oh,
  wrapIn: () => Dh,
  wrapInList: () => $h
});
typeof process < "u" && process.env.NODE_ENV;
function Ph(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Ir(n) {
  return Ph(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function ja(n, e) {
  const t = { ...n };
  return Ir(n) && Ir(e) && Object.keys(e).forEach((r) => {
    Ir(e[r]) && Ir(n[r]) ? t[r] = ja(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Wa = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...zo(ir(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...zo(ir(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => ja(this.options, n)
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
}, Lh = class Ha extends Wa {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Ha(t);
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
}, pt = class Va extends Wa {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Va(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
pt.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Tt({
      key: new kt("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: o } = e, i = ah(t), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: i
        };
        return [...o.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => sh(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
pt.create({
  name: "commands",
  addCommands() {
    return { ...Fh };
  }
});
pt.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const o = () => {
      var i, s, a;
      if ((i = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, n)) !== null && i !== void 0 ? i : n.getMeta("y-sync$")) return;
      const l = rh(n.before, [n, ...e]);
      uh(l).forEach((u) => {
        l.mapping.mapResult(u.oldRange.from).deletedAfter && l.mapping.mapResult(u.oldRange.to).deletedBefore && l.before.nodesBetween(u.oldRange.from, u.oldRange.to, (d, f) => {
          const h = f + d.nodeSize - 2, p = u.oldRange.from <= f && h <= u.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: d,
            from: f,
            to: h,
            newFrom: l.mapping.map(f),
            newTo: l.mapping.map(h),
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
        if (u instanceof St) {
          var f, h;
          const p = c.slice(d).map(u.from, -1), g = c.slice(d).map(u.to), x = c.invert().map(p, -1), v = c.invert().map(g), y = p > 0 ? (f = l.doc.nodeAt(p - 1)) === null || f === void 0 ? void 0 : f.marks.some((k) => k.eq(u.mark)) : !1, b = (h = l.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((k) => k.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: x,
              to: v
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
pt.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new Tt({
      key: new kt("tiptapDrop"),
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
pt.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new Tt({
      key: new kt("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const Bh = new kt("focusEvents");
pt.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new Tt({
      key: Bh,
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
pt.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: f, parent: h } = d, p = d.parent.isTextblock && f > 0 ? a.doc.resolve(f - 1) : d, g = p.parent.type.spec.isolating, x = d.pos - d.parentOffset, v = g && p.parent.childCount === 1 ? x === d.pos : Sn.atStart(c).from === f;
        return !u || !h.type.isTextblock || h.textContent.length || !v || v && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return Jr() || Fa() ? i : o;
  },
  addProseMirrorPlugins() {
    return [new Tt({
      key: new kt("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), o = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || o) return;
        const { empty: i, from: s, to: a } = e.selection, l = Sn.atStart(e.doc).from, c = Sn.atEnd(e.doc).to;
        if (i || !(s === l && a === c) || !Ba(t.doc)) return;
        const u = t.tr, d = Na({
          state: t,
          transaction: u
        }), { commands: f } = new af({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
pt.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new Tt({
      key: new kt("tiptapPaste"),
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
pt.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Tt({
      key: new kt("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
});
pt.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = La(this.extensions);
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
    return [new Tt({
      key: new kt("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
const Kh = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), jh = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Wh = /^(https?:\/\/|mailto:)/i;
function Hh(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const o = t.slice(0, r).trim().toLowerCase(), i = t.slice(r + 1).trim();
    jh.has(o) && i && e.push(`${o}: ${i}`);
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
  if (!Kh.has(t)) return r();
  if (t === "a") {
    const a = e.getAttribute("href") || "";
    if (!Wh.test(a)) return r();
  }
  const o = document.createElement(t), i = e.getAttribute("style"), s = Hh(i || "");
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
function _a(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Vh(n) {
  const e = _a(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(Oo(s));
  const o = document.createElement("div");
  return o.appendChild(r), o.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function Gm(n) {
  const e = _a(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function Xm(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function _h(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Wi(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const qh = { text: "#52525b" }, Yh = ({ node: n, selected: e, extension: t, editor: r, view: o, getPos: i }) => {
  var f;
  const s = n.attrs.field ?? "", a = t.options, l = ((f = a.resolve) == null ? void 0 : f.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? qh, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ m(
    Hl,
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
      onMouseDown: (h) => {
        var b, k;
        if (h.button !== 0 || !r.isEditable) return;
        h.preventDefault(), r.isFocused || r.commands.focus();
        const p = typeof i == "function" ? i() : null;
        if (p == null) return;
        const g = h.currentTarget.getBoundingClientRect();
        if (o.state.selection instanceof it && o.state.selection.from === p) {
          const w = r.commands.activateTokenPart;
          if (w != null && w(p)) {
            (b = a.onTokenClick) == null || b.call(a, s, g, p);
            return;
          }
        }
        const v = o.state.doc.resolve(p), y = v.nodeAfter;
        y && it.isSelectable(y) && o.dispatch(o.state.tr.setSelection(new it(v))), (k = a.onTokenClick) == null || k.call(a, s, g, p);
      },
      children: d ? /* @__PURE__ */ m("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, Jh = nc.extend({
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
    return Wl(Yh);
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
    return ["span", jl({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
});
function Le(n) {
  var e;
  return !!n && ((e = n.type) == null ? void 0 : e.name) === "token";
}
function sr(n) {
  var e;
  return Le(n) ? String(((e = n.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function Uh(n, e) {
  const t = n.resolve(e);
  if (!Le(t.nodeAfter)) return null;
  const r = t.parent;
  let o = t.parentOffset, i = 0;
  for (; i < r.childCount && o !== 0; ) {
    const a = r.child(i);
    if (o < a.nodeSize) return null;
    o -= a.nodeSize, i++;
  }
  if (o !== 0) return null;
  const s = r.maybeChild(i);
  return Le(s) ? { parent: r, index: i, node: s } : null;
}
function an(n, e, t) {
  return Le(n) && Le(e) && t(sr(n), sr(e));
}
function Rt(n, e, t) {
  const r = Uh(n, e);
  if (!r) return null;
  const { parent: o, index: i } = r;
  let s = i, a = i;
  for (; s > 0; ) {
    const h = o.maybeChild(s - 1), p = o.maybeChild(s);
    if (!an(h, p, t)) break;
    s--;
  }
  for (; a + 1 < o.childCount; ) {
    const h = o.maybeChild(a), p = o.maybeChild(a + 1);
    if (!an(h, p, t)) break;
    a++;
  }
  let l = e;
  for (let h = i - 1; h >= s; h--) l -= o.child(h).nodeSize;
  let c = e + o.child(i).nodeSize;
  for (let h = i + 1; h <= a; h++) c += o.child(h).nodeSize;
  const u = [], d = [];
  let f = l;
  for (let h = s; h <= a; h++)
    u.push(f), d.push(sr(o.child(h))), f += o.child(h).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function wn(n, e, t) {
  const r = n.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : an(r.nodeBefore, r.nodeAfter, t);
}
function kn(n, e, t) {
  const r = n.resolve(e), o = r.nodeBefore, i = r.nodeAfter;
  return an(o, i, t) ? Rt(n, e - o.nodeSize, t) : Le(i) ? Rt(n, e, t) : Le(o) ? Rt(n, e - o.nodeSize, t) : null;
}
function Do(n, e, t) {
  const r = n.resolve(e), o = r.nodeAfter, i = r.nodeBefore;
  return !Le(o) || !an(i, o, t) ? null : sr(i);
}
function Gh(n, e) {
  const t = /* @__PURE__ */ new Map();
  return n.descendants((r, o, i, s) => {
    if (r.type.name !== "token") return;
    const a = i == null ? void 0 : i.maybeChild(s - 1), l = i == null ? void 0 : i.maybeChild(s + 1);
    return t.set(o, {
      linkedPrev: an(a, r, e),
      linkedNext: an(r, l, e)
    }), !1;
  }), t;
}
function Xh(n, e, t, r) {
  if (e == null || !t || !r || t.left === 0 && t.right === 0 && r.left === 0 && r.right === 0) return n.start;
  const o = Math.min(t.left, r.left), i = Math.max(t.right, r.right);
  return e < (o + i) / 2 ? n.start : n.end;
}
function Zh(n, e, t, r, o) {
  var l, c, u, d;
  if (e.kind === "node") {
    const f = n.nodeAt(e.pos);
    if (!Le(f)) return null;
    const h = Rt(n, e.pos, o);
    if (!h || h.positions.length <= 1) return null;
    const p = h.positions.indexOf(e.pos);
    return p < 0 ? null : r ? t === "ArrowLeft" ? { kind: "text", anchor: e.pos + f.nodeSize, head: h.start } : { kind: "text", anchor: e.pos, head: h.end } : t === "ArrowLeft" ? p > 0 ? { kind: "node", pos: h.positions[p - 1] } : { kind: "text", anchor: h.start, head: h.start } : p < h.positions.length - 1 ? { kind: "node", pos: h.positions[p + 1] } : { kind: "text", anchor: h.end, head: h.end };
  }
  const { anchor: i, head: s } = e;
  if (!r) {
    if (!e.empty) return null;
    const f = e.from;
    let h = null;
    if (t === "ArrowLeft")
      if (wn(n, f, o))
        h = ((l = kn(n, f, o)) == null ? void 0 : l.start) ?? null;
      else {
        const p = n.resolve(f).nodeBefore;
        if (Le(p)) {
          const g = Rt(n, f - p.nodeSize, o);
          g && g.positions.length > 1 && g.end === f && (h = g.start);
        }
      }
    else if (wn(n, f, o))
      h = ((c = kn(n, f, o)) == null ? void 0 : c.end) ?? null;
    else {
      const p = n.resolve(f).nodeAfter;
      if (Le(p)) {
        const g = Rt(n, f, o);
        g && g.positions.length > 1 && g.start === f && (h = g.end);
      }
    }
    return h == null ? null : { kind: "text", anchor: h, head: h };
  }
  let a = null;
  if (t === "ArrowLeft")
    if (wn(n, s, o))
      a = ((u = kn(n, s, o)) == null ? void 0 : u.start) ?? null;
    else {
      const f = n.resolve(s).nodeBefore;
      if (Le(f)) {
        const h = Rt(n, s - f.nodeSize, o);
        h && h.positions.length > 1 && h.end === s && (a = h.start);
      }
    }
  else if (wn(n, s, o))
    a = ((d = kn(n, s, o)) == null ? void 0 : d.end) ?? null;
  else {
    const f = n.resolve(s).nodeAfter;
    if (Le(f)) {
      const h = Rt(n, s, o);
      h && h.positions.length > 1 && h.start === s && (a = h.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: i, head: a };
}
function Hi(n, e, t) {
  if (e.kind === "node") {
    const a = n.nodeAt(e.pos);
    return Le(a) && Do(n, e.pos, t) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: o } = e;
  if (r >= o) return null;
  const i = n.nodeAt(r);
  if (!Le(i)) return null;
  if (r + i.nodeSize === o)
    return Do(n, r, t) != null ? r : null;
  const s = Rt(n, r, t);
  return s && s.start === r && s.end === o && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Qh(n, e, t = !0) {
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
const Pt = new kt("tokenCompounds"), xo = { activePos: null, savedSelection: null, savedDoc: null };
function Vi() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function $o(n) {
  var t, r;
  const e = n;
  return !e || e.nodeType !== 1 ? null : (t = e.classList) != null && t.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function zr(n) {
  return n instanceof it && Le(n.node) ? { kind: "node", pos: n.from } : n instanceof Ze ? {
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
  if (!Le(r)) return null;
  const o = Do(n, e, t);
  return o == null ? null : { key: sr(r), parentKey: o };
}
function ep(n, e) {
  const t = Gh(n.state.doc, e);
  for (const [r, o] of t) {
    const i = $o(n.nodeDOM(r));
    i && (o.linkedPrev ? i.dataset.linkedPrev = "true" : delete i.dataset.linkedPrev, o.linkedNext ? i.dataset.linkedNext = "true" : delete i.dataset.linkedNext);
  }
}
const tp = pt.create({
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
      const a = $o(n.view.nodeDOM(o));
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
          const u = zr(i.selection);
          l = u ? Hi(i.doc, u, t) : null;
        }
        if (l == null) return !1;
        const c = _i(i.doc, l, t);
        return c ? (a && (s.setMeta(Pt, {
          type: "activate",
          pos: l,
          selection: i.selection,
          doc: i.doc
        }), a(s), r(l, c.key, c.parentKey)), !0) : !1;
      },
      cancelTokenActivation: () => ({ state: o, tr: i, dispatch: s }) => {
        var l;
        const a = Pt.getState(o);
        if (!(a != null && a.activePos)) return !1;
        if (s) {
          if (a.savedDoc === o.doc && a.savedSelection)
            i.setSelection(a.savedSelection);
          else {
            const c = o.doc.nodeAt(a.activePos);
            Le(c) && it.isSelectable(c) && i.setSelection(it.create(o.doc, a.activePos));
          }
          i.setMeta(Pt, { type: "cancel" }), s(i), n.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (o, i) => ({ state: s, tr: a, dispatch: l }) => {
        var f, h;
        const c = ((f = Pt.getState(s)) == null ? void 0 : f.activePos) ?? null;
        let u = i ?? c;
        if (u == null && s.selection instanceof it && Le(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const d = s.doc.nodeAt(u);
        if (!Le(d)) return !1;
        if (String(((h = d.attrs) == null ? void 0 : h.field) ?? "") !== o) {
          a.setNodeMarkup(u, void 0, { ...d.attrs, field: o });
          const p = a.doc.resolve(u);
          Le(p.nodeAfter) && it.isSelectable(p.nodeAfter) && a.setSelection(it.create(a.doc, u));
        }
        return a.setMeta(Pt, { type: "clear" }), l && l(a), !0;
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
      !t || typeof u.clientX != "number" || !(d instanceof Node) || !t.dom.contains(d) || (r = { x: u.clientX, at: Vi() });
    }, i = () => r && Vi() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, d) => {
      const f = s(c.nodeDOM(u.positions[0])), h = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return Xh(u, d, f, h);
    }, l = (c, u) => {
      var h;
      const d = _i(c.state.doc, u, e);
      if (!d) return !1;
      c.dispatch(
        c.state.tr.setMeta(Pt, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const f = $o(c.nodeDOM(u));
      return (h = n.onActivate) == null || h.call(n, {
        pos: u,
        key: d.key,
        parentKey: d.parentKey,
        anchor: f,
        rect: (f == null ? void 0 : f.getBoundingClientRect()) ?? null
      }), !0;
    };
    return [
      new Tt({
        key: Pt,
        state: {
          init: () => xo,
          apply(c, u) {
            const d = c.getMeta(Pt);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return xo;
            if (u.activePos != null && c.docChanged) {
              const f = c.mapping.mapResult(u.activePos, 1);
              return f.deleted ? xo : { ...u, activePos: f.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof n.spaceMarkers == "function" ? n.spaceMarkers() === !0 : n.spaceMarkers === !0;
            if (!u) return null;
            const d = zr(c.selection), f = Qh(c.doc, d, u);
            return f.length === 0 ? null : qn.create(
              c.doc,
              f.map((h) => hs.inline(h.from, h.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || jt(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = zr(c.state.selection);
              if (!d) return !1;
              const f = Zh(
                c.state.doc,
                d,
                u.key,
                u.shiftKey,
                e
              );
              if (!f) return !1;
              const h = c.state.tr;
              if (f.kind === "node") {
                const p = c.state.doc.nodeAt(f.pos);
                if (!Le(p) || !it.isSelectable(p)) return !1;
                h.setSelection(it.create(c.state.doc, f.pos));
              } else
                h.setSelection(Ze.create(c.state.doc, f.anchor, f.head));
              return c.dispatch(h), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const d = zr(c.state.selection);
              if (!d) return !1;
              const f = Hi(c.state.doc, d, e);
              return f == null ? !1 : l(c, f);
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
              const f = d.target instanceof Element ? d.target : null;
              if (!f || !c.dom.contains(f) || f.closest(".rt-token")) return !1;
              const h = c.posAtCoords({ left: d.clientX, top: d.clientY });
              if (!h || !wn(c.state.doc, h.pos, e)) return !1;
              const p = kn(c.state.doc, h.pos, e);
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
          const f = d.selection;
          if (!(f instanceof Ze) || !f.empty || !wn(d.doc, f.from, e)) return null;
          const h = kn(d.doc, f.from, e);
          if (!h) return null;
          const p = a(t, h, i());
          return p === f.from ? null : d.tr.setSelection(Ze.create(d.doc, p, p));
        },
        view(c) {
          t = c;
          let u = !1, d = null;
          const f = () => {
            u || c.isDestroyed || ep(c, e);
          };
          return typeof MutationObserver < "u" && (d = new MutationObserver(f), d.observe(c.dom, { childList: !0, subtree: !0 })), queueMicrotask(f), {
            update(h) {
              t = h, f();
            },
            destroy() {
              u = !0, d == null || d.disconnect(), d = null, t === c && (t = null);
            }
          };
        }
      })
    ];
  }
}), np = 240, rp = 280, op = ({ props: n, onApi: e }) => {
  const t = ul();
  dl(typeof document < "u" ? document : null);
  const r = D(e);
  r.current = e, ie(() => {
    r.current(t);
  }, [t]);
  const o = D(null);
  ie(() => {
    var s;
    t.pointerDriven || fl((s = o.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), ie(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const i = as();
  return /* @__PURE__ */ m(hl.Provider, { value: t, children: /* @__PURE__ */ m(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: rp, maxHeight: np },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ m("div", { ref: o, children: n.items.map((s) => /* @__PURE__ */ m(
        ip,
        {
          item: s,
          d: i,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, ip = ({ item: n, d: e, command: t }) => {
  const { highlighted: r, pointerMove: o } = pl({
    label: () => n.label,
    activate: t
  }), i = wt(), s = { padding: `${U(8, 12, i)}px ${U(12, 16, i)}px`, fontSize: U(12, 14, i) };
  return /* @__PURE__ */ O(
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
}, qi = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ m(op, { props: r, onApi: (o) => {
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
      const i = rc(o);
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
        if (a === "Enter" && jt(r)) return !1;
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
}, sp = Lh.create({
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
}), Pr = new kt("retainedSelectionHighlight"), ap = pt.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new Tt({
        key: Pr,
        state: {
          init: () => ({ held: !1, decorations: qn.empty }),
          apply(n, e) {
            const t = n.getMeta(Pr), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: qn.empty };
            const { from: o, to: i, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? qn.empty : qn.create(n.doc, [hs.inline(o, i, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = Pr.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), Zm = {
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
function qa(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function lp(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", o = r.lastIndexOf(".");
  if (o < 0) return null;
  const i = e.pos - r.length + o, s = qa(n, i);
  return s == null ? null : { chipKey: s, dotPos: i };
}
const cp = He.forwardRef(({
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
  onSelectionChange: f,
  tokenRelationship: h,
  onTokenPartActivate: p,
  onTokenPartCancel: g,
  markBoundarySpaces: x
}, v) => {
  const y = bt(), b = (y == null ? void 0 : y.mode) ?? "dark", k = (y == null ? void 0 : y.accent) ?? "zinc", w = D(l);
  w.current = l;
  const C = D(c);
  C.current = c;
  const z = D(u);
  z.current = u;
  const S = D(d);
  S.current = d;
  const M = D(f);
  M.current = f;
  const E = D(h);
  E.current = h;
  const R = D(p);
  R.current = p;
  const P = D(g);
  P.current = g;
  const W = D(x);
  W.current = x;
  const j = D(null), B = D(null), $ = D(e);
  $.current = e;
  const _ = D(r);
  _.current = r;
  const F = D(a);
  F.current = a;
  const X = D(null), ke = (K) => {
    var ee;
    const Y = K.getAttributes("textStyle"), ae = K.getAttributes("reportTextStyle"), { from: Ee, to: G, empty: he } = K.state.selection;
    let Se = !1, ge = !1, ze = !1;
    if (!he) {
      const ye = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Set(), at = /* @__PURE__ */ new Set();
      K.state.doc.nodesBetween(Ee, G, (Ye) => {
        if (!Ye.isText) return;
        const Te = Ye.marks.find((Je) => Je.type.name === "textStyle");
        ye.add((Te == null ? void 0 : Te.attrs.fontFamily) || ""), ue.add((Te == null ? void 0 : Te.attrs.fontSize) || "");
        const Oe = Ye.marks.find((Je) => Je.type.name === "reportTextStyle");
        at.add((Oe == null ? void 0 : Oe.attrs.styleId) || "");
      }), Se = ye.size > 1, ge = ue.size > 1, ze = at.size > 1;
    }
    const xe = {
      bold: K.isActive("bold"),
      italic: K.isActive("italic"),
      underline: K.isActive("underline"),
      strike: K.isActive("strike"),
      link: K.isActive("link"),
      color: Y.color || "",
      fontFamily: Y.fontFamily || "",
      fontSize: Y.fontSize || "",
      textStyle: ae.styleId || "",
      hasSelection: !he,
      fontFamilyMixed: Se,
      fontSizeMixed: ge,
      textStyleMixed: ze
    }, T = X.current;
    T && T.bold === xe.bold && T.italic === xe.italic && T.underline === xe.underline && T.strike === xe.strike && T.link === xe.link && T.color === xe.color && T.fontFamily === xe.fontFamily && T.fontSize === xe.fontSize && T.textStyle === xe.textStyle && T.hasSelection === xe.hasSelection && T.fontFamilyMixed === xe.fontFamilyMixed && T.fontSizeMixed === xe.fontSizeMixed && T.textStyleMixed === xe.textStyleMixed || (X.current = xe, (ee = F.current) == null || ee.call(F, xe));
  }, oe = (K) => {
    var he;
    const Y = K.state.selection;
    let ae = null;
    Y instanceof it && Y.node.type.name === "token" ? (ae = { key: Y.node.attrs.field ?? "", pos: Y.from }, j.current = Y.from) : j.current != null && (j.current = K.state.tr.mapping.map(j.current));
    const Ee = B.current, G = Ee && ae && Ee.key === ae.key && Ee.pos === ae.pos;
    !Ee && !ae || G || (B.current = ae, (he = M.current) == null || he.call(M, ae));
  }, Q = (K) => {
    const Y = Vh(_h(K));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(Y) ? "" : Y;
  }, Ne = He.useMemo(() => {
    const K = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: G }) => {
        var he;
        return ((he = C.current) == null ? void 0 : he.call(C, G)) ?? [];
      },
      command: ({ editor: G, range: he, props: Se }) => {
        G.chain().focus().insertContentAt(he, { type: "token", attrs: { field: Se.field } }).run();
      },
      render: qi
    }, Y = Jh.configure({
      resolve: w.current ?? null,
      suggestion: K,
      onTokenClick: (G, he, Se) => {
        var ge;
        j.current = Se, (ge = S.current) == null || ge.call(S, G, he, Se);
      }
    }), ae = pt.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          tc({
            pluginKey: new kt("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: G, range: he }) => qa(G, he.from) != null,
            items: ({ editor: G, query: he }) => {
              var ge;
              const Se = lp(G);
              return Se ? ((ge = z.current) == null ? void 0 : ge.call(z, Se.chipKey, he)) ?? [] : [];
            },
            command: ({ editor: G, range: he, props: Se }) => {
              G.chain().focus().insertContentAt(he, { type: "token", attrs: { field: Se.field } }).run();
            },
            render: qi
          })
        ];
      }
    }), Ee = tp.configure({
      related: (G, he) => {
        var Se;
        return ((Se = E.current) == null ? void 0 : Se.call(E, G, he)) ?? !1;
      },
      onActivate: (G) => {
        var he;
        return (he = R.current) == null ? void 0 : he.call(R, G);
      },
      onCancel: () => {
        var G;
        return (G = P.current) == null ? void 0 : G.call(P);
      },
      spaceMarkers: () => W.current === !0
    });
    return [Y, ae, Ee];
  }, []), Ve = He.useMemo(() => {
    if (!(!i && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": i ?? "" }
      };
  }, [i, s]), We = He.useMemo(
    () => Ve ? { attributes: Ve } : void 0,
    [Ve]
  ), Z = Vl({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...We ? { editorProps: We } : {},
    extensions: [
      Yl,
      Jl.configure({ placeholder: t }),
      Ul,
      Gl,
      Xl,
      sp,
      ap,
      Zl,
      ec,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Ql.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Ne
    ],
    content: Wi(n || ""),
    editable: !r,
    onUpdate: ({ editor: K }) => {
      $.current(Q(K.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: K }) => {
      ke(K), oe(K);
    }
  });
  return ie(() => {
    if (!Z || Z.isFocused) return;
    Q(Z.getHTML()) !== n && (X.current = null, Z.commands.setContent(Wi(n || ""), { emitUpdate: !1 }), ke(Z));
  }, [n, Z]), ie(() => {
    Z && Z.setEditable(!r);
  }, [r, Z]), ie(() => {
    Z && (X.current = null, ke(Z), oe(Z));
  }, [Z]), ls(v, () => ({
    exec: (K, Y, ae) => {
      if (!Z || _.current) return;
      const Ee = Z.chain(), G = (ae == null ? void 0 : ae.focus) === !1 ? Ee : Ee.focus();
      switch (K) {
        case "bold":
          G.toggleBold().run();
          break;
        case "italic":
          G.toggleItalic().run();
          break;
        case "underline":
          G.toggleUnderline().run();
          break;
        case "strikeThrough":
          G.toggleStrike().run();
          break;
        case "foreColor":
          Y && G.setColor(Y).run();
          break;
        case "unsetColor":
          G.unsetColor().run();
          break;
        case "fontFamily":
          Y && G.setFontFamily(Y).run();
          break;
        case "unsetFontFamily":
          G.unsetFontFamily().run();
          break;
        case "fontSize":
          Y && G.setFontSize(Y).run();
          break;
        case "unsetFontSize":
          G.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          Y && G.setMark("reportTextStyle", { styleId: Y }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          G.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          G.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          Y && G.extendMarkRange("link").setLink({ href: Y }).run();
          break;
        case "unlink":
          G.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (K) => Z == null ? void 0 : Z.commands.focus(K),
    insertToken: (K) => {
      !Z || _.current || Z.chain().focus().insertContent({ type: "token", attrs: { field: K } }).run();
    },
    replaceToken: (K) => {
      if (!Z || _.current) return;
      const Y = j.current;
      Y != null && Z.commands.command(({ tr: ae }) => {
        const Ee = ae.doc.nodeAt(Y);
        if (!Ee || Ee.type.name !== "token") return !1;
        ae.setNodeMarkup(Y, void 0, { field: K });
        const G = ae.doc.resolve(Y);
        return G.nodeAfter && G.nodeAfter.type.name === "token" && ae.setSelection(new it(G)), !0;
      });
    },
    holdSelectionHighlight: (K) => {
      !Z || Z.isDestroyed || Z.view.dispatch(Z.state.tr.setMeta(Pr, { held: K }));
    },
    activateTokenPart: (K) => !Z || Z.isDestroyed || _.current ? !1 : Z.commands.activateTokenPart(K),
    cancelTokenActivation: () => {
      !Z || Z.isDestroyed || _.current || Z.commands.cancelTokenActivation();
    },
    replaceTokenPart: (K, Y) => !Z || Z.isDestroyed || _.current ? !1 : Z.commands.replaceTokenPart(K, Y)
  }), [Z]), /* @__PURE__ */ m("div", { "data-mode": b, "data-accent": k, className: "contents", children: /* @__PURE__ */ m(_l, { editor: Z, className: `richtext-editor ${o || ""}` }) });
});
cp.displayName = "RichTextEditor";
const up = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], dp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Yi = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ m("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ m("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), fp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [o, i] = te(!1), s = bt();
  s == null || s.mode;
  const a = Xr(s);
  return /* @__PURE__ */ m(
    Zr,
    {
      open: o,
      onOpenChange: i,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ O("button", { type: "button", disabled: e, className: `${Hu} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ m("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ m("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ m(nn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: up.map((l) => /* @__PURE__ */ m(_n, { onClick: () => {
        t(l), i(!1);
      }, icon: !r && l === n ? /* @__PURE__ */ m(Qr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ m("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, hp = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, o] = te(!1), i = to(), s = bt(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Xr(s), [c, u] = te(""), d = () => {
    var h;
    const f = c.trim();
    f && ((h = n.current) == null || h.exec("link", f), o(!1));
  };
  return /* @__PURE__ */ m(
    Zr,
    {
      open: r,
      onOpenChange: o,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ m(
        tt,
        {
          theme: a,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...i.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ m(Al, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ O("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ m(
          "input",
          {
            value: c,
            onChange: (f) => u(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), jt(f)) return;
                d();
              }
            },
            style: i.input,
            className: ju + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ O("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ m(tt, { theme: a, onClick: d, style: i.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ m(
            tt,
            {
              theme: a,
              onClick: () => {
                var f;
                (f = n.current) == null || f.exec("unlink"), o(!1);
              },
              style: i.control,
              children: "Remove"
            }
          )
        ] })
      ] })
    }
  );
}, Qm = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: o, font: i, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = te(!1), d = (b, k) => {
    var w;
    return (w = n.current) == null ? void 0 : w.exec(b, k);
  }, f = to(), h = bt(), p = (h == null ? void 0 : h.mode) ?? "dark", g = Xr(h), x = (b) => !!(r != null && r[b]), v = "flex items-center gap-1 shrink-0", y = l ? /* @__PURE__ */ m("div", { className: Fs }) : null;
  return /* @__PURE__ */ O("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ O("div", { className: v, children: [
      /* @__PURE__ */ m(Jt, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ m(tt, { theme: p, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || x("bold"), disabled: e || x("bold"), onMouseDown: (b) => b.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ m(Jt, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ m(tt, { theme: p, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || x("italic"), disabled: e || x("italic"), onMouseDown: (b) => b.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ m(Jt, { content: "Underline", children: /* @__PURE__ */ m(tt, { theme: p, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (b) => b.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(Nl, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ m(Jt, { content: "Strikethrough", children: /* @__PURE__ */ m(tt, { theme: p, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (b) => b.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(El, { className: "w-3 h-3" }) }) })
    ] }),
    y,
    /* @__PURE__ */ m("div", { className: v, children: /* @__PURE__ */ m(hp, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    y,
    /* @__PURE__ */ m("div", { className: v, children: /* @__PURE__ */ m(
      Zr,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ O(tt, { theme: p, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ m("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ m(Yi, {}),
          /* @__PURE__ */ m(nn, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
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
              children: /* @__PURE__ */ m(Yi, { className: "w-3.5 h-3.5" })
            }
          ),
          dp.map((b) => /* @__PURE__ */ m(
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
    (i || s || a) && /* @__PURE__ */ O(tn, { children: [
      y,
      /* @__PURE__ */ O("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        i && /* @__PURE__ */ m(fp, { value: i.value || "Helvetica", mixed: i.mixed, disabled: e, onChange: i.onChange }),
        /* @__PURE__ */ O("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ m(Jt, { content: "Clear formatting", children: /* @__PURE__ */ m(
            tt,
            {
              theme: p,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (b) => b.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ m(Tl, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    o && /* @__PURE__ */ O(tn, { children: [
      y,
      /* @__PURE__ */ m("div", { className: v, children: o })
    ] })
  ] });
};
function Qo(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function pp(n, e, t, r, o) {
  return Qo(n + e * o, t, r);
}
const mp = 2;
function gp(n, e, t, r, o) {
  return Qo(n + Math.trunc(e / mp) * o, t, r);
}
const yp = 3;
function eg({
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
  theme: f
}) {
  const [h, p] = te(null), [g, x] = te(!1), v = D(!1), y = D(null), b = D(null), k = D(null), w = wt(), C = is(), z = c === void 0;
  ie(() => () => {
    var F;
    return (F = y.current) == null ? void 0 : F.call(y);
  }, []), ft(() => {
    const F = k.current, X = b.current;
    !z && F && X && (X.style.color = getComputedStyle(F).color);
  }, [z, c]), ie(() => {
    v.current || p(null);
  }, [n]);
  const S = n ?? r, M = h !== null ? h : n != null ? String(n) : d ? "" : String(r), E = (F) => Qo(F, e, t), R = (F) => {
    const X = pp(S, F, e, t, i);
    X !== S && (v.current && p(String(X)), o(X));
  }, P = (F) => {
    if (a || s || F.pointerType !== "mouse" || F.button !== 0) return;
    const X = F.currentTarget, ke = F.clientY, oe = S;
    let Q = oe, Ne = !1;
    const Ve = (Z) => {
      const K = ke - Z.clientY;
      if (!Ne) {
        if (Math.abs(K) < yp) return;
        Ne = !0, X.blur(), X.style.userSelect = "none";
      }
      const Y = gp(oe, K, e, t, i);
      Y !== Q && (Q = Y, o(Y));
    }, We = () => {
      y.current = null, window.removeEventListener("pointermove", Ve), window.removeEventListener("pointerup", We), window.removeEventListener("pointercancel", We), X.style.userSelect = "", Ne && X.blur();
    };
    y.current = We, window.addEventListener("pointermove", Ve), window.addEventListener("pointerup", We), window.addEventListener("pointercancel", We);
  }, W = (F) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": F === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (F === 1 ? S >= t : S <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (X) => X.preventDefault(),
    onClick: () => R(F)
  }), j = z ? U(22, 30, w) : U(16, 22, w), B = z ? U(14, 18, w) : U(11, 15, w), $ = Math.max(0, Math.ceil((24 - (j - 2)) / 2)), _ = Math.round(U(11, 5, w));
  return /* @__PURE__ */ O(
    "span",
    {
      ref: b,
      className: `ui-number ${z ? "ui-number-box" : ""}`,
      ...f ? { "data-theme": f } : {},
      children: [
        /* @__PURE__ */ m(
          "input",
          {
            ref: k,
            type: "number",
            "aria-label": l,
            title: u,
            placeholder: d,
            value: M,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...z ? { ...C, minHeight: U(28, 36, w) } : {},
              paddingRight: j + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              v.current = !0, x(!0);
            },
            onChange: (F) => {
              const X = F.target.value;
              p(X);
              const ke = parseInt(X, 10);
              X !== "" && !Number.isNaN(ke) && o(E(ke));
            },
            onBlur: () => {
              if (v.current = !1, x(!1), h === null) return;
              const F = parseInt(h, 10);
              Number.isNaN(F) || o(E(F)), p(null);
            },
            onKeyDown: (F) => {
              if (F.key === "Enter") {
                if (jt(F)) return;
                F.target.blur();
              }
              F.key === "Escape" && (p(null), F.target.blur()), !s && !a && (F.key === "ArrowUp" || F.key === "ArrowDown") && (F.preventDefault(), R(F.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: P
          }
        ),
        /* @__PURE__ */ O(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: j,
              "--ui-number-step-hit-x": `${$}px`,
              "--ui-number-step-overhang": `${_}px`
            },
            children: [
              /* @__PURE__ */ m("button", { ...W(1), className: "ui-number-step", children: /* @__PURE__ */ m(Rl, { style: { width: B, height: B } }) }),
              /* @__PURE__ */ m("button", { ...W(-1), className: "ui-number-step", children: /* @__PURE__ */ m(nn, { style: { width: B, height: B } }) })
            ]
          }
        )
      ]
    }
  );
}
function tg({ title: n, icon: e, count: t, tone: r = "default", collapsed: o, onToggle: i, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = wt(), f = Bo({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = U(14, 16, d), p = { width: h, height: h }, g = U(10, 12, d);
  return /* @__PURE__ */ O("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ O("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ O(
        "button",
        {
          type: "button",
          onClick: i,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            o ? /* @__PURE__ */ m(ds, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: p }) : /* @__PURE__ */ m(nn, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: p }),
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
function vp({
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
      children: /* @__PURE__ */ m(Il, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Ya = 4;
function xp(n, e, t = Ya) {
  return Math.hypot(n, e) >= t;
}
function Ji(n, e, t) {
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
function bp(n, e, t, r, o) {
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
function wp({
  rows: n,
  rowElement: e,
  onReorder: t
}) {
  const r = D(n);
  r.current = n;
  const o = D(e);
  o.current = e;
  const i = D(t);
  i.current = t;
  const s = D(null), [a, l] = te(null), c = se((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), l(null);
  }, []);
  ie(() => () => {
    const f = s.current;
    f && c(f);
  }, [c]);
  const u = se((f) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const p = r.current.find((b) => b.key === f);
      if (!p || p.draggable === !1) return;
      const g = h.currentTarget, x = g.ownerDocument, v = x.defaultView ?? window;
      try {
        g.focus({ preventScroll: !0 });
      } catch {
      }
      const y = {
        pointerId: h.pointerId,
        key: f,
        grip: g,
        startX: h.clientX,
        startY: h.clientY,
        rows: r.current,
        activated: !1,
        geometry: null,
        doc: null,
        prevUserSelect: ""
      };
      y.onMove = (b) => {
        if (s.current !== y || b.pointerId !== y.pointerId) return;
        const k = b.clientX - y.startX, w = b.clientY - y.startY;
        if (!y.activated) {
          if (!xp(k, w, Ya)) return;
          const E = y.rows.map((P) => {
            var B;
            if (!(P.draggable !== !1)) return { key: P.key, zone: P.zone, draggable: !1, top: 0, height: 0 };
            const j = (B = o.current(P.key)) == null ? void 0 : B.getBoundingClientRect();
            return {
              key: P.key,
              zone: P.zone,
              draggable: !0,
              top: (j == null ? void 0 : j.top) ?? 0,
              height: (j == null ? void 0 : j.height) ?? 0
            };
          }), R = E.find((P) => P.key === y.key);
          if (!R || R.height <= 0) {
            c(y);
            return;
          }
          y.activated = !0, y.geometry = E, y.doc = x, y.prevUserSelect = x.body.style.userSelect, x.body.style.userSelect = "none";
        }
        b.preventDefault();
        const C = y.geometry, z = C.find((E) => E.key === y.key), S = z.top + z.height / 2 + (b.clientY - y.startY), M = Ji(C, y.key, S) ?? y.key;
        l({ key: y.key, overKey: M, deltaY: b.clientY - y.startY, geometry: C });
      }, y.onUp = (b) => {
        if (s.current !== y || b.pointerId !== y.pointerId) return;
        if (!y.activated) {
          c(y);
          return;
        }
        b.preventDefault();
        const k = y.geometry, w = k.find((S) => S.key === y.key), C = w ? Ji(k, y.key, w.top + w.height / 2 + (b.clientY - y.startY)) ?? y.key : y.key, z = y.key;
        c(y), C !== z && i.current(z, C);
      }, y.onCancel = (b) => {
        s.current !== y || b.pointerId !== y.pointerId || c(y);
      }, y.onKey = (b) => {
        b.key !== "Escape" || s.current !== y || (b.preventDefault(), b.stopPropagation(), b.stopImmediatePropagation(), c(y));
      }, y.onLost = () => {
        s.current === y && c(y);
      }, s.current = y, v.addEventListener("pointermove", y.onMove, !0), v.addEventListener("pointerup", y.onUp, !0), v.addEventListener("pointercancel", y.onCancel, !0), v.addEventListener("keydown", y.onKey, !0), g.addEventListener("lostpointercapture", y.onLost);
      try {
        g.setPointerCapture(h.pointerId);
      } catch {
      }
    }
  }), [c]), d = se((f) => {
    if (!a) return;
    const h = a.geometry.find((x) => x.key === a.key);
    if (!h) return;
    if (f === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = bp(
      a.geometry,
      a.key,
      a.overKey,
      a.deltaY,
      h.height
    ).get(f);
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
const st = "all", On = "All columns", ei = 1, kp = "glide-column-view:v1";
function ti(n) {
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
function Dn(n) {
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
function Ur(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function Ui(n) {
  const e = ti(n);
  if (!e.some((o) => o.defaultVisible === !1 && !o.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((o) => o.locked || o.defaultVisible !== !1).map((o) => o.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((o) => o.key), visible: r, frozen: [] };
}
function xt(n, e, t) {
  const r = ti(n), o = new Map(r.map((M) => [M.key, M])), i = r.map((M) => M.key), s = new Set(i), a = r.filter((M) => M.locked).map((M) => M.key), l = new Set(a), c = new Set(r.filter((M) => M.identity && !M.locked).map((M) => M.key)), u = e ?? (t == null ? void 0 : t.defaultLayout) ?? Ui(r), d = (M, E, R, P, W) => {
    const j = i.filter((X) => !l.has(X)), B = j.filter((X) => P.includes(X) && c.has(X)), $ = j.filter((X) => !B.includes(X)), _ = [...a, ...B, ...$], F = [..._];
    return Gi(
      r,
      o,
      a,
      c,
      F,
      _,
      B,
      { mode: M, order: [], visible: null, frozen: B, ...W ? { widths: W } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const M = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((R) => typeof R == "string") : [], E = Dn(u == null ? void 0 : u.widths);
    return d("all", [], null, M, E);
  }
  const f = Array.isArray(u.order) ? u.order.filter((M) => typeof M == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((M) => typeof M == "string") : [], p = Array.isArray(u.frozen) ? u.frozen.filter((M) => typeof M == "string") : [], g = Dn(u.widths), x = /* @__PURE__ */ new Set([...f, ...h]), v = [], y = /* @__PURE__ */ new Set();
  for (const M of f)
    s.has(M) && !y.has(M) && (v.push(M), y.add(M));
  for (const M of h)
    s.has(M) && !y.has(M) && (v.push(M), y.add(M));
  for (const M of i)
    y.has(M) || (v.push(M), y.add(M), x.has(M) || x.add(M));
  const b = /* @__PURE__ */ new Set();
  for (const M of h) s.has(M) && b.add(M);
  for (const M of a) b.add(M);
  if (b.size === 0)
    return xt(r, Ui(r));
  const k = /* @__PURE__ */ new Set();
  for (const M of p)
    c.has(M) && b.has(M) && k.add(M);
  const w = Sp(v, a, b, k, c), C = w.filter((M) => b.has(M)), z = w.filter((M) => k.has(M) && b.has(M) && !l.has(M)), S = w;
  return Gi(
    r,
    o,
    a,
    c,
    C,
    S,
    z,
    {
      mode: "custom",
      order: S,
      visible: C,
      frozen: z,
      ...g ? { widths: g } : {}
    }
  );
}
function Sp(n, e, t, r, o) {
  const i = e.filter((d) => t.has(d)), s = new Set(i), a = n.filter((d) => r.has(d) && o.has(d) && t.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    o.has(d) && t.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...i, ...a]), u = n.filter((d) => !c.has(d));
  return [...i, ...a, ...u];
}
function Gi(n, e, t, r, o, i, s, a) {
  const l = new Set(o), c = new Set(s), u = new Set(t), d = i.map((v, y) => {
    const b = e.get(v);
    return b ? {
      spec: b,
      visible: l.has(v),
      frozen: c.has(v) && !u.has(v),
      orderIndex: y
    } : null;
  }).filter((v) => v != null), f = d.filter((v) => v.visible), h = d.filter((v) => !v.visible), p = t.filter((v) => l.has(v)), g = s.filter((v) => l.has(v)), x = [...p, ...g];
  return {
    specs: n,
    ordered: d,
    visible: f,
    visibleKeys: f.map((v) => v.spec.key),
    hidden: h,
    hiddenKeys: h.map((v) => v.spec.key),
    hiddenCount: h.length,
    lockedKeys: p,
    frozenKeys: g,
    pinnedKeys: x,
    pinnedCount: x.length,
    layout: a
  };
}
function ng(n, e) {
  const t = Dn(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function ur(n, e, t, r, o) {
  return xt(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...o ? { widths: o } : {}
  }).layout;
}
function dr(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function rg(n, e, t, r) {
  const o = xt(e, n), i = o.ordered.find((u) => u.spec.key === t);
  if (!i) return o.layout;
  if (i.spec.locked && r !== !0) return n ?? o.layout;
  const s = r ?? !i.visible;
  if (s === i.visible || !s && o.visibleKeys.length <= 1) return n ?? o.layout;
  const a = new Set(o.visibleKeys);
  s ? a.add(t) : a.delete(t);
  const l = dr(o), c = l.filter((u) => a.has(u));
  return ur(e, l, c, o.frozenKeys, n == null ? void 0 : n.widths);
}
function og(n, e, t) {
  const r = xt(e, n), o = new Set(t), i = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && o.has(c.spec.key) && (i.add(c.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const a = dr(r), l = a.filter((c) => i.has(c));
  return ur(e, a, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Cp(n, e) {
  const t = xt(e, n);
  return xt(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Mp(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], o = [], i = [];
  for (const a of n.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : t.has(l) ? o.push(a) : i.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), o.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: o }), i.length > 0 && s.push({ zone: "rest", label: "Columns", columns: i }), s;
}
function ar(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function $n(n, e) {
  const t = ar(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), o = new Set(n.frozenKeys), i = dr(n);
  return t === "frozen" ? i.filter((s) => o.has(s)) : i.filter((s) => !r.has(s) && !o.has(s));
}
function Np(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = ar(n, e), o = ar(n, t);
  if (!r || r !== o || r === "locked") return -1;
  const i = $n(n, e), s = i.indexOf(e), a = i.indexOf(t);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function Ep(n, e, t) {
  const r = $n(n, e), o = r.indexOf(e);
  return o < 0 || t < 0 || t >= r.length || o === t ? 0 : t > o ? 1 : -1;
}
function Tp(n, e, t, r) {
  const o = xt(e, n);
  if (!t || !r || t === r) return n ?? o.layout;
  const i = ar(o, t), s = ar(o, r);
  if (!i || i !== s || i === "locked") return n ?? o.layout;
  const a = $n(o, t), l = a.indexOf(t), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return n ?? o.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, t);
  const d = new Set(o.lockedKeys), f = new Set(o.frozenKeys);
  let h = 0;
  const p = dr(o).map((v) => (i === "frozen" ? f.has(v) : !d.has(v) && !f.has(v)) ? u[h++] : v), g = new Set(o.visibleKeys), x = p.filter((v) => g.has(v));
  return ur(e, p, x, o.frozenKeys, n == null ? void 0 : n.widths);
}
function ig(n, e, t, r) {
  const o = xt(e, n), i = o.ordered.find((c) => c.spec.key === t);
  if (!i || i.spec.locked) return n ?? o.layout;
  const s = $n(o, t), a = s.indexOf(t), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? n ?? o.layout : Tp(n, e, t, s[l]);
}
function sg(n, e, t, r) {
  const o = xt(e, n), i = o.ordered.find((l) => l.spec.key === t);
  if (!i || !i.spec.identity || i.spec.locked || !i.visible || i.frozen === r) return n ?? o.layout;
  const s = new Set(o.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const a = dr(o);
  return ur(e, a, o.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function ag(n, e) {
  const t = xt(e, n), r = ti(e).map((s) => s.key), o = new Set(t.visibleKeys), i = r.filter((s) => o.has(s));
  return ur(e, r, i, t.frozenKeys, n == null ? void 0 : n.widths);
}
function Ap() {
  return {
    id: st,
    name: On,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Rp(n) {
  return [Ap(), ...n.presets.map((e) => ({ ...e, layout: Ur(e.layout) }))];
}
function Ip(n) {
  return Rp({ presets: [...n] });
}
let Xi = 0;
function zp(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Xi += 1, t = `preset-${Date.now().toString(36)}-${Xi.toString(36)}`;
  while (e.has(t));
  return t;
}
function Op(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const o = r.toLowerCase();
  if (o === On.toLowerCase())
    return `“${On}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const i = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === o);
    if (i) return `A preset named “${i.name}” already exists.`;
  }
  return null;
}
function lg(n, e, t, r) {
  const o = e.trim();
  if (!o || o.toLowerCase() === On.toLowerCase())
    return { store: n, preset: null };
  const i = o.toLowerCase(), s = n.presets.find((u) => u.name.trim().toLowerCase() === i), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== st && !n.presets.some((u) => u.id === r) ? r : zp(n)),
    name: o,
    layout: Ur(t)
  }, c = s ? n.presets.map((u) => u.id === s.id ? l : u) : [...n.presets, l];
  return { store: { ...n, presets: c }, preset: l };
}
function cg(n, e, t) {
  const r = t.trim();
  if (!r || e === st || r.toLowerCase() === On.toLowerCase()) return n;
  const o = n.presets.find((s) => s.id === e);
  if (!o) return n;
  const i = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === i) || o.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function ug(n, e) {
  return e === st || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function dg(n, e, t) {
  if (e === st) {
    const i = Cp(n.layout, t);
    return { ...n, layout: Zi(i), activePresetId: st };
  }
  const r = n.presets.find((i) => i.id === e);
  if (!r) return n;
  const o = xt(t, r.layout).layout;
  return { ...n, layout: Zi(o), activePresetId: e };
}
function Zi(n) {
  const { widths: e, ...t } = n;
  return t;
}
function Dp(n) {
  if (!n || n.builtin) return;
  const e = Dn(n.layout.widths);
  return e ? { ...e } : void 0;
}
function $p(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const o of t) if (n[o] !== e[o]) return !1;
  return !0;
}
function Qi(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function fg(n, e, t, r) {
  const o = n.layout;
  if (o.mode === "all") return st;
  const i = Qi(o), s = Dn(r);
  for (const a of e) {
    if (a.builtin || a.id === st) continue;
    const l = xt(t, a.layout).layout;
    if (l.mode === "custom" && Qi(l) === i && $p(Dp(a), s))
      return a.id;
  }
  return null;
}
function Fp(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function hg(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = ((r = o.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(i);
    s || (s = { group: i, columns: [] }, t.set(i, s), e.push(s)), s.columns.push(o);
  }
  return e;
}
const Fo = () => ({
  version: ei,
  layout: null,
  activePresetId: null,
  presets: []
});
function pg() {
  return Fo();
}
function es(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], o = t === "all" ? [] : r(e.order), i = t === "all" ? null : r(e.visible), s = r(e.frozen), a = Dn(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: o,
    visible: i,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function mg(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return Fo();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return Fo();
  const t = e, r = es(t.layout), o = [], i = /* @__PURE__ */ new Set([st]);
  if (Array.isArray(t.presets))
    for (const l of t.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || i.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === On.toLowerCase()) continue;
      const u = es(c.layout);
      u && (i.add(c.id), o.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = t.activePresetId, a = typeof s == "string" && (s === st || o.some((l) => l.id === s)) ? s : null;
  return { version: ei, layout: r, activePresetId: a, presets: o };
}
function gg(n) {
  const e = {
    version: ei,
    layout: n.layout ? Ur(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Ur(t.layout) }))
  };
  return JSON.stringify(e);
}
function yg(n) {
  var i, s;
  const e = (a) => encodeURIComponent(a || ""), t = e(((i = n.userId) == null ? void 0 : i.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), o = e(n.gridKey.trim());
  return `${kp}:${t}:${r}:${o}`;
}
function vg(n, e, t) {
  if (!n || e.length === 0 || t.length === 0) return;
  const r = Math.max(0, Math.min(e.length - 1, Math.trunc(n[0]))), o = Math.max(0, Math.min(e.length - 1, Math.trunc(n[1]))), i = Math.min(r, o), s = Math.max(r, o), a = new Set(e.slice(i, s + 1)), l = [];
  if (t.forEach((d, f) => {
    a.has(d) && l.push(f);
  }), l.length === 0) return;
  const c = l[0], u = l[l.length - 1];
  if (u - c + 1 === l.length) {
    for (let d = c; d <= u; d++)
      if (!a.has(t[d])) return;
    return [c, u];
  }
}
function Pp({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: o, reorderColumn: i } = n, s = D(null), a = Fe(() => new Set(r.lockedKeys), [r.lockedKeys]), l = Fe(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = Fe(() => Mp(r), [r]), f = Fe(() => {
    if (!e.trim()) return d;
    const M = new Set(
      Fp(r.ordered.map((E) => E.spec), e).map((E) => E.key)
    );
    return d.map((E) => ({ ...E, columns: E.columns.filter((R) => M.has(R.spec.key)) })).filter((E) => E.columns.length > 0);
  }, [d, r.ordered, e]), h = se((S, M) => {
    if (a.has(S)) return !1;
    const E = $n(r, S), R = E.indexOf(S), P = R + M;
    return R >= 0 && P >= 0 && P < E.length;
  }, [a, r]), p = D(/* @__PURE__ */ new Map()), g = D(/* @__PURE__ */ new Map()), x = se((S) => p.current.get(S) ?? null, []), [v, y] = te(null), b = se((S, M) => {
    if (i) {
      i(S, M);
      return;
    }
    const E = Np(r, S, M);
    E < 0 || y({ key: S, targetIndex: E, lastLayout: null, lastIndex: null });
  }, [i, r]);
  ie(() => {
    if (!v || v.lastLayout === r.layout) return;
    const M = $n(r, v.key).indexOf(v.key);
    if (M < 0) {
      y(null);
      return;
    }
    if (v.lastIndex !== null && M === v.lastIndex) {
      y(null);
      return;
    }
    const E = Ep(r, v.key, v.targetIndex);
    if (E === 0) {
      y(null);
      return;
    }
    y({ ...v, lastLayout: r.layout, lastIndex: M }), o(v.key, E);
  }, [v, r, o]);
  const [k, w] = te(null);
  ie(() => {
    if (!k) return;
    const S = g.current.get(k);
    if (!S) {
      w(null);
      return;
    }
    S.focus({ preventScroll: !0 }), w(null);
  }, [k, r.visibleKeys]);
  const C = Fe(() => f.flatMap(
    (S) => S.columns.map((M) => ({
      key: M.spec.key,
      zone: S.zone,
      draggable: !a.has(M.spec.key)
    }))
  ), [f, a]), z = wp({
    rows: C,
    rowElement: x,
    onReorder: b
  });
  return /* @__PURE__ */ O("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ O("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ O("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ m(zl, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
        /* @__PURE__ */ m(
          "input",
          {
            ref: s,
            type: "text",
            inputMode: "search",
            value: e,
            onChange: (S) => t(S.target.value),
            placeholder: "Search columns, groups…",
            "aria-label": "Search columns",
            className: `w-full pl-8 pr-8 ${Gn("sm")}`,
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
              var S;
              t(""), (S = s.current) == null || S.focus();
            },
            className: "absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] cursor-pointer",
            children: /* @__PURE__ */ m(us, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ O("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ m(
          tt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.showAll(),
            disabled: u === 0 && r.layout.mode === "all",
            icon: /* @__PURE__ */ m(Or, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Show all columns"
          }
        ),
        /* @__PURE__ */ m(
          tt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ m(Qn, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ m(
          tt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ m(Qn, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: f.length === 0 ? /* @__PURE__ */ m("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((S) => /* @__PURE__ */ O(He.Fragment, { children: [
          /* @__PURE__ */ m(
            "div",
            {
              "data-glide-zone": S.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: S.label
            }
          ),
          S.columns.map((M) => {
            const E = M.spec.key, R = M.spec.label, P = M.visible, W = a.has(E), j = l.has(E), B = P && c <= 1, $ = z.draggingKey === E;
            return /* @__PURE__ */ O(
              "div",
              {
                ref: (_) => {
                  _ ? p.current.set(E, _) : p.current.delete(E);
                },
                "data-glide-order-row": E,
                "data-glide-column-row": E,
                "data-column-zone": S.zone,
                "data-column-visible": P ? "true" : "false",
                "data-dragging": $ ? "true" : void 0,
                "data-drop-target": z.draggingKey && z.overKey === E ? "true" : void 0,
                style: z.rowStyle(E),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${$ ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : P ? "" : "opacity-60"}`,
                children: [
                  W ? /* @__PURE__ */ m("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ m(
                    vp,
                    {
                      ref: (_) => {
                        _ ? g.current.set(E, _) : g.current.delete(E);
                      },
                      label: R,
                      ...z.gripProps(E),
                      onKeyDown: (_) => {
                        if (_.key !== "ArrowUp" && _.key !== "ArrowDown") return;
                        _.preventDefault(), _.stopPropagation();
                        const F = _.key === "ArrowUp" ? -1 : 1;
                        h(E, F) && (o(E, F), w(E));
                      }
                    }
                  ),
                  W ? /* @__PURE__ */ O("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ m("span", { className: "truncate", title: R, children: R }),
                    M.spec.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: M.spec.group })
                  ] }) : /* @__PURE__ */ m(
                    ss,
                    {
                      variant: "plain",
                      checked: P,
                      disabled: B,
                      onChange: (_) => n.toggleColumn(E, _),
                      label: /* @__PURE__ */ O("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ m("span", { className: `truncate ${P ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: R, children: R }),
                        M.spec.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: M.spec.group }),
                        !P && /* @__PURE__ */ m("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  W ? /* @__PURE__ */ O("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ m(Ol, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : M.spec.identity && /* @__PURE__ */ m(
                    tt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: j,
                      disabled: !P,
                      onClick: () => n.setFrozen(E, !j),
                      "aria-label": j ? `Unfreeze ${R}` : `Freeze ${R}`,
                      title: j ? `Unfreeze ${R}` : `Freeze ${R}`,
                      children: j ? /* @__PURE__ */ m(Dl, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ m($l, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              E
            );
          })
        ] }, S.zone))
      }
    )
  ] });
}
function Ja(n) {
  const e = Ip(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === st && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = st);
  const o = r ? e.find((i) => i.id === r) ?? null : null;
  return o ? { presets: e, activeId: o.id, label: o.name } : { presets: e, activeId: null, label: "Custom" };
}
function Lp(n, e, t) {
  const r = n.trim(), o = r.toLowerCase(), i = e.find((s) => s.builtin && s.name.trim().toLowerCase() === o);
  return i && i.id !== st ? `“${i.name}” is reserved for the built-in view.` : Op(r, e, { excludeId: t });
}
function Bp({ open: n, onClose: e, model: t, theme: r }) {
  const o = bt(), i = r ?? (o == null ? void 0 : o.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = t, [d, f] = te(""), [h, p] = te(!1), g = D(null), x = D(0), v = Fe(
    () => Ja(t),
    [t.resolved, t.presets, t.activePresetId]
  ), y = a.hiddenCount, b = a.visibleKeys.length, k = Fe(
    () => v.presets.map((P) => ({
      id: P.id,
      name: P.name,
      builtin: !!P.builtin
    })),
    [v.presets]
  );
  ie(() => {
    n && (f(""), p(!1), g.current = null);
  }, [n]);
  const w = se((P) => {
    p(P), P || (g.current = null);
  }, []), C = se((P) => {
    t.applyPreset(P);
  }, [t]), z = se(() => {
    x.current += 1;
    const P = `draft-view-${Date.now().toString(36)}-${x.current}`;
    return g.current = P, P;
  }, []), S = se((P, W) => {
    const j = v.presets.find((_) => _.id === P);
    if (j && (j.builtin || j.id === st))
      return "Built-in views cannot be renamed.";
    const B = P === g.current && !j, $ = Lp(W, v.presets, B ? null : P);
    if ($) return $;
    B ? (g.current = null, t.savePreset(W.trim())) : t.renamePreset(P, W.trim());
  }, [v.presets, t]), M = se((P) => {
    const W = v.presets.find((j) => j.id === P);
    !W || W.builtin || P === st || t.deletePreset(P);
  }, [v.presets, t]), E = /* @__PURE__ */ O(Mo, { children: [
    /* @__PURE__ */ m(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": y,
        children: y > 0 ? `${y} hidden · ${b} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ m(Lt, { variant: "hero", onClick: e, children: "Done" })
  ] }), R = /* @__PURE__ */ O(
    tt,
    {
      variant: "subtle",
      size: "minimal",
      theme: i,
      "data-glide-current-view-trigger": !0,
      "data-glide-current-view": v.activeId ?? "custom",
      "aria-label": `Current view: ${v.label}`,
      title: "Column views",
      children: [
        /* @__PURE__ */ m("span", { className: "max-w-[220px] truncate", children: v.label }),
        /* @__PURE__ */ m(nn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ m(
    Kr,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ m(fs, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: E,
      children: /* @__PURE__ */ O("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ O("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ m("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ m(
            ml,
            {
              open: h,
              onClose: w,
              items: k,
              activeId: v.activeId ?? "",
              onSelect: C,
              onRename: S,
              onDelete: M,
              onCreate: z,
              closeOnSelect: !0,
              theme: i,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: R
            }
          )
        ] }),
        /* @__PURE__ */ m(
          Pp,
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
function ts() {
  const n = as(yl());
  return /* @__PURE__ */ m(oc.Separator, { className: n.separator });
}
function xg({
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
  const u = bt(), d = o ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, p] = te(!1), [g, x] = te(!1), v = D(null), { resolved: y, canResetWidths: b } = n, k = y.hiddenCount, w = Fe(
    () => Ja(n),
    [n.resolved, n.presets, n.activePresetId]
  ), C = w.presets, z = w.activeId, S = k > 0 ? /* @__PURE__ */ m(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, M = k > 0 ? `${l} — ${k} hidden` : l, E = se(() => {
    p(!1), x(!0);
  }, []), R = se(() => {
    var j;
    const W = (j = v.current) == null ? void 0 : j.querySelector('button, [role="button"]');
    W == null || W.focus(), E();
  }, [E]), P = t ? /* @__PURE__ */ O(
    tt,
    {
      theme: f,
      variant: "subtle",
      title: M,
      "aria-label": M,
      icon: /* @__PURE__ */ m(Or, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        S,
        /* @__PURE__ */ m(nn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ O(
    tt,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: M,
      "aria-label": M,
      icon: /* @__PURE__ */ m(Or, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        S,
        /* @__PURE__ */ m(nn, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ O("span", { ref: v, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ O(
      Zr,
      {
        open: h,
        onOpenChange: p,
        width: "w-64",
        theme: d,
        align: i,
        trigger: P,
        children: [
          /* @__PURE__ */ m(
            _n,
            {
              onClick: R,
              icon: /* @__PURE__ */ m(fs, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ O("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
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
              disabled: k === 0 && y.layout.mode === "all",
              icon: /* @__PURE__ */ m(Or, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ m(
            _n,
            {
              onClick: () => {
                n.resetOrder(), b && n.resetWidths(), p(!1);
              },
              icon: /* @__PURE__ */ m(Qn, { className: "w-3.5 h-3.5 shrink-0" }),
              children: b ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ m(ts, {}),
          /* @__PURE__ */ m(gl, { id: "glide-column-views", label: "Column views", width: "w-64", children: C.map((W) => {
            const j = z === W.id;
            return /* @__PURE__ */ m(
              _n,
              {
                selected: j,
                onClick: () => {
                  n.applyPreset(W.id), p(!1);
                },
                trailing: j ? /* @__PURE__ */ m(Qr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: W.name
              },
              W.id
            );
          }) }),
          e ? /* @__PURE__ */ O(tn, { children: [
            /* @__PURE__ */ m(ts, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ m(
      Bp,
      {
        open: g,
        onClose: () => x(!1),
        model: n,
        theme: f
      }
    )
  ] });
}
export {
  st as ALL_COLUMNS_PRESET_ID,
  On as ALL_COLUMNS_PRESET_NAME,
  tt as Button,
  tg as CardSection,
  al as CheckMark,
  ss as Checkbox,
  Pm as Checklist,
  Jm as ChromeHeader,
  Ym as ContentRow,
  kg as ContextMenu,
  Sg as ContextMenuDivider,
  Cg as ContextMenuItem,
  Mg as ContextMenuSub,
  jo as DATE_TIME_SUPPORTED_OPERATORS,
  Sc as DEFAULT_STAT_EXCLUDED_ROLES,
  Ya as DRAG_ACTIVATION_DISTANCE,
  Ng as DROPDOWN_MAX_HEIGHT,
  Fm as DatePicker,
  Im as DialogProvider,
  vp as DragGrip,
  _n as DropdownItem,
  Zr as DropdownMenu,
  gl as DropdownSubmenu,
  Eg as DropdownThemeContext,
  up as FONTS,
  Bm as FloatingChrome,
  $m as FloatingToggle,
  fp as FontMenu,
  Qm as FormatToolbar,
  Am as FormulaBrowserDialog,
  Tm as FormulaInput,
  Ko as FormulaPreviewContent,
  wo as FormulaPreviewPopover,
  kp as GLIDE_COLUMN_STORE_PREFIX,
  ei as GLIDE_COLUMN_STORE_VERSION,
  ym as GhostValueText,
  Bp as GlideColumnManagerDialog,
  xg as GlideViewMenu,
  Qe as IS_COARSE,
  sl as IS_TOUCH_CAPABLE,
  ml as ItemManagerDropdown,
  Om as LongPressMenuProvider,
  Lr as MORPH_EASE,
  Xt as MORPH_MS,
  Tg as MORPH_OPACITY_MS,
  hl as MenuHighlightContext,
  Ag as MenuSearchContext,
  Kr as Modal,
  Mo as ModalFooter,
  Lt as ModalFooterButton,
  Rg as MorphActionField,
  Ig as MorphSearchField,
  zg as NO_SELECTION_IDS,
  eg as NumberInput,
  am as NumericEntryField,
  Og as PickerField,
  Dg as PopoutWindowContext,
  Zm as RICH_TEXT_STATE_IDLE,
  Lm as RadioList,
  cp as RichTextEditor,
  $g as RowDisclosureButton,
  mp as SCRUB_PX_PER_STEP,
  Xa as SearchMenu,
  qm as SectionHeader,
  _m as Seg,
  Fg as SelectionCheck,
  Pg as SelectionContext,
  Lg as SelectionFooter,
  pm as SelectionStatsBar,
  Um as StructureControls,
  Bg as SubmenuContext,
  Kg as TAB_PILL,
  Bu as TB_BTN,
  Cr as TB_BTN_ICON,
  Ku as TB_DANGER,
  Fs as TB_DIVIDER,
  ju as TB_INPUT,
  Vm as TB_NUM,
  Hu as TB_PICKER,
  Km as TB_ROW_LABEL,
  Wu as TB_SEG,
  jm as TB_TOGGLE,
  Hm as TB_TOGGLE_OFF,
  Wm as TB_TOGGLE_ON,
  cl as TabFace,
  jg as ThemeProvider,
  Wg as ThemeScope,
  Jh as Token,
  Yh as TokenChipView,
  tp as TokenCompounds,
  Mr as ToolButton,
  Jt as Tooltip,
  Hg as ZOOM_FROM,
  fg as activeGlideColumnPresetId,
  tu as addClockMinutes,
  As as applyCalendarOffset,
  dg as applyGlideColumnPreset,
  bs as buildEditCommitBatch,
  Vg as buildSearchMenuRows,
  Ap as builtInAllColumnsPreset,
  _g as buttonCloudOf,
  qg as canEditRecordItem,
  Qo as clampNumber,
  hc as classifyNumericDraft,
  Rs as clockMinutes,
  Yg as cloneOverlayClose,
  U as coarsePx,
  lm as commitEditOperation,
  Jg as composeEditedMultiText,
  Ec as computeSelectionStats,
  Dc as computeSelectionStatsChunked,
  Ug as countHidden,
  Tc as countReducer,
  Em as createCatalogSuggestionProvider,
  bm as createClockAdapter,
  xm as createDateAdapter,
  wm as createDurationAdapter,
  cm as createEditSession,
  sm as createNumericAdapter,
  Ui as defaultGlideColumnLayout,
  fm as defaultSelectionStatReducers,
  $c as defaultSelectionStatView,
  ug as deleteGlideColumnPreset,
  er as editCellKey,
  pg as emptyGlideColumnStore,
  Hi as enterTarget,
  Xm as escapeHtml,
  eu as formatClockTime,
  iu as formatDateTimeOperator,
  vm as formatDateValue,
  nu as formatDurationValue,
  ms as formatNumericOperator,
  Gg as formatPickerValues,
  Mn as formulaCatalogCategory,
  Co as formulaCatalogGroups,
  fu as formulaDecorationSegments,
  zs as formulaFragmentAt,
  Xg as frameFromParts,
  Zg as getCoarseScale,
  as as getDropdownClasses,
  Qg as getHardwareKeyboard,
  ey as getLastPointerType,
  Lc as ghostCanReset,
  gm as ghostOriginLabel,
  Pc as ghostPresentation,
  Bc as ghostResetLabel,
  Fc as ghostValue,
  mm as ghostValueFromLayer,
  Rp as glideColumnPresetList,
  Np as glideColumnReorderTargetIndex,
  yg as glideColumnStoreKey,
  $n as glideColumnZoneKeys,
  ar as glideColumnZoneOfKey,
  Mp as glideColumnZones,
  Op as glidePresetNameError,
  Dp as glidePresetWidths,
  om as glideRowTheme,
  hg as groupGlideColumns,
  ty as groupSelectionState,
  lr as hasNumericSnapshotToken,
  ny as hasPickerMatch,
  Gn as inputCls,
  du as insertFormulaText,
  xp as isDragActivated,
  By as isGlideCellSelectable,
  jt as isImeConfirm,
  Iu as isInteractiveElement,
  wn as isLinkedBoundary,
  ry as isPhoneViewport,
  bo as isTouchLike,
  ws as iterateSelectionCells,
  oy as lastPickerSegment,
  Do as linkedParentOf,
  iy as matchSearchItem,
  zc as maxReducer,
  Rc as meanReducer,
  um as medianReducer,
  sy as menuAttributesOf,
  Xr as menuThemeOf,
  Ic as minReducer,
  ig as moveGlideColumn,
  Xh as nearestChainEdge,
  Ji as nearestDragTarget,
  ay as nearestOverlayOrigin,
  Ep as nextGlideColumnMove,
  vs as normalizeEditOperation,
  ti as normalizeGlideColumnSpecs,
  Et as normalizeNumericExpression,
  _a as normalizeSpaces,
  tl as observeFrame,
  ly as orderByCatalogue,
  cy as overlayMorphEnabled,
  Xc as parseCalendarOffset,
  Qc as parseClockInput,
  Gc as parseDateInput,
  Wo as parseDurationInput,
  mg as parseGlideColumnStore,
  uy as parseSearchTags,
  ou as parseTypedMathInput,
  dy as pickerCommittedKeys,
  fy as pickerItemKey,
  hy as pickerItemLabel,
  py as pickerSegments,
  km as planDateTimeEntry,
  Cm as planDateTimeMath,
  Mm as planDateTimeMathAcrossTargets,
  Sm as planDateTimePaste,
  wc as planEditOperation,
  ys as planNumericEntry,
  im as planNumericPaste,
  my as playOverlayClose,
  gy as playOverlayOpen,
  Wi as preprocessTokenHtml,
  Ip as presetListFor,
  uu as previewTypedMath,
  Oc as rangeReducer,
  nl as readFrame,
  vg as remapGlideSpan,
  cg as renameGlideColumnPreset,
  Tp as reorderGlideColumn,
  ag as resetGlideColumnOrder,
  Zh as resolveCompoundArrow,
  hu as resolveFormulaBrowserAction,
  xt as resolveGlideColumns,
  yy as resolvePickerSegment,
  vy as resolvePickerText,
  xy as resolveRecordEdit,
  og as revealGlideColumns,
  fl as revealRowInScroller,
  by as safeAreaInsets,
  wy as sameSelection,
  Vh as sanitizeRichText,
  lg as saveGlideColumnPreset,
  gp as scrubbedValue,
  Os as searchFormulaCatalog,
  Fp as searchGlideColumns,
  ky as searchMenuContent,
  ll as segModeOf,
  Mc as selectionStatsRanges,
  gg as serializeGlideColumnStore,
  Sy as setCoarseScale,
  sg as setGlideColumnFrozen,
  Cy as setSelected,
  Cp as showAllGlideColumns,
  ng as snapshotGlideColumnLayout,
  Nm as splitFormulaEntry,
  pp as steppedValue,
  Ut as stripFormulaEntryPrefix,
  Gm as stripRichText,
  _h as stripTokenWrappers,
  si as substituteNumericSnapshotTokens,
  Ac as sumReducer,
  rg as toggleGlideColumn,
  My as toggleSelected,
  Rt as tokenChainAt,
  kn as tokenChainAtBoundary,
  Uh as tokenIndexAt,
  sr as tokenKey,
  Gh as tokenLinkFlags,
  Qh as tokenSpaceMarkerRanges,
  dm as uniqueCountReducer,
  Ny as unknownPickerValues,
  Ey as useCoarse,
  Ty as useCoarseItemTap,
  wt as useCoarseScale,
  Bo as useCoarseSize,
  ns as useCurrentDocument,
  Lo as useCurrentWindow,
  Rm as useDialog,
  Ua as useDropdownPosition,
  yl as useDropdownTheme,
  hm as useGlideSelectionStats,
  Ay as useHardwareKeyboard,
  is as useInputSize,
  Ry as useItemSize,
  bt as useKitTheme,
  il as useLastPointerType,
  zm as useLongPressOptOut,
  Iy as useMenuHighlight,
  zy as useMenuSearch,
  Ga as useOverlayMorph,
  Oy as usePopoutWindow,
  Gr as usePortalTarget,
  Dy as useRevealRowOnOpen,
  $y as useSelection,
  Fy as useSelectionContext,
  Lu as useSlidingPill,
  Dm as useTouchMode,
  wp as useVerticalDragReorder,
  bp as verticalDragTransforms,
  Py as visualViewportBox,
  Ky as withGlideCellSelectable
};
