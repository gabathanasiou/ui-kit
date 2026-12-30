"use client";
import { a as is, c as Ur, u as wt, y as Za, z as Qa, A as $t, B as et, D as Ko, E as kt, F as jo, H as X, J as Mn, K as Xr, S as el, L as tl, N as nl, O as rl, Q as ii, T as tn, U as Pr, V as ol, W as il, X as sl, Y as ss, Z as al, _ as Wo, $ as as, a0 as ls, a1 as Co, a2 as ll, I as cl, a3 as ul, a4 as dl, a5 as fl, a6 as hl, a7 as pl, a8 as ml, a9 as gl, aa as yl, ab as cs, ac as Zr, ad as Hn, ae as rt, af as vl, ag as xl, ah as bl } from "./chunks/RowDisclosure-w16HImDM.js";
import { C as Ag, j as Rg, h as Ig, ai as Og, aj as zg, ak as Dg, l as $g, m as Fg, G as Pg, n as Lg, o as Bg, p as Kg, f as jg, e as Wg, al as _g, am as Hg, b as Vg, M as Yg, an as qg, P as Jg, ao as Gg, R as Ug, ap as Xg, aq as Zg, ar as Qg, as as ey, at as ty, au as ny, av as ry, aw as oy, ax as iy, ay as sy, az as ay, aA as ly, aB as cy, aC as uy, d as dy, q as fy, aD as hy, aE as py, aF as my, aG as gy, k as yy, t as vy, v as xy, w as by, g as wy, aH as ky, aI as Sy, i as Cy, aJ as My, aK as Ny, aL as Ey, aM as Ty, aN as Ay, x as Ry, aO as Iy, aP as Oy, aQ as zy, aR as Dy, aS as $y, aT as Fy, aU as Py, aV as Ly, aW as By, r as Ky, aX as jy, aY as Wy, aZ as _y, a_ as Hy, a$ as Vy, b0 as Yy, b1 as qy, b2 as Jy, s as Gy, b3 as Uy, b4 as Xy, b5 as Zy, b6 as Qy, b7 as ev, b8 as tv, b9 as nv, ba as rv, bb as ov, bc as iv, bd as sv, be as av, bf as lv } from "./chunks/RowDisclosure-w16HImDM.js";
import { jsxs as $, jsx as m, Fragment as Yt } from "react/jsx-runtime";
import Ye, { useState as oe, useRef as D, useEffect as le, useId as sn, useMemo as Ie, useLayoutEffect as dt, useCallback as ae, useImperativeHandle as us, useContext as wl, createContext as kl } from "react";
import * as Ut from "@radix-ui/react-dialog";
import { Check as Qr, Copy as ds, RotateCcw as Zn, BookOpen as Sl, X as fs, CornerDownLeft as si, ChevronLeft as Cl, ChevronRight as hs, ArrowUp as Ml, ArrowDown as Nl, CopyPlus as El, Trash2 as Tl, ChevronDown as an, Underline as Al, Strikethrough as Rl, RemoveFormatting as Il, Link as Ol, ChevronUp as zl, GripVertical as Dl, Search as $l, Eye as Or, Lock as Fl, PinOff as Pl, Pin as Ll, Columns3 as ps } from "lucide-react";
import { createPortal as eo } from "react-dom";
import { useFloating as Bl, autoUpdate as Kl, offset as jl, flip as Wl, shift as _l } from "@floating-ui/react-dom";
import { mergeAttributes as Hl, ReactNodeViewRenderer as Vl, NodeViewWrapper as Yl, useEditor as ql, EditorContent as Jl } from "@tiptap/react";
import { PluginKey as St, Plugin as At, Selection as Nn, TextSelection as Qe, NodeSelection as st, AllSelection as Gl } from "@tiptap/pm/state";
import { DecorationSet as Vn, Decoration as ms } from "@tiptap/pm/view";
import Ul from "@tiptap/starter-kit";
import Xl from "@tiptap/extension-placeholder";
import { TextStyle as Zl, FontFamily as Ql, FontSize as ec } from "@tiptap/extension-text-style";
import tc from "@tiptap/extension-color";
import nc from "@tiptap/extension-link";
import rc from "@tiptap/extension-underline";
import oc from "@tiptap/suggestion";
import { Mention as ic } from "@tiptap/extension-mention";
import { createRoot as sc } from "react-dom/client";
import { j as uv, k as dv } from "./chunks/roles-BkDH3g0c.js";
import * as ac from "@radix-ui/react-dropdown-menu";
const lc = 0.88;
function ai(n) {
  const e = n.replace("#", ""), t = e.length === 3 ? e.split("").map((r) => r + r).join("") : e;
  return /^[0-9a-f]{6}$/i.test(t) ? [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)] : null;
}
function cc(n, e, t) {
  const r = ai(n), o = ai(e);
  if (!r || !o) return e;
  const i = (s) => Math.round(r[s] * t + o[s] * (1 - t));
  return `#${[0, 1, 2].map((s) => i(s).toString(16).padStart(2, "0")).join("")}`;
}
function um(n) {
  const e = typeof (n == null ? void 0 : n.background) == "string" ? n.background.trim() : "", t = typeof (n == null ? void 0 : n.color) == "string" ? n.color.trim() : "", r = e || "#ffffff", o = t || "#000000";
  return {
    bgCell: r,
    bgCellMedium: cc(r, o, lc),
    textDark: o
  };
}
const uc = /^[0-9\s.()+\-*/×÷−]*$/, gs = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/, dc = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)[eE][+-]?\d+$/;
function Tt(n) {
  return String(n ?? "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
}
function ys(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n === "-" ? "−" : "+";
}
function ar(n) {
  return /\b(?:CELL|ME)\b/i.test(String(n ?? ""));
}
function fc(n) {
  const t = String(n === 0 ? 0 : n);
  if (!/[eE]/.test(t)) return t;
  const r = t.startsWith("-"), o = r ? t.slice(1) : t, [i, s] = o.toLowerCase().split("e"), a = Number(s), [l, c = ""] = i.split("."), u = `${l}${c}`, d = l.length + a;
  let f;
  return d <= 0 ? f = `0.${"0".repeat(-d)}${u}` : d >= u.length ? f = `${u}${"0".repeat(d - u.length)}` : f = `${u.slice(0, d)}.${u.slice(d)}`, r ? `-${f}` : f;
}
function li(n, e) {
  const t = String(n ?? "");
  if (!ar(t)) return { ok: !0, expression: t };
  if (typeof e != "number" || !Number.isFinite(e))
    return {
      ok: !1,
      error: { code: "missing-snapshot", message: "No current value is available for this cell." }
    };
  const r = fc(e);
  return { ok: !0, expression: t.replace(/\b(?:CELL|ME)\b/gi, `(${r})`) };
}
function vr(n) {
  const e = n.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e) || !uc.test(e) ? !1 : /\d/.test(e) || ar(n);
}
function hc(n) {
  return gs.test(Tt(n).trim());
}
function pc(n) {
  return ar(n) || /[+\-*/()]/.test(n);
}
function ci(n) {
  const e = n[0];
  if (!e) return null;
  const t = e === "×" ? "*" : e === "÷" ? "/" : e === "−" ? "-" : e === "+" || e === "-" || e === "*" || e === "/" ? e : null;
  return t ? { operator: t, rest: n.slice(1).trim() } : null;
}
function ui(n, e, t) {
  const r = Tt(e).trim();
  return {
    kind: "arithmetic",
    raw: n,
    expression: r,
    usesSnapshot: ar(r),
    ...t ? { explicit: !0 } : {}
  };
}
function di(n, e, t, r) {
  const o = Tt(t).trim();
  return {
    kind: "adjustment",
    raw: n,
    operator: e,
    operand: o,
    usesSnapshot: ar(o),
    ...r ? { explicit: !0 } : {}
  };
}
function mc(n) {
  if (dc.test(Tt(n))) return !1;
  const e = n.replace(/\b(?:CELL|ME)\b/gi, "");
  return /[A-Za-z_@]/.test(e);
}
function gc(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { kind: "empty", raw: t };
  if (e.explicit === "formula")
    return { kind: "formula", raw: t, expression: t.replace(/^=\s*/, "").trim(), explicit: !0 };
  if (e.explicit === void 0 && t.startsWith("="))
    return { kind: "formula", raw: t, expression: t.replace(/^=\s*/, "").trim() };
  if (e.explicit === "adjustment") {
    const o = ci(t);
    return o ? !o.rest || vr(o.rest) ? di(t, o.operator, o.rest, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 } : { kind: "formula", raw: t, expression: t, explicit: !0 };
  }
  if (e.explicit === "arithmetic")
    return vr(t) ? ui(t, t, !0) : { kind: "formula", raw: t, expression: t, explicit: !0 };
  const r = ci(t);
  if (r && r.operator !== "-")
    return e.directOperator === "literal" ? { kind: "literal", raw: t, text: t } : !r.rest || vr(r.rest) ? di(t, r.operator, r.rest, !1) : { kind: "formula", raw: t, expression: Tt(t) };
  if (vr(t)) {
    const o = Tt(t).trim();
    return hc(o) ? { kind: "literal", raw: t, text: o } : pc(o) ? ui(t, o, !1) : { kind: "literal", raw: t, text: t };
  }
  return mc(t) ? { kind: "formula", raw: t, expression: t } : { kind: "literal", raw: t, text: t };
}
function yc(n) {
  const e = Tt(String(n ?? "")).trim();
  if (!e) return { ok: !1, code: "invalid-expression", message: "Enter a number." };
  if (!gs.test(e))
    return { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-expression", message: "Enter a valid number." };
}
function vs(n) {
  if (!Number.isFinite(n)) return String(n);
  const e = Math.round(n * 1e8) / 1e8;
  return String(Object.is(e, -0) ? 0 : e);
}
const vc = /* @__PURE__ */ new Set([
  "invalid-expression",
  "incomplete-expression",
  "division-by-zero",
  "non-finite",
  "missing-snapshot",
  "out-of-range",
  "host-rejected"
]);
function Wn(n, e) {
  var o;
  const t = n.code && vc.has(n.code) ? n.code : "host-rejected", r = ((o = n.message) == null ? void 0 : o.trim()) || e;
  return { code: t, message: r };
}
function uo(n) {
  return n === 0 ? 0 : n;
}
function fi(n, e) {
  return n.serialize ? n.serialize(e) : vs(e);
}
function hi(n) {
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
function xc(n) {
  return n === "*" ? "Type a number to multiply by." : n === "/" ? "Type a number to divide by." : n === "-" ? "Type an amount to subtract." : "Type an amount to add.";
}
function bc(n, e, t) {
  const r = e === "+" ? n + t : e === "-" ? n - t : e === "*" ? n * t : n / t;
  return Number.isFinite(r) ? r : null;
}
function wc(n, e, t, r) {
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
    const v = n.parseLiteral ? n.parseLiteral(e.raw) : yc(e.raw);
    if (!v.ok)
      return {
        draft: e,
        target: {
          ...o,
          status: "invalid",
          error: Wn(v, "Enter a valid number.")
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
    const b = uo(v.value);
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
    const v = Tt(e.expression).trim(), b = li(v, t.snapshot);
    if (!b.ok)
      return {
        draft: e,
        target: { ...o, status: "invalid", error: b.error, usesSnapshot: e.usesSnapshot }
      };
    const k = hi(b.expression);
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
          error: Wn(w, "Enter a valid calculation."),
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
      const F = n.constrain(C, { kind: "arithmetic", targetKey: t.key });
      if (!F.ok)
        return {
          draft: e,
          target: {
            ...o,
            status: "invalid",
            error: Wn(F, "Enter a valid result."),
            usesSnapshot: e.usesSnapshot
          }
        };
      if (C = F.value, !Number.isFinite(C))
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
    C = uo(C);
    const A = n.format(C), S = {
      left: v,
      right: "",
      result: A,
      text: `${v} → ${A}`
    }, M = typeof t.snapshot == "number" && Number.isFinite(t.snapshot), O = e.usesSnapshot && M ? `This cell = ${n.format(t.snapshot)}` : void 0;
    return {
      draft: e,
      target: {
        ...o,
        status: "valid",
        computed: !0,
        value: C,
        text: fi(n, C),
        display: A,
        equation: S,
        ...O ? { detail: O } : {},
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
        error: { code: "incomplete-expression", message: xc(i) },
        usesSnapshot: e.usesSnapshot
      }
    };
  const a = li(s, t.snapshot);
  if (!a.ok)
    return {
      draft: e,
      target: { ...o, status: "invalid", operator: i, error: a.error, usesSnapshot: e.usesSnapshot }
    };
  const l = hi(a.expression);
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
        error: Wn(u, "Enter a valid adjustment."),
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
  const d = bc(t.snapshot, i, u.value);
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
    const v = n.constrain(f, {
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
          error: Wn(v, "Enter a valid result."),
          usesSnapshot: e.usesSnapshot
        }
      };
    if (f = v.value, !Number.isFinite(f))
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
  f = uo(f);
  const h = n.format(f), p = t.baseLabel ?? n.format(t.snapshot), g = `${ys(i)} ${s}`, y = {
    left: p,
    operator: i,
    right: g,
    result: h,
    text: `${p} ${g} → ${h}`
  }, x = e.usesSnapshot ? `This cell = ${n.format(t.snapshot)}` : void 0;
  return {
    draft: e,
    target: {
      ...o,
      status: "valid",
      computed: !0,
      value: f,
      text: fi(n, f),
      display: h,
      equation: y,
      ...x ? { detail: x } : {},
      operator: i,
      usesSnapshot: e.usesSnapshot
    }
  };
}
function fo(n, e, t) {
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
function xs(n, e, t, r = {}) {
  const o = String(e ?? "").trim(), i = r.directOperator ?? n.directOperator ?? "adjustment", s = gc(o, { ...r, directOperator: i });
  if (s.kind === "empty") return fo(s, o, "empty");
  if (s.kind === "formula") {
    const v = fo(s, o, "formula");
    return v.targets = t.map((b) => ({
      key: b.key,
      snapshot: b.snapshot,
      raw: o,
      kind: "formula",
      status: "formula",
      computed: !1
    })), v;
  }
  if (t.length === 0) return fo(s, o, "empty");
  const l = t.map((v) => wc(n, s, v, s.raw)).map((v) => v.target), c = l.find((v) => v.status === "invalid"), u = l.find((v) => v.status === "incomplete"), d = l.every((v) => v.status === "valid"), f = l[0], h = c ? "invalid" : u ? "incomplete" : d ? "valid" : "empty", p = {}, g = {};
  if (d)
    for (const v of l)
      v.value === void 0 || v.text === void 0 || (p[v.key] = v.value, g[v.key] = v.text);
  const y = c ?? u;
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
    ...y != null && y.error ? { error: y.error } : {}
  };
}
function dm(n, e, t = {}) {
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
    const f = xs(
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
function fm(n = {}) {
  const e = {
    evaluate: n.evaluate ?? ((t) => {
      const r = Number(Tt(t));
      return Number.isFinite(r) ? { ok: !0, value: r } : { ok: !1, code: "invalid-expression", message: "Enter a valid calculation." };
    }),
    format: n.format ?? vs
  };
  return n.parseLiteral && (e.parseLiteral = n.parseLiteral), n.constrain && (e.constrain = n.constrain), n.directOperator && (e.directOperator = n.directOperator), n.serialize && (e.serialize = n.serialize), e;
}
function to({ preview: n, errorId: e, errorIsResult: t, placement: r }) {
  const o = n.error;
  return /* @__PURE__ */ $(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": o ? "true" : "false",
      className: r === "below" ? "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 text-xs leading-snug",
      children: [
        n.equation && /* @__PURE__ */ $("span", { className: "min-w-0 break-words tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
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
function Lr({ open: n, anchorRef: e, preview: t, errorId: r, errorIsResult: o }) {
  const [i, s] = oe(null), a = D(null), l = is(), u = Ur() ?? (l == null ? void 0 : l.body) ?? null, d = wt();
  le(() => {
    n || s(null);
  }, [n]), Za({
    anchorRef: e,
    panelRef: a,
    open: n,
    maxHeight: 220,
    gap: 10,
    onPosition: s
  });
  const f = Qa({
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
        children: /* @__PURE__ */ m(to, { preview: t, errorId: r, errorIsResult: o, placement: "popover" })
      }
    ),
    u
  );
}
function kc(n, e, t, r, o, i) {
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
        result: `${o ?? (typeof r == "number" && Number.isFinite(r) ? e.format(r) : "")} ${ys(d)} …`,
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
function hm({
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
  bare: y = !1,
  className: x,
  inputClassName: v,
  inputStyle: b,
  previewPlacement: k = "popover",
  showLiteralPreview: w = !1,
  literalEnterMovement: C = "next-row",
  blockInvalidComputed: A = !0,
  commitOnBlur: S = !1,
  testId: M
}) {
  const O = D(null), F = D(!1), j = sn(), _ = i == null ? void 0 : i.explicit, I = i == null ? void 0 : i.directOperator, z = Ie(
    () => xs(
      t,
      n,
      [{
        key: "field",
        snapshot: r ?? null,
        ...o !== void 0 ? { baseLabel: o } : {}
      }],
      {
        ..._ !== void 0 ? { explicit: _ } : {},
        ...I !== void 0 ? { directOperator: I } : {}
      }
    ),
    [t, n, r, o, _, I]
  ), { preview: P, error: Y } = kc(
    z,
    t,
    n,
    r,
    o,
    w
  ), L = !!P && !h && !f, U = !!(P != null && P.error) && P.error === P.result, se = z.kind === "arithmetic" || z.kind === "adjustment", W = A && se && (z.status === "invalid" || z.status === "incomplete");
  dt(() => {
    if (!u || h || f) return;
    const B = O.current;
    B && (B.focus(), d ? B.select() : B.setSelectionRange(B.value.length, B.value.length));
  }, []);
  const Z = (B) => {
    if (h || f || W || F.current) return;
    F.current = !0;
    const q = z.targets[0];
    s == null || s({
      draft: n,
      kind: z.kind,
      status: z.status,
      ...(q == null ? void 0 : q.value) !== void 0 ? { value: q.value } : {},
      ...(q == null ? void 0 : q.text) !== void 0 ? { text: q.text } : {},
      computed: !!(q != null && q.computed),
      movement: B
    });
  }, Ne = (B) => {
    if (!(h || f) && (l == null ? void 0 : l(B)) !== !0) {
      if (B.key === "Escape") {
        B.preventDefault(), B.stopPropagation(), F.current = !0, a == null || a();
        return;
      }
      if (B.key === "Enter" && !B.shiftKey) {
        if (B.preventDefault(), B.stopPropagation(), $t(B) || W) return;
        const q = z.kind === "literal" || z.kind === "formula" || z.kind === "empty" ? C : "stay";
        Z(q);
        return;
      }
      if (B.key === "Tab") {
        if (B.preventDefault(), B.stopPropagation(), W) return;
        Z(B.shiftKey ? "prev-col" : "next-col");
      }
    }
  }, Ve = y ? `w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${v ?? ""}` : `w-full min-w-0 tabular-nums ui-input disabled:cursor-not-allowed disabled:opacity-50 read-only:cursor-default ${et ? "ui-touch-editable" : ""} ${v ?? ""}`, ve = y ? {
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
  }, ee = /* @__PURE__ */ m(
    "textarea",
    {
      ref: O,
      rows: 1,
      wrap: "off",
      "data-numeric-entry": "",
      "data-numeric-kind": z.kind,
      "data-numeric-status": z.status,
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
      "aria-invalid": L && Y ? !0 : void 0,
      "aria-describedby": L && (P != null && P.error) ? j : void 0,
      placeholder: g,
      className: Ve,
      style: ve,
      onChange: (B) => {
        F.current = !1, e(B.target.value);
      },
      onKeyDown: Ne,
      onBlur: () => {
        c == null || c(), S && !W && Z("stay");
      }
    }
  );
  return y ? /* @__PURE__ */ $(Yt, { children: [
    ee,
    k === "popover" && L && P && /* @__PURE__ */ m(
      Lr,
      {
        open: !0,
        anchorRef: O,
        preview: P,
        errorId: j,
        errorIsResult: U
      }
    )
  ] }) : /* @__PURE__ */ $("div", { className: `flex min-w-0 flex-col gap-1 ${x ?? ""}`, children: [
    ee,
    k === "below" && L && P && /* @__PURE__ */ m(
      to,
      {
        preview: P,
        errorId: j,
        errorIsResult: U,
        placement: "below"
      }
    ),
    k === "popover" && L && P && /* @__PURE__ */ m(
      Lr,
      {
        open: !0,
        anchorRef: O,
        preview: P,
        errorId: j,
        errorIsResult: U
      }
    )
  ] });
}
function Qn(n) {
  return `${n.rowKey}\0${n.colKey}`;
}
function Mo(n) {
  const e = /* @__PURE__ */ new Map(), t = [...n.rowKeys], r = n.columns.map((a) => ({ ...a })), o = n.locked, i = new Set(t), s = new Map(r.map((a) => [a.key, a]));
  return {
    revision: n.revision,
    rowKeys: t,
    columns: r,
    ...o !== void 0 ? { locked: o } : {},
    readValue(a, l) {
      const c = Qn({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = i.has(a) && s.has(l) ? n.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function bn(n) {
  const e = /* @__PURE__ */ new Map();
  for (const t of n) {
    const r = Qn(t);
    e.has(r) && e.delete(r), e.set(r, t);
  }
  return [...e.values()];
}
function bs(n, e) {
  const t = (c, u, d) => ({
    rowKey: c.rowKey,
    colKey: c.colKey,
    rawValue: u,
    provenance: d
  });
  if (n.kind === "edit")
    return [t(n, n.rawValue, "edit")];
  if (n.kind === "clear")
    return bn(n.cells.map((c) => t(c, "", "clear")));
  if (n.kind === "cut")
    return bn(n.cells.map((c) => t(c, "", "cut")));
  if (n.kind === "fill")
    return bn(n.cells.map((c) => t(c, n.rawValue, "fill")));
  if (n.kind === "relative")
    return bn(n.entries.map((c) => t(c, c.rawValue, "relative")));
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
  return bn(l);
}
function Sc(n) {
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
function ws(n, e, t, r, o = (i) => e.readValue(i.rowKey, i.colKey)) {
  const i = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = bn(n);
  for (const f of l) {
    const h = Qn(f), p = o(f), g = s.get(f.colKey), y = {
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
        target: { ...y, status: "invalid", code: "missing-target", message: b }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: "missing-target", message: b, rawValue: f.rawValue });
      continue;
    }
    if (e.locked) {
      a.drafts.push({
        target: { ...y, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (g.editable === !1) {
      a.drafts.push({
        target: { ...y, status: "protected", code: "column-readonly", message: "This column is protected." }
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
        a.drafts.push({ target: { ...y, status: "protected", code: w, message: C } });
        continue;
      }
    }
    const x = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: p,
      snapshot: e
    }, v = t.parse ? t.parse(f.rawValue, x) : { ok: !0, value: f.rawValue };
    if (!v.ok) {
      const b = v.code ?? "invalid-value";
      a.drafts.push({
        target: { ...y, status: "invalid", code: b, message: v.error }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: b, message: v.error, rawValue: f.rawValue });
      continue;
    }
    a.drafts.push({
      target: { ...y, status: "valid", value: v.value },
      parsedEntry: { ...x, value: v.value }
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
        const y = g.rowKey ?? null, x = g.colKey ?? null, v = y !== null && x !== null ? a.drafts.find((b) => b.parsedEntry && b.target.rowKey === y && b.target.colKey === x) : void 0;
        if (v && v.parsedEntry) {
          p = !0;
          const b = g.code ?? "rejected";
          v.target.status = "invalid", v.target.code = b, v.target.message = g.message, v.parsedEntry = void 0, a.diagnostics.push({
            rowKey: v.target.rowKey,
            colKey: v.target.colKey,
            code: b,
            message: g.message,
            rawValue: v.target.rawValue
          });
        } else
          a.batchError = f.message ?? g.message;
      }
      !p && !f.message && h.length === 0 ? a.batchError = "Edit operation rejected." : !p && f.message && (a.batchError = f.message);
    }
  }
  const u = Sc(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return t.preview && d.length > 0 && u.batchError === null && (u.preview = t.preview(u, d)), u;
}
function Cc(n, e, t = {}) {
  const r = Mo(e), o = bs(n, r);
  return ws(o, r, t, n.kind, (i) => r.readValue(i.rowKey, i.colKey));
}
function ks(n) {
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
function pm(n, e, t) {
  var o;
  const r = Cc(n, e, t);
  return r.ok ? (t.commit(ks(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((o = r.diagnostics[0]) == null ? void 0 : o.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function ho(n, e) {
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
function Mc(n, e) {
  if (n.length !== e.length) return !1;
  for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return !1;
  return !0;
}
function mm(n, e) {
  let t = Mo(n);
  const r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? ho(t.revision, i ?? "edit") : ws(
    [...r.values()],
    t,
    e,
    i ?? "edit",
    (y) => t.readValue(y.rowKey, y.colKey)
  ), u = (y) => {
    const x = [];
    for (const v of y.targets)
      v.status !== "protected" && x.push(v.key);
    return x;
  }, d = (y) => {
    var v;
    const x = u(y);
    return Mc(x, s) ? s : (s = x, (v = e.onDirtyChange) == null || v.call(e, [...x]), x);
  }, f = () => {
    for (const y of [...o]) y();
  }, h = (y) => {
    l = { ...l, ...y };
  }, p = (y = l.status, x = l.conflict) => {
    const v = c(), b = d(v);
    return h({ plan: v, status: y, conflict: x, revision: t.revision, dirtyKeys: [...b] }), f(), v;
  };
  l = {
    status: "editing",
    revision: t.revision,
    plan: ho(t.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const g = (y) => ({
    ok: !1,
    reason: y,
    plan: l.plan,
    ...l.plan.batchError ? { error: l.plan.batchError } : {}
  });
  return {
    getState: () => l,
    subscribe(y) {
      return o.add(y), () => {
        o.delete(y);
      };
    },
    stage(y) {
      if (l.status === "committed" || l.status === "cancelled")
        throw new Error("Edit session is finished.");
      const x = bs(y, t);
      for (const v of x) {
        const b = Qn(v);
        r.has(b) && r.delete(b), r.set(b, v);
      }
      return i = i === null || i === y.kind ? y.kind : "mixed", p();
    },
    remove(y) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Qn(y)) ? !1 : (p(), !0);
    },
    refresh(y) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (t = Mo(y), p("editing", null));
    },
    confirm(y) {
      var _, I;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const x = l.plan;
      if (x.invalidTargets.length > 0 || x.batchError !== null) return g("invalid");
      if (x.validTargets.length === 0) return g("empty");
      const v = x.validTargets.map((z) => ({ rowKey: z.rowKey, colKey: z.colKey })), b = (z, P, Y = v, L) => ({
        kind: z,
        message: P,
        targets: Y,
        expectedRevision: t.revision,
        ...L !== void 0 ? { actualRevision: L } : {}
      });
      let k, w = !1;
      try {
        k = y ?? ((_ = e.getSnapshot) == null ? void 0 : _.call(e));
      } catch {
        w = !0;
      }
      if (!k) {
        const z = b(
          "unavailable",
          w ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), P = l.status === "stale" && l.conflict ? l.conflict : z;
        return l = { ...l, status: "stale", conflict: P }, f(), { ok: !1, reason: "conflict", conflict: P, plan: x };
      }
      const C = new Set(k.rowKeys), A = new Map(k.columns.map((z) => [z.key, z]));
      if (k.locked) {
        const z = b("locked", "This version is locked.", v, k.revision);
        return l = { ...l, status: "stale", conflict: z }, f(), { ok: !1, reason: "conflict", conflict: z, plan: x };
      }
      const S = [], M = [], O = [];
      for (const z of x.validTargets) {
        const P = { rowKey: z.rowKey, colKey: z.colKey }, Y = A.get(z.colKey);
        if (!C.has(z.rowKey) || !Y) {
          S.push(P);
          continue;
        }
        if (Y.editable === !1) {
          M.push(P);
          continue;
        }
        if (e.canEdit) {
          let U;
          try {
            U = e.canEdit(P, k);
          } catch {
            U = !1;
          }
          if (!(typeof U == "boolean" ? U : U.allowed)) {
            M.push(P);
            continue;
          }
        }
        const L = k.readValue(z.rowKey, z.colKey);
        Object.is(L, z.baseline) || O.push(P);
      }
      let F = null;
      if (S.length > 0 ? F = b("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", S, k.revision) : M.length > 0 ? F = b("permission", "Some target cells are no longer editable.", M, k.revision) : O.length > 0 ? F = b("baseline", "The underlying values changed since this edit began.", O, k.revision) : k.revision !== t.revision && (F = b("revision", "The grid changed since this edit began. Review the refreshed draft.", v, k.revision)), F)
        return l = { ...l, status: "stale", conflict: F }, f(), { ok: !1, reason: "conflict", conflict: F, plan: x };
      const j = ks(x);
      a = !0;
      try {
        e.commit(j);
      } catch (z) {
        a = !1;
        const P = z instanceof Error ? z.message : String(z);
        return l = { ...l, error: P }, f(), { ok: !1, reason: "commit-failed", error: P, plan: x };
      }
      return a = !1, s = [], (I = e.onDirtyChange) == null || I.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: j, plan: x };
    },
    cancel() {
      var x;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), i = null;
      const y = s.length > 0;
      s = [], y && ((x = e.onDirtyChange) == null || x.call(e, [])), l = {
        status: "cancelled",
        revision: t.revision,
        plan: ho(t.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, f();
    }
  };
}
const Nc = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function Ec(n) {
  return !!n && typeof n == "object" && typeof n.has == "function";
}
function xr(n, e) {
  const t = [];
  if (!Ec(n)) {
    if (Array.isArray(n))
      for (const r of n)
        Number.isInteger(r) && r >= 0 && r < e && t.push(r);
    return t;
  }
  for (const r of n)
    Number.isInteger(r) && r >= 0 && r < e && t.push(r);
  return t;
}
function br(n, e, t, r) {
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
function Tc(n, e, t) {
  if (!n || e <= 0 || t <= 0) return [];
  const r = [];
  if ("ranges" in n) {
    for (const i of n.ranges ?? []) r.push(i);
    r.push(...br(xr(n.rows, e), "rows", e, t)), r.push(...br(xr(n.columns, t), "columns", e, t));
  } else {
    const i = n, s = i.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...br(xr(i.rows, e), "rows", e, t)), r.push(...br(xr(i.columns, t), "columns", e, t));
  }
  const o = [];
  for (const i of r) {
    const s = Math.max(0, Math.trunc(i.x)), a = Math.max(0, Math.trunc(i.y)), l = Math.min(t, Math.trunc(i.x) + Math.trunc(i.width)) - s, c = Math.min(e, Math.trunc(i.y) + Math.trunc(i.height)) - a;
    l > 0 && c > 0 && o.push({ x: s, y: a, width: l, height: c });
  }
  return o;
}
function* Ss(n, e) {
  const t = e.rowKeys.length, r = e.columns.length, o = Tc(n, t, r);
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
function Ac(n, e) {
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
function Cs(n, e) {
  const { bounds: t, revision: r, readCell: o, reducers: i } = n, s = t.hiddenRows instanceof Set ? t.hiddenRows : new Set(t.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Nc), l = i.map((y) => y.init()), c = new Array(i.length).fill(0), u = new Array(i.length).fill(0);
  let d = 0, f = 0, h = 0, p = 0, g = null;
  return {
    addCell(y) {
      d++;
      const x = t.columns[y.colIndex];
      if (s.has(y.rowIndex) || !t.includeHiddenColumns && (x == null ? void 0 : x.hidden) === !0 || y.mergedCovered)
        return f++, { ok: !0 };
      const b = {
        rowKey: t.rowKeys[y.rowIndex],
        colKey: x.key,
        rowIndex: y.rowIndex,
        colIndex: y.colIndex
      };
      let k;
      try {
        k = o(b);
      } catch (C) {
        return g = C instanceof Error ? C.message : String(C), { ok: !1, error: g };
      }
      const w = Ac(k, b);
      if (!w || w.role !== void 0 && a.has(w.role))
        return f++, { ok: !0 };
      h++, w.error !== void 0 && p++;
      for (let C = 0; C < i.length; C++) {
        const A = i[C];
        let S = !1;
        try {
          S = A.accepts(w);
        } catch {
          S = !1;
        }
        if (!S) {
          u[C]++;
          continue;
        }
        c[C]++;
        try {
          l[C] = A.add(l[C], w);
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
      const y = i.map((x, v) => {
        const b = x.id;
        try {
          const k = x.finish(l[v]), w = c[v], C = k.status ?? (k.value === null ? w === 0 ? "empty" : "error" : "ok");
          return {
            id: b,
            value: k.value,
            ...k.unit !== void 0 ? { unit: k.unit } : {},
            contributing: w,
            skipped: u[v],
            status: C,
            ...k.error !== void 0 ? { error: k.error } : {}
          };
        } catch (k) {
          return {
            id: b,
            value: null,
            contributing: c[v],
            skipped: u[v],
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
        stats: y
      };
    }
  };
}
function Rc(n, e = {}) {
  var a, l;
  const { selection: t, bounds: r } = n, o = Math.max(1, Math.trunc(e.checkEvery ?? 512)), i = Cs(n, e);
  let s = 0;
  for (const c of Ss(t, r)) {
    if (s++, s % o === 0 && ((a = e.shouldCancel) != null && a.call(e))) return i.cancelled();
    if (!i.addCell(c).ok) return i.result();
    if (s % o === 0 && ((l = e.shouldCancel) != null && l.call(e))) return i.cancelled();
  }
  return i.result();
}
function lr(n, e) {
  return n.error !== void 0 || n.blank === !0 || typeof n.value != "number" || !Number.isFinite(n.value) || e.kind !== void 0 && n.kind !== e.kind || e.unit !== void 0 && n.unit !== e.unit ? !1 : e.accepts ? e.accepts(n) : !0;
}
function Ms() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function Ns(n, e) {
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
function Ic(n = {}) {
  const e = n.accepts ?? ((t) => t.error === void 0 && t.blank !== !0 && t.value !== null && t.value !== void 0);
  return {
    id: n.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (t) => t + 1,
    finish: (t) => ({ value: t, status: t === 0 ? "empty" : "ok" })
  };
}
function Oc(n = {}) {
  return {
    id: n.id ?? "sum",
    accepts: (e) => lr(e, n),
    init: Ms,
    add: Ns,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function zc(n = {}) {
  return {
    id: n.id ?? "mean",
    accepts: (e) => lr(e, n),
    init: Ms,
    add: Ns,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function Es(n, e) {
  return {
    id: e.id ?? n,
    accepts: (t) => lr(t, e),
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
function Dc(n = {}) {
  return Es("min", n);
}
function $c(n = {}) {
  return Es("max", n);
}
function Fc(n = {}) {
  return {
    id: n.id ?? "range",
    accepts: (e) => lr(e, n),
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
function gm(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxValues ?? 1e5));
  return {
    id: n.id ?? "median",
    accepts: (t) => lr(t, n),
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
function pi(n) {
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
function ym(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxDistinct ?? 5e4)), t = n.accepts ?? ((o) => o.error === void 0 && o.blank !== !0 && o.value !== null && o.value !== void 0), r = n.keyOf ?? ((o) => pi(o.value));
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
      const a = typeof s == "string" ? s : pi(s);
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
function vm(n = {}) {
  const e = [], t = (r, o) => r ?? o;
  return t(n.count, !0) && e.push(Ic()), t(n.sum, !0) && e.push(Oc()), t(n.mean, !0) && e.push(zc()), t(n.min, !0) && e.push(Dc()), t(n.max, !0) && e.push($c()), t(n.range, !0) && e.push(Fc()), e;
}
function Pc(n, e = {}) {
  const t = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let o = !1;
  const i = () => {
    var l;
    return o || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = Cs(n, e);
  return {
    promise: new Promise((l) => {
      if (i()) {
        l(s.cancelled());
        return;
      }
      const c = Ss(n.selection, n.bounds), u = () => {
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
            const x = s.result();
            if (i()) {
              l(s.cancelled());
              return;
            }
            (h = e.onDone) == null || h.call(e, x), l(x);
            return;
          }
          if (f++, !s.addCell(g.value).ok) {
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
function mi(n) {
  return n.status === "cancelled" ? { status: "idle", result: null } : {
    status: n.status === "error" ? "error" : n.status === "empty" ? "empty" : "ready",
    result: n,
    ...n.error !== void 0 ? { error: n.error } : {}
  };
}
function xm(n, e = {}) {
  const t = e.enabled ?? !0, r = e.chunked ?? !0, o = e.chunkSize, [i, s] = oe({ status: "idle", result: null });
  return le(() => {
    if (!t || !n) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = Rc(n);
      return s(mi(c)), () => {
        a = !1;
      };
    }
    const l = Pc(n, {
      ...o !== void 0 ? { chunkSize: o } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(mi(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [n, t, r, o]), i;
}
function Lc(n) {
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
const wr = "inline-flex items-center gap-x-3 gap-y-1 rounded-[var(--ui-radius-btn)] border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-xs text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200";
function bm({
  state: n,
  format: e = Lc,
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
  const { icon: d, box: f } = Ko(), [h, p] = oe(null), g = D(null);
  if (le(() => () => {
    g.current && clearTimeout(g.current);
  }, []), n.status === "idle") return null;
  const y = u ? { "data-testid": u } : {};
  if (n.status === "pending")
    return /* @__PURE__ */ m(
      "div",
      {
        ...y,
        role: "status",
        "aria-label": t,
        "aria-busy": "true",
        "data-stats-status": "pending",
        className: `${wr} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-text-faint)]", children: o })
      }
    );
  if (n.status === "error" || !n.result) {
    const w = n.error ?? ((k = n.result) == null ? void 0 : k.error) ?? i;
    return /* @__PURE__ */ m(
      "div",
      {
        ...y,
        role: "status",
        "aria-label": t,
        "data-stats-status": "error",
        className: `${wr} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-red-600 dark:text-red-400", role: "alert", children: w })
      }
    );
  }
  const x = n.result, v = n.status === "empty" ? [] : x.stats.filter((w) => w.status !== "empty" && w.contributing > 0).map((w) => {
    const C = e(w, x);
    return { stat: w, view: typeof C == "string" ? { text: C } : C };
  }).filter((w) => w.view.text.trim().length > 0);
  if (v.length === 0)
    return /* @__PURE__ */ m(
      "div",
      {
        ...y,
        role: "status",
        "aria-label": t,
        "data-stats-status": "empty",
        className: `${wr} ${c}`,
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-text-faint)]", children: r })
      }
    );
  const b = (w, C) => {
    var S;
    const A = C.copyText ?? C.text;
    try {
      a ? a(A, w) : (S = navigator.clipboard) == null || S.writeText(A).catch(() => {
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
      ...y,
      role: "status",
      "aria-label": t,
      "data-stats-status": "ready",
      className: `${wr} flex-wrap ${c}`,
      children: v.map(({ stat: w, view: C }) => {
        const A = !l && C.copyable !== !1 && (C.copyText ?? C.text).length > 0, S = h === w.id;
        return /* @__PURE__ */ $(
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
              A && /* @__PURE__ */ m(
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
                  children: S ? /* @__PURE__ */ m(Qr, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ m(ds, { size: d, strokeWidth: 2, "aria-hidden": !0 })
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
function Bc(n) {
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
function wm(n) {
  const e = n.origin ?? (n.relative ? "relative" : n.overridden ? "explicit" : n.inherited ? "inherited" : "computed"), t = e === "explicit" || e === "relative", r = n.canReset ?? (n.overridden !== void 0 || n.relative !== void 0 ? n.overridden === !0 || n.relative === !0 : t);
  return Bc({
    value: n.value,
    origin: e,
    ...n.rawOverride !== void 0 ? { rawOverride: n.rawOverride } : {},
    ...n.explanation !== void 0 ? { explanation: n.explanation } : {},
    canReset: r,
    ...n.resetLabel !== void 0 ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey !== void 0 ? { sourceKey: n.sourceKey } : {}
  });
}
const Ts = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function km(n) {
  return Ts[n];
}
function Kc(n) {
  var a, l;
  const e = n.origin === "computed" || n.origin === "inherited" || n.origin === "default", t = n.origin === "relative", r = Ts[n.origin], o = (a = n.explanation) == null ? void 0 : a.trim(), i = (l = n.rawOverride) == null ? void 0 : l.trim();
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
function jc(n) {
  return n.canReset === !0;
}
function Wc(n) {
  var e;
  return ((e = n.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
const _c = 100;
let kn = null;
function Hc(n) {
  kn && kn !== n && kn(), kn = n;
}
function gi(n) {
  kn === n && (kn = null);
}
function Vc(n, e) {
  if (!e || !Ye.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const i = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return i ? { "aria-label": i } : {};
}
const Zt = ({ content: n, children: e }) => {
  const t = wt(), r = kt(), o = X(10, 12, r), i = X(6, 6, r), s = X(10, 12, r), a = { padding: `${i}px ${o}px`, fontSize: s }, l = Ur(), c = jo(), u = sn(), [d, f] = oe(!1), [h, p] = oe({ x: 0, y: 0 }), [g, y] = oe(!1), x = D(null), v = D(null), b = D(null), k = D(!1), w = D(!1);
  le(() => {
    y(!0);
  }, []);
  const C = () => {
    if (!x.current) return;
    const P = x.current.getBoundingClientRect();
    p({ x: P.left + P.width / 2, y: P.top });
  }, A = () => {
    b.current && (clearTimeout(b.current), b.current = null);
  }, S = D(null);
  S.current || (S.current = () => {
    A(), k.current = !1, w.current = !1, f(!1), gi(S.current);
  });
  const M = S.current, O = () => {
    A(), C(), f(!0), Hc(M);
  }, F = () => {
    A(), b.current = setTimeout(() => {
      b.current = null, !k.current && !w.current && M();
    }, _c);
  };
  le(() => () => {
    b.current && clearTimeout(b.current), gi(M);
  }, [M]), le(() => (d && c && (C(), c.addEventListener("scroll", C, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", C, !0)), [d]), le(() => {
    var L;
    if (!d) return;
    const P = ((L = x.current) == null ? void 0 : L.ownerDocument) ?? document, Y = (U) => {
      var W, Z;
      const se = U.target;
      se && ((W = x.current) != null && W.contains(se) || (Z = v.current) != null && Z.contains(se) || M());
    };
    return P.addEventListener("pointerdown", Y, !0), () => P.removeEventListener("pointerdown", Y, !0);
  }, [d, M]);
  const j = Vc(e, n), _ = Ye.isValidElement(e) ? e.props : null, I = n && Object.keys(j).length === 0 && !(_ != null && _["aria-describedby"]) ? { "aria-describedby": u } : {}, z = Ye.isValidElement(e) ? Ye.cloneElement(e, { ...j, ...I }) : e;
  return /* @__PURE__ */ $(
    "div",
    {
      ref: x,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, O();
      },
      onMouseLeave: () => {
        k.current = !1, w.current = !1, F();
      },
      onFocusCapture: (P) => {
        P.target !== P.currentTarget && (w.current = !0, O());
      },
      onBlurCapture: (P) => {
        P.relatedTarget && P.currentTarget.contains(P.relatedTarget) || (w.current = !1, F());
      },
      onKeyDown: (P) => {
        P.key !== "Escape" || P.defaultPrevented || M();
      },
      children: [
        z,
        g && eo(
          /* @__PURE__ */ $(
            "div",
            {
              ref: v,
              id: u,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...a, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((P, Y) => /* @__PURE__ */ m("div", { className: Y > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: P }, Y)),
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
function Yc(n) {
  return n == null ? "" : String(n);
}
function Sm({
  ghost: n,
  format: e = Yc,
  onReset: t,
  resetLabel: r,
  expressionIndicator: o = "±",
  ariaLabel: i,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Ko(), u = Kc(n), d = e(n.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!t && jc(n), p = r || Wc(n), g = /* @__PURE__ */ $(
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
  return /* @__PURE__ */ $(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": n.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ m(Zt, { content: u.sourceText, children: g }) : g,
        h && /* @__PURE__ */ m(
          "button",
          {
            type: "button",
            "aria-label": p,
            title: p,
            "data-ghost-reset": !0,
            onMouseDown: (y) => y.preventDefault(),
            onClick: () => t == null ? void 0 : t(n),
            className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
            style: { width: c, height: c },
            children: /* @__PURE__ */ m(Zn, { size: l, strokeWidth: 2, "aria-hidden": "true" })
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
function As(n, e, t) {
  const r = n * 12 + e + t;
  let o = Math.floor(r / 12), i = (r % 12 + 12) % 12;
  return o < vt && (o = vt, i = 0), o > xt && (o = xt, i = 11), { year: o, month: i };
}
function Xt(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < vt || r.year > xt ? null : r;
}
function No(n, e) {
  const t = As(n.year, n.month, e);
  if (t.year < vt || t.year > xt) return null;
  const r = Math.min(n.day, ln(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function qc(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function Jc(n, e, t = {}) {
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
      o = No(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      o = No(r, t.shiftKey ? 12 : 1);
      break;
  }
  return o ? Et(o.year, o.month, o.day) : n;
}
const Gc = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function Rs(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, Gc);
}
function Uc(n, e) {
  const t = nn(n);
  return t ? Rs(t.year, t.month, t.day, e) : n;
}
function _n(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function Xc(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function Zc(n, e, t, r = {}) {
  const o = Rs(n, e, t, r.locale);
  return r.today ? `${o}, ${Xc(r.locale)}` : o;
}
const _o = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function we(n, e) {
  return { status: "invalid", code: n, message: e };
}
function yi(n, e, t) {
  return n < vt || n > xt ? we("out-of-range", `Date must be between ${vt} and ${xt}.`) : e < 0 || e > 11 || t < 1 || t > ln(n, e) ? we("invalid", "Enter a valid date.") : { status: "valid", value: Et(n, e, t) };
}
function Qc(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (r) {
    const a = Number(r[1]), l = Number(r[2]) - 1, c = Number(r[3]);
    return l < 0 || l > 11 || c < 1 || c > ln(a, l) ? we("invalid", "Enter a valid date.") : yi(a, l, c);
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
  return i < 0 || i > 11 || s < 1 || s > ln(o, i) ? we("invalid", "Enter a valid date.") : yi(o, i, s);
}
function Cm(n, e = "iso") {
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
function eu(n) {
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
function Is(n, e) {
  const t = nn(n);
  if (!t) return we("invalid", "Enter a valid ISO date.");
  if (t.year < vt || t.year > xt)
    return we("out-of-range", `Date must be between ${vt} and ${xt}.`);
  let r = t;
  if (e.months !== 0) {
    const o = No(r, e.months);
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
const tu = /^([01]\d|2[0-3]):([0-5]\d)$/;
function nu(n) {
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
function Os(n) {
  const e = tu.exec(String(n ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function ru(n, e = "24h") {
  const t = Os(n);
  if (t === null) return String(n ?? "");
  const r = Math.floor(t / 60), o = t % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(o).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}`;
}
function ou(n, e) {
  const t = Os(n);
  if (t === null || !Number.isFinite(e)) return null;
  const r = t + e, o = Math.floor(r / 1440), i = (r % 1440 + 1440) % 1440, s = Math.floor(i / 60), a = i % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: o,
    totalMinutes: r
  };
}
function Ho(n, e = {}) {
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
function iu(n, e = {}) {
  if (!Number.isFinite(n)) return "";
  const t = n < 0, r = Math.round(Math.abs(n)), o = Math.floor(r / 60), i = r % 60, s = t ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${o}:${String(i).padStart(2, "0")}` : a === "compact" ? o > 0 && i > 0 ? `${s}${o}h${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m` : o > 0 && i > 0 ? `${s}${o}h ${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m`;
}
function su(n) {
  return n === "×" ? "*" : n === "÷" ? "/" : n === "+" || n === "-" || n === "*" || n === "/" ? n : null;
}
function au(n) {
  const e = String(n ?? "").trimStart();
  if (!e) return { status: "empty" };
  const t = su(e[0]);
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
function lu(n) {
  const e = String(n ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function cu(n, e, t, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const o = eu(t);
  if (o.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (o.status === "invalid")
    return o.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: o.message } : { ok: !1, code: "unsupported-operand", message: o.message };
  const i = o.value, s = e === "-" ? { months: -i.months, days: -i.days } : i, l = (r ?? Is)(n, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function uu(n, e, t) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = Ho(t);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const o = e === "-" ? -r.value : r.value, i = ou(n, o);
  return i ? { ok: !0, value: i.time, dayCarry: i.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function du(n, e, t, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = Ho(t);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? n + l.value : n - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const o = lu(t);
  if (!o.ok) return o;
  if (e === "/" && o.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const i = e === "*" ? n * o.value : n / o.value;
  if (!Number.isFinite(i)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(i);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function zs(n, e, t) {
  const r = au(t);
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
  const a = n.format(e), l = n.format(s.value), c = Gn(o);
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
function Mm(n = {}) {
  const e = n.shift ?? Is;
  return {
    kind: "date",
    supportedOperators: _o.date,
    parse: n.parse ?? ((t) => Qc(t, { ...n.order ? { order: n.order } : {} })),
    format: n.format ?? ((t) => t),
    adjust: n.adjust ?? ((t, r, o) => cu(t, r, o, e)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Nm(n = {}) {
  const e = n.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: _o.clock,
    parse: n.parse ?? nu,
    format: n.format ?? ((t) => ru(t, e)),
    adjust: n.adjust ?? uu,
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Em(n = {}) {
  const e = n.style ?? "h-m", t = { ...n.round ? { round: n.round } : {} };
  return {
    kind: "duration",
    supportedOperators: _o.duration,
    parse: n.parse ?? Ho,
    format: n.format ?? ((r) => iu(r, { style: e })),
    adjust: n.adjust ?? ((r, o, i) => du(r, o, i, t)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Tm(n, e, t, r = {}) {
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
function Am(n, e) {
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
function Ds(n, e) {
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
    const p = zs(h.adapter, h.value, t);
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
function Rm(n, e, t) {
  const r = e.map((o) => ({
    key: o.key,
    value: o.value,
    adapter: n
  }));
  return Ds(r, t);
}
function Im(n, e) {
  return Ds(n, e);
}
const fu = /* @__PURE__ */ new Set(["+", "-", "*", "/", "×", "÷"]);
function hu(n, e, t, r = {}) {
  var u, d;
  const o = String(t ?? "").trim();
  if (!o) return { kind: "empty", status: "empty", draft: "", raw: "" };
  const i = o.startsWith("="), s = i ? o.slice(1).trimStart() : o, a = r.directOperator === !0 && !i && s.length > 0 && fu.has(s[0]);
  if (i || a) {
    const f = e == null ? void 0 : n.format(e);
    if (!s.trim())
      return { kind: "math", status: "incomplete", draft: o, ...f ? { left: f } : {} };
    if (e == null)
      return { kind: "math", status: "invalid", draft: o, error: {
        code: "missing-base",
        message: "Enter a current value before using a calculation."
      } };
    const h = zs(n, e, s);
    if (h.status === "empty")
      return { kind: "math", status: "incomplete", draft: o, ...f ? { left: f } : {} };
    if (h.status === "incomplete")
      return {
        kind: "math",
        status: "incomplete",
        draft: o,
        ...f ? { left: f } : {},
        operator: h.operator,
        right: `${Gn(h.operator)} `
      };
    if (h.status === "invalid")
      return {
        kind: "math",
        status: "invalid",
        draft: o,
        ...f ? { left: f } : {},
        ...h.operator ? { operator: h.operator } : {},
        ...h.operator && f ? { right: `${Gn(h.operator)} ${s.slice(1).trim()}` } : {},
        error: { code: h.code, message: h.message }
      };
    const p = r.baseIsLinked === !0, g = p ? (u = n.anchor) == null ? void 0 : u.fixedOverrideNote : void 0, y = Gn(h.operator);
    return {
      kind: "math",
      status: "valid",
      draft: o,
      value: h.value,
      display: n.format(h.value),
      ...f ? { left: f } : {},
      right: `${y} ${h.operandRaw}`,
      operator: h.operator,
      operandRaw: h.operandRaw,
      ...h.dayCarry !== void 0 ? { dayCarry: h.dayCarry } : {},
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
function pu(n) {
  return n === 1 ? "+1 day" : n === -1 ? "-1 day" : `${n > 0 ? "+" : ""}${n} days`;
}
function mu(n, e, t = {}) {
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
    const o = n.left ?? t.baseLabel ?? "", i = n.right ?? `${Gn(n.operator)} ${n.operandRaw}`, s = n.display ?? e.format(n.value), a = [];
    return n.dayCarry && a.push(pu(n.dayCarry)), n.note && a.push(n.note), {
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
function gu(n, e, t) {
  var o;
  if (n.kind === "live") {
    const i = ((o = t.livePreview) == null ? void 0 : o.call(t, n.draft)) ?? null;
    return { preview: i, error: !!(i != null && i.error) };
  }
  const r = mu(n, e, {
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
function Om({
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
  onFocus: f,
  autoFocus: h = !1,
  selectAllOnOpen: p = !1,
  readOnly: g = !1,
  disabled: y = !1,
  ariaLabel: x = "Value",
  placeholder: v,
  bare: b = !1,
  variant: k,
  className: w,
  inputClassName: C,
  inputStyle: A,
  previewPlacement: S = "popover",
  showPreviewWhen: M = "always",
  showLiteralPreview: O = !1,
  commitOnBlur: F = !1,
  tabBehavior: j = "native",
  enterMovement: _ = "stay",
  testId: I
}) {
  const z = D(null), P = D(!1), Y = D(!1), [L, U] = oe(!1), se = sn(), W = Ie(
    () => hu(t, r ?? null, n, {
      directOperator: o,
      ...i ? { keepsLiveExpression: i } : {},
      baseIsLinked: s
    }),
    [t, r, n, o, i, s]
  ), Z = Ie(
    () => r == null ? void 0 : t.format(r),
    [t, r]
  ), Ne = gu(W, t, {
    showLiteralPreview: O,
    ...Z !== void 0 ? { baseLabel: Z } : {},
    ...a ? { livePreview: a } : {}
  }), ve = W.kind === "plain" && W.status === "valid" && r !== null && r !== void 0 && Object.is(W.value, r) ? null : Ne.preview, ee = Ne.error, B = W.status === "invalid" || W.status === "incomplete", q = !y && !g && (M === "always" || L || B && n.trim() !== ""), ie = !!ve && q, ke = k ?? (b ? "bare" : "field"), Q = !!(ve != null && ve.error) && ve.error === ve.result, de = B;
  dt(() => {
    if (!h || y || g) return;
    const ce = z.current;
    ce && (ce.focus(), p ? ce.select() : ce.setSelectionRange(ce.value.length, ce.value.length));
  }, []);
  const Se = (ce) => {
    if (y || g || de || P.current) return;
    P.current = !0;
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
    if (!(y || g) && (u == null ? void 0 : u(ce)) !== !0) {
      if (ce.key === "Escape") {
        ce.preventDefault(), ce.stopPropagation(), P.current = !0, Y.current = !0, (Te = z.current) == null || Te.blur(), c == null || c();
        return;
      }
      if (ce.key === "Enter" && !ce.shiftKey) {
        if ($t(ce) || (ce.preventDefault(), ce.stopPropagation(), de)) return;
        Se(_);
        return;
      }
      if (ce.key === "Tab" && j === "move") {
        if (ce.preventDefault(), ce.stopPropagation(), de) return;
        Se(ce.shiftKey ? "prev" : "next");
      }
    }
  }, Ae = () => {
    if (U(!1), Y.current) {
      Y.current = !1, P.current = !1, d == null || d();
      return;
    }
    F && !de && Se("stay"), d == null || d();
  }, xe = ie && ee ? "border-[color:var(--ui-danger-text)]" : "", E = ke === "bare" ? `w-full min-w-0 border-0 bg-transparent p-0 font-sans tabular-nums outline-none shadow-none ${C ?? ""}` : ke === "inline" ? `w-full min-w-0 rounded-[var(--ui-radius-input)] border border-transparent bg-transparent px-1.5 py-0.5 text-xs leading-5 tabular-nums outline-none transition-colors hover:bg-[var(--ui-input-hover-bg)] focus:border-[color:var(--ui-input-focus-border)] focus:bg-[var(--ui-input-focus-bg)] disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${xe} ${C ?? ""}` : `${Mn("md")} w-full min-w-0 tabular-nums disabled:cursor-not-allowed disabled:opacity-55 read-only:cursor-default ${xe} ${C ?? ""}`, te = ke === "bare" ? {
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
    ...A
  } : {
    fontVariantNumeric: "tabular-nums",
    ...y ? { opacity: 0.55, cursor: "not-allowed" } : {},
    ...g && !y ? { cursor: "default" } : {},
    ...A
  }, pe = /* @__PURE__ */ m(
    "input",
    {
      ref: z,
      type: "text",
      "data-datetime-entry": "",
      "data-datetime-kind": t.kind,
      "data-datetime-mode": W.kind,
      "data-datetime-status": W.status,
      "data-testid": I,
      value: n,
      readOnly: g,
      disabled: y,
      autoFocus: h && !y && !g,
      autoComplete: "off",
      autoCorrect: "off",
      spellCheck: !1,
      enterKeyHint: "done",
      "aria-label": x,
      "aria-invalid": ie && ee ? !0 : void 0,
      "aria-describedby": ie && (ve != null && ve.error) ? se : void 0,
      placeholder: v,
      className: E,
      style: te,
      onChange: (ce) => {
        P.current = !1, Y.current = !1, e(ce.target.value);
      },
      onFocus: () => {
        U(!0), f == null || f();
      },
      onKeyDown: me,
      onBlur: Ae
    }
  ), ue = ie && ve && (S === "below" && ke !== "bare" ? /* @__PURE__ */ m(
    to,
    {
      preview: ve,
      errorId: se,
      errorIsResult: Q,
      placement: "below"
    }
  ) : /* @__PURE__ */ m(
    Lr,
    {
      open: !0,
      anchorRef: z,
      preview: ve,
      errorId: se,
      errorIsResult: Q
    }
  ));
  return ke === "bare" ? /* @__PURE__ */ $(Yt, { children: [
    pe,
    ue
  ] }) : /* @__PURE__ */ $("div", { className: `flex min-w-0 flex-col gap-1 ${w ?? ""}`, children: [
    pe,
    ue
  ] });
}
function Qt(n) {
  return String(n ?? "").trim().replace(/^=/, "").trim();
}
function zm(n) {
  const e = String(n ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: Qt(e),
    raw: e
  };
}
function En(n, e) {
  return Number.isFinite(n) ? Math.max(0, Math.min(Math.trunc(n), e)) : e;
}
function $s(n, e) {
  const t = String(n ?? ""), r = En(e, t.length), o = t.slice(0, r), i = /[A-Za-z_][A-Za-z0-9_]*$/.exec(o), s = i ? i[0] : "";
  return { start: o.length - s.length, end: r, text: s };
}
function yu(n, e, t, r) {
  const o = String(n ?? ""), i = En(e, o.length);
  let s, a;
  return r ? (s = En(r.start, o.length), a = Math.max(s, En(r.end, o.length))) : (s = $s(o, i).start, a = i), { next: o.slice(0, s) + t + o.slice(a), caret: s + t.length };
}
function vu(n, e, t = {}) {
  const r = String(n ?? "");
  if (!r) return [];
  const o = t.valid !== !1, i = [];
  if (o && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: En(d.start, l),
      end: En(d.end, l)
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
function Tn(n) {
  return n.category ?? n.kind;
}
function Fs(n, e) {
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
function xu(n, e = {}) {
  if (n.disabled) return "none";
  const t = n.action ?? "insert";
  return t === "none" ? "none" : e.showInsert !== !1 ? t === "copy" ? "none" : t === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function Eo(n, e = {}) {
  const t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = Tn(o), s = t.get(i);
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
function Dm(n, e = {}) {
  return (t) => {
    if (e.enabled && !e.enabled(t)) return null;
    const r = (e.query ? e.query(t) : t.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const o = r ? Fs(n, r) : [...n];
    if (o.length === 0) return null;
    const i = Eo(o, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(n.map(Tn)).size > 1 && i.length > 0, c = i.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: o.map((d) => ({
        id: d.key,
        label: d.label,
        ...d.detail ? { detail: d.detail } : {},
        ...l ? { group: Tn(d) } : {},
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
function bu(n) {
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
function Vo(n) {
  return n === "forward" || n === "backward" ? n : "none";
}
function Yn(n, e) {
  const t = Math.max(0, Math.min(Math.trunc(n.start) || 0, e)), r = Math.max(t, Math.min(Math.trunc(n.end) || 0, e));
  return { start: t, end: r };
}
function wu({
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
  const [c, u] = oe(n), [d, f] = oe(n.length), h = D(null), p = D(c);
  p.current = c;
  const g = D(d);
  g.current = d;
  const y = D({ start: n.length, end: n.length }), x = D("none"), v = D(n.length), b = D(null), k = D(0), w = D(null), C = ae((I, z) => {
    y.current = I, g.current = I.start, f(I.start), i == null || i({ start: I.start, end: I.end, draft: z });
  }, [i]), A = () => {
    const I = h.current;
    if (!I) return;
    const z = Br(I);
    x.current = Vo(I.selectionDirection), y.current = z, g.current = z.start, f(z.start), i == null || i({ ...z, draft: p.current });
  }, S = ae(() => {
    k.current += 1;
  }, []), M = ae((I) => {
    w.current !== null && (cancelAnimationFrame(w.current), w.current = null);
    const z = k.current;
    w.current = requestAnimationFrame(() => {
      w.current = null, k.current === z && I();
    });
  }, []), O = ae((I, z, P = "none") => {
    const Y = p.current.length, L = Yn({ start: I, end: z ?? I }, Y);
    v.current = L.end;
    const U = () => {
      const se = h.current;
      if (!se) return;
      const W = Yn(L, se.value.length);
      se.focus(), P === "none" ? se.setSelectionRange(W.start, W.end) : se.setSelectionRange(W.start, W.end, P), x.current = P, C(W, p.current);
    };
    U(), M(U);
  }, [C, M]), F = ae((I, z, P = "none") => {
    if (t) return p.current;
    const Y = h.current, L = Y ? Br(Y) : { start: g.current, end: g.current }, se = Yn(z ?? L, I.length);
    return p.current = I, y.current = se, x.current = P, g.current = se.start, v.current = se.end, u(I), f(se.start), a(), b.current = null, o == null || o(I), i == null || i({ start: se.start, end: se.end, draft: I }), M(() => {
      const W = h.current;
      if (!W) return;
      W.focus();
      const Z = Yn(se, W.value.length);
      P === "none" ? W.setSelectionRange(Z.start, Z.end) : W.setSelectionRange(Z.start, Z.end, P), C(Z, p.current);
    }), I;
  }, [a, C, o, i, t, M]), j = ae(() => {
    const I = l ? String(e ?? "").trim() : Qt(e);
    p.current = I, g.current = I.length, y.current = { start: I.length, end: I.length }, x.current = "none", u(I), f(I.length), a(), b.current = null, o == null || o(I), i == null || i({ start: I.length, end: I.length, draft: I }), M(() => {
      const z = h.current;
      !z || z.ownerDocument.activeElement !== z || z.setSelectionRange(I.length, I.length);
    });
  }, [a, o, i, l, M, e]), _ = ae((I = "stay") => {
    if (s.current) return;
    const z = l ? p.current.trim() : Qt(p.current), P = z !== e;
    b.current = p.current, P && (p.current = z, u(z), o == null || o(z)), r(z, { changed: P, movement: I });
  }, [s, r, o, l, e]);
  return {
    draft: c,
    setDraft: u,
    caret: d,
    setCaret: f,
    draftRef: p,
    caretRef: g,
    selectionRef: y,
    selectionDirRef: x,
    savedBrowserCaretRef: v,
    lastCommittedDraftRef: b,
    inputRef: h,
    emitSelection: C,
    syncCaret: A,
    focusAt: O,
    noteFocusChange: S,
    applyDraft: F,
    resetDraft: j,
    commitDraft: _
  };
}
function ku({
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
function Su({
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
  return /* @__PURE__ */ $("div", { ref: n, className: "relative inline-flex w-full items-center gap-1", children: [
    t,
    /* @__PURE__ */ $("div", { ref: e, className: `relative min-w-0 ${t ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ m(
        ku,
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
          onMouseDown: (y) => {
            h || (y.preventDefault(), y.stopPropagation());
          },
          onClick: (y) => {
            h || (y.preventDefault(), y.stopPropagation(), p());
          },
          className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
          style: { width: d.box, height: d.box },
          children: /* @__PURE__ */ m(Sl, { size: d.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function Cu({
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
  const [f, h] = oe(!1), [p, g] = oe(0), y = D(!1), x = D(null), v = n && f;
  return dt(() => {
    if (!n) return;
    const b = o.current;
    if (!b || typeof ResizeObserver > "u") return;
    let k = b.getBoundingClientRect().width;
    const w = new ResizeObserver((C) => {
      var S;
      const A = ((S = C[0]) == null ? void 0 : S.contentRect.width) ?? b.getBoundingClientRect().width;
      Math.abs(A - k) <= 0.5 || (k = A, g((M) => M + 1));
    });
    return w.observe(b), () => w.disconnect();
  }, [n, o]), dt(() => {
    if (!n) return;
    const b = r.current;
    if (!b) return;
    const k = () => {
      s.current = Br(b), a.current = Vo(b.selectionDirection);
    };
    if (b instanceof HTMLTextAreaElement) {
      const w = getComputedStyle(b), C = parseFloat(w.lineHeight) || 16, A = (parseFloat(w.paddingTop) || 0) + (parseFloat(w.paddingBottom) || 0), S = b.style.height, M = b.style.overflowY;
      b.style.height = "auto";
      const O = b.scrollHeight;
      b.style.height = S, b.style.overflowY = M, O <= C + A + 1 && (k(), y.current = !0, h(!1));
    } else b.scrollWidth > b.clientWidth + 1 && (k(), y.current = !0, h(!0));
  }, [n, t, v, p, e, l, c, u, r, s, a]), dt(() => {
    if (!n) return;
    const b = r.current;
    if (!(b instanceof HTMLTextAreaElement)) return;
    b.style.height = "auto";
    const k = getComputedStyle(b), w = parseFloat(k.lineHeight) || 16, C = (parseFloat(k.paddingTop) || 0) + (parseFloat(k.paddingBottom) || 0), A = w * Math.max(1, e) + C, S = b.scrollHeight, M = Math.min(A, Math.max(w + C, S));
    b.style.height = `${M}px`, b.style.overflowY = S > A ? "auto" : "hidden", d();
    const O = requestAnimationFrame(d);
    return () => cancelAnimationFrame(O);
  }, [n, v, t, e, l, c, u, d, r]), dt(() => {
    const b = r.current, k = b instanceof HTMLTextAreaElement ? "textarea" : "input", w = x.current;
    if (x.current = k, !n) {
      y.current = !1;
      return;
    }
    if (w === k) return;
    const C = y.current;
    if (y.current = !1, !C || !b || !i.current) return;
    const A = Yn(s.current, b.value.length);
    b.focus();
    const S = a.current;
    S === "none" ? b.setSelectionRange(A.start, A.end) : b.setSelectionRange(A.start, A.end, S);
  }, [n, v, t, r, i, s, a]), {
    useTextarea: v,
    isSwapping: () => y.current
  };
}
function Mu({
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
  const d = r.query ?? "", f = Xr(wt());
  return /* @__PURE__ */ m(
    el,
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
function $m({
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
  blockCommitOnError: y = !0,
  commitOnTab: x = !1,
  containEscape: v = !1,
  wrap: b = !1,
  maxLines: k = 6,
  bare: w = !1,
  leading: C,
  inputStyle: A,
  readOnly: S = !1,
  preserveEntryPrefix: M = !1,
  ariaLabel: O,
  placeholder: F,
  autoFocus: j = !1,
  className: _ = "",
  inputClassName: I = "",
  panelWidth: z = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: P = 280,
  onKeyDown: Y,
  onSelectionChange: L,
  onEditingDraftChange: U,
  testId: se
}) {
  const W = M ? String(e ?? "").trim() : Qt(e), [Z, Ne] = oe(!1), [Ve, ve] = oe(!1), [ee, B] = oe(null), [, q] = oe(0), ie = ae(() => B(null), []), ke = D(null), Q = D(null), de = D(null), Se = D(null), me = D(null), Ae = D(!1), xe = D(a === !0), E = D(!1), te = D(a === !0), pe = D("stay"), ue = D(!1);
  ue.current = Z;
  const ce = D(!1), Te = D(null), Re = D(U);
  Re.current = U;
  const $e = sn(), Ue = Ko(), {
    draft: Me,
    setDraft: tt,
    caret: lt,
    setCaret: Xe,
    draftRef: T,
    caretRef: H,
    selectionRef: ge,
    selectionDirRef: fe,
    savedBrowserCaretRef: gt,
    lastCommittedDraftRef: Nt,
    inputRef: Ke,
    emitSelection: dr,
    syncCaret: Ft,
    focusAt: hn,
    noteFocusChange: Bn,
    applyDraft: Jt,
    resetDraft: Gt,
    commitDraft: Rt
  } = wu({
    initial: W,
    value: e,
    readOnly: S,
    onCommit: t,
    onDraftChange: r,
    onSelectionChange: L,
    cancelRef: Ae,
    clearDismissedDraft: ie,
    preserveEntryPrefix: M
  }), ao = ae((R) => {
    Ke.current = R;
  }, [Ke]);
  le(() => {
    if (!Z && !a) {
      const R = M ? String(e ?? "").trim() : Qt(e);
      tt(R), Xe(R.length), ge.current = { start: R.length, end: R.length }, fe.current = "none";
    }
  }, [e, Z, M]), le(() => {
    if (S) {
      Ne(!1), ue.current = !1;
      const R = M ? String(e ?? "").trim() : Qt(e);
      tt(R), Xe(R.length), ge.current = { start: R.length, end: R.length }, fe.current = "none";
    }
  }, [S, M]), le(() => {
    if (j && !S) {
      const R = Ke.current;
      if (!R) return;
      R.focus(), R.setSelectionRange(Me.length, Me.length);
    }
  }, []), le(() => {
    const R = a === !0;
    xe.current = R, te.current && !R && (B(null), Ne(!0), q((ne) => ne + 1)), te.current && !R && E.current && (E.current = !1, requestAnimationFrame(() => {
      const ne = Ke.current;
      if (!ne || !ne.isConnected) return;
      ne.focus();
      const re = Math.min(gt.current, ne.value.length);
      ne.setSelectionRange(re, re), ge.current = { start: re, end: re }, fe.current = "none", H.current = re, Xe(re), L == null || L({ start: re, end: re, draft: T.current });
    })), te.current = R;
  }, [a]), le(() => {
    var ne;
    const R = !S && Z ? Me : null;
    Te.current !== R && (Te.current = R, (ne = Re.current) == null || ne.call(Re, R));
  }, [Me, Z, S]), le(() => () => {
    var R;
    Te.current !== null && (Te.current = null, (R = Re.current) == null || R.call(Re, null));
  }, []);
  const Kn = ae(() => {
    S || !s || (gt.current = H.current, xe.current = !0, E.current = !0, s());
  }, [s, S]), Pt = ae((R, ne) => {
    if (S) return T.current;
    const re = T.current, Pe = Ke.current, ct = Pe && Pe.ownerDocument.activeElement === Pe ? Pe.selectionStart ?? H.current : H.current, Ce = yu(re, ct, R, ne ?? null);
    return T.current = Ce.next, H.current = Ce.caret, ge.current = { start: Ce.caret, end: Ce.caret }, fe.current = "none", gt.current = Ce.caret, tt(Ce.next), Xe(Ce.caret), B(null), Nt.current = null, r == null || r(Ce.next), L == null || L({ start: Ce.caret, end: Ce.caret, draft: Ce.next }), requestAnimationFrame(() => {
      const Je = Ke.current;
      if (!Je) return;
      Je.focus();
      const We = Math.min(Ce.caret, Je.value.length);
      Je.setSelectionRange(We, We), dr({ start: We, end: We }, Ce.next);
    }), Ce.next;
  }, [dr, r, L, S]);
  us(n, () => ({
    insert(R, ne) {
      Pt(R, ne ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const R = Ke.current;
        if (!R || !R.isConnected) return;
        R.focus();
        const ne = Math.min(H.current, R.value.length);
        R.setSelectionRange(ne, ne);
      });
    },
    getDraft: () => T.current,
    getCaret: () => H.current,
    getSelection: () => ({ ...ge.current }),
    setDraft(R, ne, re) {
      Jt(R, ne, re ?? "none");
    },
    focusAt(R, ne, re) {
      hn(R, ne, re ?? "none");
    },
    dismissSuggestions() {
      B(T.current);
    },
    moveHighlight(R) {
      var ne;
      (ne = me.current) == null || ne.moveHighlight(R);
    },
    activateHighlighted() {
      var R;
      return ((R = me.current) == null ? void 0 : R.activateHighlighted()) ?? !1;
    }
  }), [Jt, Pt, hn]);
  const fr = (R) => {
    if (S) return;
    const ne = Pt(R.insert, R.replaceRange ?? null);
    c == null || c(R, ne);
  }, pn = $s(Me, lt), je = !S && Z && !a && !xe.current && !Ve && ee !== Me && l ? l({ draft: Me, caret: lt, fragment: pn, empty: Me.length === 0 }) : null, mn = Ie(
    () => ((je == null ? void 0 : je.items) ?? []).map(bu),
    [je]
  ), hr = Ie(
    () => ((je == null ? void 0 : je.groups) ?? []).map((R) => ({
      key: R.key,
      label: R.label,
      ...R.count !== void 0 ? { count: R.count } : {}
    })),
    [je]
  ), Lt = !!je && mn.length > 0, pr = (je == null ? void 0 : je.query) ?? "", jn = `${(je == null ? void 0 : je.key) ?? ""}:${pr}:${mn.map((R) => R.id).join("|")}`, nt = !S && (Z || a) && d ? d(Me) : null, Ot = nt == null ? void 0 : nt.error, mr = Ie(() => !f || S || Ot || !Me ? [] : g && !Z && !a ? [] : vu(Me, f(Me), { valid: !0 }), [a, g, f, Me, Z, Ot, S]), gn = mr.some((R) => R.kind === "reference"), gr = !!(nt != null && nt.error) && nt.error === nt.result, yn = !!nt && (h || !!nt.error), vn = p === "popover" && yn && !Lt && !a, lo = !!Ot && (p === "below" ? yn : vn), Bt = ae(() => {
    const R = Ke.current, ne = Se.current, re = de.current;
    if (!R || !ne || !re) return;
    const Pe = R.scrollLeft || 0, ct = R.scrollTop || 0;
    if (ne.style.transform = `translate(${-Pe}px, ${-ct}px)`, R instanceof HTMLTextAreaElement) {
      const Ce = getComputedStyle(re), Je = (parseFloat(Ce.paddingLeft) || 0) + (parseFloat(Ce.paddingRight) || 0), We = Math.max(0, R.clientWidth - Je);
      We > 0 && (ne.style.width = `${We}px`);
    }
  }, []), yr = Cu({
    wrap: b,
    maxLines: k,
    draft: Me,
    inputRef: Ke,
    fieldBoxRef: Q,
    focusedRef: ue,
    selectionRef: ge,
    selectionDirRef: fe,
    inputClassName: I,
    bare: w,
    hasBrowserButton: !!s,
    syncMirrorScroll: Bt
  }), N = yr.useTextarea;
  dt(() => {
    if (!gn) return;
    Bt();
    const R = requestAnimationFrame(Bt);
    return () => cancelAnimationFrame(R);
  }, [gn, Me, N, b, Z, Bt]);
  const V = (R) => {
    if (S) return;
    const ne = R.target, re = b ? ne.value.replace(/[\r\n]+/g, " ") : ne.value, Pe = Math.min(ne.selectionStart ?? re.length, re.length), ct = Math.min(ne.selectionEnd ?? Pe, re.length);
    let Ce = Pe;
    if (B(null), Nt.current = null, !M && re.startsWith("=")) {
      const We = re.slice(1), ut = Math.max(0, Math.min(We.length, Ce - 1));
      T.current = We, H.current = ut, ge.current = { start: ut, end: ut }, fe.current = "none", tt(We), Xe(ut), r == null || r(We), L == null || L({ start: ut, end: ut, draft: We }), i == null || i(), requestAnimationFrame(() => {
        const co = Ke.current;
        if (!co) return;
        const oi = Math.min(ut, co.value.length);
        co.setSelectionRange(oi, oi);
      });
      return;
    }
    Ce = Math.max(0, Math.min(re.length, Ce));
    const Je = Math.max(Ce, Math.min(re.length, ct));
    T.current = re, H.current = Ce, ge.current = { start: Ce, end: Je }, fe.current = Vo(ne.selectionDirection), tt(re), Xe(Ce), r == null || r(re), L == null || L({ start: Ce, end: Je, draft: re });
  }, G = (R) => {
    var ne, re, Pe;
    if (S) {
      R.key === "Escape" && v && R.stopPropagation();
      return;
    }
    if (!($t(R.nativeEvent) || Ve || ce.current)) {
      if (Y) {
        const ct = Br(R.currentTarget), Ce = {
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
            B(T.current);
          }
        };
        if (Y(R, Ce) === !0) return;
      }
      if (R.key === "F1" && s) {
        R.preventDefault(), R.stopPropagation(), Kn();
        return;
      }
      if (Lt) {
        if (R.key === "ArrowDown" || R.key === "ArrowUp") {
          R.preventDefault(), R.stopPropagation(), (ne = me.current) == null || ne.moveHighlight(R.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((R.key === "Enter" || R.key === "Tab") && !R.shiftKey && (re = me.current) != null && re.activateHighlighted()) {
          R.preventDefault(), R.stopPropagation();
          return;
        }
        if (R.key === "Escape") {
          R.preventDefault(), R.stopPropagation(), B(Me);
          return;
        }
      }
      if (R.key === "Enter") {
        if (b && R.shiftKey) {
          R.preventDefault();
          return;
        }
        if (R.preventDefault(), R.stopPropagation(), Ot && y) return;
        Rt("stay");
        return;
      }
      if (R.key === "Tab") {
        const ct = R.shiftKey ? "shift-tab" : "tab";
        if (Ot && y) {
          R.preventDefault();
          return;
        }
        x ? (R.preventDefault(), R.stopPropagation(), Rt(ct)) : pe.current = ct;
        return;
      }
      R.key === "Escape" && (R.preventDefault(), v && R.stopPropagation(), Ae.current = !0, Nt.current = null, Gt(), o == null || o(), (Pe = Ke.current) == null || Pe.blur());
    }
  }, he = () => {
    if (yr.isSwapping() || (Bn(), xe.current || a === !0)) return;
    if (ue.current = !1, Ne(!1), B(null), S) {
      Gt();
      return;
    }
    if (Ae.current) {
      Ae.current = !1;
      const Pe = M ? String(e ?? "").trim() : Qt(e);
      T.current = Pe, H.current = Pe.length, ge.current = { start: Pe.length, end: Pe.length }, fe.current = "none", tt(Pe), Xe(Pe.length);
      return;
    }
    if (Nt.current === T.current) return;
    const ne = pe.current;
    pe.current = "stay";
    const re = d ? d(T.current) : null;
    re != null && re.error && y || Rt(ne);
  }, ye = w ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Mn("md"), Ee = s ? { paddingRight: `${Ue.box + 8}px` } : {}, De = gn ? {
    color: "transparent",
    caretColor: (A == null ? void 0 : A.caretColor) ?? (A == null ? void 0 : A.color) ?? "var(--ui-input-text)"
  } : {}, Fe = {
    ...A,
    ...Ee,
    ...De,
    ...N ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, qe = {
    ...A,
    ...Ee,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, Kt = N ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, ht = gn ? {
    segments: mr,
    boxRef: de,
    innerRef: Se,
    boxClassName: `${ye} ${I} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${N ? "whitespace-pre-wrap" : ""}`,
    boxStyle: qe,
    innerStyle: Kt
  } : null;
  return /* @__PURE__ */ $(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...se ? { "data-testid": se } : {},
      className: `relative inline-flex flex-col gap-1 ${_}`,
      onMouseDown: (R) => {
        R.target !== Ke.current && R.preventDefault();
      },
      children: [
        /* @__PURE__ */ m(
          Su,
          {
            anchorRef: ke,
            fieldBoxRef: Q,
            leading: C,
            useTextarea: N,
            bare: w,
            fieldChrome: ye,
            inputClassName: I,
            fieldInlineStyle: Fe,
            mirror: ht,
            input: {
              value: Me,
              readOnly: S,
              ariaLabel: O,
              placeholder: F,
              suggestionsOpen: Lt,
              previewError: Ot,
              previewDescribesError: lo,
              errorId: $e,
              onChange: V,
              onKeyDown: G,
              onKeyUp: Ft,
              onClick: Ft,
              onSelect: Ft,
              onScroll: Bt,
              onCompositionStart: () => {
                ce.current = !0, ve(!0), B(null);
              },
              onCompositionEnd: () => {
                ce.current = !1, ve(!1), Ft();
              },
              onFocus: () => {
                Bn(), !S && (ue.current = !0, Ne(!0), B(null), Nt.current = null, Ae.current = !1, a !== !0 && (xe.current = !1), Ft());
              },
              onBlur: he
            },
            setInputNode: ao,
            icon: Ue,
            showBookButton: !!s,
            readOnly: S,
            onBookClick: Kn
          }
        ),
        p === "below" && yn && nt && /* @__PURE__ */ m(
          to,
          {
            preview: nt,
            errorId: $e,
            errorIsResult: gr,
            placement: "below"
          }
        ),
        /* @__PURE__ */ m(
          Lr,
          {
            open: vn,
            anchorRef: ke,
            preview: nt,
            errorId: $e,
            errorIsResult: gr
          }
        ),
        Lt && je && /* @__PURE__ */ m(
          Mu,
          {
            menuKey: jn,
            menuRef: me,
            anchorRef: ke,
            suggestionResult: je,
            searchItems: mn,
            searchGroups: hr,
            panelWidth: z,
            menuMaxHeight: P,
            renderSuggestion: u,
            onSelectSuggestion: fr,
            onDismiss: () => B(Me)
          }
        )
      ]
    }
  );
}
const be = 8, Ps = "[data-modal-stack]", zr = 0.94;
function vi({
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
      children: /* @__PURE__ */ m(fs, { "aria-hidden": "true", style: { width: n, height: n } })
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
function Nu(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${zr})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${tn}ms ${Pr}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, tn + 60));
    });
  });
}
function xi(n, e, t) {
  const r = ++n.current, o = e.getBoundingClientRect(), i = 1 - zr, s = { left: o.left + o.width * i / 2, top: o.top + o.height * i / 2, width: o.width * zr, height: o.height * zr };
  e.style.transition = `transform ${tn}ms ${Pr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = al(o, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, tn + 60);
}
function po(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => ss(t) && t !== n && t.matches(Ps) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function kr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => ss(t) && t !== n && t.matches(Ps) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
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
  const y = wt(), x = tl(
    { mode: h, accent: g, surface: p, context: "surface" },
    y
  ), v = x.mode, b = x.surface, k = x.accent, w = D(null), C = D(null), A = D(null), S = kt(), M = X(20, 24, S), O = X(10, 12, S), F = X(12, 14, S), j = X(14, 16, S), _ = X(20, 24, S), I = X(20, 24, S), z = X(20, 24, S), P = X(14, 16, S), Y = X(16, 20, S), L = X(36, 44, S), U = -(L - Math.round(F * 1.42)) / 2, se = -(L - Math.round(j * 1.42)) / 2, W = -(L - P) / 2, Z = -(L - Y) / 2, Ne = X(10, 12, S), Ve = X(12, 14, S), ve = X(8, 10, S), ee = X(4, 6, S), B = { padding: `${O}px ${M}px` }, q = { fontSize: F }, ie = { padding: `${I}px ${_}px 16px ${_}px` }, ke = { fontSize: j }, Q = { padding: `0 ${_}px 16px` }, de = { padding: `${z}px ${_}px` }, Se = { fontSize: Ne, padding: `${ee}px ${ve}px` }, [me, Ae] = oe(!1), xe = D(null), E = ae((N) => {
    w.current = N, N && (xe.current = N), Ae(N !== null);
  }, []), te = Ur(), pe = jo(), ue = D(pe);
  ue.current = pe;
  const ce = D(null), Te = D(!1), [Re, $e] = oe(null), Ue = D(null), Me = D(!1), tt = D(!1), lt = D(0), Xe = D({ w: 0, h: 0 }), T = D(!1), [H, ge] = oe(!1), [fe, gt] = oe(!1), Nt = D(0), Ke = D(!1), [dr, Ft] = oe(!1), hn = D(l);
  hn.current = l;
  const Bn = D(!1), Jt = D(!1), Gt = () => {
    Jt.current = !0, ge(!0);
  }, Rt = () => {
    Jt.current = !1, ge(!1);
  };
  le(() => {
    n || ($e(null), T.current = !1, Me.current = !1, gt(!1));
  }, [n]), dt(() => {
    if (n && !Te.current) {
      const N = ue.current ?? (typeof window < "u" ? window : null), V = (N == null ? void 0 : N.document) ?? (typeof document < "u" ? document : null);
      V && (xe.current = null, ce.current = nl(V, w.current));
    }
    Te.current = n;
  }, [n]);
  const ao = ae((N) => {
    N.preventDefault();
    const V = ce.current;
    if (!V) return;
    const G = xe.current;
    G && (G.isConnected || (ce.current = null, rl(V, G)));
  }, []);
  dt(() => {
    if (!n || T.current || !me || !w.current) return;
    T.current = !0;
    const N = w.current.getBoundingClientRect(), V = ue.current ?? null, G = (V == null ? void 0 : V.innerWidth) ?? 0, he = jt(V);
    $e({
      left: Math.max(be, Math.min((G - N.width) / 2, G - N.width - be)),
      top: Math.max(he.top + be, Math.min(he.top + (he.height - N.height) / 2, he.bottom - N.height - be))
    });
  }, [n, me]), dt(() => {
    if (!n || !me || !l || xn() || !w.current) return;
    const N = w.current, V = po(N), G = V[V.length - 1];
    Gt(), G ? ii(Nt, N, G.getBoundingClientRect(), Rt) : Nu(Nt, N, Rt);
  }, [n, me]);
  const Kn = ae(() => {
    if (!d || Ke.current) return;
    const N = w.current, V = !!N && po(N).length > 0;
    if (!N || !l || xn() || V) {
      e();
      return;
    }
    Ke.current = !0, Ft(!0), Bn.current = !0, Gt(), xi(Nt, N, () => {
      Ke.current = !1, Ft(!1), Rt(), e();
    });
  }, [l, e, d]), Pt = ae(() => {
    const N = w.current;
    if (!N || Bn.current || !hn.current || xn() || po(N).length > 0) return;
    const V = N.ownerDocument, G = N.cloneNode(!0);
    G.removeAttribute("data-modal-stack"), G.removeAttribute("data-state"), G.removeAttribute("role"), G.removeAttribute("data-aria-hidden"), G.removeAttribute("tabindex"), G.setAttribute("aria-hidden", "true"), G.style.pointerEvents = "none", V.body.appendChild(G), xi({ current: 0 }, G, () => {
      G.isConnected && G.remove();
    });
  }, []);
  dt(() => () => Pt(), [Pt]);
  const fr = D(n);
  dt(() => {
    const N = fr.current;
    fr.current = n, N && !n && Pt();
  }, [n, me, Pt]), le(() => {
    if (!n || !me || !l || !w.current) return;
    const N = w.current, V = N.parentNode;
    if (!V) return;
    let G = 0, he = null, ye = !1;
    const Ee = () => {
      G = 0;
      const Fe = kr(N);
      if (Fe.length > 0)
        N.style.opacity = "", N.style.pointerEvents = "", he = Fe[Fe.length - 1].getBoundingClientRect(), ye = !0, G = requestAnimationFrame(Ee);
      else if (ye) {
        ye = !1, he && !xn() && (Gt(), ii(Nt, N, he, Rt)), he = null;
        const qe = ue.current ?? null;
        qe == null || qe.setTimeout(() => {
          !N || !N.isConnected || getComputedStyle(N).opacity !== "1" && (N.style.opacity = "1", N.style.pointerEvents = "");
        }, 240);
      }
    }, De = new MutationObserver(() => {
      !G && kr(N).length > 0 && (G = requestAnimationFrame(Ee));
    });
    return De.observe(V, { childList: !0 }), () => {
      De.disconnect(), G && cancelAnimationFrame(G);
    };
  }, [n, me]), le(() => {
    if (!me || !l || xn() || !w.current) return;
    const N = w.current;
    let V = Math.round(N.getBoundingClientRect().height), G = !1;
    const he = new ResizeObserver(() => {
      if (!N.isConnected) return;
      const ye = Math.round(N.getBoundingClientRect().height);
      if (!G) {
        G = !0, V = ye;
        return;
      }
      if (Math.abs(ye - V) < 1) return;
      if (Ue.current || Ke.current || kr(N).length > 0) {
        V = ye;
        return;
      }
      if (Jt.current) return;
      const Ee = V;
      V = ye, Gt();
      const De = N.getBoundingClientRect(), Fe = jt(ue.current ?? null), qe = !Me.current && !tt.current, Kt = qe ? Fe.top + (Fe.height - Ee) / 2 : De.top, ht = qe ? Fe.top + (Fe.height - ye) / 2 : De.top;
      N.style.transition = "none", N.style.height = `${Ee}px`, qe && (N.style.top = `${Kt}px`), C.current && (C.current.style.overflow = "hidden"), N.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          N.style.height === `${Ee}px` && (N.style.transition = `height ${tn}ms ${Pr}${qe ? `, top ${tn}ms ${Pr}` : ""}`, N.style.height = `${ye}px`, qe && (N.style.top = `${ht}px`), window.setTimeout(() => {
            N.style.height === `${ye}px` && (N.style.transition = "", N.style.height = "", C.current && (C.current.style.overflow = ""), qe && $e({ left: De.left, top: ht }), Rt());
          }, tn + 60));
        });
      });
    });
    return he.observe(N), () => he.disconnect();
  }, [me]), le(() => {
    if (!me || !w.current || l && !xn()) return;
    const N = w.current, V = new ResizeObserver(() => {
      if (!N.isConnected || Ue.current || Ke.current || tt.current || kr(N).length > 0) return;
      const G = ue.current ?? null, he = jt(G), ye = (G == null ? void 0 : G.innerWidth) ?? 0, Ee = N.getBoundingClientRect(), De = Math.max(he.top + be, Math.min(Ee.top, he.bottom - Ee.height - be)), Fe = Math.max(be, Math.min(Ee.left, ye - Ee.width - be));
      (Math.abs(De - Ee.top) > 0.5 || Math.abs(Fe - Ee.left) > 0.5) && $e({ left: Fe, top: De });
    });
    return V.observe(N), () => V.disconnect();
  }, [me, l]);
  const pn = ae(() => {
    const N = w.current;
    if (!N) return null;
    const V = N.getBoundingClientRect();
    return { left: V.left, top: V.top, width: V.width, height: V.height };
  }, []), It = ae((N, V) => {
    const G = ue.current ?? null, he = (G == null ? void 0 : G.innerWidth) ?? 0, ye = jt(G), Ee = pn(), De = Ee ? Ee.width : Math.min(he - be * 2, 576), Fe = Ee ? Ee.height : Math.min(ye.height - be * 2, 400);
    return {
      left: Math.max(be, Math.min(N, he - De - be)),
      top: Math.max(ye.top + be, Math.min(V, ye.bottom - Fe - be))
    };
  }, [pn]);
  le(() => {
    if (!n) return;
    const N = ue.current ?? null, V = (N == null ? void 0 : N.visualViewport) ?? null;
    if (!N || !V) return;
    const G = 120;
    tt.current = !1, Xe.current = { w: N.innerWidth, h: N.innerHeight };
    let he = 0;
    const ye = () => {
      if (Ke.current || Ue.current) return;
      const De = (N == null ? void 0 : N.innerHeight) ?? 0, Fe = (N == null ? void 0 : N.innerWidth) ?? 0, Kt = jt(N).height < De - G, ht = De < Xe.current.h - G && Fe === Xe.current.w;
      Kt || ht ? (tt.current = !0, lt.current && (clearTimeout(lt.current), lt.current = 0)) : lt.current || (lt.current = (N == null ? void 0 : N.setTimeout(() => {
        tt.current = !1, lt.current = 0, gt(!1);
      }, 600)) ?? 0), gt(tt.current), !he && (he = requestAnimationFrame(() => {
        var ut;
        he = 0;
        const R = w.current;
        if (!R) return;
        const ne = jt(ue.current ?? null), re = R.getBoundingClientRect(), Pe = ((ut = ue.current) == null ? void 0 : ut.innerWidth) ?? 0, ct = (N == null ? void 0 : N.innerHeight) ?? 0, Ce = ne.height < ct - G || ct < Xe.current.h - G && (N == null ? void 0 : N.innerWidth) === Xe.current.w;
        Xe.current = { w: (N == null ? void 0 : N.innerWidth) ?? 0, h: ct };
        const Je = re.top >= ne.top + be && re.bottom <= ne.bottom - be, We = () => {
          $e({
            left: Math.max(be, Math.min((Pe - re.width) / 2, Pe - re.width - be)),
            top: Math.max(ne.top + be, Math.min(ne.top + (ne.height - re.height) / 2, ne.bottom - re.height - be))
          });
        };
        if (Ce && !et) {
          if (Me.current) {
            Je || $e(It(re.left, re.top));
            return;
          }
          if (Je) return;
          We();
          return;
        }
        if (!tt.current) {
          if (Me.current) {
            Je || $e(It(re.left, re.top));
            return;
          }
          Je || We();
        }
      }));
    };
    V.addEventListener("resize", ye), V.addEventListener("scroll", ye);
    const Ee = () => {
      Ke.current || Ue.current || he || (he = requestAnimationFrame(() => {
        he = 0;
        const De = w.current;
        if (!De) return;
        const Fe = ue.current ?? null, qe = jt(Fe), Kt = (Fe == null ? void 0 : Fe.innerWidth) ?? 0, ht = De.getBoundingClientRect();
        if (Me.current) {
          $e(It(ht.left, ht.top));
          return;
        }
        $e({
          left: Math.max(be, Math.min((Kt - ht.width) / 2, Kt - ht.width - be)),
          top: Math.max(qe.top + be, Math.min(qe.top + (qe.height - ht.height) / 2, qe.bottom - ht.height - be))
        });
      }));
    };
    return N.addEventListener("orientationchange", Ee), () => {
      V.removeEventListener("resize", ye), V.removeEventListener("scroll", ye), N.removeEventListener("orientationchange", Ee), he && cancelAnimationFrame(he), lt.current && clearTimeout(lt.current);
    };
  }, [n, It]);
  const je = ae((N) => {
    if (N.target.closest("button")) return;
    Me.current = !0;
    const V = pn();
    V && ($e(It(V.left, V.top)), Ue.current = { startX: N.clientX, startY: N.clientY, posX: V.left, posY: V.top }, N.target.setPointerCapture(N.pointerId));
  }, [pn, It]), mn = ae((N) => {
    const V = Ue.current;
    V && (N.preventDefault(), $e(It(V.posX + N.clientX - V.startX, V.posY + N.clientY - V.startY)));
  }, [It]), hr = ae(() => {
    Ue.current = null;
  }, []), Lt = Ue.current !== null, pr = ae(() => {
    Me.current = !1;
    const N = ue.current ?? null, V = jt(N), G = (N == null ? void 0 : N.innerWidth) ?? 0, he = w.current, ye = he ? he.getBoundingClientRect() : { width: 0, height: 0 };
    $e({
      left: Math.max(be, Math.min((G - ye.width) / 2, G - ye.width - be)),
      top: Math.max(V.top + be, Math.min(V.top + (V.height - ye.height) / 2, V.bottom - ye.height - be))
    });
  }, []), jn = D(0), nt = ae(() => {
    const N = Date.now();
    N - jn.current < 300 ? (jn.current = 0, pr()) : jn.current = N;
  }, [pr]), Ot = Re !== null, mr = Ot ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", gn = `${o ? `${o} w-full` : "max-w-xl w-full"}`, [gr, yn] = oe(null);
  le(() => {
    if (!n || u !== "visible-if-needed") {
      yn(null);
      return;
    }
    const N = ue.current ?? null;
    if (N)
      return ol(N, (V) => {
        yn((G) => {
          const he = Math.max(0, Math.floor(V.usable.height - be * 2));
          return G === he ? G : he;
        });
      });
  }, [n, u]);
  const vn = u === "visible-if-needed", lo = vn ? gr ?? (() => {
    const N = ue.current ?? null;
    return N ? Math.max(0, Math.floor(il(N).usable.height - be * 2)) : 0;
  })() : null, Bt = {
    ...Ot ? { left: Re.left, top: Re.top } : {},
    width: `min(100%, calc(100dvw - ${be * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...vn ? { maxHeight: `${lo}px`, overflowY: "auto" } : fe ? {} : { maxHeight: `calc(100dvh - ${be * 2}px)` }
  }, yr = ae((N) => {
    if (N.key !== "Enter" || N.shiftKey || N.metaKey || N.ctrlKey || N.altKey) return;
    const V = N.target, G = A.current;
    if (!(!!V.closest("[data-modal-close]") || !!G && G.contains(V) && !!V.closest('button, a, [role="button"]')) && V.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !G) return;
    const ye = Array.from(G.querySelectorAll("button[data-modal-confirm]")), Ee = ye.length > 0 ? ye : Array.from(G.querySelectorAll("button")), De = Ee[Ee.length - 1];
    !De || De.disabled || (N.preventDefault(), De.click());
  }, []);
  return /* @__PURE__ */ m(sl, { theme: x, children: /* @__PURE__ */ m(Ut.Root, { open: n, onOpenChange: (N) => {
    N || Kn();
  }, children: /* @__PURE__ */ $(Ut.Portal, { container: te ?? void 0, children: [
    /* @__PURE__ */ m(
      Ut.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${dr ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (N) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (N.preventDefault(), f && Kn());
        }
      }
    ),
    /* @__PURE__ */ $(
      Ut.Content,
      {
        ref: E,
        "aria-modal": "true",
        onCloseAutoFocus: ao,
        onKeyDown: yr,
        onInteractOutside: (N) => {
          f || N.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": vn ? "visible-if-needed" : void 0,
        "data-mode": v,
        "data-accent": k,
        "data-surface": b,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${mr} ${gn}`,
        style: { touchAction: "manipulation", colorScheme: v, ...Object.keys(Bt).length > 0 ? Bt : {} },
        children: [
          c ? /* @__PURE__ */ $(
            "div",
            {
              style: ie,
              className: `flex items-center justify-between ${Lt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (N) => {
                H || je(N);
              },
              onPointerMove: mn,
              onPointerUp: hr,
              onClick: nt,
              children: [
                /* @__PURE__ */ m(Ut.Title, { style: ke, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                d && /* @__PURE__ */ m(
                  vi,
                  {
                    iconSize: Y,
                    boxSize: L,
                    marginY: se,
                    marginRight: Z
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ $(
            "div",
            {
              style: B,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${Lt ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (N) => {
                H || je(N);
              },
              onPointerMove: mn,
              onPointerUp: hr,
              onClick: nt,
              children: [
                /* @__PURE__ */ $("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ m(Ut.Title, { style: q, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ $("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ $("button", { onClick: a, style: Se, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ m(Zn, { style: { width: Ve, height: Ve } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ m(
                    vi,
                    {
                      iconSize: P,
                      boxSize: L,
                      marginY: U,
                      marginRight: W
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ m("div", { ref: C, "data-testid": "modal-body", style: c ? Q : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          i && /* @__PURE__ */ m("div", { ref: A, style: c ? de : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-2", children: i }) : i })
        ]
      }
    )
  ] }) }) });
}
function To({ children: n }) {
  const e = kt(), t = X(20, 24, e), r = X(8, 12, e);
  return /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Eu = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Tu = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, Au = {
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
  const i = Wo({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ m(
    "button",
    {
      type: r,
      style: i,
      className: `${Eu} ${n === "hero" ? Tu[e] : Au[n]} ${t}`,
      ...o
    }
  );
}
function Ru(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function Iu(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function Fm({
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
  onCopy: y,
  entryAction: x,
  readOnly: v = !1
}) {
  const [b, k] = oe(""), [w, C] = oe("all"), [A, S] = oe(null), [M, O] = oe(null), F = D(null), j = D(null), _ = D(null), I = sn().replace(/[^a-zA-Z0-9_-]/g, ""), z = Ie(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), P = Ie(() => Fs(t, b), [t, b]), Y = Ie(() => Eo(P, z), [z, P]), L = Ie(() => Eo(t, z), [t, z]), U = Ie(
    () => [
      { key: "all", label: h },
      ...L.map((E) => ({ key: E.key, label: E.label }))
    ],
    [L, h]
  ), se = Ie(() => {
    const E = { all: P.length };
    for (const te of P) {
      const pe = Tn(te);
      E[pe] = (E[pe] ?? 0) + 1;
    }
    return E;
  }, [P]), W = Ie(
    () => w === "all" ? P : P.filter((E) => Tn(E) === w),
    [w, P]
  ), Z = Ie(
    () => W.find((E) => E.key === A) ?? W[0] ?? null,
    [A, W]
  ), Ne = Z ? W.findIndex((E) => E.key === Z.key) : -1, Ve = p && !!g;
  if (le(() => {
    n && (k(""), C("all"), S(null), O(null));
  }, [n]), le(() => {
    f === "book" && (!A && W.length > 0 || A && W.length > 0 && !W.some((E) => E.key === A)) && S(W[0].key);
  }, [A, f, W]), le(() => {
    var te, pe;
    if (f !== "book" || Ne < 0) return;
    const E = (te = j.current) == null ? void 0 : te.querySelector(`[data-formula-browser-index="${Ne}"]`);
    (pe = E == null ? void 0 : E.scrollIntoView) == null || pe.call(E, { block: "nearest" });
  }, [w, b, Ne, f]), le(() => () => {
    _.current && window.clearTimeout(_.current);
  }, []), !n) return null;
  const ve = (E) => {
    E.disabled || r(E) === !1 || o && e();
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
        footer: /* @__PURE__ */ m(To, { children: /* @__PURE__ */ m(_t, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ $("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ m(
            "input",
            {
              type: "text",
              value: b,
              onChange: (E) => k(E.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              className: `w-full ${Mn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          Y.length === 0 ? /* @__PURE__ */ m("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ m("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: Y.map((E) => /* @__PURE__ */ $("section", { "data-formula-browser-group": E.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ m("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: E.label }),
            /* @__PURE__ */ m("ul", { role: "list", className: "flex flex-col gap-0.5", children: E.entries.map((te) => /* @__PURE__ */ m("li", { children: /* @__PURE__ */ m(
              "button",
              {
                type: "button",
                disabled: te.disabled,
                "data-formula-browser-entry": te.key,
                onClick: () => ve(te),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ $("span", { className: "min-w-0 flex-1", children: [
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
  const ee = (E) => x ? E.disabled ? "none" : x(E) : xu(E, { showInsert: p, canReferenceLine: Ve }), B = (E) => {
    if (!E) return null;
    const te = ee(E);
    if (te === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ m(si, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (te === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ m(si, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (te === "copy") {
      const pe = M === E.key;
      return {
        kind: "copy",
        label: pe ? "Copied" : "Copy syntax",
        icon: pe ? /* @__PURE__ */ m(Qr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ m(ds, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, q = (E, te = B(E)) => {
    var pe;
    if (!(!E || !te)) {
      if (te.kind === "insert") {
        if (v || r(E) === !1) return;
        o && e();
        return;
      }
      if (te.kind === "reference") {
        if (v) return;
        g == null || g(), o && e();
        return;
      }
      if (te.kind === "copy") {
        const ue = E.copyText ?? E.insert ?? E.key;
        y ? y(ue, E) : typeof navigator < "u" && ((pe = navigator.clipboard) != null && pe.writeText) && navigator.clipboard.writeText(ue).catch(() => {
        }), O(E.key), _.current && window.clearTimeout(_.current), _.current = window.setTimeout(() => O(null), 1500);
      }
    }
  }, ie = () => {
    var E;
    (E = F.current) == null || E.focus();
  }, ke = (E) => {
    S(E.key), ie();
  }, Q = (E) => {
    if (W.length === 0) return;
    const te = Ne >= 0 ? Ne : 0, pe = Math.max(0, Math.min(W.length - 1, te + E));
    S(W[pe].key);
  }, de = (E) => {
    if (!$t(E)) {
      if (E.key === "ArrowDown") {
        E.preventDefault(), Q(1);
        return;
      }
      if (E.key === "ArrowUp") {
        E.preventDefault(), Q(-1);
        return;
      }
      if (E.key === "Home" && E.target === F.current) {
        E.preventDefault(), W.length > 0 && S(W[0].key);
        return;
      }
      if (E.key === "End" && E.target === F.current) {
        E.preventDefault(), W.length > 0 && S(W[W.length - 1].key);
        return;
      }
      if (E.key === "Enter") {
        if (E.target.tagName === "BUTTON") return;
        E.preventDefault(), q(Z);
      }
    }
  }, Se = (E) => `${I}-row-${E}`, me = (E) => {
    var pe;
    const te = Tn(E);
    return ((pe = U.find((ue) => ue.key === te)) == null ? void 0 : pe.label) ?? te;
  }, Ae = B(Z), xe = Z ? /* @__PURE__ */ $(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ m("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: me(Z) }),
        /* @__PURE__ */ m("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: Z.label }),
        Z.result && /* @__PURE__ */ m(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${Iu(Z.result.tone)}`,
            "data-formula-browser-result": !0,
            children: Z.result.text
          }
        ),
        Z.detail && /* @__PURE__ */ m("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: Z.detail }),
        Z.example && /* @__PURE__ */ $(
          "div",
          {
            className: "mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2",
            "data-formula-browser-example": !0,
            children: [
              /* @__PURE__ */ m("div", { className: "text-[9.5px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Example" }),
              /* @__PURE__ */ m("code", { className: "mt-1 block whitespace-pre-wrap break-words font-mono text-[11.5px] leading-snug text-[color:var(--ui-text-strong)]", children: Z.example })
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
      footer: /* @__PURE__ */ m(To, { children: /* @__PURE__ */ $("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
        /* @__PURE__ */ $("div", { className: "hidden min-w-0 flex-1 items-center gap-3 text-[10.5px] text-[color:var(--ui-text-faint)] sm:flex", children: [
          /* @__PURE__ */ $("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "↑↓" }),
            " Select"
          ] }),
          /* @__PURE__ */ $("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "↵" }),
            " ",
            p ? "Insert" : "Copy"
          ] }),
          /* @__PURE__ */ $("span", { children: [
            /* @__PURE__ */ m("kbd", { className: "font-sans", children: "Esc" }),
            " Close"
          ] })
        ] }),
        /* @__PURE__ */ $("div", { className: "ml-auto flex items-center gap-2", children: [
          /* @__PURE__ */ m(_t, { variant: "ghost", onClick: e, children: "Close" }),
          Ae && /* @__PURE__ */ $(
            _t,
            {
              variant: "hero",
              onClick: () => q(Z, Ae),
              disabled: v && Ae.kind !== "copy",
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
      children: /* @__PURE__ */ $(
        "div",
        {
          className: "flex h-[min(560px,72dvh)] min-h-0 flex-col outline-none",
          "data-formula-browser": !0,
          "data-formula-browser-variant": "book",
          onKeyDown: de,
          children: [
            /* @__PURE__ */ $("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ m(
                "input",
                {
                  ref: F,
                  className: `${Mn("md")} w-full`,
                  value: b,
                  onChange: (E) => {
                    k(E.target.value), C("all"), S(null), O(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${I}-listbox`,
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
                  onChange: (E) => C(E.target.value),
                  "aria-label": "Formula browser category",
                  className: `${Mn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: U.map((E) => /* @__PURE__ */ $("option", { value: E.key, children: [
                    E.label,
                    " (",
                    se[E.key] ?? 0,
                    ")"
                  ] }, E.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ $("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              W.length,
              " ",
              W.length === 1 ? "result" : "results",
              b.trim() ? ` for ${b.trim()}` : ""
            ] }),
            /* @__PURE__ */ $("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ m(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: U.map((E) => {
                    const te = w === E.key;
                    return /* @__PURE__ */ $(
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
                  children: W.length === 0 ? /* @__PURE__ */ $("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ m("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: b.trim() ? `No matches for “${b.trim()}”.` : l }),
                    b.trim() && /* @__PURE__ */ m(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          k(""), C("all"), S(null), O(null), ie();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : W.map((E, te) => {
                    var Te, Re;
                    const pe = (Z == null ? void 0 : Z.key) === E.key, ue = E.summary ?? ((Te = E.result) == null ? void 0 : Te.text) ?? "", ce = E.summaryTone ?? ((Re = E.result) == null ? void 0 : Re.tone) ?? "normal";
                    return /* @__PURE__ */ $(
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
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${Ru(ce)}`,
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
const Ls = kl(null);
function Pm() {
  const n = wl(Ls);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Lm({ children: n, theme: e, accent: t, surface: r }) {
  const [o, i] = oe(null), [s, a] = oe(!1), l = D(null), c = kt(), u = X(16, 20, c), d = X(12, 14, c), f = as(), h = D(o);
  h.current = o;
  const p = ae(() => {
    const w = h.current;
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
  }, [p]), y = ae((w) => new Promise((C) => {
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
  const v = ae(() => {
    var w, C;
    if (o) {
      if (o.kind === "confirm") {
        const A = o.options;
        A.suppressKey && s && localStorage.setItem(A.suppressKey, String(Date.now() + 864e5)), o.resolve(!0);
      } else o.kind === "prompt" ? o.resolve(((C = (w = l.current) == null ? void 0 : w.value) == null ? void 0 : C.trim()) || null) : o.resolve();
      i(null);
    }
  }, [o, s]), b = o !== null;
  le(() => {
    if (!b) return;
    const w = (C) => {
      C.key !== "Enter" || C.shiftKey || C.metaKey || C.ctrlKey || C.altKey || (C.preventDefault(), C.stopImmediatePropagation(), !$t(C) && v());
    };
    return document.addEventListener("keydown", w, !0), () => document.removeEventListener("keydown", w, !0);
  }, [b, v]);
  const k = ae(() => {
    o && (o.kind === "confirm" ? o.resolve(!1) : o.kind === "prompt" ? o.resolve(null) : o.resolve(), i(null));
  }, [o]);
  return /* @__PURE__ */ $(Ls.Provider, { value: { confirm: g, prompt: y, alert: x }, children: [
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
        footer: o && /* @__PURE__ */ $(Yt, { children: [
          o.kind !== "alert" && /* @__PURE__ */ m(_t, { variant: "ghost", onClick: k, children: "Cancel" }),
          o.kind === "alert" ? /* @__PURE__ */ m(_t, { onClick: v, children: "OK" }) : o.kind === "confirm" ? /* @__PURE__ */ m(
            _t,
            {
              "data-modal-confirm": !0,
              variant: o.options.danger ? "danger-solid" : "hero",
              onClick: v,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ m(_t, { "data-modal-confirm": !0, onClick: v, children: "Save" })
        ] }),
        children: /* @__PURE__ */ $("div", { className: "flex flex-col", style: { gap: u }, children: [
          (o == null ? void 0 : o.options.message) && /* @__PURE__ */ m("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: o.options.message }),
          (o == null ? void 0 : o.kind) === "confirm" && o.options.suppressKey && /* @__PURE__ */ m(
            ls,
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
const Ou = 500, zu = 250, Du = 5, yt = 88, bi = 4;
function $u(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const o = performance.now(), i = (s) => {
    const a = s - o, l = Math.min(a / e, 1);
    t.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(i);
  };
  requestAnimationFrame(i);
}
function Fu({ x: n, y: e, ms: t }) {
  const r = D(null), o = Ur();
  return le(() => {
    r.current && $u(r.current, t);
  }, [t]), eo(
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
        children: /* @__PURE__ */ $("svg", { ref: r, width: yt, height: yt, viewBox: `0 0 ${yt} ${yt}`, children: [
          /* @__PURE__ */ m(
            "circle",
            {
              cx: yt / 2,
              cy: yt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: bi + 2,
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
              strokeWidth: bi,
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
function Bm() {
  return { "data-no-longpress": "true" };
}
function Pu(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function Km({
  children: n,
  showRing: e = !0,
  longPressMs: t = Ou,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: o,
  onLongPress: i
}) {
  const [s, a] = oe(null), l = is(), c = D(null), u = D(null), d = D({ x: 0, y: 0, target: null }), f = D(!1), h = Math.min(zu, t * 0.5), p = D(o);
  p.current = o;
  const g = D(i);
  return g.current = i, le(() => {
    if (!et || !l) return;
    const y = (k) => {
      if (!Co(k.pointerType) || k.button !== 0) return;
      const w = k.target;
      if (!w.closest(r) || (p.current ? !p.current(w) : Pu(w))) return;
      const C = k.clientX, A = k.clientY;
      d.current = { x: C, y: A, target: k.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: C, y: A }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const S = d.current.target;
        if (!S) return;
        const M = g.current;
        if (M) {
          M(S, C, A);
          return;
        }
        const O = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: C,
          clientY: A,
          button: 2,
          view: window
        });
        S.dispatchEvent(O);
      }, t);
    }, x = (k) => {
      if (!f.current || c.current === null) return;
      const w = k.clientX - d.current.x, C = k.clientY - d.current.y;
      Math.sqrt(w * w + C * C) > Du && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, v = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, b = (k) => {
      Co(k.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", y), l.addEventListener("pointermove", x), l.addEventListener("pointerup", v), l.addEventListener("pointercancel", v), l.addEventListener("pointerleave", b), () => {
      l.removeEventListener("pointerdown", y), l.removeEventListener("pointermove", x), l.removeEventListener("pointerup", v), l == null || l.removeEventListener("pointercancel", v), l == null || l.removeEventListener("pointerleave", b), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ $(Yt, { children: [
    n,
    e && s && /* @__PURE__ */ m(Fu, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function jm() {
  const n = ll();
  return cl ? n === null || Co(n) : !1;
}
const Lu = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, Bu = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, Ku = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function Wm({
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
        ...e ? Ku : n ? Bu : Lu,
        ...t
      },
      ...s,
      children: i
    }
  );
}
const ju = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], Wu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function _m({ selected: n, onChange: e, theme: t, showChips: r = !0, className: o = "", initialView: i }) {
  const s = wt(), a = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!i) return l;
    const T = /* @__PURE__ */ new Date(i + "T00:00:00");
    return isNaN(T.getTime()) ? l : T;
  })(), u = Et(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = oe(c.getFullYear()), [h, p] = oe(c.getMonth()), [g, y] = oe("days"), [x, v] = oe(null), [b, k] = oe(() => Et(c.getFullYear(), c.getMonth(), c.getDate())), w = D(/* @__PURE__ */ new Map()), C = D(/* @__PURE__ */ new Map()), A = D(/* @__PURE__ */ new Map()), S = D(null), M = D(null), O = D(null), F = Ie(() => new Set(n), [n]), j = (T) => {
    F.has(T) ? e(n.filter((H) => H !== T)) : e([...n, T]);
  }, _ = (T) => {
    const H = n.indexOf(T);
    O.current = { index: Math.max(H, 0), removedKey: T }, j(T);
  }, I = Ie(() => {
    const T = ln(d, h), H = new Date(d, h, 1).getDay(), ge = [];
    for (let fe = 0; fe < H; fe++) ge.push({ key: `pad-${fe}`, day: 0, empty: !0 });
    for (let fe = 1; fe <= T; fe++) ge.push({ key: Et(d, h, fe), day: fe, empty: !1 });
    return ge;
  }, [d, h]), z = `${d}-${String(h + 1).padStart(2, "0")}-`, P = (T) => T.startsWith(z), Y = n.find(P), L = P(b) ? b : P(u) ? u : Y ?? Et(d, h, 1), U = (T) => {
    const H = w.current.get(T);
    return H ? (H.focus(), !0) : !1;
  };
  le(() => {
    if (g !== "days") return;
    const T = S.current;
    if (!T) return;
    const H = w.current.get(T);
    H && (S.current = null, H.focus());
  }, [g, d, h, I]), le(() => {
    if (g !== "months") return;
    const T = M.current;
    if (T == null) return;
    const H = C.current.get(T);
    H && (M.current = null, H.focus());
  }, [g, d, h]), le(() => {
    const T = O.current;
    if (!T || n.includes(T.removedKey)) return;
    O.current = null;
    const H = n[Math.min(T.index, n.length - 1)], ge = H != null ? A.current.get(H) : void 0;
    if (ge) {
      ge.focus();
      return;
    }
    if (g === "days") {
      const fe = P(T.removedKey) ? T.removedKey : L;
      fe !== b && k(fe);
      const gt = w.current.get(fe);
      gt && gt.focus();
    } else {
      const fe = C.current.get(h);
      fe && fe.focus();
    }
  }, [n, g, d, h, b, L]);
  const se = (T) => f((H) => Math.max(vt, Math.min(xt, H + T))), W = (T) => {
    const H = As(d, h, T);
    if (H.year === d && H.month === h) return;
    const ge = nn(L), fe = Math.min((ge == null ? void 0 : ge.day) ?? 1, ln(H.year, H.month));
    f(H.year), p(H.month), k(Et(H.year, H.month, fe));
  }, Z = () => {
    if (x === null) return;
    const T = parseInt(x, 10);
    !isNaN(T) && T >= vt && T <= xt && f(T), v(null);
  }, Ne = () => {
    M.current = h, y("months");
  }, Ve = (T) => {
    p(T), y("days");
    const H = `${d}-${String(T + 1).padStart(2, "0")}-`;
    let fe = n.find((gt) => gt.startsWith(H)) ?? (d === l.getFullYear() && T === l.getMonth() ? u : Et(d, T, 1));
    nn(fe) || (fe = Et(d, T, 1)), k(fe), S.current = fe;
  }, ve = () => {
    f(l.getFullYear()), p(l.getMonth()), y("days"), k(u), S.current = u;
  }, ee = (T) => {
    const H = nn(T);
    H && (k(T), H.year !== d || H.month !== h ? (S.current = T, f(H.year), p(H.month)) : U(T));
  }, B = (T, H) => {
    if (T.altKey || T.ctrlKey || T.metaKey || !qc(T.key)) return;
    T.preventDefault();
    const ge = Jc(H, T.key, { shiftKey: T.shiftKey });
    ge !== H && ee(ge);
  }, q = (T) => n.some((H) => H.startsWith(`${d}-${String(T + 1).padStart(2, "0")}`)), ie = kt(), ke = X(4, 8, ie), Q = X(16, 20, ie), de = X(10, 11, ie), Se = X(6, 8, ie), me = X(12, 14, ie), Ae = X(6, 10, ie), xe = X(12, 14, ie), E = X(8, 12, ie), te = X(10, 12, ie), pe = X(6, 10, ie), ue = X(2, 6, ie), ce = X(64, 80, ie), Te = { padding: ke }, Re = { width: Q, height: Q }, $e = { fontSize: de, paddingTop: Se, paddingBottom: Se }, Ue = { fontSize: me, paddingTop: Ae, paddingBottom: Ae }, Me = { fontSize: xe, paddingTop: E, paddingBottom: E }, tt = { fontSize: te, padding: `${ue}px ${pe}px` }, lt = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", Xe = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ $("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${o}`, children: [
    /* @__PURE__ */ $("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? se(-1) : W(-1),
          style: Te,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ m(Cl, { style: Re })
        }
      ),
      g === "days" ? /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: Ne,
          "aria-label": `${_n(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: _n(d, h)
        }
      ) : /* @__PURE__ */ m(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: x ?? String(d),
          onChange: (T) => v(T.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (T) => T.target.select(),
          onBlur: Z,
          onKeyDown: (T) => {
            T.key === "Enter" && (T.preventDefault(), Z()), T.key === "Escape" && v(null);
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
          children: /* @__PURE__ */ m(hs, { style: Re })
        }
      )
    ] }),
    /* @__PURE__ */ m("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: _n(d, h) }),
    g === "months" ? /* @__PURE__ */ $("div", { children: [
      /* @__PURE__ */ m("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: Wu.map((T, H) => /* @__PURE__ */ $(
        "button",
        {
          ref: (ge) => {
            ge ? C.current.set(H, ge) : C.current.delete(H);
          },
          type: "button",
          onClick: () => Ve(H),
          "aria-label": _n(d, H),
          "aria-current": H === h ? "true" : void 0,
          style: Me,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${H === h ? lt : Xe}`,
          children: [
            T,
            q(H) && /* @__PURE__ */ m("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${H === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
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
    ] }) : /* @__PURE__ */ $(
      "div",
      {
        role: "group",
        "aria-label": _n(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          ju.map((T) => /* @__PURE__ */ m("div", { "aria-hidden": "true", style: $e, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: T }, T)),
          I.map((T) => T.empty ? /* @__PURE__ */ m("div", {}, T.key) : /* @__PURE__ */ m(
            "button",
            {
              ref: (H) => {
                H ? w.current.set(T.key, H) : w.current.delete(T.key);
              },
              type: "button",
              onClick: () => j(T.key),
              onFocus: () => k(T.key),
              onKeyDown: (H) => B(H, T.key),
              tabIndex: T.key === L ? 0 : -1,
              "aria-pressed": F.has(T.key),
              "aria-current": T.key === u ? "date" : void 0,
              "aria-label": Zc(d, h, T.day, { today: T.key === u }),
              style: Ue,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${F.has(T.key) ? lt : Xe}`,
              children: T.day
            },
            T.key
          ))
        ]
      }
    ),
    r && n.length > 0 && /* @__PURE__ */ $("div", { className: "px-3 py-2 border-t border-[color:var(--ui-border)] bg-[var(--ui-date-footer-bg)]", children: [
      /* @__PURE__ */ $("div", { className: "text-[10px] uppercase font-semibold tracking-wider mb-1.5 text-[color:var(--ui-text-muted)]", children: [
        n.length,
        " date",
        n.length !== 1 ? "s" : "",
        " selected"
      ] }),
      /* @__PURE__ */ m("div", { className: "flex flex-wrap gap-1", children: n.map((T) => {
        const H = /* @__PURE__ */ new Date(T + "T00:00:00"), ge = H.getFullYear() === l.getFullYear() ? H.toLocaleString("default", { month: "short", day: "numeric" }) : H.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ $(
          "button",
          {
            ref: (fe) => {
              fe ? A.current.set(T, fe) : A.current.delete(T);
            },
            type: "button",
            onClick: () => _(T),
            "aria-label": `Remove ${ge} — ${Uc(T)}`,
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
function Hm({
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
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), p = kt(), g = X(12, 16, p), y = X(8, 12, p), x = X(12, 14, p), v = X(16, 20, p), b = r != null || o != null;
  return /* @__PURE__ */ $("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    b && /* @__PURE__ */ $("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ m("span", { className: "ui-checklist-title", children: r }),
      o != null && /* @__PURE__ */ m("button", { type: "button", disabled: c, onClick: o, className: "ui-checklist-toggleall", children: s ?? (i ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ $(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const w = h(k.id), C = /* @__PURE__ */ m(ul, { checked: w, size: v });
            return /* @__PURE__ */ $(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => t(k.id),
                "aria-pressed": w,
                className: `ui-checklist-item ${w ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${y}px ${g}px`, fontSize: x },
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
function Vm({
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
  const f = kt(), h = l ? 10 : X(12, 16, f), p = l ? 6 : X(8, 12, f), g = l ? 12 : X(12, 14, f), y = l ? 14 : X(16, 20, f), x = sn(), v = sn(), b = i ?? (r != null ? v : void 0);
  return /* @__PURE__ */ $("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ m("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ m("span", { id: v, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ $(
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
            return /* @__PURE__ */ $(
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
                      name: x,
                      value: String(k.id),
                      checked: w,
                      disabled: c,
                      onChange: () => t(k.id)
                    }
                  ),
                  /* @__PURE__ */ m("span", { className: "ui-radio-circle", style: { width: y, height: y }, "aria-hidden": !0, children: w && /* @__PURE__ */ m("span", { className: "ui-radio-dot" }) }),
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
const Ym = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: o = "visible",
  offset: i = 8
}) => {
  const s = jo(), { refs: a, floatingStyles: l } = Bl({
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
          const d = c.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), p = Math.min(d.x + d.width, u.innerWidth), g = Math.min(d.y + d.height, u.innerHeight);
          if (p <= f || g <= h) return {};
          const y = r === "left" ? p - (d.x + d.width) : r === "right" ? f - d.x : 0, x = r === "top" ? h - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: c.x + y, y: c.y + x };
        }
      },
      jl(i),
      Wl({ padding: 8 }),
      _l({ padding: 8 }),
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
    whileElementsMounted: Kl
  });
  return dt(() => {
    t && a.setReference(t);
  }, [t, a]), /* @__PURE__ */ $(Yt, { children: [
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
}, _u = 250;
function Hu(n, e, t) {
  const [r, o] = Ye.useState(null), [i, s] = Ye.useState(!1), a = Ye.useRef(null), l = Ye.useRef(t);
  l.current = t;
  const c = Ye.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[l.current];
    d && o({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  Ye.useLayoutEffect(() => {
    c();
  }, [t, c]), Ye.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), _u), c();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const p of e.current ?? []) p && h.observe(p);
    return () => {
      h.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [n, e, c]);
  const u = Ye.useMemo(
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
function no() {
  const n = kt(), e = et, t = e ? X(28, 40, n) : 28, r = e ? X(28, 40, n) : 28, o = e ? X(10, 14, n) : 10, i = e ? X(10, 14, n) : 10, s = e ? X(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${o}px`, fontSize: i },
    input: { height: r, padding: `0 ${s}px`, fontSize: et ? "max(16px, 1rem)" : i }
  };
}
const qm = et ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", Vu = et ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", Sr = et ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", Yu = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", Jm = et ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", Gm = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", Um = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", qu = et ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", Xm = et ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", Bs = et ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", Ju = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", Gu = et ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", Cr = ({ onClick: n, disabled: e, title: t, className: r = Vu, children: o }) => {
  const i = no();
  return /* @__PURE__ */ m(Zt, { content: t, children: /* @__PURE__ */ m("button", { onClick: n, disabled: e, "aria-label": t, style: i.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: o }) });
}, Mr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, Zm = ({ value: n, options: e, onChange: t, disabled: r, active: o, stretch: i, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = wt(), p = l ?? dl(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", y = { "data-mode": p === "dark" ? "dark" : "light", "data-accent": g }, x = no(), v = kt(), b = s && !et ? 24 : x.control.height, k = Wo({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), w = et ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, C = (F) => o ? o(F) : n === F, A = Ye.useRef(null), S = Ye.useRef([]), M = Math.max(0, e.findIndex((F) => C(F.v))), O = Hu(A, S, M);
  return a === "track" ? /* @__PURE__ */ $(
    "div",
    {
      ref: A,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...y,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${et ? "" : s ? "h-[26px]" : "h-[30px]"} ${i ? "w-full" : ""} ${Mr.wrap}`,
      children: [
        O.style && /* @__PURE__ */ m(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${Mr.pill} ${O.motionClass}`,
            style: { ...O.style, top: 2, bottom: 2 }
          }
        ),
        e.map((F, j) => {
          const _ = C(F.v), I = u && !!F.icon;
          return /* @__PURE__ */ m(
            "button",
            {
              ref: (z) => {
                S.current[j] = z;
              },
              ...F.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(F.v),
              title: F.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? _ : void 0,
              "aria-pressed": c ? void 0 : _,
              "aria-label": F.ariaLabel ?? (F.l ? void 0 : F.title),
              style: w,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${I ? "group gap-0" : "gap-1.5"} ${i ? "flex-1" : ""} ${_ ? Mr.active : Mr.idle}`,
              children: /* @__PURE__ */ m(
                fl,
                {
                  icon: F.icon,
                  collapse: I,
                  iconWithLabel: d,
                  active: _,
                  gap: X(6, 8, v),
                  children: F.l
                }
              )
            },
            F.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ $("div", { ref: A, ...y, className: `relative ${Ju} bg-[var(--ui-seg-track-bg)]${i ? " w-full" : ""}`, children: [
      O.style && /* @__PURE__ */ m(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${O.motionClass}`,
          style: { ...O.style, top: 0, bottom: 0 }
        }
      ),
      e.map((F, j) => {
        const _ = C(F.v);
        return /* @__PURE__ */ $(
          "button",
          {
            ref: (I) => {
              S.current[j] = I;
            },
            ...F.dataProps,
            disabled: r,
            onClick: () => t(F.v),
            title: F.title,
            style: { ...x.control, height: b },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${i ? "flex-1" : ""} ${_ ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${F.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              F.icon,
              F.l
            ]
          },
          F.v
        );
      })
    ] })
  );
}, Qm = ({ children: n }) => /* @__PURE__ */ $("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ m("span", { className: et ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ m("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), Uu = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", Xu = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", eg = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ $("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ m("span", { className: t ? Uu : Xu, children: n }),
  e
] }), tg = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ $("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ m("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), ng = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: o }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ $("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ m(Cr, { onClick: () => r(-1), disabled: n, title: "Move up", className: Sr, children: /* @__PURE__ */ m(Ml, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m(Cr, { onClick: () => r(1), disabled: n, title: "Move down", className: Sr, children: /* @__PURE__ */ m(Nl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m(Cr, { onClick: e, disabled: n, title: "Duplicate", className: Sr, children: /* @__PURE__ */ m(El, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m("div", { className: Bs }),
    /* @__PURE__ */ m(Cr, { onClick: t, disabled: n, title: "Delete", className: `${Sr} ${Yu}`, children: /* @__PURE__ */ m(Tl, { className: "w-2.5 h-2.5" }) })
  ] })
);
var wi = Object.defineProperty, Zu = (n, e) => {
  let t = {};
  for (var r in n) wi(t, r, {
    get: n[r],
    enumerable: !0
  });
  return wi(t, Symbol.toStringTag, { value: "Module" }), t;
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
function Ks(n, e, t) {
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
      return l && l < s.length && l < a.length && _s(s.charCodeAt(l - 1)) && Ws(s.charCodeAt(l)) && t--, t;
    }
    if (o.content.size || i.content.size) {
      let s = Ks(o.content, i.content, t + 1);
      if (s != null)
        return s;
    }
    t += o.nodeSize;
  }
}
function js(n, e, t, r) {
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
      return d && f && d < c.length && _s(c.charCodeAt(d - 1)) && Ws(c.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = js(s.content, a.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= l, r -= l;
  }
}
function Ws(n) {
  return n >= 56320 && n < 57344;
}
function _s(n) {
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
    return new K(o, this.size + e.size);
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
    return new K(r, o);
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
    let o = this.content.slice(), i = this.size + t.nodeSize - r.nodeSize;
    return o[e] = t, new K(o, i);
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
      let o = this.content[t];
      e(o, r, t), r += o.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, t = 0) {
    return Ks(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return js(this, e, t, r);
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
      let o = this.child(t), i = r + o.nodeSize;
      if (i >= e)
        return i == e ? Nr(t + 1, i) : Nr(t, r);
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
    for (let o = 0; o < e.length; o++) {
      let i = e[o];
      r += i.nodeSize, o && i.isText && e[o - 1].sameMarkup(i) ? (t || (t = e.slice(0, o)), t[t.length - 1] = i.withText(t[t.length - 1].text + i.text)) : t && t.push(i);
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
const mo = { index: 0, offset: 0 };
function Nr(n, e) {
  return mo.index = n, mo.offset = e, mo;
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
let Oe = class Ao {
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
      return Ao.none;
    if (e instanceof Ao)
      return [e];
    let t = e.slice();
    return t.sort((r, o) => r.type.rank - o.type.rank), t;
  }
};
Oe.none = [];
class er extends Error {
}
class J {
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
    let r = Vs(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new J(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new J(Hs(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return J.empty;
    let r = t.openStart || 0, o = t.openEnd || 0;
    if (typeof r != "number" || typeof o != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new J(K.fromJSON(e, t.content), r, o);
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
    return new J(e, r, o);
  }
}
J.empty = new J(K.empty, 0, 0);
function Hs(n, e, t) {
  let { index: r, offset: o } = n.findIndex(e), i = n.maybeChild(r), { index: s, offset: a } = n.findIndex(t);
  if (o == e || i.isText) {
    if (a != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, i.copy(Hs(i.content, e - o - 1, t - o - 1)));
}
function Vs(n, e, t, r, o, i) {
  let { index: s, offset: a } = n.findIndex(e), l = n.maybeChild(s);
  if (a == e || l.isText)
    return i && r <= 0 && o <= 0 && !i.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = Vs(l.content, e - a - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? o - 1 : 0, l);
  return c && n.replaceChild(s, l.copy(c));
}
function Qu(n, e, t) {
  if (t.openStart > n.depth)
    throw new er("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new er("Inconsistent open depths");
  return Ys(n, e, t, 0);
}
function Ys(n, e, t, r) {
  let o = n.index(r), i = n.node(r);
  if (o == e.index(r) && r < n.depth - t.openStart) {
    let s = Ys(n, e, t, r + 1);
    return i.copy(i.content.replaceChild(o, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, a = s.content;
      return on(s, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = ed(t, n);
      return on(i, Js(n, s, a, e, r));
    }
  else return on(i, Wr(n, e, r));
}
function qs(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new er("Cannot join " + e.type.name + " onto " + n.type.name);
}
function Ro(n, e, t) {
  let r = n.node(t);
  return qs(r, e.node(t)), r;
}
function rn(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Un(n, e, t, r) {
  let o = (e || n).node(t), i = 0, s = e ? e.index(t) : o.childCount;
  n && (i = n.index(t), n.depth > t ? i++ : n.textOffset && (rn(n.nodeAfter, r), i++));
  for (let a = i; a < s; a++)
    rn(o.child(a), r);
  e && e.depth == t && e.textOffset && rn(e.nodeBefore, r);
}
function on(n, e) {
  if (!n.type.validContent(e))
    throw new er("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Js(n, e, t, r, o) {
  let i = n.depth > o && Ro(n, e, o + 1), s = r.depth > o && Ro(t, r, o + 1), a = [];
  return Un(null, n, o, a), i && s && e.index(o) == t.index(o) ? (qs(i, s), rn(on(i, Js(n, e, t, r, o + 1)), a)) : (i && rn(on(i, Wr(n, e, o + 1)), a), Un(e, t, o, a), s && rn(on(s, Wr(t, r, o + 1)), a)), Un(r, null, o, a), new K(a);
}
function Wr(n, e, t) {
  let r = [];
  if (Un(null, n, t, r), n.depth > t) {
    let o = Ro(n, e, t + 1);
    rn(on(o, Wr(n, e, t + 1)), r);
  }
  return Un(e, null, t, r), new K(r);
}
function ed(n, e) {
  let t = e.depth - n.openStart, o = e.node(t).copy(n.content);
  for (let i = t - 1; i >= 0; i--)
    o = e.node(i).copy(K.from(o));
  return {
    start: o.resolveNoCache(n.openStart + t),
    end: o.resolveNoCache(o.content.size - n.openEnd - t)
  };
}
class tr {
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
    let r = [], o = 0, i = t;
    for (let s = e; ; ) {
      let { index: a, offset: l } = s.content.findIndex(i), c = i - l;
      if (r.push(s, a, o + l), !c || (s = s.child(a), s.isText))
        break;
      i = c - 1, o += l + 1;
    }
    return new tr(t, r, i);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = ki.get(e);
    if (r)
      for (let i = 0; i < r.elts.length; i++) {
        let s = r.elts[i];
        if (s.pos == t)
          return s;
      }
    else
      ki.set(e, r = new td());
    let o = r.elts[r.i] = tr.resolve(e, t);
    return r.i = (r.i + 1) % nd, o;
  }
}
class td {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const nd = 12, ki = /* @__PURE__ */ new WeakMap();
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
const rd = /* @__PURE__ */ Object.create(null);
let An = class Io {
  /**
  @internal
  */
  constructor(e, t, r, o = Oe.none) {
    this.type = e, this.attrs = t, this.marks = o, this.content = r || K.empty;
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
    return this.type == e && jr(this.attrs, t || e.defaultAttrs || rd) && Oe.sameSet(this.marks, r || Oe.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new Io(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new Io(this.type, this.attrs, this.content, e);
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
      return J.empty;
    let o = this.resolve(e), i = this.resolve(t), s = r ? 0 : o.sharedDepth(t), a = o.start(s), c = o.node(s).content.cut(o.pos - a, i.pos - a);
    return new J(c, o.depth - s, i.depth - s);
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
    return Qu(this.resolve(e), this.resolve(t), r);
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
    return tr.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return tr.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), Gs(this.marks, e);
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
  canReplace(e, t, r = K.empty, o = 0, i = r.childCount) {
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
    this.type.checkContent(this.content), Si(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Oe.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      Si(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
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
    let o = K.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, o, r);
  }
};
An.prototype.text = void 0;
class Hr extends An {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    if (super(e, t, null, o), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : Gs(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new Hr(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Hr(this.type, this.attrs, e, this.marks);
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
function Gs(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function Si(n, e, t, r) {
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
    let r = new od(e, t);
    if (r.next == null)
      return cn.empty;
    let o = Us(r);
    r.next && r.err("Unexpected trailing text");
    let i = dd(ud(o));
    return fd(i, r), i;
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
        return K.from(a.map((c) => c.createAndFill()));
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
cn.empty = new cn(!0);
class od {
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
function Us(n) {
  let e = [];
  do
    e.push(id(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function id(n) {
  let e = [];
  do
    e.push(sd(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function sd(n) {
  let e = cd(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = ad(n, e);
    else
      break;
  return e;
}
function Ci(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function ad(n, e) {
  let t = Ci(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = Ci(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function ld(n, e) {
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
function cd(n) {
  if (n.eat("(")) {
    let e = Us(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = ld(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function ud(n) {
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
function Xs(n, e) {
  return e - n;
}
function Mi(n, e) {
  let t = [];
  return r(e), t.sort(Xs);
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
function dd(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Mi(n, 0));
  function t(r) {
    let o = [];
    r.forEach((s) => {
      n[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < o.length; u++)
          o[u][0] == a && (c = o[u][1]);
        Mi(n, l).forEach((u) => {
          c || o.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let i = e[r.join(",")] = new cn(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < o.length; s++) {
      let a = o[s][1].sort(Xs);
      i.next.push({ type: o[s][0], next: e[a.join(",")] || t(a) });
    }
    return i;
  }
}
function fd(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let o = r[t], i = !o.validEnd, s = [];
    for (let a = 0; a < o.next.length; a++) {
      let { type: l, next: c } = o.next[a];
      s.push(l.name), i && !(l.isText || l.hasRequiredAttrs()) && (i = !1), r.indexOf(c) == -1 && r.push(c);
    }
    i && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Zs(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function Qs(n, e) {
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
function ea(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new pd(n, r, e[r]);
  return t;
}
class Vr {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = ea(e, r.attrs), this.defaultAttrs = Zs(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return !e && this.defaultAttrs ? this.defaultAttrs : Qs(this.attrs, e);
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
    return new An(this, this.computeAttrs(e), K.from(t), Oe.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = K.from(t), this.checkContent(t), new An(this, this.computeAttrs(e), t, Oe.setFrom(r));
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
    let o = this.contentMatch.matchFragment(t), i = o && o.fillBefore(K.empty, !0);
    return i ? new An(this, e, t.append(i), Oe.setFrom(r)) : null;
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
    e.forEach((i, s) => r[i] = new Vr(i, t, s));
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
function hd(n, e, t) {
  let r = t.split("|");
  return (o) => {
    let i = o === null ? "null" : typeof o;
    if (r.indexOf(i) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${i}`);
  };
}
class pd {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? hd(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class ro {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    this.name = e, this.rank = t, this.schema = r, this.spec = o, this.attrs = ea(e, o.attrs), this.excluded = null;
    let i = Zs(this.attrs);
    this.instance = i ? new Oe(this, i) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Oe(this, Qs(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), o = 0;
    return e.forEach((i, s) => r[i] = new ro(i, o++, t, s)), r;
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
class md {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let o in e)
      t[o] = e[o];
    t.nodes = Ze.from(e.nodes), t.marks = Ze.from(e.marks || {}), this.nodes = Vr.compile(this.spec.nodes, this), this.marks = ro.compile(this.spec.marks, this);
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
      i.markSet = a == "_" ? null : a ? Ni(this, a.split(" ")) : a == "" || !i.inlineContent ? [] : null;
    }
    for (let o in this.marks) {
      let i = this.marks[o], s = i.spec.excludes;
      i.excluded = s == null ? [i] : s == "" ? [] : Ni(this, s.split(" "));
    }
    this.nodeFromJSON = (o) => An.fromJSON(this, o), this.markFromJSON = (o) => Oe.fromJSON(this, o), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof Vr) {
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
    return new Hr(r, r.defaultAttrs, e, Oe.setFrom(t));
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
function Ni(n, e) {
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
function gd(n) {
  return n.tag != null;
}
function yd(n) {
  return n.style != null;
}
class Rn {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((o) => {
      if (gd(o))
        this.tags.push(o);
      else if (yd(o)) {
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
    let r = new Ti(this, t, !1);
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
    let r = new Ti(this, t, !0);
    return r.addAll(e, Oe.none, t.from, t.to), J.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let o = r ? this.tags.indexOf(r) + 1 : 0; o < this.tags.length; o++) {
      let i = this.tags[o];
      if (bd(e, i.tag) && (i.namespace === void 0 || e.namespaceURI == i.namespace) && (!i.context || t.matchesContext(i.context))) {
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
        r(s = Ai(s)), s.mark || s.ignore || s.clearMark || (s.mark = o);
      });
    }
    for (let o in e.nodes) {
      let i = e.nodes[o].spec.parseDOM;
      i && i.forEach((s) => {
        r(s = Ai(s)), s.node || s.ignore || s.mark || (s.node = o);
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
    return e.cached.domParser || (e.cached.domParser = new Rn(e, Rn.schemaRules(e)));
  }
}
const ta = {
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
}, vd = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, na = { ol: !0, ul: !0 }, nr = 1, Oo = 2, Xn = 4;
function Ei(n, e, t) {
  return e != null ? (e ? nr : 0) | (e === "full" ? Oo : 0) : n && n.whitespace == "pre" ? nr | Oo : t & ~Xn;
}
class Er {
  constructor(e, t, r, o, i, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = o, this.options = s, this.content = [], this.activeMarks = Oe.none, this.match = i || (s & Xn ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(K.from(e));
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
    if (!(this.options & nr)) {
      let r = this.content[this.content.length - 1], o;
      if (r && r.isText && (o = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let i = r;
        r.text.length == o[0].length ? this.content.pop() : this.content[this.content.length - 1] = i.withText(i.text.slice(0, i.text.length - o[0].length));
      }
    }
    let t = K.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(K.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !ta.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Ti {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let o = t.topNode, i, s = Ei(null, t.preserveWhitespace, 0) | (r ? Xn : 0);
    o ? i = new Er(o.type, o.attrs, Oe.none, !0, t.topMatch || o.type.contentMatch, s) : r ? i = new Er(null, null, Oe.none, !0, null, s) : i = new Er(e.schema.topNodeType, null, Oe.none, !0, null, s), this.nodes = [i], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, o = this.top, i = o.options & Oo ? "full" : this.localPreserveWS || (o.options & nr) > 0, { schema: s } = this.parser;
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
    na.hasOwnProperty(s) && this.parser.normalizeLists && xd(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : vd.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if (ta.hasOwnProperty(s))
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
        (i.type ? i.type.allowsMarkType(a.type) : Ri(a.type, e.type)) && (s = a.addToSet(s));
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
    let a = Ei(e, i, s.options);
    s.options & Xn && s.content.length == 0 && (a |= Xn);
    let l = Oe.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : Ri(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new Er(e, t, l, o, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= nr);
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
function xd(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && na.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function bd(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function Ai(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function Ri(n, e) {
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
const ra = 65535, oa = Math.pow(2, 16);
function wd(n, e) {
  return n + e * oa;
}
function Ii(n) {
  return n & ra;
}
function kd(n) {
  return (n - (n & ra)) / oa;
}
const ia = 1, sa = 2, Dr = 4, aa = 8;
class zo {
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
    return (this.delInfo & aa) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (ia | Dr)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (sa | Dr)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & Dr) > 0;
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
    let t = 0, r = Ii(e);
    if (!this.inverted)
      for (let o = 0; o < r; o++)
        t += this.ranges[o * 3 + 2] - this.ranges[o * 3 + 1];
    return this.ranges[r * 3] + t + kd(e);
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
        let p = e == (t < 0 ? l : d) ? null : wd(a / 3, e - l), g = e == l ? sa : e == d ? ia : Dr;
        return (t < 0 ? e != l : e != d) && (g |= aa), new zo(h, g, p);
      }
      o += u - c;
    }
    return r ? e + o : new zo(e + o, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, o = Ii(t), i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
class Yr {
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
    return new Yr(this._maps, this.mirror, e, t);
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
    let e = new Yr();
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
    return r ? e : new zo(e, o, null);
  }
}
const go = /* @__PURE__ */ Object.create(null);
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
    let r = go[t.stepType];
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
    if (e in go)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return go[e] = t, t.prototype.jsonID = e, t;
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
      if (i instanceof er)
        return He.fail(i.message);
      throw i;
    }
  }
}
function Yo(n, e, t) {
  let r = [];
  for (let o = 0; o < n.childCount; o++) {
    let i = n.child(o);
    i.content.size && (i = i.copy(Yo(i.content, e, i))), i.isInline && (i = e(i, t, o)), r.push(i);
  }
  return K.fromArray(r);
}
class Ht extends it {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), o = r.node(r.sharedDepth(this.to)), i = new J(Yo(t.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), o), t.openStart, t.openEnd);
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
    let t = e.slice(this.from, this.to), r = new J(Yo(t.content, (o) => o.mark(this.mark.removeFromSet(o.marks)), e), t.openStart, t.openEnd);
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
class Vt extends it {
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
    return He.fromReplace(e, this.pos, this.pos + 1, new J(K.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let o = 0; o < t.marks.length; o++)
          if (!t.marks[o].isInSet(r))
            return new Vt(this.pos, t.marks[o]);
        return new Vt(this.pos, this.mark);
      }
    }
    return new un(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Vt(t.pos, this.mark);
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
    return new Vt(t.pos, e.markFromJSON(t.mark));
  }
}
it.jsonID("addNodeMark", Vt);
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
    return He.fromReplace(e, this.pos, this.pos + 1, new J(K.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Vt(this.pos, this.mark);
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
    return this.structure && Do(e, this.from, this.to) ? He.fail("Structure replace would overwrite content") : He.fromReplace(e, this.from, this.to, this.slice);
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
      let t = this.slice.size + e.slice.size == 0 ? J.empty : new J(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new _e(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? J.empty : new J(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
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
    return new _e(t.from, t.to, J.fromJSON(e, t.slice), !!t.structure);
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
    if (this.structure && (Do(e, this.from, this.gapFrom) || Do(e, this.gapTo, this.to)))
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
    return new Ge(t.from, t.to, t.gapFrom, t.gapTo, J.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
it.jsonID("replaceAround", Ge);
function Do(n, e, t) {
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
function Sd(n, e, t, r) {
  let o = [], i = [], s, a;
  n.doc.nodesBetween(e, t, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let f = Math.max(c, e), h = Math.min(c + l.nodeSize, t), p = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(p) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : o.push(s = new Ct(f, h, d[g])));
      a && a.to == f ? a.to = h : i.push(a = new Ht(f, h, r));
    }
  }), o.forEach((l) => n.step(l)), i.forEach((l) => n.step(l));
}
function Cd(n, e, t, r) {
  let o = [], i = 0;
  n.doc.nodesBetween(e, t, (s, a) => {
    if (!s.isInline)
      return;
    i++;
    let l = null;
    if (r instanceof ro) {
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
  }), o.forEach((s) => n.step(new Ct(s.from, s.to, s.style)));
}
function qo(n, e, t, r = t.contentMatch, o = !0) {
  let i = n.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < i.childCount; l++) {
    let c = i.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new _e(a, u, J.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        t.allowsMarkType(c.marks[f].type) || n.step(new Ct(a, u, c.marks[f]));
      if (o && c.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, p;
        for (; f = h.exec(c.text); )
          p || (p = new J(K.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), s.push(new _e(a + f.index, a + f.index + f[0].length, p));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(K.empty, !0);
    n.replace(a, a, new J(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    n.step(s[l]);
}
function Md(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Ln(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, o = 0, i = 0; ; --r) {
    let s = n.$from.node(r), a = n.$from.index(r) + o, l = n.$to.indexAfter(r) - i;
    if (r < n.depth && s.canReplace(a, l, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !Md(s, a, l))
      break;
    a && (o = 1), l < s.childCount && (i = 1);
  }
  return null;
}
function Nd(n, e, t) {
  let { $from: r, $to: o, depth: i } = e, s = r.before(i + 1), a = o.after(i + 1), l = s, c = a, u = K.empty, d = 0;
  for (let p = i, g = !1; p > t; p--)
    g || r.index(p) > 0 ? (g = !0, u = K.from(r.node(p).copy(u)), d++) : l--;
  let f = K.empty, h = 0;
  for (let p = i, g = !1; p > t; p--)
    g || o.after(p + 1) < o.end(p) ? (g = !0, f = K.from(o.node(p).copy(f)), h++) : c++;
  n.step(new Ge(l, c, s, a, new J(u.append(f), d, h), u.size - d, !0));
}
function la(n, e, t = null, r = n) {
  let o = Ed(n, e), i = o && Td(r, e);
  return i ? o.map(Oi).concat({ type: e, attrs: t }).concat(i.map(Oi)) : null;
}
function Oi(n) {
  return { type: n, attrs: null };
}
function Ed(n, e) {
  let { parent: t, startIndex: r, endIndex: o } = n, i = t.contentMatchAt(r).findWrapping(e);
  if (!i)
    return null;
  let s = i.length ? i[0] : e;
  return t.canReplaceWith(r, o, s) ? i : null;
}
function Td(n, e) {
  let { parent: t, startIndex: r, endIndex: o } = n, i = t.child(r), s = e.contentMatch.findWrapping(i.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < o; c++)
    l = l.matchType(t.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function Ad(n, e, t) {
  let r = K.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = t[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = K.from(t[s].type.create(t[s].attrs, r));
  }
  let o = e.start, i = e.end;
  n.step(new Ge(o, i, o, i, new J(r, 0, 0), t.length, !0));
}
function Rd(n, e, t, r, o) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let i = n.steps.length;
  n.doc.nodesBetween(e, t, (s, a) => {
    let l = typeof o == "function" ? o(s) : o;
    if (s.isTextblock && !s.hasMarkup(r, l) && Id(n.doc, n.mapping.slice(i).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", p = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !p ? c = !1 : !h && p && (c = !0);
      }
      c === !1 && ua(n, s, a, i), qo(n, n.mapping.slice(i).map(a, 1), r, void 0, c === null);
      let u = n.mapping.slice(i), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return n.step(new Ge(d, f, d + 1, f - 1, new J(K.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && ca(n, s, a, i), !1;
    }
  });
}
function ca(n, e, t, r) {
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
function ua(n, e, t, r) {
  e.forEach((o, i) => {
    if (o.type == o.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + i);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Id(n, e, t) {
  let r = n.resolve(e), o = r.index();
  return r.parent.canReplaceWith(o, o + 1, t);
}
function Od(n, e, t, r, o) {
  let i = n.doc.nodeAt(e);
  if (!i)
    throw new RangeError("No node at given position");
  t || (t = i.type);
  let s = t.create(r, null, o || i.marks);
  if (i.isLeaf)
    return n.replaceWith(e, e + i.nodeSize, s);
  if (!t.validContent(i.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new Ge(e, e + i.nodeSize, e + 1, e + i.nodeSize - 1, new J(K.from(s), 0, 0), 1, !0));
}
function Dt(n, e, t = 1, r) {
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
function zd(n, e, t = 1, r) {
  let o = n.doc.resolve(e), i = K.empty, s = K.empty;
  for (let a = o.depth, l = o.depth - t, c = t - 1; a > l; a--, c--) {
    i = K.from(o.node(a).copy(i));
    let u = r && r[c];
    s = K.from(u ? u.type.create(u.attrs, s) : o.node(a).copy(s));
  }
  n.step(new _e(e, e, new J(i.append(s), t, t), !0));
}
function fn(n, e) {
  let t = n.resolve(e), r = t.index();
  return da(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Dd(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let o = 0; o < e.childCount; o++) {
    let i = e.child(o), s = i.type == r ? n.type.schema.nodes.text : i.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(i.marks))
      return !1;
  }
  return t.validEnd;
}
function da(n, e) {
  return !!(n && e && !n.isLeaf && Dd(n, e));
}
function oo(n, e, t = -1) {
  let r = n.resolve(e);
  for (let o = r.depth; ; o--) {
    let i, s, a = r.index(o);
    if (o == r.depth ? (i = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (i = r.node(o + 1), a++, s = r.node(o).maybeChild(a)) : (i = r.node(o).maybeChild(a - 1), s = r.node(o + 1)), i && !i.isTextblock && da(i, s) && r.node(o).canReplace(a, a + 1))
      return e;
    if (o == 0)
      break;
    e = t < 0 ? r.before(o) : r.after(o);
  }
}
function $d(n, e, t) {
  let r = null, { linebreakReplacement: o } = n.doc.type.schema, i = n.doc.resolve(e - t), s = i.node().type;
  if (o && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(o);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = n.steps.length;
  if (r === !1) {
    let u = n.doc.resolve(e + t);
    ua(n, u.node(), u.before(), a);
  }
  s.inlineContent && qo(n, e + t - 1, s, i.node().contentMatchAt(i.index()), r == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new _e(c, l.map(e + t, -1), J.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    ca(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function Fd(n, e, t) {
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
function io(n, e, t = e, r = J.empty) {
  if (e == t && !r.size)
    return null;
  let o = n.resolve(e), i = n.resolve(t);
  return fa(o, i, r) ? new _e(e, t, r) : new Pd(o, i, r).fit();
}
function fa(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class Pd {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = K.empty;
    for (let o = 0; o <= e.depth; o++) {
      let i = e.node(o);
      this.frontier.push({
        type: i.type,
        match: i.contentMatchAt(e.indexAfter(o))
      });
    }
    for (let o = e.depth; o > 0; o--)
      this.placed = K.from(e.node(o).copy(this.placed));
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
    let l = new J(i, s, a);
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
        r ? (i = yo(this.unplaced.content, r - 1).firstChild, o = i.content) : o = this.unplaced.content;
        let s = o.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, d = null;
          if (t == 1 && (s ? c.matchType(s.type) || (d = c.fillBefore(K.from(s), !1)) : i && l.compatibleContent(i.type)))
            return { sliceDepth: r, frontierDepth: a, parent: i, inject: d };
          if (t == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: i, wrap: u };
          if (i && c.matchType(i.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = yo(e, t);
    return !o.childCount || o.firstChild.isLeaf ? !1 : (this.unplaced = new J(e, t + 1, Math.max(r, o.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = yo(e, t);
    if (o.childCount <= 1 && t > 0) {
      let i = e.size - t <= t + o.size;
      this.unplaced = new J(qn(e, t - 1, 1), t - 1, i ? t - 1 : r);
    } else
      this.unplaced = new J(qn(e, t, 1), t, r);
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
      let g = a.child(c), y = d.matchType(g.type);
      if (!y)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (d = y, u.push(ha(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let p = c == a.childCount;
    p || (h = -1), this.placed = Jn(this.placed, t, K.from(u)), this.frontier[t].match = d, p && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, y = a; g < h; g++) {
      let x = y.lastChild;
      this.frontier.push({ type: x.type, match: x.contentMatchAt(x.childCount) }), y = x.content;
    }
    this.unplaced = p ? e == 0 ? J.empty : new J(qn(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new J(qn(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !vo(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, o = this.$to.after(r);
    for (; r > 1 && o == this.$to.end(--r); )
      ++o;
    return o;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: o } = this.frontier[t], i = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = vo(e, t, o, r, i);
      if (s) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = vo(e, a, c, l, !0);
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
    t.fit.childCount && (this.placed = Jn(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let o = e.node(r), i = o.type.contentMatch.fillBefore(o.content, !0, e.index(r));
      this.openFrontierNode(o.type, o.attrs, i);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let o = this.frontier[this.depth];
    o.match = o.match.matchType(e), this.placed = Jn(this.placed, this.depth, K.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(K.empty, !0);
    t.childCount && (this.placed = Jn(this.placed, this.frontier.length, t));
  }
}
function qn(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(qn(n.firstChild.content, e - 1, t)));
}
function Jn(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Jn(n.lastChild.content, e - 1, t)));
}
function yo(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function ha(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, ha(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(K.empty, !0)))), n.copy(r);
}
function vo(n, e, t, r, o) {
  let i = n.node(e), s = o ? n.indexAfter(e) : n.index(e);
  if (s == i.childCount && !t.compatibleContent(i.type))
    return null;
  let a = r.fillBefore(i.content, !0, s);
  return a && !Ld(t, i.content, s) ? a : null;
}
function Ld(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Bd(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function Kd(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let o = n.doc.resolve(e), i = n.doc.resolve(t);
  if (fa(o, i, r))
    return n.step(new _e(e, t, r));
  let s = ma(o, i);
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
    let h = c[f], p = Bd(h.type);
    if (p && !h.sameMarkup(o.node(Math.abs(a) - 1)))
      u = f;
    else if (p || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + u + 1) % (r.openStart + 1), p = c[h];
    if (p)
      for (let g = 0; g < s.length; g++) {
        let y = s[(g + l) % s.length], x = !0;
        y < 0 && (x = !1, y = -y);
        let v = o.node(y - 1), b = o.index(y - 1);
        if (v.canReplaceWith(b, b, p.type, p.marks))
          return n.replace(o.before(y), x ? i.after(y) : t, new J(pa(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = o.before(h), t = i.after(h));
  }
}
function pa(n, e, t, r, o) {
  if (e < t) {
    let i = n.firstChild;
    n = n.replaceChild(0, i.copy(pa(i.content, e + 1, t, r, i)));
  }
  if (e > r) {
    let i = o.contentMatchAt(0), s = i.fillBefore(n).append(n);
    n = s.append(i.matchFragment(s).fillBefore(K.empty, !0));
  }
  return n;
}
function jd(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let o = Fd(n.doc, e, r.type);
    o != null && (e = t = o);
  }
  n.replaceRange(e, t, new J(K.from(r), 0, 0));
}
function Wd(n, e, t) {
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
  let i = ma(r, o);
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
function ma(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let o = r; o >= 0; o--) {
    let i = n.start(o);
    if (i < n.pos - (n.depth - o) || e.end(o) > e.pos + (e.depth - o) || n.node(o).type.spec.isolating || e.node(o).type.spec.isolating)
      break;
    (i == e.start(o) || o == n.depth && o == e.depth && n.parent.inlineContent && e.parent.inlineContent && o && e.start(o - 1) == i - 1) && t.push(o);
  }
  return t;
}
class In extends it {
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
    return He.fromReplace(e, this.pos, this.pos + 1, new J(K.from(o), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return pt.empty;
  }
  invert(e) {
    return new In(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new In(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new In(t.pos, t.attr, t.value);
  }
}
it.jsonID("attr", In);
class rr extends it {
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
    return new rr(this.attr, e.attrs[this.attr]);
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
    return new rr(t.attr, t.value);
  }
}
it.jsonID("docAttr", rr);
let On = class extends Error {
};
On = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
On.prototype = Object.create(Error.prototype);
On.prototype.constructor = On;
On.prototype.name = "TransformError";
class _d {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new Yr();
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
      throw new On(t.failed);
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
  replace(e, t = e, r = J.empty) {
    let o = io(this.doc, e, t, r);
    return o && this.step(o), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new J(K.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, J.empty);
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
    return Kd(this, e, t, r), this;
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
    return jd(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Wd(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return Nd(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return $d(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return Ad(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, o = null) {
    return Rd(this, e, t, r, o), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, o) {
    return Od(this, e, t, r, o), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new In(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new rr(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Vt(e, t)), this;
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
    return zd(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return Sd(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return Cd(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return qo(this, e, t, r), this;
  }
}
const xo = /* @__PURE__ */ Object.create(null);
class Le {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Hd(e.min(t), e.max(t))];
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
  replace(e, t = J.empty) {
    let r = t.content.lastChild, o = null;
    for (let a = 0; a < t.openEnd; a++)
      o = r, r = r.lastChild;
    let i = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(i);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? J.empty : t), a == 0 && $i(e, i, (r ? r.isInline : o && o.isTextblock) ? -1 : 1);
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
      i ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, t), $i(e, r, t.isInline ? -1 : 1));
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
    let o = e.parent.inlineContent ? new ft(e) : wn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (o)
      return o;
    for (let i = e.depth - 1; i >= 0; i--) {
      let s = t < 0 ? wn(e.node(0), e.node(i), e.before(i + 1), e.index(i), t, r) : wn(e.node(0), e.node(i), e.after(i + 1), e.index(i) + 1, t, r);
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
    return this.findFrom(e, t) || this.findFrom(e, -t) || new Mt(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return wn(e, e, 0, 0, 1) || new Mt(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return wn(e, e, e.content.size, e.childCount, -1) || new Mt(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = xo[t.type];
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
    if (e in xo)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return xo[e] = t, t.prototype.jsonID = e, t;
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
class Hd {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let zi = !1;
function Di(n) {
  !zi && !n.parent.inlineContent && (zi = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class ft extends Le {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    Di(e), Di(t), super(e, t);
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
  replace(e, t = J.empty) {
    if (super.replace(e, t), t == J.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof ft && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new so(this.anchor, this.head);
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
class so {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new so(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return ft.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class ze extends Le {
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
    return r ? Le.near(i) : new ze(i);
  }
  content() {
    return new J(K.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof ze && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Jo(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new ze(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new ze(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
ze.prototype.visible = !1;
Le.jsonID("node", ze);
class Jo {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new so(r, r) : new Jo(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && ze.isSelectable(r) ? new ze(t) : Le.near(t);
  }
}
class Mt extends Le {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = J.empty) {
    if (t == J.empty) {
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
    return new Mt(e);
  }
  map(e) {
    return new Mt(e);
  }
  eq(e) {
    return e instanceof Mt;
  }
  getBookmark() {
    return Vd;
  }
}
Le.jsonID("all", Mt);
const Vd = {
  map() {
    return this;
  },
  resolve(n) {
    return new Mt(n);
  }
};
function wn(n, e, t, r, o, i = !1) {
  if (e.inlineContent)
    return ft.create(n, t);
  for (let s = r - (o > 0 ? 0 : 1); o > 0 ? s < e.childCount : s >= 0; s += o) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!i && ze.isSelectable(a))
        return ze.create(n, t - (o < 0 ? a.nodeSize : 0));
    } else {
      let l = wn(n, a, t + o, o < 0 ? a.childCount : 0, o, i);
      if (l)
        return l;
    }
    t += a.nodeSize * o;
  }
  return null;
}
function $i(n, e, t) {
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
function Fi(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Tr {
  constructor(e, t, r) {
    this.name = e, this.init = Fi(t.init, r), this.apply = Fi(t.apply, r);
  }
}
new Tr("doc", {
  init(n) {
    return n.doc || n.schema.topNodeType.createAndFill();
  },
  apply(n) {
    return n.doc;
  }
}), new Tr("selection", {
  init(n, e) {
    return n.selection || Le.atStart(e.doc);
  },
  apply(n) {
    return n.selection;
  }
}), new Tr("storedMarks", {
  init(n) {
    return n.storedMarks || null;
  },
  apply(n, e, t, r) {
    return r.selection.$cursor ? n.storedMarks : null;
  }
}), new Tr("scrollToSelection", {
  init() {
    return 0;
  },
  apply(n, e) {
    return n.scrolledIntoView ? e + 1 : e;
  }
});
const ga = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function ya(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const va = (n, e, t) => {
  let r = ya(n, t);
  if (!r)
    return !1;
  let o = Go(r);
  if (!o) {
    let s = r.blockRange(), a = s && Ln(s);
    return a == null ? !1 : (e && e(n.tr.lift(s, a).scrollIntoView()), !0);
  }
  let i = o.nodeBefore;
  if (Ea(n, o, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (zn(i, "end") || ze.isSelectable(i)))
    for (let s = r.depth; ; s--) {
      let a = io(n.doc, r.before(s), r.after(s), J.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(zn(i, "end") ? Le.findFrom(l.doc.resolve(l.mapping.map(o.pos, -1)), -1) : ze.create(l.doc, o.pos - i.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos - i.nodeSize, o.pos).scrollIntoView()), !0) : !1;
}, Yd = (n, e, t) => {
  let r = ya(n, t);
  if (!r)
    return !1;
  let o = Go(r);
  return o ? xa(n, o, e) : !1;
}, qd = (n, e, t) => {
  let r = wa(n, t);
  if (!r)
    return !1;
  let o = Uo(r);
  return o ? xa(n, o, e) : !1;
};
function xa(n, e, t) {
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
  let c = io(n.doc, i, l, J.empty);
  if (!c || c.from != i || c instanceof _e && c.slice.size >= l - i)
    return !1;
  if (t) {
    let u = n.tr.step(c);
    u.setSelection(ft.create(u.doc, i)), t(u.scrollIntoView());
  }
  return !0;
}
function zn(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const ba = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    i = Go(r);
  }
  let s = i && i.nodeBefore;
  return !s || !ze.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ze.create(n.doc, i.pos - s.nodeSize)).scrollIntoView()), !0);
};
function Go(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function wa(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const ka = (n, e, t) => {
  let r = wa(n, t);
  if (!r)
    return !1;
  let o = Uo(r);
  if (!o)
    return !1;
  let i = o.nodeAfter;
  if (Ea(n, o, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (zn(i, "start") || ze.isSelectable(i))) {
    let s = io(n.doc, r.before(), r.after(), J.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = n.tr.step(s);
        a.setSelection(zn(i, "start") ? Le.findFrom(a.doc.resolve(a.mapping.map(o.pos)), 1) : ze.create(a.doc, a.mapping.map(o.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos, o.pos + i.nodeSize).scrollIntoView()), !0) : !1;
}, Sa = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    i = Uo(r);
  }
  let s = i && i.nodeAfter;
  return !s || !ze.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(ze.create(n.doc, i.pos)).scrollIntoView()), !0);
};
function Uo(n) {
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
const Jd = (n, e) => {
  let t = n.selection, r = t instanceof ze, o;
  if (r) {
    if (t.node.isTextblock || !fn(n.doc, t.from))
      return !1;
    o = t.from;
  } else if (o = oo(n.doc, t.from, -1), o == null)
    return !1;
  if (e) {
    let i = n.tr.join(o);
    r && i.setSelection(ze.create(i.doc, o - n.doc.resolve(o).nodeBefore.nodeSize)), e(i.scrollIntoView());
  }
  return !0;
}, Gd = (n, e) => {
  let t = n.selection, r;
  if (t instanceof ze) {
    if (t.node.isTextblock || !fn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = oo(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, Ud = (n, e) => {
  let { $from: t, $to: r } = n.selection, o = t.blockRange(r), i = o && Ln(o);
  return i == null ? !1 : (e && e(n.tr.lift(o, i).scrollIntoView()), !0);
}, Ca = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Xo(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const Xd = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let o = t.node(-1), i = t.indexAfter(-1), s = Xo(o.contentMatchAt(i));
  if (!s || !o.canReplaceWith(i, i, s))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Le.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, Ma = (n, e) => {
  let t = n.selection, { $from: r, $to: o } = t;
  if (t instanceof Mt || r.parent.inlineContent || o.parent.inlineContent)
    return !1;
  let i = Xo(o.parent.contentMatchAt(o.indexAfter()));
  if (!i || !i.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && o.index() < o.parent.childCount ? r : o).pos, a = n.tr.insert(s, i.createAndFill());
    a.setSelection(ft.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, Na = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let i = t.before();
    if (Dt(n.doc, i))
      return e && e(n.tr.split(i).scrollIntoView()), !0;
  }
  let r = t.blockRange(), o = r && Ln(r);
  return o == null ? !1 : (e && e(n.tr.lift(r, o).scrollIntoView()), !0);
};
function Zd(n) {
  return (e, t) => {
    if (e.selection instanceof ze && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !Dt(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof ft || e.selection instanceof Mt) && r.deleteSelection();
    let { $from: o } = r.selection, i = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let h = o.depth; ; h--)
      if (o.node(h).isBlock) {
        c = o.end(h) == o.pos + (o.depth - h), u = o.start(h) == o.pos - (o.depth - h), l = Xo(o.node(h - 1).contentMatchAt(o.indexAfter(h - 1))), s.unshift(c && l ? { type: l } : null), a = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = o.pos, f = Dt(r.doc, d, s.length, s);
    if (f || (s[0] = l ? { type: l } : null, f = Dt(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !c && u && o.node(a).type != l) {
      let h = r.mapping.slice(i), p = h.map(o.before(a)), g = r.doc.resolve(p);
      l && o.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(h.map(o.before(a)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Qd = Zd(), ef = (n, e) => {
  let { $from: t, to: r } = n.selection, o, i = t.sharedDepth(r);
  return i == 0 ? !1 : (o = t.before(i), e && e(n.tr.setSelection(ze.create(n.doc, o))), !0);
};
function tf(n, e, t) {
  let r = e.nodeBefore, o = e.nodeAfter, i = e.index();
  return !r || !o || !r.type.compatibleContent(o.type) ? !1 : !r.content.size && e.parent.canReplace(i - 1, i) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(i, i + 1) || !(o.isTextblock || fn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Ea(n, e, t, r) {
  let o = e.nodeBefore, i = e.nodeAfter, s, a, l = o.type.spec.isolating || i.type.spec.isolating;
  if (!l && tf(n, e, t))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = o.contentMatchAt(o.childCount)).findWrapping(i.type)) && a.matchType(s[0] || i.type).validEnd) {
    if (t) {
      let h = e.pos + i.nodeSize, p = K.empty;
      for (let x = s.length - 1; x >= 0; x--)
        p = K.from(s[x].create(null, p));
      p = K.from(o.copy(p));
      let g = n.tr.step(new Ge(e.pos - 1, h, e.pos, h, new J(p, 1, 0), s.length, !0)), y = g.doc.resolve(h + 2 * s.length);
      y.nodeAfter && y.nodeAfter.type == o.type && fn(g.doc, y.pos) && g.join(y.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let u = i.type.spec.isolating || r > 0 && l ? null : Le.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && Ln(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (c && zn(i, "start", !0) && zn(o, "end")) {
    let h = o, p = [];
    for (; p.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = i, y = 1;
    for (; !g.isTextblock; g = g.firstChild)
      y++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (t) {
        let x = K.empty;
        for (let b = p.length - 1; b >= 0; b--)
          x = K.from(p[b].copy(x));
        let v = n.tr.step(new Ge(e.pos - p.length, e.pos + i.nodeSize, e.pos + y, e.pos + i.nodeSize - y, new J(x, p.length, 0), 0, !0));
        t(v.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Ta(n) {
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
const nf = Ta(-1), rf = Ta(1);
function of(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i), a = s && la(s, n, e);
    return a ? (r && r(t.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function Pi(n, e = null) {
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
function Zo(...n) {
  return function(e, t, r) {
    for (let o = 0; o < n.length; o++)
      if (n[o](e, t, r))
        return !0;
    return !1;
  };
}
Zo(ga, va, ba);
Zo(ga, ka, Sa);
Zo(Ca, Ma, Na, Qd);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function sf(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i);
    if (!s)
      return !1;
    let a = r ? t.tr : null;
    return af(a, s, n, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function af(n, e, t, r = null) {
  let o = !1, i = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    i = new _r(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new _r(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), o = !0;
  }
  let a = la(i, t, r, e);
  return a ? (n && lf(n, e, a, o, t), !0) : !1;
}
function lf(n, e, t, r, o) {
  let i = K.empty;
  for (let u = t.length - 1; u >= 0; u--)
    i = K.from(t[u].type.create(t[u].attrs, i));
  n.step(new Ge(e.start - (r ? 2 : 0), e.end, e.start, e.end, new J(i, 0, 0), t.length, !0));
  let s = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == o && (s = u + 1);
  let a = t.length - s, l = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && Dt(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return n;
}
function cf(n) {
  return function(e, t) {
    let { $from: r, $to: o } = e.selection, i = r.blockRange(o, (s) => s.childCount > 0 && s.firstChild.type == n);
    return i ? t ? r.node(i.depth - 1).type == n ? uf(e, t, n, i) : df(e, t, i) : !0 : !1;
  };
}
function uf(n, e, t, r) {
  let o = n.tr, i = r.end, s = r.$to.end(r.depth);
  i < s && (o.step(new Ge(i - 1, s, i, s, new J(K.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new _r(o.doc.resolve(r.$from.pos), o.doc.resolve(s), r.depth));
  const a = Ln(r);
  if (a == null)
    return !1;
  o.lift(r, a);
  let l = o.doc.resolve(o.mapping.map(i, -1) - 1);
  return fn(o.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && o.join(l.pos), e(o.scrollIntoView()), !0;
}
function df(n, e, t) {
  let r = n.tr, o = t.parent;
  for (let h = t.end, p = t.endIndex - 1, g = t.startIndex; p > g; p--)
    h -= o.child(p).nodeSize, r.delete(h - 1, h + 1);
  let i = r.doc.resolve(t.start), s = i.nodeAfter;
  if (r.mapping.map(t.end) != t.start + i.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == o.childCount, c = i.node(-1), u = i.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? K.empty : K.from(o))))
    return !1;
  let d = i.pos, f = d + s.nodeSize;
  return r.step(new Ge(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new J((a ? K.empty : K.from(o.copy(K.empty))).append(l ? K.empty : K.from(o.copy(K.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function ff(n) {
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
      let c = l.lastChild && l.lastChild.type == a.type, u = K.from(c ? n.create() : null), d = new J(K.from(n.create(null, K.from(a.type.create(null, u)))), c ? 3 : 1, 0), f = i.start, h = i.end;
      t(e.tr.step(new Ge(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function Aa(n) {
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
var hf = class Ra {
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
        const y = this.buildProps(c, t), x = h(...g)(y);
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
    const e = Ra.createFakeChain();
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
      state: Aa({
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
const pf = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), mf = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), gf = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: o } = r;
  return t && o.forEach(({ $from: i, $to: s }) => {
    n.doc.nodesBetween(i.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(l)), f = c.resolve(u.map(l + a.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const p = Ln(h);
      if (a.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (p || p === 0) && e.lift(h, p);
    });
  }), !0;
}, yf = (n) => (e) => n(e), vf = () => ({ state: n, dispatch: e }) => Ma(n, e), xf = (n, e) => ({ editor: t, tr: r }) => {
  const { state: o } = t, i = o.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, i.content), r.setSelection(new Qe(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, bf = () => ({ tr: n, dispatch: e }) => {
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
const wf = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const o = ot(n, t.schema), i = e.selection.$anchor;
  for (let s = i.depth; s > 0; s -= 1) if (i.node(s).type === o) {
    if (r) {
      const a = i.before(s), l = i.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, kf = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: o } = n;
  return t && e.delete(r, o), !0;
}, Sf = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Li = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Sf(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, Cf = (n, e, t) => ({
  from: Li(n, t, "left"),
  to: Li(e, t, "right")
}), Mf = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, o = t.steps.length;
    r.forEach((i) => {
      const s = t.mapping.slice(o), a = t.doc.resolve(s.map(i.$from.pos)), l = t.doc.resolve(s.map(i.$to.pos)), { from: c, to: u } = Cf(a, l, n.schema);
      t.deleteRange(c, u);
    }), t.selection.empty || t.setSelection(Qe.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Nf = () => ({ commands: n }) => n.keyboardShortcut("Enter"), Ef = () => ({ state: n, dispatch: e }) => Xd(n, e);
function Tf(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function qr(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((o) => t.strict ? e[o] === n[o] : Tf(e[o]) ? e[o].test(n[o]) : e[o] === n[o]) : !0;
}
function Ia(n, e, t = {}) {
  return n.find((r) => r.type === e && qr(Object.fromEntries(Object.keys(t).map((o) => [o, r.attrs[o]])), t));
}
function Bi(n, e, t = {}) {
  return !!Ia(n, e, t);
}
function Oa(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!Ia([...r.node.marks], e, t)) return;
  let o = r.index, i = n.start() + r.offset, s = o + 1, a = i + r.node.nodeSize;
  for (; o > 0 && Bi([...n.parent.child(o - 1).marks], e, t); )
    o -= 1, i -= n.parent.child(o).nodeSize;
  for (; s < n.parent.childCount && Bi([...n.parent.child(s).marks], e, t); )
    a += n.parent.child(s).nodeSize, s += 1;
  return {
    from: i,
    to: a
  };
}
function qt(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Af = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const i = qt(n, r.schema), { doc: s, selection: a } = t, { $from: l, from: c, to: u } = a;
  if (o) {
    const d = Oa(l, i, e);
    if (d && d.from <= c && d.to >= u) {
      const f = Qe.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, Rf = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function za(n) {
  return n instanceof Qe;
}
function en(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function If(n, e = null) {
  if (!e) return null;
  const t = Nn.atStart(n), r = Nn.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const o = t.from, i = r.to;
  return e === "all" ? Qe.create(n, en(0, o, i), en(n.content.size, o, i)) : Qe.create(n, en(e, o, i), en(e, o, i));
}
function Ki() {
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
function Of() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const zf = (n = null, e = {}) => ({ editor: t, view: r, tr: o, dispatch: i }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Jr() || Ki()) && r.dom.focus(), Of() && !Jr() && !Ki() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (i && n === null && !za(t.state.selection))
    return s(), !0;
  const a = If(o.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return i && (l || o.setSelection(a), l && o.storedMarks && o.setStoredMarks(o.storedMarks), s()), !0;
}, Df = (n, e) => (t) => n.every((r, o) => e(r, {
  ...t,
  index: o
})), $f = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), Da = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && Da(r);
  }
  return n;
};
function Ar(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return Da(t);
}
function $a(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Dn(n, e, t) {
  if ($a(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const o = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return K.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const i = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && i.check(), i;
  } catch (i) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: i });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", i), Dn("", e, t);
  }
  if (o) {
    if (t.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new md({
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
      if (t.slice ? Rn.fromSchema(l).parseSlice(Ar(n), t.parseOptions) : Rn.fromSchema(l).parse(Ar(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const i = Rn.fromSchema(e);
    return t.slice ? i.parseSlice(Ar(n), t.parseOptions).content : i.parse(Ar(n), t.parseOptions);
  }
  return Dn("", e, t);
}
function Fa(n) {
  return !("type" in n);
}
function Pa(n, e, t) {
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
const Ff = (n, e, t) => ({ tr: r, dispatch: o, editor: i }) => {
  if (o) {
    t = {
      parseOptions: i.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let a;
    const l = (y) => {
      i.emit("contentError", {
        editor: i,
        error: y,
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
    } catch (y) {
      l(y);
    }
    try {
      var s;
      a = Dn(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: (s = t.errorOnInvalidContent) !== null && s !== void 0 ? s : i.options.enableContentCheck
      });
    } catch (y) {
      return l(y), !1;
    }
    let { from: u, to: d } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, f = !0, h = !0;
    const p = Fa(a) ? a.content : [a];
    if (p.forEach((y) => {
      y.check(), f = f ? y.isText && y.marks.length === 0 : !1, h = h ? y.isBlock : !1;
    }), u === d && h) {
      const { parent: y } = r.doc.resolve(u);
      y.isTextblock && !y.type.spec.code && !y.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((y) => y.text || "").join("") : $a(e) ? g = p.map((y) => {
        var x;
        return (x = y.text) !== null && x !== void 0 ? x : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = K.from(p);
      const y = r.doc.resolve(u), x = y.node(), v = y.parentOffset === 0, b = x.isText || x.isTextblock, k = x.content.size > 0;
      v && b && k && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, p);
    }
    t.updateSelection && Pa(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function La(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const Pf = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: o, attrs: i, content: s, updateSelection: a = !0 } = n;
  let l;
  typeof o == "number" ? l = e.doc.resolve(o) : o ? l = o : l = e.selection.$from;
  const c = La(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = i ? Object.fromEntries(Object.entries(i).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = Dn(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (t && (e.insert(l.pos, f), a && Pa(e, e.steps.length - 1, -1)), !0) : !1;
}, Lf = () => ({ state: n, dispatch: e }) => Jd(n, e), Bf = () => ({ state: n, dispatch: e }) => Gd(n, e), Kf = () => ({ state: n, dispatch: e }) => va(n, e), jf = () => ({ state: n, dispatch: e }) => ka(n, e), Wf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = oo(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, _f = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = oo(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Hf = () => ({ state: n, dispatch: e }) => Yd(n, e), Vf = () => ({ state: n, dispatch: e }) => qd(n, e);
function Ba() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Yf(n) {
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
      Jr() || Ba() ? s = !0 : o = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (t = `Alt-${t}`), o && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), i && (t = `Shift-${t}`), t;
}
const qf = (n) => ({ editor: e, view: t, tr: r, dispatch: o }) => {
  const i = Yf(n).split(/-(?!$)/), s = i.find((c) => ![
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
function Qo(n, e, t = {}) {
  const { from: r, to: o, empty: i } = n.selection, s = e ? ot(e, n.schema) : null, a = [];
  n.doc.nodesBetween(r, o, (u, d) => {
    if (u.isText) return;
    const f = Math.max(r, d), h = Math.min(o, d + u.nodeSize);
    a.push({
      node: u,
      from: f,
      to: h
    });
  });
  const l = o - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => qr(u.node.attrs, t, { strict: !1 }));
  return i ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const Jf = (n, e = {}) => ({ state: t, dispatch: r }) => Qo(t, ot(n, t.schema), e) ? Ud(t, r) : !1, Gf = () => ({ state: n, dispatch: e }) => Na(n, e), Uf = (n) => ({ state: e, dispatch: t }) => {
  const r = ot(n, e.schema);
  return cf(r)(e, t);
}, Xf = () => ({ state: n, dispatch: e }) => Ca(n, e);
function Ka(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function ji(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, o) => (t.includes(o) || (r[o] = n[o]), r), {});
}
const Zf = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = Ka(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = ot(n, r.schema)), a === "mark" && (s = qt(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      i && i === u.type && (l = !0, o && t.setNodeMarkup(d, void 0, ji(u.attrs, e))), s && u.marks.length && u.marks.forEach((f) => {
        s === f.type && (l = !0, o && t.addMark(d, d + u.nodeSize, s.create(ji(f.attrs, e))));
      });
    });
  }), l;
}, Qf = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), eh = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Gl(n.doc);
    n.setSelection(t);
  }
  return !0;
}, th = () => ({ state: n, dispatch: e }) => ba(n, e), nh = () => ({ state: n, dispatch: e }) => Sa(n, e), rh = () => ({ state: n, dispatch: e }) => ef(n, e), oh = () => ({ state: n, dispatch: e }) => rf(n, e), ih = () => ({ state: n, dispatch: e }) => nf(n, e);
function sh(n, e, t = {}, r = {}) {
  return Dn(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const ah = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: o, tr: i, dispatch: s, commands: a }) => {
  const { doc: l } = i;
  if (r.preserveWhitespace !== "full") {
    const c = sh(n, o.schema, r, { errorOnInvalidContent: e ?? o.options.enableContentCheck });
    if (s) {
      const u = Fa(c) ? c.content : [c];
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
function lh(n, e) {
  const t = qt(e, n.schema), { from: r, to: o, empty: i } = n.selection, s = [];
  i ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, o, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function ch(n, e) {
  const t = new _d(n);
  return e.forEach((r) => {
    r.steps.forEach((o) => {
      t.step(o);
    });
  }), t;
}
function uh(n, e) {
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
function ei(n) {
  return (e) => uh(e.$from, n);
}
function or(n, e, t) {
  return n.config[e] === void 0 && n.parent ? or(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? or(n.parent, e, t) : null
  }) : n.config[e];
}
function dh(n) {
  return typeof n == "function";
}
function $o(n, e = void 0, ...t) {
  return dh(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function ja(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function fh(n, e, t) {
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
function hh(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function ph(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const o = e(r);
    return Object.prototype.hasOwnProperty.call(t, o) ? !1 : t[o] = !0;
  });
}
function mh(n) {
  const e = ph(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((o, i) => i !== r).some((o) => t.oldRange.from >= o.oldRange.from && t.oldRange.to <= o.oldRange.to && t.newRange.from >= o.newRange.from && t.newRange.to <= o.newRange.to));
}
function gh(n) {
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
  }), mh(r);
}
function $r(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const o = n.find((i) => i.type === e && i.name === r);
    return o ? o.attribute.keepOnSplit : !1;
  }));
}
function yh(n, e, t = {}) {
  const { empty: r, ranges: o } = n.selection, i = e ? qt(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => i ? i.name === u.type.name : !0).find((u) => qr(u.attrs, t, { strict: !1 }));
  let s = 0;
  const a = [];
  if (o.forEach(({ $from: u, $to: d }) => {
    const f = u.pos, h = d.pos;
    n.doc.nodesBetween(f, h, (p, g) => {
      if (i && p.inlineContent && !p.type.allowsMarkType(i)) return !1;
      if (!p.isText && !p.marks.length) return;
      const y = Math.max(f, g), x = Math.min(h, g + p.nodeSize), v = x - y;
      s += v, a.push(...p.marks.map((b) => ({
        mark: b,
        from: y,
        to: x
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => i ? i.name === u.mark.type.name : !0).filter((u) => qr(u.mark.attrs, t, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => i ? u.mark.type !== i && u.mark.type.excludes(i) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function bo(n, e) {
  const { nodeExtensions: t } = ja(e), r = t.find((i) => i.name === n);
  if (!r) return !1;
  const o = $o(or(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof o != "string" ? !1 : o.split(" ").includes("list");
}
function Wa(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      o !== !1 && (Wa(i, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (o = !1));
    }), o;
  }
  return !1;
}
function vh(n, e, t) {
  const { selection: r } = e;
  let o = null;
  if (za(r) && (o = r.$cursor), o) {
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
const xh = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = t, { empty: s, ranges: a } = i, l = qt(n, r.schema);
  if (o)
    if (s) {
      const c = lh(r, l);
      t.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const u = c.$from.pos, d = c.$to.pos;
      r.doc.nodesBetween(u, d, (f, h) => {
        const p = Math.max(h, u), g = Math.min(h + f.nodeSize, d);
        f.marks.find((y) => y.type === l) ? f.marks.forEach((y) => {
          l === y.type && t.addMark(p, g, l.create({
            ...y.attrs,
            ...e
          }));
        }) : t.addMark(p, g, l.create(e));
      });
    });
  return vh(r, t, l);
}, bh = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), wh = (n, e = {}) => ({ state: t, dispatch: r, chain: o }) => {
  const i = ot(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), i.isTextblock ? o().command(({ commands: a }) => Pi(i, {
    ...s,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => Pi(i, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, kh = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, o = en(n, 0, r.content.size), i = st.create(r, o);
    e.setSelection(i);
  }
  return !0;
}, Sh = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = i.from, a = i.to), o && t.doc.nodesBetween(s, a, (l, c) => {
    l.isText || t.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, Ch = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: o, to: i } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Qe.atStart(r).from, a = Qe.atEnd(r).to, l = en(o, s, a), c = en(i, s, a), u = Qe.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, Mh = (n) => ({ state: e, dispatch: t }) => {
  const r = ot(n, e.schema);
  return ff(r)(e, t);
};
function Wi(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((o) => e == null ? void 0 : e.includes(o.type.name));
    n.tr.ensureMarks(r);
  }
}
const Nh = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: o }) => {
  const { selection: i, doc: s } = e, { $from: a, $to: l } = i, c = o.extensionManager.attributes, u = $r(c, a.node().type.name, a.node().attrs);
  if (i instanceof st && i.node.isBlock)
    return !a.parentOffset || !Dt(s, a.pos) ? !1 : (r && (n && Wi(t, o.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : La(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: u
  }] : void 0, p = Dt(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !p && Dt(e.doc, e.mapping.map(a.pos), 1, f ? [{ type: f }] : void 0) && (p = !0, h = f ? [{
    type: f,
    attrs: u
  }] : void 0), r) {
    if (p && (i instanceof Qe && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), f && !d && !a.parentOffset && a.parent.type !== f)) {
      const g = e.mapping.map(a.before()), y = e.doc.resolve(g);
      a.node(-1).canReplaceWith(y.index(), y.index() + 1, f) && e.setNodeMarkup(e.mapping.map(a.before()), f);
    }
    n && Wi(t, o.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return p;
}, Eh = (n, e = {}) => ({ tr: t, state: r, dispatch: o, editor: i }) => {
  const s = ot(n, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = i.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (o) {
      var f;
      let x = K.empty;
      const v = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let S = a.depth - v; S >= a.depth - 3; S -= 1) x = K.from(a.node(S).copy(x));
      const b = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, k = {
        ...$r(d, a.node().type.name, a.node().attrs),
        ...e
      }, w = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      x = x.append(K.from(s.createAndFill(null, w) || void 0));
      const C = a.before(a.depth - (v - 1));
      t.replace(C, a.after(-b), new J(x, 4 - v, 0));
      let A = -1;
      t.doc.nodesBetween(C, t.doc.content.size, (S, M) => {
        if (A > -1) return !1;
        S.isTextblock && S.content.size === 0 && (A = M + 1);
      }), A > -1 && t.setSelection(Qe.near(t.doc.resolve(A))), t.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, p = {
    ...$r(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...$r(d, a.node().type.name, a.node().attrs),
    ...e
  };
  t.delete(a.pos, l.pos);
  const y = h ? [{
    type: s,
    attrs: p
  }, {
    type: h,
    attrs: g
  }] : [{
    type: s,
    attrs: p
  }];
  if (!Dt(t.doc, a.pos, 2)) return !1;
  if (o) {
    const { selection: x, storedMarks: v } = r, { splittableMarks: b } = i.extensionManager, k = v || x.$to.parentOffset && x.$from.marks();
    if (t.split(a.pos, 2, y).scrollIntoView(), !k || !o) return !0;
    const w = k.filter((C) => b.includes(C.type.name));
    t.ensureMarks(w);
  }
  return !0;
};
function _i(n) {
  return !n || n === "1" ? null : n;
}
function _a(n, e) {
  return _i(n) === _i(e);
}
const wo = (n, e) => {
  const t = ei((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && fn(n.doc, t.pos)) || !_a(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(t.pos), !0;
}, ko = (n, e) => {
  const t = ei((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && fn(n.doc, r)) || !_a(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(r), !0;
};
function Th(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), o = e.resolve(t.nodeSize - 1);
  return Qe.between(r, o);
}
const Ah = (n, e, t, r = {}) => ({ editor: o, tr: i, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = o.extensionManager, h = ot(n, s.schema), p = ot(e, s.schema), { selection: g, storedMarks: y } = s, { $from: x, $to: v } = g, b = x.blockRange(v), k = y || g.$to.parentOffset && g.$from.marks();
  if (!b) return !1;
  const w = ei((_) => bo(_.type.name, d))(g), C = g.from === 0 && g.to === s.doc.content.size, A = s.doc.content.content, S = A.length === 1 ? A[0] : null, M = C && S && bo(S.type.name, d) ? {
    node: S,
    pos: 0
  } : null, O = w ?? M, F = !!w && b.depth >= 1 && b.depth - w.depth <= 1, j = !!M;
  if ((F || j) && O) {
    if (O.node.type === h)
      return C && j ? l().command(({ tr: _, dispatch: I }) => {
        const z = Th(_);
        return z ? (_.setSelection(z), I && I(_), !0) : !1;
      }).liftListItem(p).run() : c.liftListItem(p);
    if (bo(O.node.type.name, d) && h.validContent(O.node.content)) return l().command(() => (i.setNodeMarkup(O.pos, h), !0)).command(() => wo(i, h)).command(() => ko(i, h)).run();
  }
  return !t || !k || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => wo(i, h)).command(() => ko(i, h)).run() : l().command(() => {
    const _ = u().wrapInList(h, r), I = k.filter((z) => f.includes(z.type.name));
    return i.ensureMarks(I), _ ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => wo(i, h)).command(() => ko(i, h)).run();
}, Rh = (n, e = {}, t = {}) => ({ state: r, commands: o }) => {
  const { extendEmptyMarkRange: i = !1 } = t, s = qt(n, r.schema);
  return yh(r, s, e) ? o.unsetMark(s, { extendEmptyMarkRange: i }) : o.setMark(s, e);
}, Ih = (n, e, t = {}) => ({ state: r, commands: o }) => {
  const i = ot(n, r.schema), s = ot(e, r.schema), a = Qo(r, i, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? o.setNode(s, l) : o.setNode(i, {
    ...l,
    ...t
  });
}, Oh = (n, e = {}) => ({ state: t, commands: r }) => {
  const o = ot(n, t.schema);
  return Qo(t, o, e) ? r.lift(o) : r.wrapIn(o, e);
}, zh = () => ({ state: n, dispatch: e }) => {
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
}, Dh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, $h = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { extendEmptyMarkRange: i = !1 } = e, { selection: s } = t, a = qt(n, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!o) return !0;
  if (c && i) {
    var d;
    let { from: f, to: h } = s;
    const p = Oa(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    p && (f = p.from, h = p.to), t.removeMark(f, h, a);
  } else u.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, Fh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: o } = t;
  let i, s;
  return typeof n == "number" ? (i = n, s = n) : n && "from" in n && "to" in n ? (i = n.from, s = n.to) : (i = o.from, s = o.to), r && e.doc.nodesBetween(i, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, Ph = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = Ka(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = ot(n, r.schema)), a === "mark" && (s = qt(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    const u = c.$from.pos, d = c.$to.pos;
    let f, h, p, g;
    t.selection.empty ? r.doc.nodesBetween(u, d, (y, x) => {
      i && i === y.type && (l = !0, p = Math.max(x, u), g = Math.min(x + y.nodeSize, d), f = x, h = y);
    }) : r.doc.nodesBetween(u, d, (y, x) => {
      x < u && i && i === y.type && (l = !0, p = Math.max(x, u), g = Math.min(x + y.nodeSize, d), f = x, h = y), x >= u && x <= d && (i && i === y.type && (l = !0, o && t.setNodeMarkup(x, void 0, {
        ...y.attrs,
        ...e
      })), s && y.marks.length && y.marks.forEach((v) => {
        if (s === v.type && (l = !0, o)) {
          const b = Math.max(x, u), k = Math.min(x + y.nodeSize, d);
          t.addMark(b, k, s.create({
            ...v.attrs,
            ...e
          }));
        }
      }));
    }), h && (f !== void 0 && o && t.setNodeMarkup(f, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((y) => {
      s === y.type && o && t.addMark(p, g, s.create({
        ...y.attrs,
        ...e
      }));
    }));
  }), l;
}, Lh = new St("__tiptap_decorations__"), Bh = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(Lh, {
  type: "force",
  name: n
}), !0), Kh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = ot(n, t.schema);
  return of(o, e)(t, r);
}, jh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = ot(n, t.schema);
  return sf(o, e)(t, r);
};
var Wh = /* @__PURE__ */ Zu({
  blur: () => pf,
  clearContent: () => mf,
  clearNodes: () => gf,
  command: () => yf,
  createParagraphNear: () => vf,
  cut: () => xf,
  deleteCurrentNode: () => bf,
  deleteNode: () => wf,
  deleteRange: () => kf,
  deleteSelection: () => Mf,
  enter: () => Nf,
  exitCode: () => Ef,
  extendMarkRange: () => Af,
  first: () => Rf,
  focus: () => zf,
  forEach: () => Df,
  insertContent: () => $f,
  insertContentAt: () => Ff,
  insertDefaultBlock: () => Pf,
  joinBackward: () => Kf,
  joinDown: () => Bf,
  joinForward: () => jf,
  joinItemBackward: () => Wf,
  joinItemForward: () => _f,
  joinTextblockBackward: () => Hf,
  joinTextblockForward: () => Vf,
  joinUp: () => Lf,
  keyboardShortcut: () => qf,
  lift: () => Jf,
  liftEmptyBlock: () => Gf,
  liftListItem: () => Uf,
  newlineInCode: () => Xf,
  resetAttributes: () => Zf,
  scrollIntoView: () => Qf,
  selectAll: () => eh,
  selectNodeBackward: () => th,
  selectNodeForward: () => nh,
  selectParentNode: () => rh,
  selectTextblockEnd: () => oh,
  selectTextblockStart: () => ih,
  setContent: () => ah,
  setMark: () => xh,
  setMeta: () => bh,
  setNode: () => wh,
  setNodeSelection: () => kh,
  setTextDirection: () => Sh,
  setTextSelection: () => Ch,
  sinkListItem: () => Mh,
  splitBlock: () => Nh,
  splitListItem: () => Eh,
  toggleList: () => Ah,
  toggleMark: () => Rh,
  toggleNode: () => Ih,
  toggleWrap: () => Oh,
  undoInputRule: () => zh,
  unsetAllMarks: () => Dh,
  unsetMark: () => $h,
  unsetTextDirection: () => Fh,
  updateAttributes: () => Ph,
  updateDecorations: () => Bh,
  wrapIn: () => Kh,
  wrapInList: () => jh
});
typeof process < "u" && process.env.NODE_ENV;
function _h(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Rr(n) {
  return _h(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Ha(n, e) {
  const t = { ...n };
  return Rr(n) && Rr(e) && Object.keys(e).forEach((r) => {
    Rr(e[r]) && Rr(n[r]) ? t[r] = Ha(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Va = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...$o(or(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...$o(or(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Ha(this.options, n)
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
}, Hh = class Ya extends Va {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Ya(t);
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
}, mt = class qa extends Va {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new qa(t);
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
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: o } = e, i = hh(t), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: i
        };
        return [...o.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => fh(r, {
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
    return { ...Wh };
  }
});
mt.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const o = () => {
      var i, s, a;
      if ((i = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, n)) !== null && i !== void 0 ? i : n.getMeta("y-sync$")) return;
      const l = ch(n.before, [n, ...e]);
      gh(l).forEach((u) => {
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
        if (u instanceof Ct) {
          var f, h;
          const p = c.slice(d).map(u.from, -1), g = c.slice(d).map(u.to), y = c.invert().map(p, -1), x = c.invert().map(g), v = p > 0 ? (f = l.doc.nodeAt(p - 1)) === null || f === void 0 ? void 0 : f.marks.some((k) => k.eq(u.mark)) : !1, b = (h = l.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((k) => k.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: y,
              to: x
            },
            newRange: {
              from: p,
              to: g
            },
            partial: !!(b || v),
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
const Vh = new St("focusEvents");
mt.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new At({
      key: Vh,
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
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: f, parent: h } = d, p = d.parent.isTextblock && f > 0 ? a.doc.resolve(f - 1) : d, g = p.parent.type.spec.isolating, y = d.pos - d.parentOffset, x = g && p.parent.childCount === 1 ? y === d.pos : Nn.atStart(c).from === f;
        return !u || !h.type.isTextblock || h.textContent.length || !x || x && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return Jr() || Ba() ? i : o;
  },
  addProseMirrorPlugins() {
    return [new At({
      key: new St("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), o = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || o) return;
        const { empty: i, from: s, to: a } = e.selection, l = Nn.atStart(e.doc).from, c = Nn.atEnd(e.doc).to;
        if (i || !(s === l && a === c) || !Wa(t.doc)) return;
        const u = t.tr, d = Aa({
          state: t,
          transaction: u
        }), { commands: f } = new hf({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!u.steps.length)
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
    const { nodeExtensions: n } = ja(this.extensions);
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
const Yh = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), qh = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), Jh = /^(https?:\/\/|mailto:)/i;
function Gh(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const o = t.slice(0, r).trim().toLowerCase(), i = t.slice(r + 1).trim();
    qh.has(o) && i && e.push(`${o}: ${i}`);
  }
  return e.join("; ");
}
function Fo(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(Fo(l));
    return a;
  };
  if (!Yh.has(t)) return r();
  if (t === "a") {
    const a = e.getAttribute("href") || "";
    if (!Jh.test(a)) return r();
  }
  const o = document.createElement(t), i = e.getAttribute("style"), s = Gh(i || "");
  if (s && o.setAttribute("style", s), t === "span") {
    const a = e.getAttribute("data-text-style");
    a && o.setAttribute("data-text-style", a);
  }
  if (t === "a") {
    o.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && o.setAttribute("target", a), l && o.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) o.appendChild(Fo(a));
  return o;
}
function Ja(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function Uh(n) {
  const e = Ja(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(Fo(s));
  const o = document.createElement("div");
  return o.appendChild(r), o.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function rg(n) {
  const e = Ja(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function og(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Xh(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Hi(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const Zh = { text: "#52525b" }, Qh = ({ node: n, selected: e, extension: t, editor: r, view: o, getPos: i }) => {
  var f;
  const s = n.attrs.field ?? "", a = t.options, l = ((f = a.resolve) == null ? void 0 : f.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? Zh, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ m(
    Yl,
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
        if (o.state.selection instanceof st && o.state.selection.from === p) {
          const w = r.commands.activateTokenPart;
          if (w != null && w(p)) {
            (b = a.onTokenClick) == null || b.call(a, s, g, p);
            return;
          }
        }
        const x = o.state.doc.resolve(p), v = x.nodeAfter;
        v && st.isSelectable(v) && o.dispatch(o.state.tr.setSelection(new st(x))), (k = a.onTokenClick) == null || k.call(a, s, g, p);
      },
      children: d ? /* @__PURE__ */ m("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, ep = ic.extend({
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
    return Vl(Qh);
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
    return ["span", Hl({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
});
function Be(n) {
  var e;
  return !!n && ((e = n.type) == null ? void 0 : e.name) === "token";
}
function ir(n) {
  var e;
  return Be(n) ? String(((e = n.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function tp(n, e) {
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
  return Be(n) && Be(e) && t(ir(n), ir(e));
}
function zt(n, e, t) {
  const r = tp(n, e);
  if (!r) return null;
  const { parent: o, index: i } = r;
  let s = i, a = i;
  for (; s > 0; ) {
    const h = o.maybeChild(s - 1), p = o.maybeChild(s);
    if (!dn(h, p, t)) break;
    s--;
  }
  for (; a + 1 < o.childCount; ) {
    const h = o.maybeChild(a), p = o.maybeChild(a + 1);
    if (!dn(h, p, t)) break;
    a++;
  }
  let l = e;
  for (let h = i - 1; h >= s; h--) l -= o.child(h).nodeSize;
  let c = e + o.child(i).nodeSize;
  for (let h = i + 1; h <= a; h++) c += o.child(h).nodeSize;
  const u = [], d = [];
  let f = l;
  for (let h = s; h <= a; h++)
    u.push(f), d.push(ir(o.child(h))), f += o.child(h).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function Sn(n, e, t) {
  const r = n.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : dn(r.nodeBefore, r.nodeAfter, t);
}
function Cn(n, e, t) {
  const r = n.resolve(e), o = r.nodeBefore, i = r.nodeAfter;
  return dn(o, i, t) ? zt(n, e - o.nodeSize, t) : Be(i) ? zt(n, e, t) : Be(o) ? zt(n, e - o.nodeSize, t) : null;
}
function Po(n, e, t) {
  const r = n.resolve(e), o = r.nodeAfter, i = r.nodeBefore;
  return !Be(o) || !dn(i, o, t) ? null : ir(i);
}
function np(n, e) {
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
function rp(n, e, t, r) {
  if (e == null || !t || !r || t.left === 0 && t.right === 0 && r.left === 0 && r.right === 0) return n.start;
  const o = Math.min(t.left, r.left), i = Math.max(t.right, r.right);
  return e < (o + i) / 2 ? n.start : n.end;
}
function op(n, e, t, r, o) {
  var l, c, u, d;
  if (e.kind === "node") {
    const f = n.nodeAt(e.pos);
    if (!Be(f)) return null;
    const h = zt(n, e.pos, o);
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
      if (Sn(n, f, o))
        h = ((l = Cn(n, f, o)) == null ? void 0 : l.start) ?? null;
      else {
        const p = n.resolve(f).nodeBefore;
        if (Be(p)) {
          const g = zt(n, f - p.nodeSize, o);
          g && g.positions.length > 1 && g.end === f && (h = g.start);
        }
      }
    else if (Sn(n, f, o))
      h = ((c = Cn(n, f, o)) == null ? void 0 : c.end) ?? null;
    else {
      const p = n.resolve(f).nodeAfter;
      if (Be(p)) {
        const g = zt(n, f, o);
        g && g.positions.length > 1 && g.start === f && (h = g.end);
      }
    }
    return h == null ? null : { kind: "text", anchor: h, head: h };
  }
  let a = null;
  if (t === "ArrowLeft")
    if (Sn(n, s, o))
      a = ((u = Cn(n, s, o)) == null ? void 0 : u.start) ?? null;
    else {
      const f = n.resolve(s).nodeBefore;
      if (Be(f)) {
        const h = zt(n, s - f.nodeSize, o);
        h && h.positions.length > 1 && h.end === s && (a = h.start);
      }
    }
  else if (Sn(n, s, o))
    a = ((d = Cn(n, s, o)) == null ? void 0 : d.end) ?? null;
  else {
    const f = n.resolve(s).nodeAfter;
    if (Be(f)) {
      const h = zt(n, s, o);
      h && h.positions.length > 1 && h.start === s && (a = h.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: i, head: a };
}
function Vi(n, e, t) {
  if (e.kind === "node") {
    const a = n.nodeAt(e.pos);
    return Be(a) && Po(n, e.pos, t) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: o } = e;
  if (r >= o) return null;
  const i = n.nodeAt(r);
  if (!Be(i)) return null;
  if (r + i.nodeSize === o)
    return Po(n, r, t) != null ? r : null;
  const s = zt(n, r, t);
  return s && s.start === r && s.end === o && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function ip(n, e, t = !0) {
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
const Wt = new St("tokenCompounds"), So = { activePos: null, savedSelection: null, savedDoc: null };
function Yi() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function Lo(n) {
  var t, r;
  const e = n;
  return !e || e.nodeType !== 1 ? null : (t = e.classList) != null && t.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function Ir(n) {
  return n instanceof st && Be(n.node) ? { kind: "node", pos: n.from } : n instanceof Qe ? {
    kind: "text",
    anchor: n.anchor,
    head: n.head,
    from: n.from,
    to: n.to,
    empty: n.empty
  } : null;
}
function qi(n, e, t) {
  const r = n.nodeAt(e);
  if (!Be(r)) return null;
  const o = Po(n, e, t);
  return o == null ? null : { key: ir(r), parentKey: o };
}
function sp(n, e) {
  const t = np(n.state.doc, e);
  for (const [r, o] of t) {
    const i = Lo(n.nodeDOM(r));
    i && (o.linkedPrev ? i.dataset.linkedPrev = "true" : delete i.dataset.linkedPrev, o.linkedNext ? i.dataset.linkedNext = "true" : delete i.dataset.linkedNext);
  }
}
const ap = mt.create({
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
      const a = Lo(n.view.nodeDOM(o));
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
          const u = Ir(i.selection);
          l = u ? Vi(i.doc, u, t) : null;
        }
        if (l == null) return !1;
        const c = qi(i.doc, l, t);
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
        var f, h;
        const c = ((f = Wt.getState(s)) == null ? void 0 : f.activePos) ?? null;
        let u = i ?? c;
        if (u == null && s.selection instanceof st && Be(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const d = s.doc.nodeAt(u);
        if (!Be(d)) return !1;
        if (String(((h = d.attrs) == null ? void 0 : h.field) ?? "") !== o) {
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
      !t || typeof u.clientX != "number" || !(d instanceof Node) || !t.dom.contains(d) || (r = { x: u.clientX, at: Yi() });
    }, i = () => r && Yi() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, d) => {
      const f = s(c.nodeDOM(u.positions[0])), h = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return rp(u, d, f, h);
    }, l = (c, u) => {
      var h;
      const d = qi(c.state.doc, u, e);
      if (!d) return !1;
      c.dispatch(
        c.state.tr.setMeta(Wt, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const f = Lo(c.nodeDOM(u));
      return (h = n.onActivate) == null || h.call(n, {
        pos: u,
        key: d.key,
        parentKey: d.parentKey,
        anchor: f,
        rect: (f == null ? void 0 : f.getBoundingClientRect()) ?? null
      }), !0;
    };
    return [
      new At({
        key: Wt,
        state: {
          init: () => So,
          apply(c, u) {
            const d = c.getMeta(Wt);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return So;
            if (u.activePos != null && c.docChanged) {
              const f = c.mapping.mapResult(u.activePos, 1);
              return f.deleted ? So : { ...u, activePos: f.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof n.spaceMarkers == "function" ? n.spaceMarkers() === !0 : n.spaceMarkers === !0;
            if (!u) return null;
            const d = Ir(c.selection), f = ip(c.doc, d, u);
            return f.length === 0 ? null : Vn.create(
              c.doc,
              f.map((h) => ms.inline(h.from, h.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || $t(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = Ir(c.state.selection);
              if (!d) return !1;
              const f = op(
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
                if (!Be(p) || !st.isSelectable(p)) return !1;
                h.setSelection(st.create(c.state.doc, f.pos));
              } else
                h.setSelection(Qe.create(c.state.doc, f.anchor, f.head));
              return c.dispatch(h), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const d = Ir(c.state.selection);
              if (!d) return !1;
              const f = Vi(c.state.doc, d, e);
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
              if (!h || !Sn(c.state.doc, h.pos, e)) return !1;
              const p = Cn(c.state.doc, h.pos, e);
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
          const f = d.selection;
          if (!(f instanceof Qe) || !f.empty || !Sn(d.doc, f.from, e)) return null;
          const h = Cn(d.doc, f.from, e);
          if (!h) return null;
          const p = a(t, h, i());
          return p === f.from ? null : d.tr.setSelection(Qe.create(d.doc, p, p));
        },
        view(c) {
          t = c;
          let u = !1, d = null;
          const f = () => {
            u || c.isDestroyed || sp(c, e);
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
}), lp = 240, cp = 280, up = ({ props: n, onApi: e }) => {
  const t = hl();
  pl(typeof document < "u" ? document : null);
  const r = D(e);
  r.current = e, le(() => {
    r.current(t);
  }, [t]);
  const o = D(null);
  le(() => {
    var s;
    t.pointerDriven || ml((s = o.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), le(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const i = cs();
  return /* @__PURE__ */ m(gl.Provider, { value: t, children: /* @__PURE__ */ m(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: cp, maxHeight: lp },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ m("div", { ref: o, children: n.items.map((s) => /* @__PURE__ */ m(
        dp,
        {
          item: s,
          d: i,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, dp = ({ item: n, d: e, command: t }) => {
  const { highlighted: r, pointerMove: o } = yl({
    label: () => n.label,
    activate: t
  }), i = kt(), s = { padding: `${X(8, 12, i)}px ${X(12, 16, i)}px`, fontSize: X(12, 14, i) };
  return /* @__PURE__ */ $(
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
}, Ji = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ m(up, { props: r, onApi: (o) => {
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
      const i = sc(o);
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
}, fp = Hh.create({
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
}), Fr = new St("retainedSelectionHighlight"), hp = mt.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new At({
        key: Fr,
        state: {
          init: () => ({ held: !1, decorations: Vn.empty }),
          apply(n, e) {
            const t = n.getMeta(Fr), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Vn.empty };
            const { from: o, to: i, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Vn.empty : Vn.create(n.doc, [ms.inline(o, i, { class: "rt-retained-selection" })])
            };
          }
        },
        props: {
          decorations(n) {
            var e;
            return (e = Fr.getState(n)) == null ? void 0 : e.decorations;
          }
        }
      })
    ];
  }
}), ig = {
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
function Ga(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function pp(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", o = r.lastIndexOf(".");
  if (o < 0) return null;
  const i = e.pos - r.length + o, s = Ga(n, i);
  return s == null ? null : { chipKey: s, dotPos: i };
}
const mp = Ye.forwardRef(({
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
  markBoundarySpaces: y
}, x) => {
  const v = wt(), b = (v == null ? void 0 : v.mode) ?? "dark", k = (v == null ? void 0 : v.accent) ?? "zinc", w = D(l);
  w.current = l;
  const C = D(c);
  C.current = c;
  const A = D(u);
  A.current = u;
  const S = D(d);
  S.current = d;
  const M = D(f);
  M.current = f;
  const O = D(h);
  O.current = h;
  const F = D(p);
  F.current = p;
  const j = D(g);
  j.current = g;
  const _ = D(y);
  _.current = y;
  const I = D(null), z = D(null), P = D(e);
  P.current = e;
  const Y = D(r);
  Y.current = r;
  const L = D(a);
  L.current = a;
  const U = D(null), se = (B) => {
    var te;
    const q = B.getAttributes("textStyle"), ie = B.getAttributes("reportTextStyle"), { from: ke, to: Q, empty: de } = B.state.selection;
    let Se = !1, me = !1, Ae = !1;
    if (!de) {
      const pe = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Set();
      B.state.doc.nodesBetween(ke, Q, (Te) => {
        if (!Te.isText) return;
        const Re = Te.marks.find((Ue) => Ue.type.name === "textStyle");
        pe.add((Re == null ? void 0 : Re.attrs.fontFamily) || ""), ue.add((Re == null ? void 0 : Re.attrs.fontSize) || "");
        const $e = Te.marks.find((Ue) => Ue.type.name === "reportTextStyle");
        ce.add(($e == null ? void 0 : $e.attrs.styleId) || "");
      }), Se = pe.size > 1, me = ue.size > 1, Ae = ce.size > 1;
    }
    const xe = {
      bold: B.isActive("bold"),
      italic: B.isActive("italic"),
      underline: B.isActive("underline"),
      strike: B.isActive("strike"),
      link: B.isActive("link"),
      color: q.color || "",
      fontFamily: q.fontFamily || "",
      fontSize: q.fontSize || "",
      textStyle: ie.styleId || "",
      hasSelection: !de,
      fontFamilyMixed: Se,
      fontSizeMixed: me,
      textStyleMixed: Ae
    }, E = U.current;
    E && E.bold === xe.bold && E.italic === xe.italic && E.underline === xe.underline && E.strike === xe.strike && E.link === xe.link && E.color === xe.color && E.fontFamily === xe.fontFamily && E.fontSize === xe.fontSize && E.textStyle === xe.textStyle && E.hasSelection === xe.hasSelection && E.fontFamilyMixed === xe.fontFamilyMixed && E.fontSizeMixed === xe.fontSizeMixed && E.textStyleMixed === xe.textStyleMixed || (U.current = xe, (te = L.current) == null || te.call(L, xe));
  }, W = (B) => {
    var de;
    const q = B.state.selection;
    let ie = null;
    q instanceof st && q.node.type.name === "token" ? (ie = { key: q.node.attrs.field ?? "", pos: q.from }, I.current = q.from) : I.current != null && (I.current = B.state.tr.mapping.map(I.current));
    const ke = z.current, Q = ke && ie && ke.key === ie.key && ke.pos === ie.pos;
    !ke && !ie || Q || (z.current = ie, (de = M.current) == null || de.call(M, ie));
  }, Z = (B) => {
    const q = Uh(Xh(B));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(q) ? "" : q;
  }, Ne = Ye.useMemo(() => {
    const B = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: Q }) => {
        var de;
        return ((de = C.current) == null ? void 0 : de.call(C, Q)) ?? [];
      },
      command: ({ editor: Q, range: de, props: Se }) => {
        Q.chain().focus().insertContentAt(de, { type: "token", attrs: { field: Se.field } }).run();
      },
      render: Ji
    }, q = ep.configure({
      resolve: w.current ?? null,
      suggestion: B,
      onTokenClick: (Q, de, Se) => {
        var me;
        I.current = Se, (me = S.current) == null || me.call(S, Q, de, Se);
      }
    }), ie = mt.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          oc({
            pluginKey: new St("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: Q, range: de }) => Ga(Q, de.from) != null,
            items: ({ editor: Q, query: de }) => {
              var me;
              const Se = pp(Q);
              return Se ? ((me = A.current) == null ? void 0 : me.call(A, Se.chipKey, de)) ?? [] : [];
            },
            command: ({ editor: Q, range: de, props: Se }) => {
              Q.chain().focus().insertContentAt(de, { type: "token", attrs: { field: Se.field } }).run();
            },
            render: Ji
          })
        ];
      }
    }), ke = ap.configure({
      related: (Q, de) => {
        var Se;
        return ((Se = O.current) == null ? void 0 : Se.call(O, Q, de)) ?? !1;
      },
      onActivate: (Q) => {
        var de;
        return (de = F.current) == null ? void 0 : de.call(F, Q);
      },
      onCancel: () => {
        var Q;
        return (Q = j.current) == null ? void 0 : Q.call(j);
      },
      spaceMarkers: () => _.current === !0
    });
    return [q, ie, ke];
  }, []), Ve = Ye.useMemo(() => {
    if (!(!i && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": i ?? "" }
      };
  }, [i, s]), ve = Ye.useMemo(
    () => Ve ? { attributes: Ve } : void 0,
    [Ve]
  ), ee = ql({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ...ve ? { editorProps: ve } : {},
    extensions: [
      Ul,
      Xl.configure({ placeholder: t }),
      Zl,
      Ql,
      ec,
      fp,
      hp,
      tc,
      rc,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      nc.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Ne
    ],
    content: Hi(n || ""),
    editable: !r,
    onUpdate: ({ editor: B }) => {
      P.current(Z(B.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: B }) => {
      se(B), W(B);
    }
  });
  return le(() => {
    if (!ee || ee.isFocused) return;
    Z(ee.getHTML()) !== n && (U.current = null, ee.commands.setContent(Hi(n || ""), { emitUpdate: !1 }), se(ee));
  }, [n, ee]), le(() => {
    ee && ee.setEditable(!r);
  }, [r, ee]), le(() => {
    ee && (U.current = null, se(ee), W(ee));
  }, [ee]), us(x, () => ({
    exec: (B, q, ie) => {
      if (!ee || Y.current) return;
      const ke = ee.chain(), Q = (ie == null ? void 0 : ie.focus) === !1 ? ke : ke.focus();
      switch (B) {
        case "bold":
          Q.toggleBold().run();
          break;
        case "italic":
          Q.toggleItalic().run();
          break;
        case "underline":
          Q.toggleUnderline().run();
          break;
        case "strikeThrough":
          Q.toggleStrike().run();
          break;
        case "foreColor":
          q && Q.setColor(q).run();
          break;
        case "unsetColor":
          Q.unsetColor().run();
          break;
        case "fontFamily":
          q && Q.setFontFamily(q).run();
          break;
        case "unsetFontFamily":
          Q.unsetFontFamily().run();
          break;
        case "fontSize":
          q && Q.setFontSize(q).run();
          break;
        case "unsetFontSize":
          Q.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          q && Q.setMark("reportTextStyle", { styleId: q }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          Q.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          Q.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          q && Q.extendMarkRange("link").setLink({ href: q }).run();
          break;
        case "unlink":
          Q.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (B) => ee == null ? void 0 : ee.commands.focus(B),
    insertToken: (B) => {
      !ee || Y.current || ee.chain().focus().insertContent({ type: "token", attrs: { field: B } }).run();
    },
    replaceToken: (B) => {
      if (!ee || Y.current) return;
      const q = I.current;
      q != null && ee.commands.command(({ tr: ie }) => {
        const ke = ie.doc.nodeAt(q);
        if (!ke || ke.type.name !== "token") return !1;
        ie.setNodeMarkup(q, void 0, { field: B });
        const Q = ie.doc.resolve(q);
        return Q.nodeAfter && Q.nodeAfter.type.name === "token" && ie.setSelection(new st(Q)), !0;
      });
    },
    holdSelectionHighlight: (B) => {
      !ee || ee.isDestroyed || ee.view.dispatch(ee.state.tr.setMeta(Fr, { held: B }));
    },
    activateTokenPart: (B) => !ee || ee.isDestroyed || Y.current ? !1 : ee.commands.activateTokenPart(B),
    cancelTokenActivation: () => {
      !ee || ee.isDestroyed || Y.current || ee.commands.cancelTokenActivation();
    },
    replaceTokenPart: (B, q) => !ee || ee.isDestroyed || Y.current ? !1 : ee.commands.replaceTokenPart(B, q)
  }), [ee]), /* @__PURE__ */ m("div", { "data-mode": b, "data-accent": k, className: "contents", children: /* @__PURE__ */ m(Jl, { editor: ee, className: `richtext-editor ${o || ""}` }) });
});
mp.displayName = "RichTextEditor";
const gp = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], yp = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], Gi = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ m("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ m("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), vp = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [o, i] = oe(!1), s = wt();
  s == null || s.mode;
  const a = Xr(s);
  return /* @__PURE__ */ m(
    Zr,
    {
      open: o,
      onOpenChange: i,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ $("button", { type: "button", disabled: e, className: `${Gu} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ m("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ m("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ m(an, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: gp.map((l) => /* @__PURE__ */ m(Hn, { onClick: () => {
        t(l), i(!1);
      }, icon: !r && l === n ? /* @__PURE__ */ m(Qr, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ m("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, xp = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, o] = oe(!1), i = no(), s = wt(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Xr(s), [c, u] = oe(""), d = () => {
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
        rt,
        {
          theme: a,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...i.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ m(Ol, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ $("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ m(
          "input",
          {
            value: c,
            onChange: (f) => u(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), $t(f)) return;
                d();
              }
            },
            style: i.input,
            className: qu + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ $("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ m(rt, { theme: a, onClick: d, style: i.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ m(
            rt,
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
}, sg = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: o, font: i, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = oe(!1), d = (b, k) => {
    var w;
    return (w = n.current) == null ? void 0 : w.exec(b, k);
  }, f = no(), h = wt(), p = (h == null ? void 0 : h.mode) ?? "dark", g = Xr(h), y = (b) => !!(r != null && r[b]), x = "flex items-center gap-1 shrink-0", v = l ? /* @__PURE__ */ m("div", { className: Bs }) : null;
  return /* @__PURE__ */ $("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ $("div", { className: x, children: [
      /* @__PURE__ */ m(Zt, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ m(rt, { theme: p, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || y("bold"), disabled: e || y("bold"), onMouseDown: (b) => b.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ m(Zt, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ m(rt, { theme: p, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || y("italic"), disabled: e || y("italic"), onMouseDown: (b) => b.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ m(Zt, { content: "Underline", children: /* @__PURE__ */ m(rt, { theme: p, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (b) => b.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(Al, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ m(Zt, { content: "Strikethrough", children: /* @__PURE__ */ m(rt, { theme: p, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (b) => b.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(Rl, { className: "w-3 h-3" }) }) })
    ] }),
    v,
    /* @__PURE__ */ m("div", { className: x, children: /* @__PURE__ */ m(xp, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    v,
    /* @__PURE__ */ m("div", { className: x, children: /* @__PURE__ */ m(
      Zr,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ $(rt, { theme: p, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ m("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ m(Gi, {}),
          /* @__PURE__ */ m(an, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
        ] }),
        children: /* @__PURE__ */ $("div", { className: "grid grid-cols-4 gap-1 p-2", children: [
          /* @__PURE__ */ m(
            "button",
            {
              onClick: () => {
                d("unsetColor"), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors flex items-center justify-center ${t != null && t.color ? "" : "ring-2 ring-[var(--ui-check-ring)]"}`,
              title: "Default (black ink)",
              children: /* @__PURE__ */ m(Gi, { className: "w-3.5 h-3.5" })
            }
          ),
          yp.map((b) => /* @__PURE__ */ m(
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
    (i || s || a) && /* @__PURE__ */ $(Yt, { children: [
      v,
      /* @__PURE__ */ $("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        i && /* @__PURE__ */ m(vp, { value: i.value || "Helvetica", mixed: i.mixed, disabled: e, onChange: i.onChange }),
        /* @__PURE__ */ $("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ m(Zt, { content: "Clear formatting", children: /* @__PURE__ */ m(
            rt,
            {
              theme: p,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (b) => b.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ m(Il, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    o && /* @__PURE__ */ $(Yt, { children: [
      v,
      /* @__PURE__ */ m("div", { className: x, children: o })
    ] })
  ] });
};
function ti(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function bp(n, e, t, r, o) {
  return ti(n + e * o, t, r);
}
const wp = 2;
function kp(n, e, t, r, o) {
  return ti(n + Math.trunc(e / wp) * o, t, r);
}
const Sp = 3;
function ag({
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
  const [h, p] = oe(null), [g, y] = oe(!1), x = D(!1), v = D(null), b = D(null), k = D(null), w = kt(), C = as(), A = c === void 0;
  le(() => () => {
    var L;
    return (L = v.current) == null ? void 0 : L.call(v);
  }, []), dt(() => {
    const L = k.current, U = b.current;
    !A && L && U && (U.style.color = getComputedStyle(L).color);
  }, [A, c]), le(() => {
    x.current || p(null);
  }, [n]);
  const S = n ?? r, M = h !== null ? h : n != null ? String(n) : d ? "" : String(r), O = (L) => ti(L, e, t), F = (L) => {
    const U = bp(S, L, e, t, i);
    U !== S && (x.current && p(String(U)), o(U));
  }, j = (L) => {
    if (a || s || L.pointerType !== "mouse" || L.button !== 0) return;
    const U = L.currentTarget, se = L.clientY, W = S;
    let Z = W, Ne = !1;
    const Ve = (ee) => {
      const B = se - ee.clientY;
      if (!Ne) {
        if (Math.abs(B) < Sp) return;
        Ne = !0, U.blur(), U.style.userSelect = "none";
      }
      const q = kp(W, B, e, t, i);
      q !== Z && (Z = q, o(q));
    }, ve = () => {
      v.current = null, window.removeEventListener("pointermove", Ve), window.removeEventListener("pointerup", ve), window.removeEventListener("pointercancel", ve), U.style.userSelect = "", Ne && U.blur();
    };
    v.current = ve, window.addEventListener("pointermove", Ve), window.addEventListener("pointerup", ve), window.addEventListener("pointercancel", ve);
  }, _ = (L) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": L === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || (L === 1 ? S >= t : S <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (U) => U.preventDefault(),
    onClick: () => F(L)
  }), I = A ? X(22, 30, w) : X(16, 22, w), z = A ? X(14, 18, w) : X(11, 15, w), P = Math.max(0, Math.ceil((24 - (I - 2)) / 2)), Y = Math.round(X(11, 5, w));
  return /* @__PURE__ */ $(
    "span",
    {
      ref: b,
      className: `ui-number ${A ? "ui-number-box" : ""}`,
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
              ...A ? { ...C, minHeight: X(28, 36, w) } : {},
              paddingRight: I + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              x.current = !0, y(!0);
            },
            onChange: (L) => {
              const U = L.target.value;
              p(U);
              const se = parseInt(U, 10);
              U !== "" && !Number.isNaN(se) && o(O(se));
            },
            onBlur: () => {
              if (x.current = !1, y(!1), h === null) return;
              const L = parseInt(h, 10);
              Number.isNaN(L) || o(O(L)), p(null);
            },
            onKeyDown: (L) => {
              if (L.key === "Enter") {
                if ($t(L)) return;
                L.target.blur();
              }
              L.key === "Escape" && (p(null), L.target.blur()), !s && !a && (L.key === "ArrowUp" || L.key === "ArrowDown") && (L.preventDefault(), F(L.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: j
          }
        ),
        /* @__PURE__ */ $(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: I,
              "--ui-number-step-hit-x": `${P}px`,
              "--ui-number-step-overhang": `${Y}px`
            },
            children: [
              /* @__PURE__ */ m("button", { ..._(1), className: "ui-number-step", children: /* @__PURE__ */ m(zl, { style: { width: z, height: z } }) }),
              /* @__PURE__ */ m("button", { ..._(-1), className: "ui-number-step", children: /* @__PURE__ */ m(an, { style: { width: z, height: z } }) })
            ]
          }
        )
      ]
    }
  );
}
function lg({ title: n, icon: e, count: t, tone: r = "default", collapsed: o, onToggle: i, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = kt(), f = Wo({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = X(14, 16, d), p = { width: h, height: h }, g = X(10, 12, d);
  return /* @__PURE__ */ $("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ $(
        "button",
        {
          type: "button",
          onClick: i,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            o ? /* @__PURE__ */ m(hs, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: p }) : /* @__PURE__ */ m(an, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: p }),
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
function Cp({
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
      children: /* @__PURE__ */ m(Dl, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Ua = 4;
function Mp(n, e, t = Ua) {
  return Math.hypot(n, e) >= t;
}
function Ui(n, e, t) {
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
function Np(n, e, t, r, o) {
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
function Ep({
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
  const s = D(null), [a, l] = oe(null), c = ae((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), l(null);
  }, []);
  le(() => () => {
    const f = s.current;
    f && c(f);
  }, [c]);
  const u = ae((f) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const p = r.current.find((b) => b.key === f);
      if (!p || p.draggable === !1) return;
      const g = h.currentTarget, y = g.ownerDocument, x = y.defaultView ?? window;
      try {
        g.focus({ preventScroll: !0 });
      } catch {
      }
      const v = {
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
      v.onMove = (b) => {
        if (s.current !== v || b.pointerId !== v.pointerId) return;
        const k = b.clientX - v.startX, w = b.clientY - v.startY;
        if (!v.activated) {
          if (!Mp(k, w, Ua)) return;
          const O = v.rows.map((j) => {
            var z;
            if (!(j.draggable !== !1)) return { key: j.key, zone: j.zone, draggable: !1, top: 0, height: 0 };
            const I = (z = o.current(j.key)) == null ? void 0 : z.getBoundingClientRect();
            return {
              key: j.key,
              zone: j.zone,
              draggable: !0,
              top: (I == null ? void 0 : I.top) ?? 0,
              height: (I == null ? void 0 : I.height) ?? 0
            };
          }), F = O.find((j) => j.key === v.key);
          if (!F || F.height <= 0) {
            c(v);
            return;
          }
          v.activated = !0, v.geometry = O, v.doc = y, v.prevUserSelect = y.body.style.userSelect, y.body.style.userSelect = "none";
        }
        b.preventDefault();
        const C = v.geometry, A = C.find((O) => O.key === v.key), S = A.top + A.height / 2 + (b.clientY - v.startY), M = Ui(C, v.key, S) ?? v.key;
        l({ key: v.key, overKey: M, deltaY: b.clientY - v.startY, geometry: C });
      }, v.onUp = (b) => {
        if (s.current !== v || b.pointerId !== v.pointerId) return;
        if (!v.activated) {
          c(v);
          return;
        }
        b.preventDefault();
        const k = v.geometry, w = k.find((S) => S.key === v.key), C = w ? Ui(k, v.key, w.top + w.height / 2 + (b.clientY - v.startY)) ?? v.key : v.key, A = v.key;
        c(v), C !== A && i.current(A, C);
      }, v.onCancel = (b) => {
        s.current !== v || b.pointerId !== v.pointerId || c(v);
      }, v.onKey = (b) => {
        b.key !== "Escape" || s.current !== v || (b.preventDefault(), b.stopPropagation(), b.stopImmediatePropagation(), c(v));
      }, v.onLost = () => {
        s.current === v && c(v);
      }, s.current = v, x.addEventListener("pointermove", v.onMove, !0), x.addEventListener("pointerup", v.onUp, !0), x.addEventListener("pointercancel", v.onCancel, !0), x.addEventListener("keydown", v.onKey, !0), g.addEventListener("lostpointercapture", v.onLost);
      try {
        g.setPointerCapture(h.pointerId);
      } catch {
      }
    }
  }), [c]), d = ae((f) => {
    if (!a) return;
    const h = a.geometry.find((y) => y.key === a.key);
    if (!h) return;
    if (f === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = Np(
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
const at = "all", $n = "All columns", ni = 1, Tp = "glide-column-view:v1";
function ri(n) {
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
function Fn(n) {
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
function Gr(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function Xi(n) {
  const e = ri(n);
  if (!e.some((o) => o.defaultVisible === !1 && !o.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((o) => o.locked || o.defaultVisible !== !1).map((o) => o.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((o) => o.key), visible: r, frozen: [] };
}
function bt(n, e, t) {
  const r = ri(n), o = new Map(r.map((M) => [M.key, M])), i = r.map((M) => M.key), s = new Set(i), a = r.filter((M) => M.locked).map((M) => M.key), l = new Set(a), c = new Set(r.filter((M) => M.identity && !M.locked).map((M) => M.key)), u = e ?? (t == null ? void 0 : t.defaultLayout) ?? Xi(r), d = (M, O, F, j, _) => {
    const I = i.filter((U) => !l.has(U)), z = I.filter((U) => j.includes(U) && c.has(U)), P = I.filter((U) => !z.includes(U)), Y = [...a, ...z, ...P], L = [...Y];
    return Zi(
      r,
      o,
      a,
      c,
      L,
      Y,
      z,
      { mode: M, order: [], visible: null, frozen: z, ..._ ? { widths: _ } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const M = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((F) => typeof F == "string") : [], O = Fn(u == null ? void 0 : u.widths);
    return d("all", [], null, M, O);
  }
  const f = Array.isArray(u.order) ? u.order.filter((M) => typeof M == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((M) => typeof M == "string") : [], p = Array.isArray(u.frozen) ? u.frozen.filter((M) => typeof M == "string") : [], g = Fn(u.widths), y = /* @__PURE__ */ new Set([...f, ...h]), x = [], v = /* @__PURE__ */ new Set();
  for (const M of f)
    s.has(M) && !v.has(M) && (x.push(M), v.add(M));
  for (const M of h)
    s.has(M) && !v.has(M) && (x.push(M), v.add(M));
  for (const M of i)
    v.has(M) || (x.push(M), v.add(M), y.has(M) || y.add(M));
  const b = /* @__PURE__ */ new Set();
  for (const M of h) s.has(M) && b.add(M);
  for (const M of a) b.add(M);
  if (b.size === 0)
    return bt(r, Xi(r));
  const k = /* @__PURE__ */ new Set();
  for (const M of p)
    c.has(M) && b.has(M) && k.add(M);
  const w = Ap(x, a, b, k, c), C = w.filter((M) => b.has(M)), A = w.filter((M) => k.has(M) && b.has(M) && !l.has(M)), S = w;
  return Zi(
    r,
    o,
    a,
    c,
    C,
    S,
    A,
    {
      mode: "custom",
      order: S,
      visible: C,
      frozen: A,
      ...g ? { widths: g } : {}
    }
  );
}
function Ap(n, e, t, r, o) {
  const i = e.filter((d) => t.has(d)), s = new Set(i), a = n.filter((d) => r.has(d) && o.has(d) && t.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    o.has(d) && t.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...i, ...a]), u = n.filter((d) => !c.has(d));
  return [...i, ...a, ...u];
}
function Zi(n, e, t, r, o, i, s, a) {
  const l = new Set(o), c = new Set(s), u = new Set(t), d = i.map((x, v) => {
    const b = e.get(x);
    return b ? {
      spec: b,
      visible: l.has(x),
      frozen: c.has(x) && !u.has(x),
      orderIndex: v
    } : null;
  }).filter((x) => x != null), f = d.filter((x) => x.visible), h = d.filter((x) => !x.visible), p = t.filter((x) => l.has(x)), g = s.filter((x) => l.has(x)), y = [...p, ...g];
  return {
    specs: n,
    ordered: d,
    visible: f,
    visibleKeys: f.map((x) => x.spec.key),
    hidden: h,
    hiddenKeys: h.map((x) => x.spec.key),
    hiddenCount: h.length,
    lockedKeys: p,
    frozenKeys: g,
    pinnedKeys: y,
    pinnedCount: y.length,
    layout: a
  };
}
function cg(n, e) {
  const t = Fn(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function cr(n, e, t, r, o) {
  return bt(n, {
    mode: "custom",
    order: e,
    visible: t,
    frozen: r,
    ...o ? { widths: o } : {}
  }).layout;
}
function ur(n) {
  return n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((e) => e.spec.key);
}
function ug(n, e, t, r) {
  const o = bt(e, n), i = o.ordered.find((u) => u.spec.key === t);
  if (!i) return o.layout;
  if (i.spec.locked && r !== !0) return n ?? o.layout;
  const s = r ?? !i.visible;
  if (s === i.visible || !s && o.visibleKeys.length <= 1) return n ?? o.layout;
  const a = new Set(o.visibleKeys);
  s ? a.add(t) : a.delete(t);
  const l = ur(o), c = l.filter((u) => a.has(u));
  return cr(e, l, c, o.frozenKeys, n == null ? void 0 : n.widths);
}
function dg(n, e, t) {
  const r = bt(e, n), o = new Set(t), i = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && o.has(c.spec.key) && (i.add(c.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const a = ur(r), l = a.filter((c) => i.has(c));
  return cr(e, a, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Rp(n, e) {
  const t = bt(e, n);
  return bt(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Ip(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], o = [], i = [];
  for (const a of n.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : t.has(l) ? o.push(a) : i.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), o.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: o }), i.length > 0 && s.push({ zone: "rest", label: "Columns", columns: i }), s;
}
function sr(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function Pn(n, e) {
  const t = sr(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), o = new Set(n.frozenKeys), i = ur(n);
  return t === "frozen" ? i.filter((s) => o.has(s)) : i.filter((s) => !r.has(s) && !o.has(s));
}
function Op(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = sr(n, e), o = sr(n, t);
  if (!r || r !== o || r === "locked") return -1;
  const i = Pn(n, e), s = i.indexOf(e), a = i.indexOf(t);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function zp(n, e, t) {
  const r = Pn(n, e), o = r.indexOf(e);
  return o < 0 || t < 0 || t >= r.length || o === t ? 0 : t > o ? 1 : -1;
}
function Dp(n, e, t, r) {
  const o = bt(e, n);
  if (!t || !r || t === r) return n ?? o.layout;
  const i = sr(o, t), s = sr(o, r);
  if (!i || i !== s || i === "locked") return n ?? o.layout;
  const a = Pn(o, t), l = a.indexOf(t), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return n ?? o.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, t);
  const d = new Set(o.lockedKeys), f = new Set(o.frozenKeys);
  let h = 0;
  const p = ur(o).map((x) => (i === "frozen" ? f.has(x) : !d.has(x) && !f.has(x)) ? u[h++] : x), g = new Set(o.visibleKeys), y = p.filter((x) => g.has(x));
  return cr(e, p, y, o.frozenKeys, n == null ? void 0 : n.widths);
}
function fg(n, e, t, r) {
  const o = bt(e, n), i = o.ordered.find((c) => c.spec.key === t);
  if (!i || i.spec.locked) return n ?? o.layout;
  const s = Pn(o, t), a = s.indexOf(t), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? n ?? o.layout : Dp(n, e, t, s[l]);
}
function hg(n, e, t, r) {
  const o = bt(e, n), i = o.ordered.find((l) => l.spec.key === t);
  if (!i || !i.spec.identity || i.spec.locked || !i.visible || i.frozen === r) return n ?? o.layout;
  const s = new Set(o.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const a = ur(o);
  return cr(e, a, o.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function pg(n, e) {
  const t = bt(e, n), r = ri(e).map((s) => s.key), o = new Set(t.visibleKeys), i = r.filter((s) => o.has(s));
  return cr(e, r, i, t.frozenKeys, n == null ? void 0 : n.widths);
}
function $p() {
  return {
    id: at,
    name: $n,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function Fp(n) {
  return [$p(), ...n.presets.map((e) => ({ ...e, layout: Gr(e.layout) }))];
}
function Pp(n) {
  return Fp({ presets: [...n] });
}
let Qi = 0;
function Lp(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Qi += 1, t = `preset-${Date.now().toString(36)}-${Qi.toString(36)}`;
  while (e.has(t));
  return t;
}
function Bp(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const o = r.toLowerCase();
  if (o === $n.toLowerCase())
    return `“${$n}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const i = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === o);
    if (i) return `A preset named “${i.name}” already exists.`;
  }
  return null;
}
function mg(n, e, t, r) {
  const o = e.trim();
  if (!o || o.toLowerCase() === $n.toLowerCase())
    return { store: n, preset: null };
  const i = o.toLowerCase(), s = n.presets.find((u) => u.name.trim().toLowerCase() === i), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== at && !n.presets.some((u) => u.id === r) ? r : Lp(n)),
    name: o,
    layout: Gr(t)
  }, c = s ? n.presets.map((u) => u.id === s.id ? l : u) : [...n.presets, l];
  return { store: { ...n, presets: c }, preset: l };
}
function gg(n, e, t) {
  const r = t.trim();
  if (!r || e === at || r.toLowerCase() === $n.toLowerCase()) return n;
  const o = n.presets.find((s) => s.id === e);
  if (!o) return n;
  const i = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === i) || o.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function yg(n, e) {
  return e === at || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function vg(n, e, t) {
  if (e === at) {
    const i = Rp(n.layout, t);
    return { ...n, layout: es(i), activePresetId: at };
  }
  const r = n.presets.find((i) => i.id === e);
  if (!r) return n;
  const o = bt(t, r.layout).layout;
  return { ...n, layout: es(o), activePresetId: e };
}
function es(n) {
  const { widths: e, ...t } = n;
  return t;
}
function Kp(n) {
  if (!n || n.builtin) return;
  const e = Fn(n.layout.widths);
  return e ? { ...e } : void 0;
}
function jp(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const o of t) if (n[o] !== e[o]) return !1;
  return !0;
}
function ts(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function xg(n, e, t, r) {
  const o = n.layout;
  if (o.mode === "all") return at;
  const i = ts(o), s = Fn(r);
  for (const a of e) {
    if (a.builtin || a.id === at) continue;
    const l = bt(t, a.layout).layout;
    if (l.mode === "custom" && ts(l) === i && jp(Kp(a), s))
      return a.id;
  }
  return null;
}
function Wp(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function bg(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = ((r = o.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(i);
    s || (s = { group: i, columns: [] }, t.set(i, s), e.push(s)), s.columns.push(o);
  }
  return e;
}
const Bo = () => ({
  version: ni,
  layout: null,
  activePresetId: null,
  presets: []
});
function wg() {
  return Bo();
}
function ns(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], o = t === "all" ? [] : r(e.order), i = t === "all" ? null : r(e.visible), s = r(e.frozen), a = Fn(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: o,
    visible: i,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function kg(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return Bo();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return Bo();
  const t = e, r = ns(t.layout), o = [], i = /* @__PURE__ */ new Set([at]);
  if (Array.isArray(t.presets))
    for (const l of t.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || i.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === $n.toLowerCase()) continue;
      const u = ns(c.layout);
      u && (i.add(c.id), o.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = t.activePresetId, a = typeof s == "string" && (s === at || o.some((l) => l.id === s)) ? s : null;
  return { version: ni, layout: r, activePresetId: a, presets: o };
}
function Sg(n) {
  const e = {
    version: ni,
    layout: n.layout ? Gr(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: Gr(t.layout) }))
  };
  return JSON.stringify(e);
}
function Cg(n) {
  var i, s;
  const e = (a) => encodeURIComponent(a || ""), t = e(((i = n.userId) == null ? void 0 : i.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), o = e(n.gridKey.trim());
  return `${Tp}:${t}:${r}:${o}`;
}
function Mg(n, e, t) {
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
function _p({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: o, reorderColumn: i } = n, s = D(null), a = Ie(() => new Set(r.lockedKeys), [r.lockedKeys]), l = Ie(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = Ie(() => Ip(r), [r]), f = Ie(() => {
    if (!e.trim()) return d;
    const M = new Set(
      Wp(r.ordered.map((O) => O.spec), e).map((O) => O.key)
    );
    return d.map((O) => ({ ...O, columns: O.columns.filter((F) => M.has(F.spec.key)) })).filter((O) => O.columns.length > 0);
  }, [d, r.ordered, e]), h = ae((S, M) => {
    if (a.has(S)) return !1;
    const O = Pn(r, S), F = O.indexOf(S), j = F + M;
    return F >= 0 && j >= 0 && j < O.length;
  }, [a, r]), p = D(/* @__PURE__ */ new Map()), g = D(/* @__PURE__ */ new Map()), y = ae((S) => p.current.get(S) ?? null, []), [x, v] = oe(null), b = ae((S, M) => {
    if (i) {
      i(S, M);
      return;
    }
    const O = Op(r, S, M);
    O < 0 || v({ key: S, targetIndex: O, lastLayout: null, lastIndex: null });
  }, [i, r]);
  le(() => {
    if (!x || x.lastLayout === r.layout) return;
    const M = Pn(r, x.key).indexOf(x.key);
    if (M < 0) {
      v(null);
      return;
    }
    if (x.lastIndex !== null && M === x.lastIndex) {
      v(null);
      return;
    }
    const O = zp(r, x.key, x.targetIndex);
    if (O === 0) {
      v(null);
      return;
    }
    v({ ...x, lastLayout: r.layout, lastIndex: M }), o(x.key, O);
  }, [x, r, o]);
  const [k, w] = oe(null);
  le(() => {
    if (!k) return;
    const S = g.current.get(k);
    if (!S) {
      w(null);
      return;
    }
    S.focus({ preventScroll: !0 }), w(null);
  }, [k, r.visibleKeys]);
  const C = Ie(() => f.flatMap(
    (S) => S.columns.map((M) => ({
      key: M.spec.key,
      zone: S.zone,
      draggable: !a.has(M.spec.key)
    }))
  ), [f, a]), A = Ep({
    rows: C,
    rowElement: y,
    onReorder: b
  });
  return /* @__PURE__ */ $("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ $("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ m($l, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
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
            className: `w-full pl-8 pr-8 ${Mn("sm")}`,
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
            children: /* @__PURE__ */ m(fs, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ m(
          rt,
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
          rt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ m(Zn, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ m(
          rt,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetWidths(),
            icon: /* @__PURE__ */ m(Zn, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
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
        children: f.length === 0 ? /* @__PURE__ */ m("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((S) => /* @__PURE__ */ $(Ye.Fragment, { children: [
          /* @__PURE__ */ m(
            "div",
            {
              "data-glide-zone": S.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: S.label
            }
          ),
          S.columns.map((M) => {
            const O = M.spec.key, F = M.spec.label, j = M.visible, _ = a.has(O), I = l.has(O), z = j && c <= 1, P = A.draggingKey === O;
            return /* @__PURE__ */ $(
              "div",
              {
                ref: (Y) => {
                  Y ? p.current.set(O, Y) : p.current.delete(O);
                },
                "data-glide-order-row": O,
                "data-glide-column-row": O,
                "data-column-zone": S.zone,
                "data-column-visible": j ? "true" : "false",
                "data-dragging": P ? "true" : void 0,
                "data-drop-target": A.draggingKey && A.overKey === O ? "true" : void 0,
                style: A.rowStyle(O),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${P ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : j ? "" : "opacity-60"}`,
                children: [
                  _ ? /* @__PURE__ */ m("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ m(
                    Cp,
                    {
                      ref: (Y) => {
                        Y ? g.current.set(O, Y) : g.current.delete(O);
                      },
                      label: F,
                      ...A.gripProps(O),
                      onKeyDown: (Y) => {
                        if (Y.key !== "ArrowUp" && Y.key !== "ArrowDown") return;
                        Y.preventDefault(), Y.stopPropagation();
                        const L = Y.key === "ArrowUp" ? -1 : 1;
                        h(O, L) && (o(O, L), w(O));
                      }
                    }
                  ),
                  _ ? /* @__PURE__ */ $("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ m("span", { className: "truncate", title: F, children: F }),
                    M.spec.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: M.spec.group })
                  ] }) : /* @__PURE__ */ m(
                    ls,
                    {
                      variant: "plain",
                      checked: j,
                      disabled: z,
                      onChange: (Y) => n.toggleColumn(O, Y),
                      label: /* @__PURE__ */ $("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ m("span", { className: `truncate ${j ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: F, children: F }),
                        M.spec.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: M.spec.group }),
                        !j && /* @__PURE__ */ m("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  _ ? /* @__PURE__ */ $("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ m(Fl, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : M.spec.identity && /* @__PURE__ */ m(
                    rt,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: I,
                      disabled: !j,
                      onClick: () => n.setFrozen(O, !I),
                      "aria-label": I ? `Unfreeze ${F}` : `Freeze ${F}`,
                      title: I ? `Unfreeze ${F}` : `Freeze ${F}`,
                      children: I ? /* @__PURE__ */ m(Pl, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ m(Ll, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              O
            );
          })
        ] }, S.zone))
      }
    )
  ] });
}
function Xa(n) {
  const e = Pp(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === at && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = at);
  const o = r ? e.find((i) => i.id === r) ?? null : null;
  return o ? { presets: e, activeId: o.id, label: o.name } : { presets: e, activeId: null, label: "Custom" };
}
function Hp(n, e, t) {
  const r = n.trim(), o = r.toLowerCase(), i = e.find((s) => s.builtin && s.name.trim().toLowerCase() === o);
  return i && i.id !== at ? `“${i.name}” is reserved for the built-in view.` : Bp(r, e, { excludeId: t });
}
function Vp({ open: n, onClose: e, model: t, theme: r }) {
  const o = wt(), i = r ?? (o == null ? void 0 : o.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = t, [d, f] = oe(""), [h, p] = oe(!1), g = D(null), y = D(0), x = Ie(
    () => Xa(t),
    [t.resolved, t.presets, t.activePresetId]
  ), v = a.hiddenCount, b = a.visibleKeys.length, k = Ie(
    () => x.presets.map((j) => ({
      id: j.id,
      name: j.name,
      builtin: !!j.builtin
    })),
    [x.presets]
  );
  le(() => {
    n && (f(""), p(!1), g.current = null);
  }, [n]);
  const w = ae((j) => {
    p(j), j || (g.current = null);
  }, []), C = ae((j) => {
    t.applyPreset(j);
  }, [t]), A = ae(() => {
    y.current += 1;
    const j = `draft-view-${Date.now().toString(36)}-${y.current}`;
    return g.current = j, j;
  }, []), S = ae((j, _) => {
    const I = x.presets.find((Y) => Y.id === j);
    if (I && (I.builtin || I.id === at))
      return "Built-in views cannot be renamed.";
    const z = j === g.current && !I, P = Hp(_, x.presets, z ? null : j);
    if (P) return P;
    z ? (g.current = null, t.savePreset(_.trim())) : t.renamePreset(j, _.trim());
  }, [x.presets, t]), M = ae((j) => {
    const _ = x.presets.find((I) => I.id === j);
    !_ || _.builtin || j === at || t.deletePreset(j);
  }, [x.presets, t]), O = /* @__PURE__ */ $(To, { children: [
    /* @__PURE__ */ m(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": v,
        children: v > 0 ? `${v} hidden · ${b} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ m(_t, { variant: "hero", onClick: e, children: "Done" })
  ] }), F = /* @__PURE__ */ $(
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
    Kr,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ m(ps, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: O,
      children: /* @__PURE__ */ $("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ $("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ m("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ m(
            vl,
            {
              open: h,
              onClose: w,
              items: k,
              activeId: x.activeId ?? "",
              onSelect: C,
              onRename: S,
              onDelete: M,
              onCreate: A,
              closeOnSelect: !0,
              theme: i,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: F
            }
          )
        ] }),
        /* @__PURE__ */ m(
          _p,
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
function rs() {
  const n = cs(bl());
  return /* @__PURE__ */ m(ac.Separator, { className: n.separator });
}
function Ng({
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
  const u = wt(), d = o ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, p] = oe(!1), [g, y] = oe(!1), x = D(null), { resolved: v, canResetWidths: b } = n, k = v.hiddenCount, w = Ie(
    () => Xa(n),
    [n.resolved, n.presets, n.activePresetId]
  ), C = w.presets, A = w.activeId, S = k > 0 ? /* @__PURE__ */ m(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, M = k > 0 ? `${l} — ${k} hidden` : l, O = ae(() => {
    p(!1), y(!0);
  }, []), F = ae(() => {
    var I;
    const _ = (I = x.current) == null ? void 0 : I.querySelector('button, [role="button"]');
    _ == null || _.focus(), O();
  }, [O]), j = t ? /* @__PURE__ */ $(
    rt,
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
        /* @__PURE__ */ m(an, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ $(
    rt,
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
        /* @__PURE__ */ m(an, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ $("span", { ref: x, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ $(
      Zr,
      {
        open: h,
        onOpenChange: p,
        width: "w-64",
        theme: d,
        align: i,
        trigger: j,
        children: [
          /* @__PURE__ */ m(
            Hn,
            {
              onClick: F,
              icon: /* @__PURE__ */ m(ps, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ $("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
                " hidden"
              ] }) : void 0,
              children: "Manage columns…"
            }
          ),
          /* @__PURE__ */ m(
            Hn,
            {
              onClick: () => {
                n.showAll(), p(!1);
              },
              disabled: k === 0 && v.layout.mode === "all",
              icon: /* @__PURE__ */ m(Or, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ m(
            Hn,
            {
              onClick: () => {
                n.resetOrder(), b && n.resetWidths(), p(!1);
              },
              icon: /* @__PURE__ */ m(Zn, { className: "w-3.5 h-3.5 shrink-0" }),
              children: b ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ m(rs, {}),
          /* @__PURE__ */ m(xl, { id: "glide-column-views", label: "Column views", width: "w-64", children: C.map((_) => {
            const I = A === _.id;
            return /* @__PURE__ */ m(
              Hn,
              {
                selected: I,
                onClick: () => {
                  n.applyPreset(_.id), p(!1);
                },
                trailing: I ? /* @__PURE__ */ m(Qr, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: _.name
              },
              _.id
            );
          }) }),
          e ? /* @__PURE__ */ $(Yt, { children: [
            /* @__PURE__ */ m(rs, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ m(
      Vp,
      {
        open: g,
        onClose: () => y(!1),
        model: n,
        theme: f
      }
    )
  ] });
}
export {
  at as ALL_COLUMNS_PRESET_ID,
  $n as ALL_COLUMNS_PRESET_NAME,
  rt as Button,
  lg as CardSection,
  ul as CheckMark,
  ls as Checkbox,
  Hm as Checklist,
  tg as ChromeHeader,
  eg as ContentRow,
  Ag as ContextMenu,
  Rg as ContextMenuDivider,
  Ig as ContextMenuItem,
  Og as ContextMenuSub,
  _o as DATE_TIME_SUPPORTED_OPERATORS,
  Nc as DEFAULT_STAT_EXCLUDED_ROLES,
  Ua as DRAG_ACTIVATION_DISTANCE,
  zg as DROPDOWN_MAX_HEIGHT,
  _m as DatePicker,
  Om as DateTimeEntryField,
  Lm as DialogProvider,
  Cp as DragGrip,
  Hn as DropdownItem,
  Zr as DropdownMenu,
  xl as DropdownSubmenu,
  Dg as DropdownThemeContext,
  gp as FONTS,
  Ym as FloatingChrome,
  Wm as FloatingToggle,
  vp as FontMenu,
  sg as FormatToolbar,
  Fm as FormulaBrowserDialog,
  $m as FormulaInput,
  to as FormulaPreviewContent,
  Lr as FormulaPreviewPopover,
  $g as GLIDE_ANNOTATION_FILL_GUARD,
  Fg as GLIDE_ANNOTATION_KINDS,
  Pg as GLIDE_ANNOTATION_LANE,
  Lg as GLIDE_ANNOTATION_SEVERITIES,
  Tp as GLIDE_COLUMN_STORE_PREFIX,
  ni as GLIDE_COLUMN_STORE_VERSION,
  Bg as GLIDE_FOCUS_QUIET_FILL,
  Sm as GhostValueText,
  Kg as GlideAnnotationIcon,
  jg as GlideAnnotationSummaryView,
  Vp as GlideColumnManagerDialog,
  Wg as GlidePeekOverlay,
  Ng as GlideViewMenu,
  et as IS_COARSE,
  cl as IS_TOUCH_CAPABLE,
  vl as ItemManagerDropdown,
  Km as LongPressMenuProvider,
  Pr as MORPH_EASE,
  tn as MORPH_MS,
  _g as MORPH_OPACITY_MS,
  gl as MenuHighlightContext,
  Hg as MenuSearchContext,
  Kr as Modal,
  To as ModalFooter,
  _t as ModalFooterButton,
  Vg as MorphActionField,
  Yg as MorphSearchField,
  qg as NO_SELECTION_IDS,
  ag as NumberInput,
  hm as NumericEntryField,
  Jg as PickerField,
  Gg as PopoutWindowContext,
  ig as RICH_TEXT_STATE_IDLE,
  Vm as RadioList,
  mp as RichTextEditor,
  Ug as RowDisclosureButton,
  wp as SCRUB_PX_PER_STEP,
  el as SearchMenu,
  Qm as SectionHeader,
  Zm as Seg,
  Xg as SelectionCheck,
  Zg as SelectionContext,
  Qg as SelectionFooter,
  bm as SelectionStatsBar,
  ng as StructureControls,
  ey as SubmenuContext,
  ty as TAB_PILL,
  Vu as TB_BTN,
  Sr as TB_BTN_ICON,
  Yu as TB_DANGER,
  Bs as TB_DIVIDER,
  qu as TB_INPUT,
  Xm as TB_NUM,
  Gu as TB_PICKER,
  qm as TB_ROW_LABEL,
  Ju as TB_SEG,
  Jm as TB_TOGGLE,
  Um as TB_TOGGLE_OFF,
  Gm as TB_TOGGLE_ON,
  fl as TabFace,
  ny as ThemeProvider,
  ry as ThemeScope,
  ep as Token,
  Qh as TokenChipView,
  ap as TokenCompounds,
  Cr as ToolButton,
  Zt as Tooltip,
  oy as ZOOM_FROM,
  xg as activeGlideColumnPresetId,
  ou as addClockMinutes,
  Is as applyCalendarOffset,
  vg as applyGlideColumnPreset,
  ks as buildEditCommitBatch,
  iy as buildSearchMenuRows,
  $p as builtInAllColumnsPreset,
  sy as buttonCloudOf,
  ay as canEditRecordItem,
  ti as clampNumber,
  gc as classifyNumericDraft,
  Os as clockMinutes,
  ly as cloneOverlayClose,
  X as coarsePx,
  pm as commitEditOperation,
  cy as composeEditedMultiText,
  Rc as computeSelectionStats,
  Pc as computeSelectionStatsChunked,
  uy as countHidden,
  Ic as countReducer,
  Dm as createCatalogSuggestionProvider,
  Nm as createClockAdapter,
  Mm as createDateAdapter,
  Em as createDurationAdapter,
  mm as createEditSession,
  fm as createNumericAdapter,
  mu as dateTimeFieldPreview,
  Xi as defaultGlideColumnLayout,
  vm as defaultSelectionStatReducers,
  Lc as defaultSelectionStatView,
  yg as deleteGlideColumnPreset,
  dy as drawGlideAnnotationLane,
  Qn as editCellKey,
  wg as emptyGlideColumnStore,
  Vi as enterTarget,
  og as escapeHtml,
  ru as formatClockTime,
  Gn as formatDateTimeOperator,
  Cm as formatDateValue,
  iu as formatDurationValue,
  fy as formatGlideAnnotationCount,
  ys as formatNumericOperator,
  hy as formatPickerValues,
  Tn as formulaCatalogCategory,
  Eo as formulaCatalogGroups,
  vu as formulaDecorationSegments,
  $s as formulaFragmentAt,
  py as frameFromParts,
  my as getCoarseScale,
  cs as getDropdownClasses,
  gy as getHardwareKeyboard,
  yy as getLastPointerType,
  jc as ghostCanReset,
  km as ghostOriginLabel,
  Kc as ghostPresentation,
  Wc as ghostResetLabel,
  Bc as ghostValue,
  wm as ghostValueFromLayer,
  vy as glideAnnotationColor,
  xy as glideAnnotationLaneGeometry,
  by as glideAnnotationSeverity,
  Fp as glideColumnPresetList,
  Op as glideColumnReorderTargetIndex,
  Cg as glideColumnStoreKey,
  Pn as glideColumnZoneKeys,
  sr as glideColumnZoneOfKey,
  Ip as glideColumnZones,
  wy as glideFocusQuietFill,
  Bp as glidePresetNameError,
  Kp as glidePresetWidths,
  um as glideRowTheme,
  bg as groupGlideColumns,
  ky as groupSelectionState,
  ar as hasNumericSnapshotToken,
  Sy as hasPickerMatch,
  Mn as inputCls,
  yu as insertFormulaText,
  Mp as isDragActivated,
  uv as isGlideCellSelectable,
  Cy as isGlideFocusQuietRow,
  $t as isImeConfirm,
  Pu as isInteractiveElement,
  Sn as isLinkedBoundary,
  My as isPhoneViewport,
  Co as isTouchLike,
  Ss as iterateSelectionCells,
  Ny as lastPickerSegment,
  Po as linkedParentOf,
  Ey as matchSearchItem,
  $c as maxReducer,
  zc as meanReducer,
  gm as medianReducer,
  Ty as menuAttributesOf,
  Xr as menuThemeOf,
  Dc as minReducer,
  fg as moveGlideColumn,
  rp as nearestChainEdge,
  Ui as nearestDragTarget,
  Ay as nearestOverlayOrigin,
  zp as nextGlideColumnMove,
  bs as normalizeEditOperation,
  Ry as normalizeGlideAnnotationCount,
  ri as normalizeGlideColumnSpecs,
  Tt as normalizeNumericExpression,
  Ja as normalizeSpaces,
  ol as observeFrame,
  Iy as orderByCatalogue,
  Oy as overlayMorphEnabled,
  eu as parseCalendarOffset,
  nu as parseClockInput,
  Qc as parseDateInput,
  Ho as parseDurationInput,
  kg as parseGlideColumnStore,
  zy as parseSearchTags,
  au as parseTypedMathInput,
  Dy as pickerCommittedKeys,
  $y as pickerItemKey,
  Fy as pickerItemLabel,
  Py as pickerSegments,
  Tm as planDateTimeEntry,
  hu as planDateTimeFieldEntry,
  Rm as planDateTimeMath,
  Im as planDateTimeMathAcrossTargets,
  Am as planDateTimePaste,
  Cc as planEditOperation,
  xs as planNumericEntry,
  dm as planNumericPaste,
  Ly as playOverlayClose,
  By as playOverlayOpen,
  Hi as preprocessTokenHtml,
  Pp as presetListFor,
  zs as previewTypedMath,
  Fc as rangeReducer,
  il as readFrame,
  Mg as remapGlideSpan,
  gg as renameGlideColumnPreset,
  Dp as reorderGlideColumn,
  pg as resetGlideColumnOrder,
  op as resolveCompoundArrow,
  xu as resolveFormulaBrowserAction,
  bt as resolveGlideColumns,
  Ky as resolveGlideFocusRow,
  jy as resolvePickerSegment,
  Wy as resolvePickerText,
  _y as resolveRecordEdit,
  dg as revealGlideColumns,
  ml as revealRowInScroller,
  Hy as safeAreaInsets,
  Vy as sameSelection,
  Uh as sanitizeRichText,
  mg as saveGlideColumnPreset,
  kp as scrubbedValue,
  Fs as searchFormulaCatalog,
  Wp as searchGlideColumns,
  Yy as searchMenuContent,
  dl as segModeOf,
  Tc as selectionStatsRanges,
  Sg as serializeGlideColumnStore,
  qy as setCoarseScale,
  hg as setGlideColumnFrozen,
  Jy as setSelected,
  Rp as showAllGlideColumns,
  cg as snapshotGlideColumnLayout,
  zm as splitFormulaEntry,
  bp as steppedValue,
  Qt as stripFormulaEntryPrefix,
  rg as stripRichText,
  Xh as stripTokenWrappers,
  li as substituteNumericSnapshotTokens,
  Oc as sumReducer,
  Gy as summarizeGlideAnnotations,
  ug as toggleGlideColumn,
  Uy as toggleSelected,
  zt as tokenChainAt,
  Cn as tokenChainAtBoundary,
  tp as tokenIndexAt,
  ir as tokenKey,
  np as tokenLinkFlags,
  ip as tokenSpaceMarkerRanges,
  ym as uniqueCountReducer,
  Xy as unknownPickerValues,
  Zy as useCoarse,
  Qy as useCoarseItemTap,
  kt as useCoarseScale,
  Wo as useCoarseSize,
  is as useCurrentDocument,
  jo as useCurrentWindow,
  Pm as useDialog,
  Za as useDropdownPosition,
  bl as useDropdownTheme,
  xm as useGlideSelectionStats,
  ev as useHardwareKeyboard,
  as as useInputSize,
  tv as useItemSize,
  wt as useKitTheme,
  ll as useLastPointerType,
  Bm as useLongPressOptOut,
  nv as useMenuHighlight,
  rv as useMenuSearch,
  Qa as useOverlayMorph,
  ov as usePopoutWindow,
  Ur as usePortalTarget,
  iv as useRevealRowOnOpen,
  sv as useSelection,
  av as useSelectionContext,
  Hu as useSlidingPill,
  jm as useTouchMode,
  Ep as useVerticalDragReorder,
  Np as verticalDragTransforms,
  lv as visualViewportBox,
  dv as withGlideCellSelectable
};
