"use client";
import { f as Ro, u as bt, g as wt, c as Yr, h as Io, i as q, a as ji, j as Oa, k as za, m as Jr, S as Da, l as on, n as Jn, r as $a, o as Pa, p as Fa, q as Uo, s as Ut, t as Dr, v as La, w as Ba, x as Ka, I as tt, y as Vi, z as Wa, A as Oo, B as Hi, D as _i, E as po, F as ja, G as Va, H as Ha, J as _a, T as Ya, K as Ja, L as qa, N as Ua, O as Ga, Q as Xa, U as Yi, V as qr, W as jn, X as et, Y as Za, Z as Qa, _ as el } from "./chunks/RowDisclosure-CU6U3hxG.js";
import { C as Hm, e as _m, d as Ym, $ as Jm, a0 as qm, a1 as Um, a2 as Gm, a3 as Xm, b as Zm, M as Qm, a4 as eg, P as tg, a5 as ng, R as rg, a6 as og, a7 as ig, a8 as sg, a9 as ag, aa as lg, ab as cg, ac as ug, ad as dg, ae as fg, af as hg, ag as pg, ah as mg, ai as gg, aj as yg, ak as vg, al as xg, am as bg, an as wg, ao as kg, ap as Sg, aq as Cg, ar as Mg, as as Ng, at as Tg, au as Eg, av as Ag, aw as Rg, ax as Ig, ay as Og, az as zg, aA as Dg, aB as $g, aC as Pg, aD as Fg, aE as Lg, aF as Bg, aG as Kg, aH as Wg, aI as jg, aJ as Vg, aK as Hg, aL as _g, aM as Yg, aN as Jg, aO as qg, aP as Ug, aQ as Gg, aR as Xg, aS as Zg, aT as Qg, aU as ey, aV as ty, aW as ny, aX as ry, aY as oy, aZ as iy } from "./chunks/RowDisclosure-CU6U3hxG.js";
import { jsx as m, jsxs as z, Fragment as Tn } from "react/jsx-runtime";
import je, { useState as ee, useRef as D, useEffect as oe, useId as Gn, useCallback as ie, useLayoutEffect as gt, useImperativeHandle as Ji, useMemo as Le, useContext as tl, createContext as nl } from "react";
import * as Ht from "@radix-ui/react-dialog";
import { Check as Ur, Copy as qi, RotateCcw as Xn, BookOpen as rl, X as Ui, CornerDownLeft as Go, ChevronLeft as ol, ChevronRight as Gi, ArrowUp as il, ArrowDown as sl, CopyPlus as al, Trash2 as ll, ChevronDown as Qt, Underline as cl, Strikethrough as ul, RemoveFormatting as dl, Link as fl, ChevronUp as hl, GripVertical as pl, Search as ml, Eye as Ar, Lock as gl, PinOff as yl, Pin as vl, Columns3 as Xi } from "lucide-react";
import { createPortal as Gr } from "react-dom";
import { useFloating as xl, autoUpdate as bl, offset as wl, flip as kl, shift as Sl } from "@floating-ui/react-dom";
import { mergeAttributes as Cl, ReactNodeViewRenderer as Ml, NodeViewWrapper as Nl, useEditor as Tl, EditorContent as El } from "@tiptap/react";
import { PluginKey as kt, Plugin as Tt, Selection as wn, TextSelection as Xe, NodeSelection as it, AllSelection as Al } from "@tiptap/pm/state";
import { DecorationSet as Vn, Decoration as Zi } from "@tiptap/pm/view";
import Rl from "@tiptap/starter-kit";
import Il from "@tiptap/extension-placeholder";
import { TextStyle as Ol, FontFamily as zl, FontSize as Dl } from "@tiptap/extension-text-style";
import $l from "@tiptap/extension-color";
import Pl from "@tiptap/extension-link";
import Fl from "@tiptap/extension-underline";
import Ll from "@tiptap/suggestion";
import { Mention as Bl } from "@tiptap/extension-mention";
import { createRoot as Kl } from "react-dom/client";
import { j as ay, k as ly } from "./chunks/roles-BkDH3g0c.js";
import * as Wl from "@radix-ui/react-dropdown-menu";
const jl = 0.88;
function Xo(n) {
  const e = n.replace("#", ""), t = e.length === 3 ? e.split("").map((r) => r + r).join("") : e;
  return /^[0-9a-f]{6}$/i.test(t) ? [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)] : null;
}
function Vl(n, e, t) {
  const r = Xo(n), o = Xo(e);
  if (!r || !o) return e;
  const i = (s) => Math.round(r[s] * t + o[s] * (1 - t));
  return `#${[0, 1, 2].map((s) => i(s).toString(16).padStart(2, "0")).join("")}`;
}
function Ap(n) {
  const e = typeof (n == null ? void 0 : n.background) == "string" ? n.background.trim() : "", t = typeof (n == null ? void 0 : n.color) == "string" ? n.color.trim() : "", r = e || "#ffffff", o = t || "#000000";
  return {
    bgCell: r,
    bgCellMedium: Vl(r, o, jl),
    textDark: o
  };
}
function Zn(n) {
  return `${n.rowKey}\0${n.colKey}`;
}
function mo(n) {
  const e = /* @__PURE__ */ new Map(), t = [...n.rowKeys], r = n.columns.map((a) => ({ ...a })), o = n.locked, i = new Set(t), s = new Map(r.map((a) => [a.key, a]));
  return {
    revision: n.revision,
    rowKeys: t,
    columns: r,
    ...o !== void 0 ? { locked: o } : {},
    readValue(a, l) {
      const c = Zn({ rowKey: a, colKey: l });
      if (e.has(c)) return e.get(c);
      const u = i.has(a) && s.has(l) ? n.readValue(a, l) : void 0;
      return e.set(c, u), u;
    }
  };
}
function gn(n) {
  const e = /* @__PURE__ */ new Map();
  for (const t of n) {
    const r = Zn(t);
    e.has(r) && e.delete(r), e.set(r, t);
  }
  return [...e.values()];
}
function Qi(n, e) {
  const t = (c, u, d) => ({
    rowKey: c.rowKey,
    colKey: c.colKey,
    rawValue: u,
    provenance: d
  });
  if (n.kind === "edit")
    return [t(n, n.rawValue, "edit")];
  if (n.kind === "clear")
    return gn(n.cells.map((c) => t(c, "", "clear")));
  if (n.kind === "cut")
    return gn(n.cells.map((c) => t(c, "", "cut")));
  if (n.kind === "fill")
    return gn(n.cells.map((c) => t(c, n.rawValue, "fill")));
  if (n.kind === "relative")
    return gn(n.entries.map((c) => t(c, c.rawValue, "relative")));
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
  return gn(l);
}
function Hl(n) {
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
function es(n, e, t, r, o = (i) => e.readValue(i.rowKey, i.colKey)) {
  const i = new Set(e.rowKeys), s = new Map(e.columns.map((f) => [f.key, f])), a = { kind: r, revision: e.revision, drafts: [], batchError: null, diagnostics: [] }, l = gn(n);
  for (const f of l) {
    const h = Zn(f), p = o(f), g = s.get(f.colKey), v = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      key: h,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: p,
      status: "valid"
    };
    if (!i.has(f.rowKey) || !g) {
      const x = "Cell is no longer present.";
      a.drafts.push({
        target: { ...v, status: "invalid", code: "missing-target", message: x }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: "missing-target", message: x, rawValue: f.rawValue });
      continue;
    }
    if (e.locked) {
      a.drafts.push({
        target: { ...v, status: "protected", code: "version-locked", message: "This version is locked." }
      });
      continue;
    }
    if (g.editable === !1) {
      a.drafts.push({
        target: { ...v, status: "protected", code: "column-readonly", message: "This column is protected." }
      });
      continue;
    }
    if (t.canEdit) {
      let x;
      try {
        x = t.canEdit(f, e);
      } catch {
        x = !1;
      }
      if (!(typeof x == "boolean" ? x : x.allowed)) {
        const w = typeof x == "boolean" ? "protected" : x.code ?? "protected", N = typeof x == "boolean" ? "This cell is protected." : x.message ?? "This cell is protected.";
        a.drafts.push({ target: { ...v, status: "protected", code: w, message: N } });
        continue;
      }
    }
    const y = {
      rowKey: f.rowKey,
      colKey: f.colKey,
      rawValue: f.rawValue,
      provenance: f.provenance,
      baseline: p,
      snapshot: e
    }, b = t.parse ? t.parse(f.rawValue, y) : { ok: !0, value: f.rawValue };
    if (!b.ok) {
      const x = b.code ?? "invalid-value";
      a.drafts.push({
        target: { ...v, status: "invalid", code: x, message: b.error }
      }), a.diagnostics.push({ rowKey: f.rowKey, colKey: f.colKey, code: x, message: b.error, rawValue: f.rawValue });
      continue;
    }
    a.drafts.push({
      target: { ...v, status: "valid", value: b.value },
      parsedEntry: { ...y, value: b.value }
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
        const v = g.rowKey ?? null, y = g.colKey ?? null, b = v !== null && y !== null ? a.drafts.find((x) => x.parsedEntry && x.target.rowKey === v && x.target.colKey === y) : void 0;
        if (b && b.parsedEntry) {
          p = !0;
          const x = g.code ?? "rejected";
          b.target.status = "invalid", b.target.code = x, b.target.message = g.message, b.parsedEntry = void 0, a.diagnostics.push({
            rowKey: b.target.rowKey,
            colKey: b.target.colKey,
            code: x,
            message: g.message,
            rawValue: b.target.rawValue
          });
        } else
          a.batchError = f.message ?? g.message;
      }
      !p && !f.message && h.length === 0 ? a.batchError = "Edit operation rejected." : !p && f.message && (a.batchError = f.message);
    }
  }
  const u = Hl(a), d = a.drafts.flatMap((f) => f.parsedEntry ? [f.parsedEntry] : []);
  return t.preview && d.length > 0 && u.batchError === null && (u.preview = t.preview(u, d)), u;
}
function _l(n, e, t = {}) {
  const r = mo(e), o = Qi(n, r);
  return es(o, r, t, n.kind, (i) => r.readValue(i.rowKey, i.colKey));
}
function ts(n) {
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
function Rp(n, e, t) {
  var o;
  const r = _l(n, e, t);
  return r.ok ? (t.commit(ts(r)), { plan: r, committed: !0 }) : {
    plan: r,
    committed: !1,
    error: r.batchError ?? ((o = r.diagnostics[0]) == null ? void 0 : o.message) ?? (r.targets.length === 0 ? "Nothing to change." : void 0)
  };
}
function no(n, e) {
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
function Yl(n, e) {
  if (n.length !== e.length) return !1;
  for (let t = 0; t < n.length; t++) if (n[t] !== e[t]) return !1;
  return !0;
}
function Ip(n, e) {
  let t = mo(n);
  const r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = null, s = [], a = !1, l;
  const c = () => r.size === 0 ? no(t.revision, i ?? "edit") : es(
    [...r.values()],
    t,
    e,
    i ?? "edit",
    (v) => t.readValue(v.rowKey, v.colKey)
  ), u = (v) => {
    const y = [];
    for (const b of v.targets)
      b.status !== "protected" && y.push(b.key);
    return y;
  }, d = (v) => {
    var b;
    const y = u(v);
    return Yl(y, s) ? s : (s = y, (b = e.onDirtyChange) == null || b.call(e, [...y]), y);
  }, f = () => {
    for (const v of [...o]) v();
  }, h = (v) => {
    l = { ...l, ...v };
  }, p = (v = l.status, y = l.conflict) => {
    const b = c(), x = d(b);
    return h({ plan: b, status: v, conflict: y, revision: t.revision, dirtyKeys: [...x] }), f(), b;
  };
  l = {
    status: "editing",
    revision: t.revision,
    plan: no(t.revision, "edit"),
    dirtyKeys: [],
    conflict: null,
    error: null
  };
  const g = (v) => ({
    ok: !1,
    reason: v,
    plan: l.plan,
    ...l.plan.batchError ? { error: l.plan.batchError } : {}
  });
  return {
    getState: () => l,
    subscribe(v) {
      return o.add(v), () => {
        o.delete(v);
      };
    },
    stage(v) {
      if (l.status === "committed" || l.status === "cancelled")
        throw new Error("Edit session is finished.");
      const y = Qi(v, t);
      for (const b of y) {
        const x = Zn(b);
        r.has(x) && r.delete(x), r.set(x, b);
      }
      return i = i === null || i === v.kind ? v.kind : "mixed", p();
    },
    remove(v) {
      return l.status === "committed" || l.status === "cancelled" || !r.delete(Zn(v)) ? !1 : (p(), !0);
    },
    refresh(v) {
      return l.status === "committed" || l.status === "cancelled" ? l.plan : (t = mo(v), p("editing", null));
    },
    confirm(v) {
      var W, K;
      if (a)
        return { ok: !1, reason: "busy", plan: l.plan };
      if (l.status === "committed")
        return { ok: !1, reason: "duplicate", plan: l.plan };
      if (l.status === "cancelled")
        return { ok: !1, reason: "cancelled", plan: l.plan };
      const y = l.plan;
      if (y.invalidTargets.length > 0 || y.batchError !== null) return g("invalid");
      if (y.validTargets.length === 0) return g("empty");
      const b = y.validTargets.map((j) => ({ rowKey: j.rowKey, colKey: j.colKey })), x = (j, L, H = b, $) => ({
        kind: j,
        message: L,
        targets: H,
        expectedRevision: t.revision,
        ...$ !== void 0 ? { actualRevision: $ } : {}
      });
      let k, w = !1;
      try {
        k = v ?? ((W = e.getSnapshot) == null ? void 0 : W.call(e));
      } catch {
        w = !0;
      }
      if (!k) {
        const j = x(
          "unavailable",
          w ? "The current cell state could not be read. Refresh before saving." : "Fresh cell state is required before saving. Refresh and try again."
        ), L = l.status === "stale" && l.conflict ? l.conflict : j;
        return l = { ...l, status: "stale", conflict: L }, f(), { ok: !1, reason: "conflict", conflict: L, plan: y };
      }
      const N = new Set(k.rowKeys), O = new Map(k.columns.map((j) => [j.key, j]));
      if (k.locked) {
        const j = x("locked", "This version is locked.", b, k.revision);
        return l = { ...l, status: "stale", conflict: j }, f(), { ok: !1, reason: "conflict", conflict: j, plan: y };
      }
      const S = [], C = [], T = [];
      for (const j of y.validTargets) {
        const L = { rowKey: j.rowKey, colKey: j.colKey }, H = O.get(j.colKey);
        if (!N.has(j.rowKey) || !H) {
          S.push(L);
          continue;
        }
        if (H.editable === !1) {
          C.push(L);
          continue;
        }
        if (e.canEdit) {
          let G;
          try {
            G = e.canEdit(L, k);
          } catch {
            G = !1;
          }
          if (!(typeof G == "boolean" ? G : G.allowed)) {
            C.push(L);
            continue;
          }
        }
        const $ = k.readValue(j.rowKey, j.colKey);
        Object.is($, j.baseline) || T.push(L);
      }
      let I = null;
      if (S.length > 0 ? I = x("missing-target", "Some target cells were moved or removed. Review the refreshed draft.", S, k.revision) : C.length > 0 ? I = x("permission", "Some target cells are no longer editable.", C, k.revision) : T.length > 0 ? I = x("baseline", "The underlying values changed since this edit began.", T, k.revision) : k.revision !== t.revision && (I = x("revision", "The grid changed since this edit began. Review the refreshed draft.", b, k.revision)), I)
        return l = { ...l, status: "stale", conflict: I }, f(), { ok: !1, reason: "conflict", conflict: I, plan: y };
      const P = ts(y);
      a = !0;
      try {
        e.commit(P);
      } catch (j) {
        a = !1;
        const L = j instanceof Error ? j.message : String(j);
        return l = { ...l, error: L }, f(), { ok: !1, reason: "commit-failed", error: L, plan: y };
      }
      return a = !1, s = [], (K = e.onDirtyChange) == null || K.call(e, []), l = {
        ...l,
        status: "committed",
        conflict: null,
        error: null,
        dirtyKeys: []
      }, f(), { ok: !0, batch: P, plan: y };
    },
    cancel() {
      var y;
      if (l.status === "committed" || l.status === "cancelled") return;
      r.clear(), i = null;
      const v = s.length > 0;
      s = [], v && ((y = e.onDirtyChange) == null || y.call(e, [])), l = {
        status: "cancelled",
        revision: t.revision,
        plan: no(t.revision, "edit"),
        dirtyKeys: [],
        conflict: null,
        error: null
      }, f();
    }
  };
}
const Jl = [
  "draft",
  "detail",
  "structural",
  "action",
  "inert"
];
function ql(n) {
  return !!n && typeof n == "object" && typeof n.has == "function";
}
function gr(n, e) {
  const t = [];
  if (!ql(n)) {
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
function Ul(n, e, t) {
  if (!n || e <= 0 || t <= 0) return [];
  const r = [];
  if ("ranges" in n) {
    for (const i of n.ranges ?? []) r.push(i);
    r.push(...yr(gr(n.rows, e), "rows", e, t)), r.push(...yr(gr(n.columns, t), "columns", e, t));
  } else {
    const i = n, s = i.current;
    s != null && s.range && s.range.width > 0 && s.range.height > 0 && r.push(s.range);
    for (const a of (s == null ? void 0 : s.rangeStack) ?? [])
      a && a.width > 0 && a.height > 0 && r.push(a);
    r.push(...yr(gr(i.rows, e), "rows", e, t)), r.push(...yr(gr(i.columns, t), "columns", e, t));
  }
  const o = [];
  for (const i of r) {
    const s = Math.max(0, Math.trunc(i.x)), a = Math.max(0, Math.trunc(i.y)), l = Math.min(t, Math.trunc(i.x) + Math.trunc(i.width)) - s, c = Math.min(e, Math.trunc(i.y) + Math.trunc(i.height)) - a;
    l > 0 && c > 0 && o.push({ x: s, y: a, width: l, height: c });
  }
  return o;
}
function* ns(n, e) {
  const t = e.rowKeys.length, r = e.columns.length, o = Ul(n, t, r);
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
function Gl(n, e) {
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
function rs(n, e) {
  const { bounds: t, revision: r, readCell: o, reducers: i } = n, s = t.hiddenRows instanceof Set ? t.hiddenRows : new Set(t.hiddenRows ?? []), a = new Set(e.excludedRoles ?? Jl), l = i.map((v) => v.init()), c = new Array(i.length).fill(0), u = new Array(i.length).fill(0);
  let d = 0, f = 0, h = 0, p = 0, g = null;
  return {
    addCell(v) {
      d++;
      const y = t.columns[v.colIndex];
      if (s.has(v.rowIndex) || !t.includeHiddenColumns && (y == null ? void 0 : y.hidden) === !0 || v.mergedCovered)
        return f++, { ok: !0 };
      const x = {
        rowKey: t.rowKeys[v.rowIndex],
        colKey: y.key,
        rowIndex: v.rowIndex,
        colIndex: v.colIndex
      };
      let k;
      try {
        k = o(x);
      } catch (N) {
        return g = N instanceof Error ? N.message : String(N), { ok: !1, error: g };
      }
      const w = Gl(k, x);
      if (!w || w.role !== void 0 && a.has(w.role))
        return f++, { ok: !0 };
      h++, w.error !== void 0 && p++;
      for (let N = 0; N < i.length; N++) {
        const O = i[N];
        let S = !1;
        try {
          S = O.accepts(w);
        } catch {
          S = !1;
        }
        if (!S) {
          u[N]++;
          continue;
        }
        c[N]++;
        try {
          l[N] = O.add(l[N], w);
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
      const v = i.map((y, b) => {
        const x = y.id;
        try {
          const k = y.finish(l[b]), w = c[b], N = k.status ?? (k.value === null ? w === 0 ? "empty" : "error" : "ok");
          return {
            id: x,
            value: k.value,
            ...k.unit !== void 0 ? { unit: k.unit } : {},
            contributing: w,
            skipped: u[b],
            status: N,
            ...k.error !== void 0 ? { error: k.error } : {}
          };
        } catch (k) {
          return {
            id: x,
            value: null,
            contributing: c[b],
            skipped: u[b],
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
        stats: v
      };
    }
  };
}
function Xl(n, e = {}) {
  var a, l;
  const { selection: t, bounds: r } = n, o = Math.max(1, Math.trunc(e.checkEvery ?? 512)), i = rs(n, e);
  let s = 0;
  for (const c of ns(t, r)) {
    if (s++, s % o === 0 && ((a = e.shouldCancel) != null && a.call(e))) return i.cancelled();
    if (!i.addCell(c).ok) return i.result();
    if (s % o === 0 && ((l = e.shouldCancel) != null && l.call(e))) return i.cancelled();
  }
  return i.result();
}
function sr(n, e) {
  return n.error !== void 0 || n.blank === !0 || typeof n.value != "number" || !Number.isFinite(n.value) || e.kind !== void 0 && n.kind !== e.kind || e.unit !== void 0 && n.unit !== e.unit ? !1 : e.accepts ? e.accepts(n) : !0;
}
function is() {
  return { sum: 0, count: 0, unitKey: null, mixed: !1 };
}
function ss(n, e) {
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
function Zl(n = {}) {
  const e = n.accepts ?? ((t) => t.error === void 0 && t.blank !== !0 && t.value !== null && t.value !== void 0);
  return {
    id: n.id ?? "count",
    accepts: e,
    init: () => 0,
    add: (t) => t + 1,
    finish: (t) => ({ value: t, status: t === 0 ? "empty" : "ok" })
  };
}
function Ql(n = {}) {
  return {
    id: n.id ?? "sum",
    accepts: (e) => sr(e, n),
    init: is,
    add: ss,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : { value: e.sum, ...e.unit !== void 0 ? { unit: e.unit } : {} }
  };
}
function ec(n = {}) {
  return {
    id: n.id ?? "mean",
    accepts: (e) => sr(e, n),
    init: is,
    add: ss,
    finish: (e) => e.mixed ? { value: null, status: "mixed" } : e.count === 0 ? { value: null, status: "empty" } : {
      value: e.sum / e.count,
      ...e.unit !== void 0 ? { unit: e.unit } : {}
    }
  };
}
function as(n, e) {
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
function tc(n = {}) {
  return as("min", n);
}
function nc(n = {}) {
  return as("max", n);
}
function rc(n = {}) {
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
function Op(n = {}) {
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
function Zo(n) {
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
function zp(n = {}) {
  const e = Math.max(1, Math.trunc(n.maxDistinct ?? 5e4)), t = n.accepts ?? ((o) => o.error === void 0 && o.blank !== !0 && o.value !== null && o.value !== void 0), r = n.keyOf ?? ((o) => Zo(o.value));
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
      const a = typeof s == "string" ? s : Zo(s);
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
function Dp(n = {}) {
  const e = [], t = (r, o) => r ?? o;
  return t(n.count, !0) && e.push(Zl()), t(n.sum, !0) && e.push(Ql()), t(n.mean, !0) && e.push(ec()), t(n.min, !0) && e.push(tc()), t(n.max, !0) && e.push(nc()), t(n.range, !0) && e.push(rc()), e;
}
function oc(n, e = {}) {
  const t = Math.max(1, Math.trunc(e.chunkSize ?? 2e3)), r = e.schedule ?? ((l) => setTimeout(l, 0));
  let o = !1;
  const i = () => {
    var l;
    return o || (((l = e.isCancelled) == null ? void 0 : l.call(e)) ?? !1);
  }, s = rs(n, e);
  return {
    promise: new Promise((l) => {
      if (i()) {
        l(s.cancelled());
        return;
      }
      const c = ns(n.selection, n.bounds), u = () => {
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
            const y = s.result();
            if (i()) {
              l(s.cancelled());
              return;
            }
            (h = e.onDone) == null || h.call(e, y), l(y);
            return;
          }
          if (f++, !s.addCell(g.value).ok) {
            const y = s.result();
            i() || (p = e.onDone) == null || p.call(e, y), l(y);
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
function Qo(n) {
  return n.status === "cancelled" ? { status: "idle", result: null } : {
    status: n.status === "error" ? "error" : n.status === "empty" ? "empty" : "ready",
    result: n,
    ...n.error !== void 0 ? { error: n.error } : {}
  };
}
function $p(n, e = {}) {
  const t = e.enabled ?? !0, r = e.chunked ?? !0, o = e.chunkSize, [i, s] = ee({ status: "idle", result: null });
  return oe(() => {
    if (!t || !n) {
      s({ status: "idle", result: null });
      return;
    }
    let a = !0;
    if (s({ status: "pending", result: null }), !r) {
      const c = Xl(n);
      return s(Qo(c)), () => {
        a = !1;
      };
    }
    const l = oc(n, {
      ...o !== void 0 ? { chunkSize: o } : {},
      isCancelled: () => !a,
      onDone: (c) => {
        a && s(Qo(c));
      }
    });
    return () => {
      a = !1, l.cancel();
    };
  }, [n, t, r, o]), i;
}
function ic(n) {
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
function Pp({
  state: n,
  format: e = ic,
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
  const { icon: d, box: f } = Ro(), [h, p] = ee(null), g = D(null);
  if (oe(() => () => {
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
        children: /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-text-faint)]", children: o })
      }
    );
  if (n.status === "error" || !n.result) {
    const w = n.error ?? ((k = n.result) == null ? void 0 : k.error) ?? i;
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
  const y = n.result, b = n.status === "empty" ? [] : y.stats.filter((w) => w.status !== "empty" && w.contributing > 0).map((w) => {
    const N = e(w, y);
    return { stat: w, view: typeof N == "string" ? { text: N } : N };
  }).filter((w) => w.view.text.trim().length > 0);
  if (b.length === 0)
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
  const x = (w, N) => {
    var S;
    const O = N.copyText ?? N.text;
    try {
      a ? a(O, w) : (S = navigator.clipboard) == null || S.writeText(O).catch(() => {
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
      children: b.map(({ stat: w, view: N }) => {
        const O = !l && N.copyable !== !1 && (N.copyText ?? N.text).length > 0, S = h === w.id;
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
                  "aria-label": N.ariaLabel,
                  className: w.status === "error" ? "tabular-nums text-red-600 dark:text-red-400" : w.status === "mixed" ? "tabular-nums text-amber-700 dark:text-amber-400" : "tabular-nums text-[color:var(--ui-text)]",
                  children: N.text
                }
              ),
              O && /* @__PURE__ */ m(
                "button",
                {
                  type: "button",
                  "aria-label": S ? "Copied" : s ? s(w) : `Copy ${w.id}`,
                  title: S ? "Copied" : "Copy value",
                  "data-copy-stat": w.id,
                  onMouseDown: (C) => C.preventDefault(),
                  onClick: () => x(w, N),
                  className: "inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/10",
                  style: { width: f, height: f },
                  children: S ? /* @__PURE__ */ m(Ur, { size: d, strokeWidth: 2, "aria-hidden": !0 }) : /* @__PURE__ */ m(qi, { size: d, strokeWidth: 2, "aria-hidden": !0 })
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
function sc(n) {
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
function Fp(n) {
  const e = n.origin ?? (n.relative ? "relative" : n.overridden ? "explicit" : n.inherited ? "inherited" : "computed"), t = e === "explicit" || e === "relative", r = n.canReset ?? (n.overridden !== void 0 || n.relative !== void 0 ? n.overridden === !0 || n.relative === !0 : t);
  return sc({
    value: n.value,
    origin: e,
    ...n.rawOverride !== void 0 ? { rawOverride: n.rawOverride } : {},
    ...n.explanation !== void 0 ? { explanation: n.explanation } : {},
    canReset: r,
    ...n.resetLabel !== void 0 ? { resetLabel: n.resetLabel } : {},
    ...n.sourceKey !== void 0 ? { sourceKey: n.sourceKey } : {}
  });
}
const ls = {
  computed: "Computed",
  inherited: "Inherited",
  default: "Default",
  explicit: "Explicit value",
  relative: "Relative override"
};
function Lp(n) {
  return ls[n];
}
function ac(n) {
  var a, l;
  const e = n.origin === "computed" || n.origin === "inherited" || n.origin === "default", t = n.origin === "relative", r = ls[n.origin], o = (a = n.explanation) == null ? void 0 : a.trim(), i = (l = n.rawOverride) == null ? void 0 : l.trim();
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
function lc(n) {
  return n.canReset === !0;
}
function cc(n) {
  var e;
  return ((e = n.resetLabel) == null ? void 0 : e.trim()) || "Reset to calculated";
}
const uc = 100;
let vn = null;
function dc(n) {
  vn && vn !== n && vn(), vn = n;
}
function ei(n) {
  vn === n && (vn = null);
}
function fc(n, e) {
  if (!e || !je.isValidElement(n)) return {};
  const t = n.props;
  if (t["aria-label"] || t.title) return {};
  const r = t.children;
  if (typeof r == "string" ? r.trim().length > 0 : Array.isArray(r) ? r.some((s) => typeof s == "string" && s.trim().length > 0) : !1) return {};
  const i = e.split(`
`)[0].replace(/^•\s*/, "").trim().slice(0, 80);
  return i ? { "aria-label": i } : {};
}
const Yt = ({ content: n, children: e }) => {
  const t = bt(), r = wt(), o = q(10, 12, r), i = q(6, 6, r), s = q(10, 12, r), a = { padding: `${i}px ${o}px`, fontSize: s }, l = Yr(), c = Io(), u = Gn(), [d, f] = ee(!1), [h, p] = ee({ x: 0, y: 0 }), [g, v] = ee(!1), y = D(null), b = D(null), x = D(null), k = D(!1), w = D(!1);
  oe(() => {
    v(!0);
  }, []);
  const N = () => {
    if (!y.current) return;
    const L = y.current.getBoundingClientRect();
    p({ x: L.left + L.width / 2, y: L.top });
  }, O = () => {
    x.current && (clearTimeout(x.current), x.current = null);
  }, S = D(null);
  S.current || (S.current = () => {
    O(), k.current = !1, w.current = !1, f(!1), ei(S.current);
  });
  const C = S.current, T = () => {
    O(), N(), f(!0), dc(C);
  }, I = () => {
    O(), x.current = setTimeout(() => {
      x.current = null, !k.current && !w.current && C();
    }, uc);
  };
  oe(() => () => {
    x.current && clearTimeout(x.current), ei(C);
  }, [C]), oe(() => (d && c && (N(), c.addEventListener("scroll", N, !0)), () => c == null ? void 0 : c.removeEventListener("scroll", N, !0)), [d]), oe(() => {
    var $;
    if (!d) return;
    const L = (($ = y.current) == null ? void 0 : $.ownerDocument) ?? document, H = (G) => {
      var ae, re;
      const Me = G.target;
      Me && ((ae = y.current) != null && ae.contains(Me) || (re = b.current) != null && re.contains(Me) || C());
    };
    return L.addEventListener("pointerdown", H, !0), () => L.removeEventListener("pointerdown", H, !0);
  }, [d, C]);
  const P = fc(e, n), W = je.isValidElement(e) ? e.props : null, K = n && Object.keys(P).length === 0 && !(W != null && W["aria-describedby"]) ? { "aria-describedby": u } : {}, j = je.isValidElement(e) ? je.cloneElement(e, { ...P, ...K }) : e;
  return /* @__PURE__ */ z(
    "div",
    {
      ref: y,
      className: "inline-flex",
      onMouseEnter: () => {
        k.current = !0, T();
      },
      onMouseLeave: () => {
        k.current = !1, w.current = !1, I();
      },
      onFocusCapture: (L) => {
        L.target !== L.currentTarget && (w.current = !0, T());
      },
      onBlurCapture: (L) => {
        L.relatedTarget && L.currentTarget.contains(L.relatedTarget) || (w.current = !1, I());
      },
      onKeyDown: (L) => {
        L.key !== "Escape" || L.defaultPrevented || C();
      },
      children: [
        j,
        g && Gr(
          /* @__PURE__ */ z(
            "div",
            {
              ref: b,
              id: u,
              role: "tooltip",
              hidden: !d,
              "data-mode": t == null ? void 0 : t.mode,
              "data-accent": t == null ? void 0 : t.accent,
              className: "ui-tooltip fixed rounded shadow-xl whitespace-nowrap leading-relaxed max-w-xs border border-[color:var(--ui-tooltip-border)] bg-[var(--ui-tooltip-bg)] text-[color:var(--ui-tooltip-text)] pointer-events-none",
              style: { ...a, left: h.x, top: h.y - 4, transform: "translate(-50%, -100%)", zIndex: 99999 },
              children: [
                n.split(`
• `).map((L, H) => /* @__PURE__ */ m("div", { className: H > 0 ? "mt-0.5 pt-0.5 border-t border-[color:var(--ui-tooltip-sep)]" : "", children: L }, H)),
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
function hc(n) {
  return n == null ? "" : String(n);
}
function Bp({
  ghost: n,
  format: e = hc,
  onReset: t,
  resetLabel: r,
  expressionIndicator: o = "±",
  ariaLabel: i,
  testId: s,
  className: a = ""
}) {
  const { icon: l, box: c } = Ro(), u = ac(n), d = e(n.value), f = u.tone === "muted" ? "text-[color:var(--ui-text-muted)]" : "text-[color:var(--ui-text)]", h = !!t && lc(n), p = r || cc(n), g = /* @__PURE__ */ z(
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
  return /* @__PURE__ */ z(
    "span",
    {
      "data-ghost-root": !0,
      "data-ghost-origin": n.origin,
      "data-ghost-muted": u.tone === "muted" ? "true" : void 0,
      ...s ? { "data-testid": s } : {},
      className: `inline-flex items-center gap-1 ${a}`,
      children: [
        u.sourceText ? /* @__PURE__ */ m(Yt, { content: u.sourceText, children: g }) : g,
        h && /* @__PURE__ */ m(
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
const yt = 1900, vt = 2100;
function en(n, e) {
  return new Date(n, e + 1, 0).getDate();
}
function Nt(n, e, t) {
  return `${n}-${String(e + 1).padStart(2, "0")}-${String(t).padStart(2, "0")}`;
}
function Gt(n) {
  const e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
  if (!e) return null;
  const t = Number(e[1]), r = Number(e[2]) - 1, o = Number(e[3]);
  return r < 0 || r > 11 || o < 1 || o > en(t, r) ? null : { year: t, month: r, day: o };
}
function cs(n, e, t) {
  const r = n * 12 + e + t;
  let o = Math.floor(r / 12), i = (r % 12 + 12) % 12;
  return o < yt && (o = yt, i = 0), o > vt && (o = vt, i = 11), { year: o, month: i };
}
function _t(n, e) {
  const t = new Date(n.year, n.month, n.day + e), r = { year: t.getFullYear(), month: t.getMonth(), day: t.getDate() };
  return r.year < yt || r.year > vt ? null : r;
}
function go(n, e) {
  const t = cs(n.year, n.month, e);
  if (t.year < yt || t.year > vt) return null;
  const r = Math.min(n.day, en(t.year, t.month));
  return { year: t.year, month: t.month, day: r };
}
function pc(n) {
  return n === "ArrowLeft" || n === "ArrowRight" || n === "ArrowUp" || n === "ArrowDown" || n === "Home" || n === "End" || n === "PageUp" || n === "PageDown";
}
function mc(n, e, t = {}) {
  const r = Gt(n);
  if (!r) return n;
  let o = r;
  switch (e) {
    case "ArrowLeft":
      o = _t(r, -1);
      break;
    case "ArrowRight":
      o = _t(r, 1);
      break;
    case "ArrowUp":
      o = _t(r, -7);
      break;
    case "ArrowDown":
      o = _t(r, 7);
      break;
    case "Home":
      o = _t(r, -new Date(r.year, r.month, r.day).getDay());
      break;
    case "End":
      o = _t(r, 6 - new Date(r.year, r.month, r.day).getDay());
      break;
    case "PageUp":
      o = go(r, t.shiftKey ? -12 : -1);
      break;
    case "PageDown":
      o = go(r, t.shiftKey ? 12 : 1);
      break;
  }
  return o ? Nt(o.year, o.month, o.day) : n;
}
const gc = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
};
function us(n, e, t, r) {
  return new Date(n, e, t).toLocaleDateString(r, gc);
}
function yc(n, e) {
  const t = Gt(n);
  return t ? us(t.year, t.month, t.day, e) : n;
}
function Wn(n, e, t) {
  return new Date(n, e, 1).toLocaleDateString(t, { month: "long", year: "numeric" });
}
function vc(n) {
  try {
    return new Intl.RelativeTimeFormat(n, { numeric: "auto" }).format(0, "day");
  } catch {
    return "today";
  }
}
function xc(n, e, t, r = {}) {
  const o = us(n, e, t, r.locale);
  return r.today ? `${o}, ${vc(r.locale)}` : o;
}
const zo = {
  date: ["+", "-"],
  clock: ["+", "-"],
  duration: ["+", "-", "*", "/"]
};
function be(n, e) {
  return { status: "invalid", code: n, message: e };
}
function ti(n, e, t) {
  return n < yt || n > vt ? be("out-of-range", `Date must be between ${yt} and ${vt}.`) : e < 0 || e > 11 || t < 1 || t > en(n, e) ? be("invalid", "Enter a valid date.") : { status: "valid", value: Nt(n, e, t) };
}
function bc(n, e = {}) {
  const t = String(n ?? "").trim();
  if (!t) return { status: "empty" };
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (r) {
    const u = Number(r[1]), d = Number(r[2]) - 1, f = Number(r[3]);
    return d < 0 || d > 11 || f < 1 || f > en(u, d) ? be("invalid", "Enter a valid date.") : ti(u, d, f);
  }
  const o = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t);
  if (!o) return be("invalid", "Enter a date as YYYY-MM-DD.");
  if (!e.order)
    return be("ambiguous-date", "Enter dates as YYYY-MM-DD or configure a local date order.");
  const i = Number(o[1]), s = Number(o[2]), a = Number(o[3]), l = e.order === "dmy" ? i : s, c = e.order === "dmy" ? s - 1 : i - 1;
  return c < 0 || c > 11 || l < 1 || l > en(a, c) ? be("invalid", "Enter a valid date.") : ti(a, c, l);
}
function Kp(n, e = "iso") {
  const t = Gt(n);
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
function wc(n) {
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
function ds(n, e) {
  const t = Gt(n);
  if (!t) return be("invalid", "Enter a valid ISO date.");
  if (t.year < yt || t.year > vt)
    return be("out-of-range", `Date must be between ${yt} and ${vt}.`);
  let r = t;
  if (e.months !== 0) {
    const o = go(r, e.months);
    if (!o) return be("out-of-range", `Date must be between ${yt} and ${vt}.`);
    r = o;
  }
  if (e.days !== 0) {
    const o = _t(r, e.days);
    if (!o) return be("out-of-range", `Date must be between ${yt} and ${vt}.`);
    r = o;
  }
  return { status: "valid", value: Nt(r.year, r.month, r.day) };
}
const kc = /^([01]\d|2[0-3]):([0-5]\d)$/;
function Sc(n) {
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
function fs(n) {
  const e = kc.exec(String(n ?? "").trim());
  return e ? Number(e[1]) * 60 + Number(e[2]) : null;
}
function Cc(n, e = "24h") {
  const t = fs(n);
  if (t === null) return String(n ?? "");
  const r = Math.floor(t / 60), o = t % 60;
  return e === "12h" ? `${r % 12 || 12}:${String(o).padStart(2, "0")} ${r < 12 ? "AM" : "PM"}` : `${String(r).padStart(2, "0")}:${String(o).padStart(2, "0")}`;
}
function Mc(n, e) {
  const t = fs(n);
  if (t === null || !Number.isFinite(e)) return null;
  const r = t + e, o = Math.floor(r / 1440), i = (r % 1440 + 1440) % 1440, s = Math.floor(i / 60), a = i % 60;
  return {
    time: `${String(s).padStart(2, "0")}:${String(a).padStart(2, "0")}`,
    dayCarry: o,
    totalMinutes: r
  };
}
function Do(n, e = {}) {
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
function Nc(n, e = {}) {
  if (!Number.isFinite(n)) return "";
  const t = n < 0, r = Math.round(Math.abs(n)), o = Math.floor(r / 60), i = r % 60, s = t ? "-" : "", a = e.style ?? "h-m";
  return a === "elapsed" ? `${s}${o}:${String(i).padStart(2, "0")}` : a === "compact" ? o > 0 && i > 0 ? `${s}${o}h${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m` : o > 0 && i > 0 ? `${s}${o}h ${i}m` : o > 0 ? `${s}${o}h` : `${s}${i}m`;
}
function Tc(n) {
  return n === "×" ? "*" : n === "÷" ? "/" : n === "+" || n === "-" || n === "*" || n === "/" ? n : null;
}
function Ec(n) {
  const e = String(n ?? "").trimStart();
  if (!e) return { status: "empty" };
  const t = Tc(e[0]);
  if (!t)
    return {
      status: "invalid",
      code: "unsupported-operator",
      message: "Start a typed adjustment with +, -, × or ÷."
    };
  const r = e.slice(1).trim();
  return r ? { status: "ready", operator: t, operand: r } : { status: "incomplete", operator: t };
}
function Ac(n) {
  return n === "*" ? "×" : n === "/" ? "÷" : n;
}
function Rc(n) {
  const e = String(n ?? "").trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(e))
    return { ok: !1, code: "invalid-scalar", message: "Enter a number to multiply or divide by." };
  const t = Number(e);
  return Number.isFinite(t) ? { ok: !0, value: t } : { ok: !1, code: "invalid-scalar", message: "Enter a finite number." };
}
function Ic(n, e, t, r) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Dates accept only + or - calendar offsets." };
  const o = wc(t);
  if (o.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset like 1d, 2w or 1mo." };
  if (o.status === "invalid")
    return o.code === "date-time-unit" ? { ok: !1, code: "date-time-unit", message: o.message } : { ok: !1, code: "unsupported-operand", message: o.message };
  const i = o.value, s = e === "-" ? { months: -i.months, days: -i.days } : i, l = (r ?? ds)(n, s);
  return l.status === "valid" ? { ok: !0, value: l.value } : l.status === "invalid" ? { ok: !1, code: l.code, message: l.message } : { ok: !1, code: "unsupported-operand", message: "Enter a calendar offset." };
}
function Oc(n, e, t) {
  if (e === "*" || e === "/")
    return { ok: !1, code: "unsupported-operator", message: "Clocks cannot be multiplied or divided." };
  if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
    return { ok: !1, code: "unsupported-operand", message: "Clocks accept elapsed durations like 30m or 2h 5m." };
  const r = Do(t);
  if (r.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
  if (r.status === "invalid") return { ok: !1, code: r.code, message: r.message };
  const o = e === "-" ? -r.value : r.value, i = Mc(n, o);
  return i ? { ok: !0, value: i.time, dayCarry: i.dayCarry } : { ok: !1, code: "invalid-clock", message: "Base clock is not a valid time." };
}
function zc(n, e, t, r) {
  if (e === "+" || e === "-") {
    if (/\d\s*(?:mo|[dwy])/.test(t.trim().toLowerCase()))
      return { ok: !1, code: "unsupported-operand", message: "Durations accept elapsed durations (h/m), not calendar offsets." };
    const l = Do(t);
    if (l.status === "empty") return { ok: !1, code: "unsupported-operand", message: "Enter an elapsed duration like 30m or 2h 5m." };
    if (l.status === "invalid") return { ok: !1, code: l.code, message: l.message };
    const c = e === "+" ? n + l.value : n - l.value;
    return c < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: c === 0 ? 0 : c };
  }
  const o = Rc(t);
  if (!o.ok) return o;
  if (e === "/" && o.value === 0)
    return { ok: !1, code: "zero-divisor", message: "Cannot divide by zero." };
  const i = e === "*" ? n * o.value : n / o.value;
  if (!Number.isFinite(i)) return { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
  const a = (r.round ?? Math.round)(i);
  return Number.isFinite(a) ? a < 0 ? { ok: !1, code: "negative-duration", message: "Duration cannot be negative." } : { ok: !0, value: a === 0 ? 0 : a } : { ok: !1, code: "invalid-scalar", message: "Result is not a finite duration." };
}
function Dc(n, e, t) {
  const r = Ec(t);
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
  const a = n.format(e), l = n.format(s.value), c = Ac(o);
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
function Wp(n = {}) {
  const e = n.shift ?? ds;
  return {
    kind: "date",
    supportedOperators: zo.date,
    parse: n.parse ?? ((t) => bc(t, { ...n.order ? { order: n.order } : {} })),
    format: n.format ?? ((t) => t),
    adjust: n.adjust ?? ((t, r, o) => Ic(t, r, o, e)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function jp(n = {}) {
  const e = n.style ?? "24h";
  return {
    kind: "clock",
    supportedOperators: zo.clock,
    parse: n.parse ?? Sc,
    format: n.format ?? ((t) => Cc(t, e)),
    adjust: n.adjust ?? Oc,
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Vp(n = {}) {
  const e = n.style ?? "h-m", t = { ...n.round ? { round: n.round } : {} };
  return {
    kind: "duration",
    supportedOperators: zo.duration,
    parse: n.parse ?? Do,
    format: n.format ?? ((r) => Nc(r, { style: e })),
    adjust: n.adjust ?? ((r, o, i) => zc(r, o, i, t)),
    ...n.anchor ? { anchor: n.anchor } : {}
  };
}
function Hp(n, e, t, r = {}) {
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
function _p(n, e) {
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
function hs(n, e) {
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
    const p = Dc(h.adapter, h.value, t);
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
function Yp(n, e, t) {
  const r = e.map((o) => ({
    key: o.key,
    value: o.value,
    adapter: n
  }));
  return hs(r, t);
}
function Jp(n, e) {
  return hs(n, e);
}
function Jt(n) {
  return String(n ?? "").trim().replace(/^=/, "").trim();
}
function qp(n) {
  const e = String(n ?? "");
  return {
    triggered: e.trim().startsWith("="),
    expression: Jt(e),
    raw: e
  };
}
function kn(n, e) {
  return Number.isFinite(n) ? Math.max(0, Math.min(Math.trunc(n), e)) : e;
}
function ps(n, e) {
  const t = String(n ?? ""), r = kn(e, t.length), o = t.slice(0, r), i = /[A-Za-z_][A-Za-z0-9_]*$/.exec(o), s = i ? i[0] : "";
  return { start: o.length - s.length, end: r, text: s };
}
function $c(n, e, t, r) {
  const o = String(n ?? ""), i = kn(e, o.length);
  let s, a;
  return r ? (s = kn(r.start, o.length), a = Math.max(s, kn(r.end, o.length))) : (s = ps(o, i).start, a = i), { next: o.slice(0, s) + t + o.slice(a), caret: s + t.length };
}
function Pc(n, e, t = {}) {
  const r = String(n ?? "");
  if (!r) return [];
  const o = t.valid !== !1, i = [];
  if (o && e) {
    const l = r.length, c = e.map((d) => ({
      decoration: d,
      start: kn(d.start, l),
      end: kn(d.end, l)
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
function Sn(n) {
  return n.category ?? n.kind;
}
function ms(n, e) {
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
function Fc(n, e = {}) {
  if (n.disabled) return "none";
  const t = n.action ?? "insert";
  return t === "none" ? "none" : e.showInsert !== !1 ? t === "copy" ? "none" : t === "reference-line" ? e.canReferenceLine ? "reference-line" : "none" : "insert" : "copy";
}
function yo(n, e = {}) {
  const t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = Sn(o), s = t.get(i);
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
function Up(n, e = {}) {
  return (t) => {
    if (e.enabled && !e.enabled(t)) return null;
    const r = (e.query ? e.query(t) : t.fragment.text).trim();
    if (!r && !e.openOnEmpty) return null;
    const o = r ? ms(n, r) : [...n];
    if (o.length === 0) return null;
    const i = yo(o, {
      ...e.groupOrder ? { order: e.groupOrder } : {},
      ...e.groupLabels ? { labels: e.groupLabels } : {}
    }), l = new Set(n.map(Sn)).size > 1 && i.length > 0, c = i.map((d) => ({ key: d.key, label: d.label }));
    return {
      items: o.map((d) => ({
        id: d.key,
        label: d.label,
        ...d.detail ? { detail: d.detail } : {},
        ...l ? { group: Sn(d) } : {},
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
function Lc(n) {
  return {
    id: n.id,
    label: n.label,
    ...n.detail ? { detail: n.detail } : {},
    ...n.group ? { group: n.group } : {},
    ...n.disabled ? { disabled: !0 } : {},
    ...n.keywords ? { keywords: n.keywords } : {}
  };
}
function $r(n) {
  const e = n.selectionStart ?? n.value.length, t = n.selectionEnd ?? e;
  return { start: e, end: t };
}
function $o(n) {
  return n === "forward" || n === "backward" ? n : "none";
}
function Hn(n, e) {
  const t = Math.max(0, Math.min(Math.trunc(n.start) || 0, e)), r = Math.max(t, Math.min(Math.trunc(n.end) || 0, e));
  return { start: t, end: r };
}
function Bc({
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
  const [c, u] = ee(n), [d, f] = ee(n.length), h = D(null), p = D(c);
  p.current = c;
  const g = D(d);
  g.current = d;
  const v = D({ start: n.length, end: n.length }), y = D("none"), b = D(n.length), x = D(null), k = ie((T, I) => {
    v.current = T, g.current = T.start, f(T.start), i == null || i({ start: T.start, end: T.end, draft: I });
  }, [i]), w = () => {
    const T = h.current;
    if (!T) return;
    const I = $r(T);
    y.current = $o(T.selectionDirection), v.current = I, g.current = I.start, f(I.start), i == null || i({ ...I, draft: p.current });
  }, N = ie((T, I, P = "none") => {
    const W = p.current.length, K = Hn({ start: T, end: I ?? T }, W);
    b.current = K.end;
    const j = () => {
      const L = h.current;
      if (!L) return;
      const H = Hn(K, L.value.length);
      L.focus(), P === "none" ? L.setSelectionRange(H.start, H.end) : L.setSelectionRange(H.start, H.end, P), y.current = P, k(H, p.current);
    };
    j(), requestAnimationFrame(j);
  }, [k]), O = ie((T, I, P = "none") => {
    if (t) return p.current;
    const W = h.current, K = W ? $r(W) : { start: g.current, end: g.current }, L = Hn(I ?? K, T.length);
    return p.current = T, v.current = L, y.current = P, g.current = L.start, b.current = L.end, u(T), f(L.start), a(), x.current = null, o == null || o(T), i == null || i({ start: L.start, end: L.end, draft: T }), requestAnimationFrame(() => {
      const H = h.current;
      if (!H) return;
      H.focus();
      const $ = Hn(L, H.value.length);
      P === "none" ? H.setSelectionRange($.start, $.end) : H.setSelectionRange($.start, $.end, P), k($, p.current);
    }), T;
  }, [a, k, o, i, t]), S = ie(() => {
    const T = l ? String(e ?? "").trim() : Jt(e);
    p.current = T, g.current = T.length, v.current = { start: T.length, end: T.length }, y.current = "none", u(T), f(T.length), a(), x.current = null, o == null || o(T), i == null || i({ start: T.length, end: T.length, draft: T }), requestAnimationFrame(() => {
      const I = h.current;
      !I || I.ownerDocument.activeElement !== I || I.setSelectionRange(T.length, T.length);
    });
  }, [a, o, i, l, e]), C = ie((T = "stay") => {
    if (s.current) return;
    const I = l ? p.current.trim() : Jt(p.current), P = I !== e;
    x.current = p.current, P && (p.current = I, u(I), o == null || o(I)), r(I, { changed: P, movement: T });
  }, [s, r, o, l, e]);
  return {
    draft: c,
    setDraft: u,
    caret: d,
    setCaret: f,
    draftRef: p,
    caretRef: g,
    selectionRef: v,
    selectionDirRef: y,
    savedBrowserCaretRef: b,
    lastCommittedDraftRef: x,
    inputRef: h,
    emitSelection: k,
    syncCaret: w,
    focusAt: N,
    applyDraft: O,
    resetDraft: S,
    commitDraft: C
  };
}
function gs({ preview: n, errorId: e, errorIsResult: t, placement: r }) {
  const o = n.error;
  return /* @__PURE__ */ z(
    "div",
    {
      "data-formula-preview": !0,
      "data-formula-error": o ? "true" : "false",
      className: r === "below" ? "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-0.5 text-xs leading-snug" : "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 px-2 py-1 text-xs leading-snug",
      children: [
        n.equation && /* @__PURE__ */ z("span", { className: "tabular-nums text-[color:var(--ui-text-muted)]", "data-formula-equation": !0, children: [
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
            className: o ? "font-semibold text-[color:var(--ui-danger-text)]" : "font-semibold text-[color:var(--ui-text-strong)]",
            children: n.result
          }
        ),
        o && !t && /* @__PURE__ */ m("span", { id: e, role: "alert", className: "text-[color:var(--ui-danger-text)]", children: o }),
        n.detail && /* @__PURE__ */ m("span", { "data-formula-detail": !0, className: "break-words text-[color:var(--ui-text-muted)]", children: n.detail })
      ]
    }
  );
}
function Kc({ open: n, anchorRef: e, preview: t, errorId: r, errorIsResult: o }) {
  const [i, s] = ee(null), a = D(null), l = ji(), u = Yr() ?? (l == null ? void 0 : l.body) ?? null, d = bt();
  oe(() => {
    n || s(null);
  }, [n]), Oa({
    anchorRef: e,
    panelRef: a,
    open: n,
    maxHeight: 220,
    gap: 10,
    onPosition: s
  });
  const f = za({
    visible: n,
    anchor: () => {
      var h;
      return ((h = e.current) == null ? void 0 : h.getBoundingClientRect()) ?? null;
    },
    ref: a,
    cloneOnUnmount: !1
  });
  return !n || !t || !u ? null : Gr(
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
        children: /* @__PURE__ */ m(gs, { preview: t, errorId: r, errorIsResult: o, placement: "popover" })
      }
    ),
    u
  );
}
function Wc({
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
function jc({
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
  return /* @__PURE__ */ z("div", { ref: n, className: "relative inline-flex w-full items-center gap-1", children: [
    t,
    /* @__PURE__ */ z("div", { ref: e, className: `relative min-w-0 ${t ? "flex-1" : "w-full"}`, children: [
      l && /* @__PURE__ */ m(
        Wc,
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
          onMouseDown: (v) => {
            h || (v.preventDefault(), v.stopPropagation());
          },
          onClick: (v) => {
            h || (v.preventDefault(), v.stopPropagation(), p());
          },
          className: "absolute right-1.5 z-10 inline-flex items-center justify-center rounded text-[color:var(--ui-text-faint)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
          style: { width: d.box, height: d.box },
          children: /* @__PURE__ */ m(rl, { size: d.icon, strokeWidth: 2, "aria-hidden": "true" })
        }
      )
    ] })
  ] });
}
function Vc({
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
  const [f, h] = ee(!1), [p, g] = ee(0), v = D(!1), y = D(null), b = n && f;
  return gt(() => {
    if (!n) return;
    const x = o.current;
    if (!x || typeof ResizeObserver > "u") return;
    let k = x.getBoundingClientRect().width;
    const w = new ResizeObserver((N) => {
      var S;
      const O = ((S = N[0]) == null ? void 0 : S.contentRect.width) ?? x.getBoundingClientRect().width;
      Math.abs(O - k) <= 0.5 || (k = O, g((C) => C + 1));
    });
    return w.observe(x), () => w.disconnect();
  }, [n, o]), gt(() => {
    if (!n) return;
    const x = r.current;
    if (!x) return;
    const k = () => {
      s.current = $r(x), a.current = $o(x.selectionDirection);
    };
    if (x instanceof HTMLTextAreaElement) {
      const w = getComputedStyle(x), N = parseFloat(w.lineHeight) || 16, O = (parseFloat(w.paddingTop) || 0) + (parseFloat(w.paddingBottom) || 0), S = x.style.height, C = x.style.overflowY;
      x.style.height = "auto";
      const T = x.scrollHeight;
      x.style.height = S, x.style.overflowY = C, T <= N + O + 1 && (k(), v.current = !0, h(!1));
    } else x.scrollWidth > x.clientWidth + 1 && (k(), v.current = !0, h(!0));
  }, [n, t, b, p, e, l, c, u, r, s, a]), gt(() => {
    if (!n) return;
    const x = r.current;
    if (!(x instanceof HTMLTextAreaElement)) return;
    x.style.height = "auto";
    const k = getComputedStyle(x), w = parseFloat(k.lineHeight) || 16, N = (parseFloat(k.paddingTop) || 0) + (parseFloat(k.paddingBottom) || 0), O = w * Math.max(1, e) + N, S = x.scrollHeight, C = Math.min(O, Math.max(w + N, S));
    x.style.height = `${C}px`, x.style.overflowY = S > O ? "auto" : "hidden", d();
    const T = requestAnimationFrame(d);
    return () => cancelAnimationFrame(T);
  }, [n, b, t, e, l, c, u, d, r]), gt(() => {
    const x = r.current, k = x instanceof HTMLTextAreaElement ? "textarea" : "input", w = y.current;
    if (y.current = k, !n) {
      v.current = !1;
      return;
    }
    if (w === k) return;
    const N = v.current;
    if (v.current = !1, !N || !x || !i.current) return;
    const O = Hn(s.current, x.value.length);
    x.focus();
    const S = a.current;
    S === "none" ? x.setSelectionRange(O.start, O.end) : x.setSelectionRange(O.start, O.end, S);
  }, [n, b, t, r, i, s, a]), {
    useTextarea: b,
    isSwapping: () => v.current
  };
}
function Hc({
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
  const d = r.query ?? "", f = Jr(bt());
  return /* @__PURE__ */ m(
    Da,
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
function Gp({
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
  blockCommitOnError: v = !0,
  commitOnTab: y = !1,
  containEscape: b = !1,
  wrap: x = !1,
  maxLines: k = 6,
  bare: w = !1,
  leading: N,
  inputStyle: O,
  readOnly: S = !1,
  preserveEntryPrefix: C = !1,
  ariaLabel: T,
  placeholder: I,
  autoFocus: P = !1,
  className: W = "",
  inputClassName: K = "",
  panelWidth: j = "min(440px, calc(100vw - 16px))",
  menuMaxHeight: L = 280,
  onKeyDown: H,
  onSelectionChange: $,
  onEditingDraftChange: G,
  testId: Me
}) {
  const ae = C ? String(e ?? "").trim() : Jt(e), [re, Ie] = ee(!1), [Ze, _e] = ee(!1), [X, J] = ee(null), [, Q] = ee(0), se = ie(() => J(null), []), Ne = D(null), U = D(null), he = D(null), ke = D(null), ge = D(null), Oe = D(!1), xe = D(a === !0), E = D(!1), Z = D(a === !0), ye = D("stay"), ue = D(!1);
  ue.current = re;
  const at = D(!1), Ye = D(null), Te = D(G);
  Te.current = G;
  const ze = Gn(), Je = Ro(), {
    draft: we,
    setDraft: Qe,
    caret: lt,
    setCaret: qe,
    draftRef: R,
    caretRef: B,
    selectionRef: de,
    selectionDirRef: ce,
    savedBrowserCaretRef: pt,
    lastCommittedDraftRef: Mt,
    inputRef: Be,
    emitSelection: cr,
    syncCaret: It,
    focusAt: an,
    applyDraft: ln,
    resetDraft: cn,
    commitDraft: Ot
  } = Bc({
    initial: ae,
    value: e,
    readOnly: S,
    onCommit: t,
    onDraftChange: r,
    onSelectionChange: $,
    cancelRef: Oe,
    clearDismissedDraft: se,
    preserveEntryPrefix: C
  }), Wt = ie((A) => {
    Be.current = A;
  }, [Be]);
  oe(() => {
    if (!re && !a) {
      const A = C ? String(e ?? "").trim() : Jt(e);
      Qe(A), qe(A.length), de.current = { start: A.length, end: A.length }, ce.current = "none";
    }
  }, [e, re, C]), oe(() => {
    if (S) {
      Ie(!1), ue.current = !1;
      const A = C ? String(e ?? "").trim() : Jt(e);
      Qe(A), qe(A.length), de.current = { start: A.length, end: A.length }, ce.current = "none";
    }
  }, [S, C]), oe(() => {
    if (P && !S) {
      const A = Be.current;
      if (!A) return;
      A.focus(), A.setSelectionRange(we.length, we.length);
    }
  }, []), oe(() => {
    const A = a === !0;
    xe.current = A, Z.current && !A && (J(null), Ie(!0), Q((te) => te + 1)), Z.current && !A && E.current && (E.current = !1, requestAnimationFrame(() => {
      const te = Be.current;
      if (!te || !te.isConnected) return;
      te.focus();
      const ne = Math.min(pt.current, te.value.length);
      te.setSelectionRange(ne, ne), de.current = { start: ne, end: ne }, ce.current = "none", B.current = ne, qe(ne), $ == null || $({ start: ne, end: ne, draft: R.current });
    })), Z.current = A;
  }, [a]), oe(() => {
    var te;
    const A = !S && re ? we : null;
    Ye.current !== A && (Ye.current = A, (te = Te.current) == null || te.call(Te, A));
  }, [we, re, S]), oe(() => () => {
    var A;
    Ye.current !== null && (Ye.current = null, (A = Te.current) == null || A.call(Te, null));
  }, []);
  const ur = ie(() => {
    S || !s || (pt.current = B.current, xe.current = !0, E.current = !0, s());
  }, [s, S]), un = ie((A, te) => {
    if (S) return R.current;
    const ne = R.current, ve = Be.current, dt = ve && ve.ownerDocument.activeElement === ve ? ve.selectionStart ?? B.current : B.current, pe = $c(ne, dt, A, te ?? null);
    return R.current = pe.next, B.current = pe.caret, de.current = { start: pe.caret, end: pe.caret }, ce.current = "none", pt.current = pe.caret, Qe(pe.next), qe(pe.caret), J(null), Mt.current = null, r == null || r(pe.next), $ == null || $({ start: pe.caret, end: pe.caret, draft: pe.next }), requestAnimationFrame(() => {
      const ot = Be.current;
      if (!ot) return;
      ot.focus();
      const $e = Math.min(pe.caret, ot.value.length);
      ot.setSelectionRange($e, $e), cr({ start: $e, end: $e }, pe.next);
    }), pe.next;
  }, [cr, r, $, S]);
  Ji(n, () => ({
    insert(A, te) {
      un(A, te ?? null);
    },
    focus() {
      requestAnimationFrame(() => {
        const A = Be.current;
        if (!A || !A.isConnected) return;
        A.focus();
        const te = Math.min(B.current, A.value.length);
        A.setSelectionRange(te, te);
      });
    },
    getDraft: () => R.current,
    getCaret: () => B.current,
    getSelection: () => ({ ...de.current }),
    setDraft(A, te, ne) {
      ln(A, te, ne ?? "none");
    },
    focusAt(A, te, ne) {
      an(A, te, ne ?? "none");
    },
    dismissSuggestions() {
      J(R.current);
    },
    moveHighlight(A) {
      var te;
      (te = ge.current) == null || te.moveHighlight(A);
    },
    activateHighlighted() {
      var A;
      return ((A = ge.current) == null ? void 0 : A.activateHighlighted()) ?? !1;
    }
  }), [ln, un, an]);
  const dn = (A) => {
    if (S) return;
    const te = un(A.insert, A.replaceRange ?? null);
    c == null || c(A, te);
  }, dr = ps(we, lt), Se = !S && re && !a && !xe.current && !Ze && X !== we && l ? l({ draft: we, caret: lt, fragment: dr, empty: we.length === 0 }) : null, fn = Le(
    () => ((Se == null ? void 0 : Se.items) ?? []).map(Lc),
    [Se]
  ), fr = Le(
    () => ((Se == null ? void 0 : Se.groups) ?? []).map((A) => ({
      key: A.key,
      label: A.label,
      ...A.count !== void 0 ? { count: A.count } : {}
    })),
    [Se]
  ), zt = !!Se && fn.length > 0, hr = (Se == null ? void 0 : Se.query) ?? "", pr = `${(Se == null ? void 0 : Se.key) ?? ""}:${hr}:${fn.map((A) => A.id).join("|")}`, Ue = !S && (re || a) && d ? d(we) : null, Et = Ue == null ? void 0 : Ue.error, Pn = Le(() => !f || S || Et || !we ? [] : g && !re && !a ? [] : Pc(we, f(we), { valid: !0 }), [a, g, f, we, re, Et, S]), hn = Pn.some((A) => A.kind === "reference"), mr = !!(Ue != null && Ue.error) && Ue.error === Ue.result, Fn = !!Ue && (h || !!Ue.error), Ln = p === "popover" && Fn && !zt && !a, Bn = !!Et && (p === "below" ? Fn : Ln), jt = ie(() => {
    const A = Be.current, te = ke.current, ne = he.current;
    if (!A || !te || !ne) return;
    const ve = A.scrollLeft || 0, dt = A.scrollTop || 0;
    if (te.style.transform = `translate(${-ve}px, ${-dt}px)`, A instanceof HTMLTextAreaElement) {
      const pe = getComputedStyle(ne), ot = (parseFloat(pe.paddingLeft) || 0) + (parseFloat(pe.paddingRight) || 0), $e = Math.max(0, A.clientWidth - ot);
      $e > 0 && (te.style.width = `${$e}px`);
    }
  }, []), Kn = Vc({
    wrap: x,
    maxLines: k,
    draft: we,
    inputRef: Be,
    fieldBoxRef: U,
    focusedRef: ue,
    selectionRef: de,
    selectionDirRef: ce,
    inputClassName: K,
    bare: w,
    hasBrowserButton: !!s,
    syncMirrorScroll: jt
  }), Vt = Kn.useTextarea;
  gt(() => {
    if (!hn) return;
    jt();
    const A = requestAnimationFrame(jt);
    return () => cancelAnimationFrame(A);
  }, [hn, we, Vt, x, re, jt]);
  const M = (A) => {
    if (S) return;
    const te = A.target, ne = x ? te.value.replace(/[\r\n]+/g, " ") : te.value, ve = Math.min(te.selectionStart ?? ne.length, ne.length), dt = Math.min(te.selectionEnd ?? ve, ne.length);
    let pe = ve;
    if (J(null), Mt.current = null, !C && ne.startsWith("=")) {
      const $e = ne.slice(1), ct = Math.max(0, Math.min($e.length, pe - 1));
      R.current = $e, B.current = ct, de.current = { start: ct, end: ct }, ce.current = "none", Qe($e), qe(ct), r == null || r($e), $ == null || $({ start: ct, end: ct, draft: $e }), i == null || i(), requestAnimationFrame(() => {
        const pn = Be.current;
        if (!pn) return;
        const qo = Math.min(ct, pn.value.length);
        pn.setSelectionRange(qo, qo);
      });
      return;
    }
    pe = Math.max(0, Math.min(ne.length, pe));
    const ot = Math.max(pe, Math.min(ne.length, dt));
    R.current = ne, B.current = pe, de.current = { start: pe, end: ot }, ce.current = $o(te.selectionDirection), Qe(ne), qe(pe), r == null || r(ne), $ == null || $({ start: pe, end: ot, draft: ne });
  }, V = (A) => {
    var te, ne, ve;
    if (S) {
      A.key === "Escape" && b && A.stopPropagation();
      return;
    }
    if (!(on(A.nativeEvent) || Ze || at.current)) {
      if (H) {
        const dt = $r(A.currentTarget), pe = {
          draft: R.current,
          selection: dt,
          suggestionsOpen: zt,
          setDraft: (ot, $e, ct) => {
            ln(ot, $e, ct ?? "none");
          },
          focusAt: (ot, $e, ct) => {
            an(ot, $e, ct ?? "none");
          },
          dismissSuggestions: () => {
            J(R.current);
          }
        };
        if (H(A, pe) === !0) return;
      }
      if (A.key === "F1" && s) {
        A.preventDefault(), A.stopPropagation(), ur();
        return;
      }
      if (zt) {
        if (A.key === "ArrowDown" || A.key === "ArrowUp") {
          A.preventDefault(), A.stopPropagation(), (te = ge.current) == null || te.moveHighlight(A.key === "ArrowDown" ? 1 : -1);
          return;
        }
        if ((A.key === "Enter" || A.key === "Tab") && !A.shiftKey && (ne = ge.current) != null && ne.activateHighlighted()) {
          A.preventDefault(), A.stopPropagation();
          return;
        }
        if (A.key === "Escape") {
          A.preventDefault(), A.stopPropagation(), J(we);
          return;
        }
      }
      if (A.key === "Enter") {
        if (x && A.shiftKey) {
          A.preventDefault();
          return;
        }
        if (A.preventDefault(), A.stopPropagation(), Et && v) return;
        Ot("stay");
        return;
      }
      if (A.key === "Tab") {
        const dt = A.shiftKey ? "shift-tab" : "tab";
        if (Et && v) {
          A.preventDefault();
          return;
        }
        y ? (A.preventDefault(), A.stopPropagation(), Ot(dt)) : ye.current = dt;
        return;
      }
      A.key === "Escape" && (A.preventDefault(), b && A.stopPropagation(), Oe.current = !0, Mt.current = null, cn(), o == null || o(), (ve = Be.current) == null || ve.blur());
    }
  }, Y = () => {
    if (Kn.isSwapping() || xe.current || a === !0) return;
    if (ue.current = !1, Ie(!1), J(null), S) {
      cn();
      return;
    }
    if (Oe.current) {
      Oe.current = !1;
      const ve = C ? String(e ?? "").trim() : Jt(e);
      R.current = ve, B.current = ve.length, de.current = { start: ve.length, end: ve.length }, ce.current = "none", Qe(ve), qe(ve.length);
      return;
    }
    if (Mt.current === R.current) return;
    const te = ye.current;
    ye.current = "stay";
    const ne = d ? d(R.current) : null;
    ne != null && ne.error && v || Ot(te);
  }, le = w ? "w-full min-w-0 border-0 bg-transparent p-0 font-sans text-xs leading-4 text-[color:var(--ui-input-text)] shadow-none outline-none" : Jn("md"), fe = s ? { paddingRight: `${Je.box + 8}px` } : {}, Ce = hn ? {
    color: "transparent",
    caretColor: (O == null ? void 0 : O.caretColor) ?? (O == null ? void 0 : O.color) ?? "var(--ui-input-text)"
  } : {}, Re = {
    ...O,
    ...fe,
    ...Ce,
    ...Vt ? { resize: "none", overflowWrap: "anywhere", wordBreak: "break-word" } : {}
  }, De = {
    ...O,
    ...fe,
    background: "transparent",
    borderColor: "transparent",
    boxShadow: "none",
    outline: "none"
  }, Ve = Vt ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "break-word" } : { whiteSpace: "pre", width: "max-content" }, Dt = hn ? {
    segments: Pn,
    boxRef: he,
    innerRef: ke,
    boxClassName: `${le} ${K} pointer-events-none absolute inset-0 z-0 select-none overflow-hidden whitespace-pre border-transparent bg-transparent ${Vt ? "whitespace-pre-wrap" : ""}`,
    boxStyle: De,
    innerStyle: Ve
  } : null;
  return /* @__PURE__ */ z(
    "div",
    {
      "data-formula-input-root": !0,
      "data-formula-field": !0,
      ...Me ? { "data-testid": Me } : {},
      className: `relative inline-flex flex-col gap-1 ${W}`,
      onMouseDown: (A) => {
        A.target !== Be.current && A.preventDefault();
      },
      children: [
        /* @__PURE__ */ m(
          jc,
          {
            anchorRef: Ne,
            fieldBoxRef: U,
            leading: N,
            useTextarea: Vt,
            bare: w,
            fieldChrome: le,
            inputClassName: K,
            fieldInlineStyle: Re,
            mirror: Dt,
            input: {
              value: we,
              readOnly: S,
              ariaLabel: T,
              placeholder: I,
              suggestionsOpen: zt,
              previewError: Et,
              previewDescribesError: Bn,
              errorId: ze,
              onChange: M,
              onKeyDown: V,
              onKeyUp: It,
              onClick: It,
              onSelect: It,
              onScroll: jt,
              onCompositionStart: () => {
                at.current = !0, _e(!0), J(null);
              },
              onCompositionEnd: () => {
                at.current = !1, _e(!1), It();
              },
              onFocus: () => {
                S || (ue.current = !0, Ie(!0), J(null), Mt.current = null, Oe.current = !1, a !== !0 && (xe.current = !1), It());
              },
              onBlur: Y
            },
            setInputNode: Wt,
            icon: Je,
            showBookButton: !!s,
            readOnly: S,
            onBookClick: ur
          }
        ),
        p === "below" && Fn && Ue && /* @__PURE__ */ m(
          gs,
          {
            preview: Ue,
            errorId: ze,
            errorIsResult: mr,
            placement: "below"
          }
        ),
        /* @__PURE__ */ m(
          Kc,
          {
            open: Ln,
            anchorRef: Ne,
            preview: Ue,
            errorId: ze,
            errorIsResult: mr
          }
        ),
        zt && Se && /* @__PURE__ */ m(
          Hc,
          {
            menuKey: pr,
            menuRef: ge,
            anchorRef: Ne,
            suggestionResult: Se,
            searchItems: fn,
            searchGroups: fr,
            panelWidth: j,
            menuMaxHeight: L,
            renderSuggestion: u,
            onSelectSuggestion: dn,
            onDismiss: () => J(we)
          }
        )
      ]
    }
  );
}
const me = 8, ys = "[data-modal-stack]", Rr = 0.94;
function ni({
  iconSize: n,
  boxSize: e,
  marginY: t,
  marginRight: r
}) {
  return /* @__PURE__ */ m(
    Ht.Close,
    {
      "data-modal-close": !0,
      "aria-label": "Close",
      title: "Close",
      style: { width: e, height: e, marginTop: t, marginBottom: t, marginRight: r },
      className: "cursor-pointer inline-flex items-center justify-center shrink-0 rounded-md text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-title)] transition-colors",
      children: /* @__PURE__ */ m(Ui, { "aria-hidden": "true", style: { width: n, height: n } })
    }
  );
}
function mn() {
  return typeof window < "u" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function $t(n) {
  if (!n) return { top: 0, height: 0, bottom: 0 };
  const e = n.visualViewport, t = e ? e.offsetTop : 0, r = e ? e.height : n.innerHeight;
  return { top: t, height: r, bottom: t + r };
}
function _c(n, e, t) {
  const r = ++n.current;
  e.style.transition = "none", e.style.transformOrigin = "center", e.style.transform = `scale(${Rr})`, e.getBoundingClientRect(), requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      n.current === r && (e.style.transition = `transform ${Ut}ms ${Dr}`, e.style.transform = "none", window.setTimeout(() => {
        n.current === r && (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", t());
      }, Ut + 60));
    });
  });
}
function ri(n, e, t) {
  const r = ++n.current, o = e.getBoundingClientRect(), i = 1 - Rr, s = { left: o.left + o.width * i / 2, top: o.top + o.height * i / 2, width: o.width * Rr, height: o.height * Rr };
  e.style.transition = `transform ${Ut}ms ${Dr}, opacity 170ms ease`, e.style.transformOrigin = "0 0", e.style.transform = Wa(o, s), e.style.opacity = "0", window.setTimeout(() => {
    n.current === r && (e.style.visibility = "hidden", t(), requestAnimationFrame(() => {
      n.current !== r || e.isConnected || (e.style.transition = "", e.style.transform = "", e.style.transformOrigin = "", e.style.opacity = "", e.style.visibility = "");
    }));
  }, Ut + 60);
}
function ro(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Vi(t) && t !== n && t.matches(ys) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function xr(n) {
  const e = n.parentNode;
  return e ? Array.from(e.children).filter((t) => Vi(t) && t !== n && t.matches(ys) && (t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) !== 0).filter((t) => t.getAttribute("data-state") === "open") : [];
}
function Pr({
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
  const v = bt(), y = $a(
    { mode: h, accent: g, surface: p, context: "surface" },
    v
  ), b = y.mode, x = y.surface, k = y.accent, w = D(null), N = D(null), O = D(null), S = wt(), C = q(20, 24, S), T = q(10, 12, S), I = q(12, 14, S), P = q(14, 16, S), W = q(20, 24, S), K = q(20, 24, S), j = q(20, 24, S), L = q(14, 16, S), H = q(16, 20, S), $ = q(36, 44, S), G = -($ - Math.round(I * 1.42)) / 2, Me = -($ - Math.round(P * 1.42)) / 2, ae = -($ - L) / 2, re = -($ - H) / 2, Ie = q(10, 12, S), Ze = q(12, 14, S), _e = q(8, 10, S), X = q(4, 6, S), J = { padding: `${T}px ${C}px` }, Q = { fontSize: I }, se = { padding: `${K}px ${W}px 16px ${W}px` }, Ne = { fontSize: P }, U = { padding: `0 ${W}px 16px` }, he = { padding: `${j}px ${W}px` }, ke = { fontSize: Ie, padding: `${X}px ${_e}px` }, [ge, Oe] = ee(!1), xe = D(null), E = ie((M) => {
    w.current = M, M && (xe.current = M), Oe(M !== null);
  }, []), Z = Yr(), ye = Io(), ue = D(ye);
  ue.current = ye;
  const at = D(null), Ye = D(!1), [Te, ze] = ee(null), Je = D(null), we = D(!1), Qe = D(!1), lt = D(0), qe = D({ w: 0, h: 0 }), R = D(!1), [B, de] = ee(!1), [ce, pt] = ee(!1), Mt = D(0), Be = D(!1), [cr, It] = ee(!1), an = D(l);
  an.current = l;
  const ln = D(!1), cn = D(!1), Ot = () => {
    cn.current = !0, de(!0);
  }, Wt = () => {
    cn.current = !1, de(!1);
  };
  oe(() => {
    n || (ze(null), R.current = !1, we.current = !1, pt(!1));
  }, [n]), gt(() => {
    if (n && !Ye.current) {
      const M = ue.current ?? (typeof window < "u" ? window : null), V = (M == null ? void 0 : M.document) ?? (typeof document < "u" ? document : null);
      V && (xe.current = null, at.current = Pa(V, w.current));
    }
    Ye.current = n;
  }, [n]);
  const ur = ie((M) => {
    M.preventDefault();
    const V = at.current;
    if (!V) return;
    const Y = xe.current;
    Y && (Y.isConnected || (at.current = null, Fa(V, Y)));
  }, []);
  gt(() => {
    if (!n || R.current || !ge || !w.current) return;
    R.current = !0;
    const M = w.current.getBoundingClientRect(), V = ue.current ?? null, Y = (V == null ? void 0 : V.innerWidth) ?? 0, le = $t(V);
    ze({
      left: Math.max(me, Math.min((Y - M.width) / 2, Y - M.width - me)),
      top: Math.max(le.top + me, Math.min(le.top + (le.height - M.height) / 2, le.bottom - M.height - me))
    });
  }, [n, ge]), gt(() => {
    if (!n || !ge || !l || mn() || !w.current) return;
    const M = w.current, V = ro(M), Y = V[V.length - 1];
    Ot(), Y ? Uo(Mt, M, Y.getBoundingClientRect(), Wt) : _c(Mt, M, Wt);
  }, [n, ge]);
  const un = ie(() => {
    if (!d || Be.current) return;
    const M = w.current, V = !!M && ro(M).length > 0;
    if (!M || !l || mn() || V) {
      e();
      return;
    }
    Be.current = !0, It(!0), ln.current = !0, Ot(), ri(Mt, M, () => {
      Be.current = !1, It(!1), Wt(), e();
    });
  }, [l, e, d]), dn = ie(() => {
    const M = w.current;
    if (!M || ln.current || !an.current || mn() || ro(M).length > 0) return;
    const V = M.ownerDocument, Y = M.cloneNode(!0);
    Y.removeAttribute("data-modal-stack"), Y.removeAttribute("data-state"), Y.removeAttribute("role"), Y.removeAttribute("data-aria-hidden"), Y.removeAttribute("tabindex"), Y.setAttribute("aria-hidden", "true"), Y.style.pointerEvents = "none", V.body.appendChild(Y), ri({ current: 0 }, Y, () => {
      Y.isConnected && Y.remove();
    });
  }, []);
  gt(() => () => dn(), [dn]);
  const dr = D(n);
  gt(() => {
    const M = dr.current;
    dr.current = n, M && !n && dn();
  }, [n, ge, dn]), oe(() => {
    if (!n || !ge || !l || !w.current) return;
    const M = w.current, V = M.parentNode;
    if (!V) return;
    let Y = 0, le = null, fe = !1;
    const Ce = () => {
      Y = 0;
      const De = xr(M);
      if (De.length > 0)
        M.style.opacity = "", M.style.pointerEvents = "", le = De[De.length - 1].getBoundingClientRect(), fe = !0, Y = requestAnimationFrame(Ce);
      else if (fe) {
        fe = !1, le && !mn() && (Ot(), Uo(Mt, M, le, Wt)), le = null;
        const Ve = ue.current ?? null;
        Ve == null || Ve.setTimeout(() => {
          !M || !M.isConnected || getComputedStyle(M).opacity !== "1" && (M.style.opacity = "1", M.style.pointerEvents = "");
        }, 240);
      }
    }, Re = new MutationObserver(() => {
      !Y && xr(M).length > 0 && (Y = requestAnimationFrame(Ce));
    });
    return Re.observe(V, { childList: !0 }), () => {
      Re.disconnect(), Y && cancelAnimationFrame(Y);
    };
  }, [n, ge]), oe(() => {
    if (!ge || !l || mn() || !w.current) return;
    const M = w.current;
    let V = Math.round(M.getBoundingClientRect().height), Y = !1;
    const le = new ResizeObserver(() => {
      if (!M.isConnected) return;
      const fe = Math.round(M.getBoundingClientRect().height);
      if (!Y) {
        Y = !0, V = fe;
        return;
      }
      if (Math.abs(fe - V) < 1) return;
      if (Je.current || Be.current || xr(M).length > 0) {
        V = fe;
        return;
      }
      if (cn.current) return;
      const Ce = V;
      V = fe, Ot();
      const Re = M.getBoundingClientRect(), De = $t(ue.current ?? null), Ve = !we.current && !Qe.current, Dt = Ve ? De.top + (De.height - Ce) / 2 : Re.top, A = Ve ? De.top + (De.height - fe) / 2 : Re.top;
      M.style.transition = "none", M.style.height = `${Ce}px`, Ve && (M.style.top = `${Dt}px`), N.current && (N.current.style.overflow = "hidden"), M.getBoundingClientRect(), requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          M.style.height === `${Ce}px` && (M.style.transition = `height ${Ut}ms ${Dr}${Ve ? `, top ${Ut}ms ${Dr}` : ""}`, M.style.height = `${fe}px`, Ve && (M.style.top = `${A}px`), window.setTimeout(() => {
            M.style.height === `${fe}px` && (M.style.transition = "", M.style.height = "", N.current && (N.current.style.overflow = ""), Ve && ze({ left: Re.left, top: A }), Wt());
          }, Ut + 60));
        });
      });
    });
    return le.observe(M), () => le.disconnect();
  }, [ge]), oe(() => {
    if (!ge || !w.current || l && !mn()) return;
    const M = w.current, V = new ResizeObserver(() => {
      if (!M.isConnected || Je.current || Be.current || Qe.current || xr(M).length > 0) return;
      const Y = ue.current ?? null, le = $t(Y), fe = (Y == null ? void 0 : Y.innerWidth) ?? 0, Ce = M.getBoundingClientRect(), Re = Math.max(le.top + me, Math.min(Ce.top, le.bottom - Ce.height - me)), De = Math.max(me, Math.min(Ce.left, fe - Ce.width - me));
      (Math.abs(Re - Ce.top) > 0.5 || Math.abs(De - Ce.left) > 0.5) && ze({ left: De, top: Re });
    });
    return V.observe(M), () => V.disconnect();
  }, [ge, l]);
  const $n = ie(() => {
    const M = w.current;
    if (!M) return null;
    const V = M.getBoundingClientRect();
    return { left: V.left, top: V.top, width: V.width, height: V.height };
  }, []), Se = ie((M, V) => {
    const Y = ue.current ?? null, le = (Y == null ? void 0 : Y.innerWidth) ?? 0, fe = $t(Y), Ce = $n(), Re = Ce ? Ce.width : Math.min(le - me * 2, 576), De = Ce ? Ce.height : Math.min(fe.height - me * 2, 400);
    return {
      left: Math.max(me, Math.min(M, le - Re - me)),
      top: Math.max(fe.top + me, Math.min(V, fe.bottom - De - me))
    };
  }, [$n]);
  oe(() => {
    if (!n) return;
    const M = ue.current ?? null, V = (M == null ? void 0 : M.visualViewport) ?? null;
    if (!M || !V) return;
    const Y = 120;
    Qe.current = !1, qe.current = { w: M.innerWidth, h: M.innerHeight };
    let le = 0;
    const fe = () => {
      if (Be.current || Je.current) return;
      const Re = (M == null ? void 0 : M.innerHeight) ?? 0, De = (M == null ? void 0 : M.innerWidth) ?? 0, Dt = $t(M).height < Re - Y, A = Re < qe.current.h - Y && De === qe.current.w;
      Dt || A ? (Qe.current = !0, lt.current && (clearTimeout(lt.current), lt.current = 0)) : lt.current || (lt.current = (M == null ? void 0 : M.setTimeout(() => {
        Qe.current = !1, lt.current = 0, pt(!1);
      }, 600)) ?? 0), pt(Qe.current), !le && (le = requestAnimationFrame(() => {
        var pn;
        le = 0;
        const te = w.current;
        if (!te) return;
        const ne = $t(ue.current ?? null), ve = te.getBoundingClientRect(), dt = ((pn = ue.current) == null ? void 0 : pn.innerWidth) ?? 0, pe = (M == null ? void 0 : M.innerHeight) ?? 0, ot = ne.height < pe - Y || pe < qe.current.h - Y && (M == null ? void 0 : M.innerWidth) === qe.current.w;
        qe.current = { w: (M == null ? void 0 : M.innerWidth) ?? 0, h: pe };
        const $e = ve.top >= ne.top + me && ve.bottom <= ne.bottom - me, ct = () => {
          ze({
            left: Math.max(me, Math.min((dt - ve.width) / 2, dt - ve.width - me)),
            top: Math.max(ne.top + me, Math.min(ne.top + (ne.height - ve.height) / 2, ne.bottom - ve.height - me))
          });
        };
        if (ot && !tt) {
          if (we.current) {
            $e || ze(Se(ve.left, ve.top));
            return;
          }
          if ($e) return;
          ct();
          return;
        }
        if (!Qe.current) {
          if (we.current) {
            $e || ze(Se(ve.left, ve.top));
            return;
          }
          $e || ct();
        }
      }));
    };
    V.addEventListener("resize", fe), V.addEventListener("scroll", fe);
    const Ce = () => {
      Be.current || Je.current || le || (le = requestAnimationFrame(() => {
        le = 0;
        const Re = w.current;
        if (!Re) return;
        const De = ue.current ?? null, Ve = $t(De), Dt = (De == null ? void 0 : De.innerWidth) ?? 0, A = Re.getBoundingClientRect();
        if (we.current) {
          ze(Se(A.left, A.top));
          return;
        }
        ze({
          left: Math.max(me, Math.min((Dt - A.width) / 2, Dt - A.width - me)),
          top: Math.max(Ve.top + me, Math.min(Ve.top + (Ve.height - A.height) / 2, Ve.bottom - A.height - me))
        });
      }));
    };
    return M.addEventListener("orientationchange", Ce), () => {
      V.removeEventListener("resize", fe), V.removeEventListener("scroll", fe), M.removeEventListener("orientationchange", Ce), le && cancelAnimationFrame(le), lt.current && clearTimeout(lt.current);
    };
  }, [n, Se]);
  const fn = ie((M) => {
    if (M.target.closest("button")) return;
    we.current = !0;
    const V = $n();
    V && (ze(Se(V.left, V.top)), Je.current = { startX: M.clientX, startY: M.clientY, posX: V.left, posY: V.top }, M.target.setPointerCapture(M.pointerId));
  }, [$n, Se]), fr = ie((M) => {
    const V = Je.current;
    V && (M.preventDefault(), ze(Se(V.posX + M.clientX - V.startX, V.posY + M.clientY - V.startY)));
  }, [Se]), zt = ie(() => {
    Je.current = null;
  }, []), hr = Je.current !== null, pr = ie(() => {
    we.current = !1;
    const M = ue.current ?? null, V = $t(M), Y = (M == null ? void 0 : M.innerWidth) ?? 0, le = w.current, fe = le ? le.getBoundingClientRect() : { width: 0, height: 0 };
    ze({
      left: Math.max(me, Math.min((Y - fe.width) / 2, Y - fe.width - me)),
      top: Math.max(V.top + me, Math.min(V.top + (V.height - fe.height) / 2, V.bottom - fe.height - me))
    });
  }, []), Ue = D(0), Et = ie(() => {
    const M = Date.now();
    M - Ue.current < 300 ? (Ue.current = 0, pr()) : Ue.current = M;
  }, [pr]), Pn = Te !== null, hn = Pn ? "" : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", mr = `${o ? `${o} w-full` : "max-w-xl w-full"}`, [Fn, Ln] = ee(null);
  oe(() => {
    if (!n || u !== "visible-if-needed") {
      Ln(null);
      return;
    }
    const M = ue.current ?? null;
    if (M)
      return La(M, (V) => {
        Ln((Y) => {
          const le = Math.max(0, Math.floor(V.usable.height - me * 2));
          return Y === le ? Y : le;
        });
      });
  }, [n, u]);
  const Bn = u === "visible-if-needed", jt = Bn ? Fn ?? (() => {
    const M = ue.current ?? null;
    return M ? Math.max(0, Math.floor(Ba(M).usable.height - me * 2)) : 0;
  })() : null, Kn = {
    ...Pn ? { left: Te.left, top: Te.top } : {},
    width: `min(100%, calc(100dvw - ${me * 2}px))`,
    /* Keyboard up: legacy modals drop the max-height clamp and keep natural
       size; fit opt-ins cap to the visible usable frame. */
    ...Bn ? { maxHeight: `${jt}px`, overflowY: "auto" } : ce ? {} : { maxHeight: `calc(100dvh - ${me * 2}px)` }
  }, Vt = ie((M) => {
    if (M.key !== "Enter" || M.shiftKey || M.metaKey || M.ctrlKey || M.altKey) return;
    const V = M.target, Y = O.current;
    if (!(!!V.closest("[data-modal-close]") || !!Y && Y.contains(V) && !!V.closest('button, a, [role="button"]')) && V.closest('input, textarea, select, button, a, [contenteditable], [role="button"], [role="menuitem"], [role="option"], [role="radio"], [role="checkbox"]') || document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || !Y) return;
    const fe = Array.from(Y.querySelectorAll("button[data-modal-confirm]")), Ce = fe.length > 0 ? fe : Array.from(Y.querySelectorAll("button")), Re = Ce[Ce.length - 1];
    !Re || Re.disabled || (M.preventDefault(), Re.click());
  }, []);
  return /* @__PURE__ */ m(Ka, { theme: y, children: /* @__PURE__ */ m(Ht.Root, { open: n, onOpenChange: (M) => {
    M || un();
  }, children: /* @__PURE__ */ z(Ht.Portal, { container: Z ?? void 0, children: [
    /* @__PURE__ */ m(
      Ht.Overlay,
      {
        className: `ui-modal-overlay fixed inset-0 z-[9999]${cr ? " ui-modal-overlay-closing" : ""}`,
        style: { touchAction: "manipulation" },
        onTouchEnd: (M) => {
          document.querySelector('[data-radix-menu-content][data-state="open"], [data-radix-popper-content-wrapper][data-state="open"]') || (M.preventDefault(), f && un());
        }
      }
    ),
    /* @__PURE__ */ z(
      Ht.Content,
      {
        ref: E,
        "aria-modal": "true",
        onCloseAutoFocus: ur,
        onKeyDown: Vt,
        onInteractOutside: (M) => {
          f || M.preventDefault();
        },
        "data-modal-stack": !0,
        "data-fit": Bn ? "visible-if-needed" : void 0,
        "data-mode": b,
        "data-accent": k,
        "data-surface": x,
        className: `ui-modal fixed z-[10000] bg-[var(--ui-modal-bg)] border border-[color:var(--ui-modal-border)] rounded-lg shadow-xl overflow-hidden flex flex-col focus:outline-none ${hn} ${mr}`,
        style: { touchAction: "manipulation", colorScheme: b, ...Object.keys(Kn).length > 0 ? Kn : {} },
        children: [
          c ? /* @__PURE__ */ z(
            "div",
            {
              style: se,
              className: `flex items-center justify-between ${hr ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (M) => {
                B || fn(M);
              },
              onPointerMove: fr,
              onPointerUp: zt,
              onClick: Et,
              children: [
                /* @__PURE__ */ m(Ht.Title, { style: Ne, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t }),
                d && /* @__PURE__ */ m(
                  ni,
                  {
                    iconSize: H,
                    boxSize: $,
                    marginY: Me,
                    marginRight: re
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ z(
            "div",
            {
              style: J,
              className: `ui-modal-header flex items-center justify-between border-b border-[color:var(--ui-modal-header-border)] shrink-0 bg-[var(--ui-modal-header-bg)] ${hr ? "cursor-grabbing" : "cursor-grab"}`,
              "data-testid": "modal-header",
              onPointerDown: (M) => {
                B || fn(M);
              },
              onPointerMove: fr,
              onPointerUp: zt,
              onClick: Et,
              children: [
                /* @__PURE__ */ z("div", { className: "flex items-center gap-2 min-w-0", children: [
                  r && /* @__PURE__ */ m("span", { className: "text-[color:var(--ui-modal-icon)] shrink-0", children: r }),
                  /* @__PURE__ */ m(Ht.Title, { style: Q, className: "font-bold text-[color:var(--ui-modal-title)] truncate", children: t })
                ] }),
                /* @__PURE__ */ z("div", { className: "flex items-center gap-2", children: [
                  a && /* @__PURE__ */ z("button", { onClick: a, style: ke, className: "cursor-pointer flex items-center gap-1 text-[color:var(--ui-modal-muted)] hover:text-[color:var(--ui-modal-muted-hover)] transition-colors bg-[var(--ui-modal-control-bg)] hover:bg-[var(--ui-modal-control-hover-bg)] rounded shrink-0", children: [
                    /* @__PURE__ */ m(Xn, { style: { width: Ze, height: Ze } }),
                    "Reset"
                  ] }),
                  d && /* @__PURE__ */ m(
                    ni,
                    {
                      iconSize: L,
                      boxSize: $,
                      marginY: G,
                      marginRight: ae
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ m("div", { ref: N, "data-testid": "modal-body", style: c ? U : void 0, className: "overflow-y-auto flex-1 min-h-0 bg-[var(--ui-modal-body-bg)] text-[color:var(--ui-modal-body-text)]", children: s }),
          i && /* @__PURE__ */ m("div", { ref: O, style: c ? he : void 0, className: c ? "" : "shrink-0", children: c ? /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-2", children: i }) : i })
        ]
      }
    )
  ] }) }) });
}
function vo({ children: n }) {
  const e = wt(), t = q(20, 24, e), r = q(8, 12, e);
  return /* @__PURE__ */ m("div", { className: "flex items-center justify-end gap-3 border-t border-[color:var(--ui-modal-border)] bg-[var(--ui-modal-footer-bg)]", style: { padding: `${r}px ${t}px` }, children: n });
}
const Yc = "inline-flex items-center gap-2 rounded-lg text-xs transition cursor-pointer select-none whitespace-nowrap active:shadow-[inset_0_0_0_2px_var(--ui-panel-bg)]", Jc = {
  zinc: "bg-[var(--ui-btn-solid-bg)] text-[color:var(--ui-btn-solid-text)] font-semibold border border-[color:var(--ui-btn-solid-border)] hover:bg-[var(--ui-btn-solid-hover-bg)] hover:border-[color:var(--ui-btn-solid-hover-border)] disabled:opacity-40 disabled:cursor-not-allowed",
  accent: "bg-[var(--ui-accent-solid)] text-[color:var(--ui-accent-action-text)] font-semibold border border-transparent hover:bg-[var(--ui-accent-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed",
  danger: "bg-[var(--ui-danger-solid)] text-white font-semibold border border-[color:var(--ui-danger-solid)] hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
}, qc = {
  /* Transparent border on every variant — auto-height buttons add the border
     to their height, so the bordered hero would otherwise be 2px taller. */
  ghost: "border border-transparent text-[color:var(--ui-text-muted)] font-medium hover:bg-[var(--ui-footer-ghost-hover-bg)] hover:text-[color:var(--ui-text-strong)] disabled:opacity-50",
  danger: "border border-transparent text-[color:var(--ui-danger-text)] font-medium hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)] disabled:opacity-50",
  "danger-solid": "border border-transparent bg-[var(--ui-danger-solid)] text-white font-semibold hover:bg-[var(--ui-danger-solid-hover)] disabled:opacity-40 disabled:cursor-not-allowed"
};
function Ft({
  variant: n = "hero",
  tone: e = "zinc",
  className: t = "",
  type: r = "button",
  ...o
}) {
  const i = Oo({ px: 24, py: 8, fs: 12 }, { px: 28, py: 10, fs: 14 });
  return /* @__PURE__ */ m(
    "button",
    {
      type: r,
      style: i,
      className: `${Yc} ${n === "hero" ? Jc[e] : qc[n]} ${t}`,
      ...o
    }
  );
}
function Uc(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-faint)]";
}
function Gc(n) {
  return n === "error" ? "text-rose-500" : n === "warning" ? "text-amber-600" : "text-[color:var(--ui-text-strong)]";
}
function Xp({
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
  onCopy: v,
  entryAction: y,
  readOnly: b = !1
}) {
  const [x, k] = ee(""), [w, N] = ee("all"), [O, S] = ee(null), [C, T] = ee(null), I = D(null), P = D(null), W = D(null), K = Gn().replace(/[^a-zA-Z0-9_-]/g, ""), j = Le(() => ({
    ...c ? { labels: c } : {},
    ...u ? { order: u } : {}
  }), [c, u]), L = Le(() => ms(t, x), [t, x]), H = Le(() => yo(L, j), [j, L]), $ = Le(() => yo(t, j), [t, j]), G = Le(
    () => [
      { key: "all", label: h },
      ...$.map((E) => ({ key: E.key, label: E.label }))
    ],
    [$, h]
  ), Me = Le(() => {
    const E = { all: L.length };
    for (const Z of L) {
      const ye = Sn(Z);
      E[ye] = (E[ye] ?? 0) + 1;
    }
    return E;
  }, [L]), ae = Le(
    () => w === "all" ? L : L.filter((E) => Sn(E) === w),
    [w, L]
  ), re = Le(
    () => ae.find((E) => E.key === O) ?? ae[0] ?? null,
    [O, ae]
  ), Ie = re ? ae.findIndex((E) => E.key === re.key) : -1, Ze = p && !!g;
  if (oe(() => {
    n && (k(""), N("all"), S(null), T(null));
  }, [n]), oe(() => {
    f === "book" && (!O && ae.length > 0 || O && ae.length > 0 && !ae.some((E) => E.key === O)) && S(ae[0].key);
  }, [O, f, ae]), oe(() => {
    var Z, ye;
    if (f !== "book" || Ie < 0) return;
    const E = (Z = P.current) == null ? void 0 : Z.querySelector(`[data-formula-browser-index="${Ie}"]`);
    (ye = E == null ? void 0 : E.scrollIntoView) == null || ye.call(E, { block: "nearest" });
  }, [w, x, Ie, f]), oe(() => () => {
    W.current && window.clearTimeout(W.current);
  }, []), !n) return null;
  const _e = (E) => {
    E.disabled || r(E) === !1 || o && e();
  };
  if (f === "simple")
    return /* @__PURE__ */ m(
      Pr,
      {
        open: !0,
        onClose: e,
        title: i,
        icon: s,
        width: d,
        footer: /* @__PURE__ */ m(vo, { children: /* @__PURE__ */ m(Ft, { variant: "ghost", onClick: e, children: "Close" }) }),
        children: /* @__PURE__ */ z("div", { className: "flex flex-col gap-3 p-4", "data-formula-browser": !0, "data-formula-browser-variant": "simple", children: [
          /* @__PURE__ */ m(
            "input",
            {
              type: "text",
              value: x,
              onChange: (E) => k(E.target.value),
              placeholder: a,
              "aria-label": "Search formula browser",
              spellCheck: !1,
              autoFocus: !0,
              className: `w-full ${Jn("md")}`,
              "data-formula-browser-search": !0
            }
          ),
          H.length === 0 ? /* @__PURE__ */ m("p", { className: "py-6 text-center text-xs text-[color:var(--ui-text-muted)]", role: "status", children: l }) : /* @__PURE__ */ m("div", { className: "flex max-h-[55vh] flex-col gap-4 overflow-y-auto pr-1", "data-formula-browser-results": !0, children: H.map((E) => /* @__PURE__ */ z("section", { "data-formula-browser-group": E.key, className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ m("h3", { className: "px-1 text-[11px] font-semibold uppercase tracking-wide text-[color:var(--ui-text-muted)]", children: E.label }),
            /* @__PURE__ */ m("ul", { role: "list", className: "flex flex-col gap-0.5", children: E.entries.map((Z) => /* @__PURE__ */ m("li", { children: /* @__PURE__ */ m(
              "button",
              {
                type: "button",
                disabled: Z.disabled,
                "data-formula-browser-entry": Z.key,
                onClick: () => _e(Z),
                className: "flex w-full items-start gap-3 rounded-[var(--ui-radius-btn)] px-2 py-1.5 text-left transition-colors hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-40 disabled:pointer-events-none",
                children: /* @__PURE__ */ z("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ m("span", { className: "block truncate text-xs font-semibold text-[color:var(--ui-text-strong)]", children: Z.label }),
                  Z.detail && /* @__PURE__ */ m("span", { className: "block text-xs text-[color:var(--ui-text-muted)]", children: Z.detail }),
                  Z.example && /* @__PURE__ */ m("code", { className: "mt-0.5 block break-words text-[11px] text-[color:var(--ui-text-faint)]", children: Z.example })
                ] })
              }
            ) }, Z.key)) })
          ] }, E.key)) })
        ] })
      }
    );
  const X = (E) => y ? E.disabled ? "none" : y(E) : Fc(E, { showInsert: p, canReferenceLine: Ze }), J = (E) => {
    if (!E) return null;
    const Z = X(E);
    if (Z === "insert")
      return {
        kind: "insert",
        label: "Insert",
        icon: /* @__PURE__ */ m(Go, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (Z === "reference-line")
      return {
        kind: "reference",
        label: "Insert @",
        icon: /* @__PURE__ */ m(Go, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    if (Z === "copy") {
      const ye = C === E.key;
      return {
        kind: "copy",
        label: ye ? "Copied" : "Copy syntax",
        icon: ye ? /* @__PURE__ */ m(Ur, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ m(qi, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
      };
    }
    return null;
  }, Q = (E, Z = J(E)) => {
    var ye;
    if (!(!E || !Z)) {
      if (Z.kind === "insert") {
        if (b || r(E) === !1) return;
        o && e();
        return;
      }
      if (Z.kind === "reference") {
        if (b) return;
        g == null || g(), o && e();
        return;
      }
      if (Z.kind === "copy") {
        const ue = E.copyText ?? E.insert ?? E.key;
        v ? v(ue, E) : typeof navigator < "u" && ((ye = navigator.clipboard) != null && ye.writeText) && navigator.clipboard.writeText(ue).catch(() => {
        }), T(E.key), W.current && window.clearTimeout(W.current), W.current = window.setTimeout(() => T(null), 1500);
      }
    }
  }, se = () => {
    var E;
    (E = I.current) == null || E.focus();
  }, Ne = (E) => {
    S(E.key), se();
  }, U = (E) => {
    if (ae.length === 0) return;
    const Z = Ie >= 0 ? Ie : 0, ye = Math.max(0, Math.min(ae.length - 1, Z + E));
    S(ae[ye].key);
  }, he = (E) => {
    if (!on(E)) {
      if (E.key === "ArrowDown") {
        E.preventDefault(), U(1);
        return;
      }
      if (E.key === "ArrowUp") {
        E.preventDefault(), U(-1);
        return;
      }
      if (E.key === "Home" && E.target === I.current) {
        E.preventDefault(), ae.length > 0 && S(ae[0].key);
        return;
      }
      if (E.key === "End" && E.target === I.current) {
        E.preventDefault(), ae.length > 0 && S(ae[ae.length - 1].key);
        return;
      }
      if (E.key === "Enter") {
        if (E.target.tagName === "BUTTON") return;
        E.preventDefault(), Q(re);
      }
    }
  }, ke = (E) => `${K}-row-${E}`, ge = (E) => {
    var ye;
    const Z = Sn(E);
    return ((ye = G.find((ue) => ue.key === Z)) == null ? void 0 : ye.label) ?? Z;
  }, Oe = J(re), xe = re ? /* @__PURE__ */ z(
    "div",
    {
      className: "flex min-h-0 flex-col overflow-y-auto scrollbar-custom border-t border-[color:var(--ui-border)] p-4 md:w-[260px] md:shrink-0 md:border-l md:border-t-0",
      "data-formula-browser-details": !0,
      children: [
        /* @__PURE__ */ m("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: ge(re) }),
        /* @__PURE__ */ m("h3", { className: "mt-1 break-words font-mono text-[13px] font-semibold leading-snug text-[color:var(--ui-text-strong)]", children: re.label }),
        re.result && /* @__PURE__ */ m(
          "p",
          {
            className: `mt-1 break-words text-[11.5px] leading-snug tabular-nums ${Gc(re.result.tone)}`,
            "data-formula-browser-result": !0,
            children: re.result.text
          }
        ),
        re.detail && /* @__PURE__ */ m("p", { className: "mt-2 break-words text-[12px] leading-relaxed text-[color:var(--ui-text-muted)]", children: re.detail }),
        re.example && /* @__PURE__ */ z(
          "div",
          {
            className: "mt-3 rounded-md border border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-2.5 py-2",
            "data-formula-browser-example": !0,
            children: [
              /* @__PURE__ */ m("div", { className: "text-[9.5px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]", children: "Example" }),
              /* @__PURE__ */ m("code", { className: "mt-1 block whitespace-pre-wrap break-words font-mono text-[11.5px] leading-snug text-[color:var(--ui-text-strong)]", children: re.example })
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
      title: i,
      icon: s,
      width: d,
      footer: /* @__PURE__ */ m(vo, { children: /* @__PURE__ */ z("div", { className: "flex w-full items-center gap-2", "data-formula-browser-footer": !0, children: [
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
          /* @__PURE__ */ m(Ft, { variant: "ghost", onClick: e, children: "Close" }),
          Oe && /* @__PURE__ */ z(
            Ft,
            {
              variant: "hero",
              onClick: () => Q(re, Oe),
              disabled: b && Oe.kind !== "copy",
              "data-formula-browser-action": Oe.kind,
              children: [
                Oe.icon,
                " ",
                Oe.label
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
          onKeyDown: he,
          children: [
            /* @__PURE__ */ z("div", { className: "shrink-0 border-b border-[color:var(--ui-border)] px-4 py-3", children: [
              /* @__PURE__ */ m(
                "input",
                {
                  ref: I,
                  className: `${Jn("md")} w-full`,
                  value: x,
                  onChange: (E) => {
                    k(E.target.value), N("all"), S(null), T(null);
                  },
                  placeholder: a,
                  "aria-label": "Search formula browser",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": `${K}-listbox`,
                  "aria-autocomplete": "list",
                  "aria-activedescendant": Ie >= 0 ? ke(Ie) : void 0,
                  autoFocus: !0,
                  spellCheck: !1,
                  "data-formula-browser-search": !0
                }
              ),
              /* @__PURE__ */ m("div", { className: "mt-2 md:hidden", children: /* @__PURE__ */ m(
                "select",
                {
                  value: w,
                  onChange: (E) => N(E.target.value),
                  "aria-label": "Formula browser category",
                  className: `${Jn("sm")} w-full`,
                  "data-formula-browser-category-select": !0,
                  children: G.map((E) => /* @__PURE__ */ z("option", { value: E.key, children: [
                    E.label,
                    " (",
                    Me[E.key] ?? 0,
                    ")"
                  ] }, E.key))
                }
              ) })
            ] }),
            /* @__PURE__ */ z("div", { className: "sr-only", role: "status", "aria-live": "polite", "data-formula-browser-count": !0, children: [
              ae.length,
              " ",
              ae.length === 1 ? "result" : "results",
              x.trim() ? ` for ${x.trim()}` : ""
            ] }),
            /* @__PURE__ */ z("div", { className: "flex min-h-0 flex-1 flex-col md:flex-row", children: [
              /* @__PURE__ */ m(
                "nav",
                {
                  className: "hidden w-[150px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-[color:var(--ui-border)] p-2 md:flex",
                  "aria-label": "Formula browser categories",
                  "data-formula-browser-categories": !0,
                  children: G.map((E) => {
                    const Z = w === E.key;
                    return /* @__PURE__ */ z(
                      "button",
                      {
                        type: "button",
                        onClick: () => N(E.key),
                        "aria-pressed": Z,
                        "data-formula-browser-category": E.key,
                        className: `flex h-8 shrink-0 items-center justify-between gap-2 rounded-md px-2.5 text-left text-[11.5px] ${Z ? "bg-[var(--ui-item-hover-bg)] font-medium text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] hover:text-[color:var(--ui-text-strong)]"}`,
                        children: [
                          /* @__PURE__ */ m("span", { className: "truncate", children: E.label }),
                          /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: Me[E.key] ?? 0 })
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
                  ref: P,
                  className: "min-h-0 flex-1 overflow-y-auto scrollbar-custom p-1.5",
                  id: `${K}-listbox`,
                  role: "listbox",
                  "aria-label": "Formula browser results",
                  "data-formula-browser-results": !0,
                  children: ae.length === 0 ? /* @__PURE__ */ z("div", { className: "flex flex-col items-center gap-2.5 px-3 py-8 text-center", "data-formula-browser-empty": !0, children: [
                    /* @__PURE__ */ m("p", { className: "text-[12px] leading-relaxed text-[color:var(--ui-text-faint)]", children: x.trim() ? `No matches for “${x.trim()}”.` : l }),
                    x.trim() && /* @__PURE__ */ m(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          k(""), N("all"), S(null), T(null), se();
                        },
                        className: "rounded-md border border-[color:var(--ui-border)] px-2.5 py-1 text-[11px] font-medium text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-item-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent-focus)]",
                        children: "Clear search"
                      }
                    )
                  ] }) : ae.map((E, Z) => {
                    var Ye, Te;
                    const ye = (re == null ? void 0 : re.key) === E.key, ue = E.summary ?? ((Ye = E.result) == null ? void 0 : Ye.text) ?? "", at = E.summaryTone ?? ((Te = E.result) == null ? void 0 : Te.tone) ?? "normal";
                    return /* @__PURE__ */ z(
                      "button",
                      {
                        type: "button",
                        id: ke(Z),
                        role: "option",
                        "aria-selected": ye,
                        disabled: E.disabled,
                        "data-formula-browser-row": E.key,
                        "data-formula-browser-index": Z,
                        "data-formula-browser-entry": E.key,
                        onClick: () => Ne(E),
                        onDoubleClick: () => Q(E),
                        className: `flex h-[34px] w-full cursor-default select-none items-center gap-2 rounded-md px-2.5 text-left disabled:opacity-40 disabled:pointer-events-none ${ye ? "bg-[var(--ui-item-hover-bg)]" : "hover:bg-[var(--ui-item-hover-bg)]"}`,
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
                              className: `max-w-[46%] shrink-0 truncate text-[11px] tabular-nums ${Uc(at)}`,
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
const vs = nl(null);
function Zp() {
  const n = tl(vs);
  if (!n) throw new Error("useDialog must be used within DialogProvider");
  return n;
}
function Qp({ children: n, theme: e, accent: t, surface: r }) {
  const [o, i] = ee(null), [s, a] = ee(!1), l = D(null), c = wt(), u = q(16, 20, c), d = q(12, 14, c), f = Hi(), h = D(o);
  h.current = o;
  const p = ie(() => {
    const w = h.current;
    w && (w.kind === "confirm" ? w.resolve(!1) : w.kind === "prompt" ? w.resolve(null) : w.resolve());
  }, []), g = ie((w) => {
    if (w.suppressKey) {
      const N = localStorage.getItem(w.suppressKey);
      if (N && Date.now() < parseInt(N, 10))
        return Promise.resolve(!0);
    }
    return new Promise((N) => {
      p(), a(!1), i({ kind: "confirm", options: w, resolve: N });
    });
  }, [p]), v = ie((w) => new Promise((N) => {
    p(), i({ kind: "prompt", options: w, resolve: N });
  }), [p]), y = ie((w) => new Promise((N) => {
    p(), i({ kind: "alert", options: w, resolve: N });
  }), [p]);
  oe(() => {
    if (o) {
      const w = setTimeout(() => {
        var N;
        return (N = l.current) == null ? void 0 : N.focus();
      }, 50);
      return () => clearTimeout(w);
    }
  }, [o]);
  const b = ie(() => {
    var w, N;
    if (o) {
      if (o.kind === "confirm") {
        const O = o.options;
        O.suppressKey && s && localStorage.setItem(O.suppressKey, String(Date.now() + 864e5)), o.resolve(!0);
      } else o.kind === "prompt" ? o.resolve(((N = (w = l.current) == null ? void 0 : w.value) == null ? void 0 : N.trim()) || null) : o.resolve();
      i(null);
    }
  }, [o, s]), x = o !== null;
  oe(() => {
    if (!x) return;
    const w = (N) => {
      N.key !== "Enter" || N.shiftKey || N.metaKey || N.ctrlKey || N.altKey || (N.preventDefault(), N.stopImmediatePropagation(), !on(N) && b());
    };
    return document.addEventListener("keydown", w, !0), () => document.removeEventListener("keydown", w, !0);
  }, [x, b]);
  const k = ie(() => {
    o && (o.kind === "confirm" ? o.resolve(!1) : o.kind === "prompt" ? o.resolve(null) : o.resolve(), i(null));
  }, [o]);
  return /* @__PURE__ */ z(vs.Provider, { value: { confirm: g, prompt: v, alert: y }, children: [
    n,
    x && /* @__PURE__ */ m(
      Pr,
      {
        open: !0,
        onClose: k,
        closable: (o == null ? void 0 : o.kind) !== "alert",
        dismissOnBackdrop: (o == null ? void 0 : o.kind) !== "alert",
        title: (o == null ? void 0 : o.options.title) ?? "",
        width: "max-w-sm",
        flat: !0,
        footer: o && /* @__PURE__ */ z(Tn, { children: [
          o.kind !== "alert" && /* @__PURE__ */ m(Ft, { variant: "ghost", onClick: k, children: "Cancel" }),
          o.kind === "alert" ? /* @__PURE__ */ m(Ft, { onClick: b, children: "OK" }) : o.kind === "confirm" ? /* @__PURE__ */ m(
            Ft,
            {
              "data-modal-confirm": !0,
              variant: o.options.danger ? "danger-solid" : "hero",
              onClick: b,
              children: "Confirm"
            }
          ) : /* @__PURE__ */ m(Ft, { "data-modal-confirm": !0, onClick: b, children: "Save" })
        ] }),
        children: /* @__PURE__ */ z("div", { className: "flex flex-col", style: { gap: u }, children: [
          (o == null ? void 0 : o.options.message) && /* @__PURE__ */ m("p", { style: { fontSize: d }, className: "text-[color:var(--ui-text-muted)] leading-relaxed", children: o.options.message }),
          (o == null ? void 0 : o.kind) === "confirm" && o.options.suppressKey && /* @__PURE__ */ m(
            _i,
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
const Xc = 500, Zc = 250, Qc = 5, mt = 88, oi = 4;
function eu(n, e) {
  const t = n.querySelectorAll("circle")[1], r = 2 * Math.PI * 40;
  t.style.strokeDasharray = String(r), t.style.strokeDashoffset = String(r);
  const o = performance.now(), i = (s) => {
    const a = s - o, l = Math.min(a / e, 1);
    t.style.strokeDashoffset = String(r * (1 - l)), l < 1 && requestAnimationFrame(i);
  };
  requestAnimationFrame(i);
}
function tu({ x: n, y: e, ms: t }) {
  const r = D(null), o = Yr();
  return oe(() => {
    r.current && eu(r.current, t);
  }, [t]), Gr(
    /* @__PURE__ */ m(
      "div",
      {
        style: {
          position: "fixed",
          left: n - mt / 2,
          top: e - mt / 2,
          width: mt,
          height: mt,
          zIndex: 99999,
          pointerEvents: "none"
        },
        children: /* @__PURE__ */ z("svg", { ref: r, width: mt, height: mt, viewBox: `0 0 ${mt} ${mt}`, children: [
          /* @__PURE__ */ m(
            "circle",
            {
              cx: mt / 2,
              cy: mt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(0,0,0,0.45)",
              strokeWidth: oi + 2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ m(
            "circle",
            {
              cx: mt / 2,
              cy: mt / 2,
              r: 40,
              fill: "none",
              stroke: "rgba(255,255,255,0.85)",
              strokeWidth: oi,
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
function em() {
  return { "data-no-longpress": "true" };
}
function nu(n) {
  const e = n.tagName;
  return !!(e === "INPUT" || e === "TEXTAREA" || e === "SELECT" || e === "BUTTON" || n.isContentEditable || n.closest("[data-no-longpress]") || n.closest("button, input, select, textarea"));
}
function tm({
  children: n,
  showRing: e = !0,
  longPressMs: t = Xc,
  targetSelector: r = "[data-context-menu]",
  shouldStartLongPress: o,
  onLongPress: i
}) {
  const [s, a] = ee(null), l = ji(), c = D(null), u = D(null), d = D({ x: 0, y: 0, target: null }), f = D(!1), h = Math.min(Zc, t * 0.5), p = D(o);
  p.current = o;
  const g = D(i);
  return g.current = i, oe(() => {
    if (!tt || !l) return;
    const v = (k) => {
      if (!po(k.pointerType) || k.button !== 0) return;
      const w = k.target;
      if (!w.closest(r) || (p.current ? !p.current(w) : nu(w))) return;
      const N = k.clientX, O = k.clientY;
      d.current = { x: N, y: O, target: k.target }, f.current = !0, e && (u.current = setTimeout(() => a({ x: N, y: O }), h)), c.current = setTimeout(() => {
        if (!f.current) return;
        u.current && (clearTimeout(u.current), u.current = null), a(null);
        const S = d.current.target;
        if (!S) return;
        const C = g.current;
        if (C) {
          C(S, N, O);
          return;
        }
        const T = new MouseEvent("contextmenu", {
          bubbles: !0,
          cancelable: !0,
          clientX: N,
          clientY: O,
          button: 2,
          view: window
        });
        S.dispatchEvent(T);
      }, t);
    }, y = (k) => {
      if (!f.current || c.current === null) return;
      const w = k.clientX - d.current.x, N = k.clientY - d.current.y;
      Math.sqrt(w * w + N * N) > Qc && (clearTimeout(c.current), c.current = null, u.current && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    }, b = () => {
      c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null);
    }, x = (k) => {
      po(k.pointerType) && (c.current !== null && (clearTimeout(c.current), c.current = null), u.current !== null && (clearTimeout(u.current), u.current = null), f.current = !1, a(null));
    };
    return l == null || l.addEventListener("pointerdown", v), l.addEventListener("pointermove", y), l.addEventListener("pointerup", b), l.addEventListener("pointercancel", b), l.addEventListener("pointerleave", x), () => {
      l.removeEventListener("pointerdown", v), l.removeEventListener("pointermove", y), l.removeEventListener("pointerup", b), l == null || l.removeEventListener("pointercancel", b), l == null || l.removeEventListener("pointerleave", x), c.current !== null && clearTimeout(c.current), u.current !== null && clearTimeout(u.current);
    };
  }, [e, t, h, r]), /* @__PURE__ */ z(Tn, { children: [
    n,
    e && s && /* @__PURE__ */ m(tu, { x: s.x, y: s.y, ms: t - h })
  ] });
}
function nm() {
  const n = ja();
  return Va ? n === null || po(n) : !1;
}
const ru = {
  border: "1px solid #d4d4d8",
  background: "rgba(255,255,255,0.94)",
  color: "#52525b",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
}, ou = {
  border: "2px solid #2563eb",
  background: "#2563eb",
  color: "#fff",
  boxShadow: "0 4px 16px rgba(37,99,235,0.4)"
}, iu = {
  border: "1px solid #f59e0b",
  background: "rgba(255, 251, 235, 0.94)",
  color: "#b45309",
  boxShadow: "0 2px 8px rgba(0,0,0,0.14)"
};
function rm({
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
        ...e ? iu : n ? ou : ru,
        ...t
      },
      ...s,
      children: i
    }
  );
}
const su = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], au = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function om({ selected: n, onChange: e, theme: t, showChips: r = !0, className: o = "", initialView: i }) {
  const s = bt(), a = t ?? (s == null ? void 0 : s.mode) ?? "light", l = /* @__PURE__ */ new Date(), c = (() => {
    if (!i) return l;
    const R = /* @__PURE__ */ new Date(i + "T00:00:00");
    return isNaN(R.getTime()) ? l : R;
  })(), u = Nt(l.getFullYear(), l.getMonth(), l.getDate()), [d, f] = ee(c.getFullYear()), [h, p] = ee(c.getMonth()), [g, v] = ee("days"), [y, b] = ee(null), [x, k] = ee(() => Nt(c.getFullYear(), c.getMonth(), c.getDate())), w = D(/* @__PURE__ */ new Map()), N = D(/* @__PURE__ */ new Map()), O = D(/* @__PURE__ */ new Map()), S = D(null), C = D(null), T = D(null), I = Le(() => new Set(n), [n]), P = (R) => {
    I.has(R) ? e(n.filter((B) => B !== R)) : e([...n, R]);
  }, W = (R) => {
    const B = n.indexOf(R);
    T.current = { index: Math.max(B, 0), removedKey: R }, P(R);
  }, K = Le(() => {
    const R = en(d, h), B = new Date(d, h, 1).getDay(), de = [];
    for (let ce = 0; ce < B; ce++) de.push({ key: `pad-${ce}`, day: 0, empty: !0 });
    for (let ce = 1; ce <= R; ce++) de.push({ key: Nt(d, h, ce), day: ce, empty: !1 });
    return de;
  }, [d, h]), j = `${d}-${String(h + 1).padStart(2, "0")}-`, L = (R) => R.startsWith(j), H = n.find(L), $ = L(x) ? x : L(u) ? u : H ?? Nt(d, h, 1), G = (R) => {
    const B = w.current.get(R);
    return B ? (B.focus(), !0) : !1;
  };
  oe(() => {
    if (g !== "days") return;
    const R = S.current;
    if (!R) return;
    const B = w.current.get(R);
    B && (S.current = null, B.focus());
  }, [g, d, h, K]), oe(() => {
    if (g !== "months") return;
    const R = C.current;
    if (R == null) return;
    const B = N.current.get(R);
    B && (C.current = null, B.focus());
  }, [g, d, h]), oe(() => {
    const R = T.current;
    if (!R || n.includes(R.removedKey)) return;
    T.current = null;
    const B = n[Math.min(R.index, n.length - 1)], de = B != null ? O.current.get(B) : void 0;
    if (de) {
      de.focus();
      return;
    }
    if (g === "days") {
      const ce = L(R.removedKey) ? R.removedKey : $;
      ce !== x && k(ce);
      const pt = w.current.get(ce);
      pt && pt.focus();
    } else {
      const ce = N.current.get(h);
      ce && ce.focus();
    }
  }, [n, g, d, h, x, $]);
  const Me = (R) => f((B) => Math.max(yt, Math.min(vt, B + R))), ae = (R) => {
    const B = cs(d, h, R);
    if (B.year === d && B.month === h) return;
    const de = Gt($), ce = Math.min((de == null ? void 0 : de.day) ?? 1, en(B.year, B.month));
    f(B.year), p(B.month), k(Nt(B.year, B.month, ce));
  }, re = () => {
    if (y === null) return;
    const R = parseInt(y, 10);
    !isNaN(R) && R >= yt && R <= vt && f(R), b(null);
  }, Ie = () => {
    C.current = h, v("months");
  }, Ze = (R) => {
    p(R), v("days");
    const B = `${d}-${String(R + 1).padStart(2, "0")}-`;
    let ce = n.find((pt) => pt.startsWith(B)) ?? (d === l.getFullYear() && R === l.getMonth() ? u : Nt(d, R, 1));
    Gt(ce) || (ce = Nt(d, R, 1)), k(ce), S.current = ce;
  }, _e = () => {
    f(l.getFullYear()), p(l.getMonth()), v("days"), k(u), S.current = u;
  }, X = (R) => {
    const B = Gt(R);
    B && (k(R), B.year !== d || B.month !== h ? (S.current = R, f(B.year), p(B.month)) : G(R));
  }, J = (R, B) => {
    if (R.altKey || R.ctrlKey || R.metaKey || !pc(R.key)) return;
    R.preventDefault();
    const de = mc(B, R.key, { shiftKey: R.shiftKey });
    de !== B && X(de);
  }, Q = (R) => n.some((B) => B.startsWith(`${d}-${String(R + 1).padStart(2, "0")}`)), se = wt(), Ne = q(4, 8, se), U = q(16, 20, se), he = q(10, 11, se), ke = q(6, 8, se), ge = q(12, 14, se), Oe = q(6, 10, se), xe = q(12, 14, se), E = q(8, 12, se), Z = q(10, 12, se), ye = q(6, 10, se), ue = q(2, 6, se), at = q(64, 80, se), Ye = { padding: Ne }, Te = { width: U, height: U }, ze = { fontSize: he, paddingTop: ke, paddingBottom: ke }, Je = { fontSize: ge, paddingTop: Oe, paddingBottom: Oe }, we = { fontSize: xe, paddingTop: E, paddingBottom: E }, Qe = { fontSize: Z, padding: `${ue}px ${ye}px` }, lt = "bg-[var(--ui-date-selected-bg)] text-[color:var(--ui-date-selected-text)] hover:bg-[var(--ui-date-selected-hover-bg)]", qe = "text-[color:var(--ui-text)] hover:bg-[var(--ui-card-hover)]";
  return /* @__PURE__ */ z("div", { "data-mode": a, "data-accent": s == null ? void 0 : s.accent, "data-surface": s == null ? void 0 : s.surface, className: `border rounded-lg overflow-hidden w-full border-[color:var(--ui-border-strong)] bg-[var(--ui-date-body-bg)] text-[color:var(--ui-text)] ${o}`, children: [
    /* @__PURE__ */ z("div", { className: "flex items-center justify-between px-3 py-2 border-b bg-[var(--ui-date-header-bg)] text-[color:var(--ui-date-header-text)] border-[color:var(--ui-border)]", children: [
      /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? Me(-1) : ae(-1),
          style: Ye,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Previous year" : "Previous month",
          children: /* @__PURE__ */ m(ol, { style: Te })
        }
      ),
      g === "days" ? /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: Ie,
          "aria-label": `${Wn(d, h)} — select year and month`,
          className: "text-sm font-semibold rounded px-2 py-0.5 transition-colors text-[color:var(--ui-date-header-text)] hover:bg-[var(--ui-date-header-hover)]",
          children: Wn(d, h)
        }
      ) : /* @__PURE__ */ m(
        "input",
        {
          type: "text",
          inputMode: "numeric",
          "aria-label": "Year",
          value: y ?? String(d),
          onChange: (R) => b(R.target.value.replace(/\D/g, "").slice(0, 4)),
          onFocus: (R) => R.target.select(),
          onBlur: re,
          onKeyDown: (R) => {
            R.key === "Enter" && (R.preventDefault(), re()), R.key === "Escape" && b(null);
          },
          style: { width: at },
          className: "text-sm text-center font-semibold rounded outline-none py-0.5 bg-[var(--ui-date-header-hover)] text-[color:var(--ui-date-header-text)] ui-touch-editable"
        }
      ),
      /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: () => g === "months" ? Me(1) : ae(1),
          style: Ye,
          className: "rounded transition-colors text-[color:var(--ui-date-header-muted)] hover:bg-[var(--ui-date-header-hover)] hover:text-[color:var(--ui-date-header-text)]",
          "aria-label": g === "months" ? "Next year" : "Next month",
          children: /* @__PURE__ */ m(Gi, { style: Te })
        }
      )
    ] }),
    /* @__PURE__ */ m("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", className: "ui-visually-hidden", children: Wn(d, h) }),
    g === "months" ? /* @__PURE__ */ z("div", { children: [
      /* @__PURE__ */ m("div", { role: "group", "aria-label": "Months", className: "grid grid-cols-3 text-center", children: au.map((R, B) => /* @__PURE__ */ z(
        "button",
        {
          ref: (de) => {
            de ? N.current.set(B, de) : N.current.delete(B);
          },
          type: "button",
          onClick: () => Ze(B),
          "aria-label": Wn(d, B),
          "aria-current": B === h ? "true" : void 0,
          style: we,
          className: `relative font-medium transition-colors border-b border-[color:var(--ui-border)] ${B === h ? lt : qe}`,
          children: [
            R,
            Q(B) && /* @__PURE__ */ m("span", { className: `absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${B === h ? "bg-[var(--ui-date-selected-text)]" : "bg-[var(--ui-accent-solid)]"}` })
          ]
        },
        R
      )) }),
      /* @__PURE__ */ m("div", { className: "text-center border-t border-[color:var(--ui-border)]", children: /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          onClick: _e,
          style: { paddingTop: Oe, paddingBottom: Oe, fontSize: ge },
          className: "px-3 font-semibold rounded transition-colors text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-card-hover)]",
          children: "Today"
        }
      ) })
    ] }) : /* @__PURE__ */ z(
      "div",
      {
        role: "group",
        "aria-label": Wn(d, h),
        className: "grid grid-cols-7 text-center",
        children: [
          su.map((R) => /* @__PURE__ */ m("div", { "aria-hidden": "true", style: ze, className: "font-semibold uppercase tracking-wider border-b text-[color:var(--ui-text-faint)] border-[color:var(--ui-border)]", children: R }, R)),
          K.map((R) => R.empty ? /* @__PURE__ */ m("div", {}, R.key) : /* @__PURE__ */ m(
            "button",
            {
              ref: (B) => {
                B ? w.current.set(R.key, B) : w.current.delete(R.key);
              },
              type: "button",
              onClick: () => P(R.key),
              onFocus: () => k(R.key),
              onKeyDown: (B) => J(B, R.key),
              tabIndex: R.key === $ ? 0 : -1,
              "aria-pressed": I.has(R.key),
              "aria-current": R.key === u ? "date" : void 0,
              "aria-label": xc(d, h, R.day, { today: R.key === u }),
              style: Je,
              className: `font-medium transition-colors border-b border-[color:var(--ui-border)] ${I.has(R.key) ? lt : qe}`,
              children: R.day
            },
            R.key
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
      /* @__PURE__ */ m("div", { className: "flex flex-wrap gap-1", children: n.map((R) => {
        const B = /* @__PURE__ */ new Date(R + "T00:00:00"), de = B.getFullYear() === l.getFullYear() ? B.toLocaleString("default", { month: "short", day: "numeric" }) : B.toLocaleString("default", { month: "short", day: "numeric", year: "numeric" });
        return /* @__PURE__ */ z(
          "button",
          {
            ref: (ce) => {
              ce ? O.current.set(R, ce) : O.current.delete(R);
            },
            type: "button",
            onClick: () => W(R),
            "aria-label": `Remove ${de} — ${yc(R)}`,
            style: Qe,
            className: "inline-flex items-center gap-1 rounded font-medium cursor-pointer transition-colors bg-[var(--ui-date-chip-bg)] text-[color:var(--ui-date-chip-text)] hover:bg-[var(--ui-date-chip-hover-bg)]",
            children: [
              de,
              /* @__PURE__ */ m("span", { className: "leading-none text-[color:var(--ui-text-muted)]", "aria-hidden": "true", children: "×" })
            ]
          },
          R
        );
      }) })
    ] })
  ] });
}
function im({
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
  const h = (k) => e instanceof Set ? e.has(k) : e.includes(k), p = wt(), g = q(12, 16, p), v = q(8, 12, p), y = q(12, 14, p), b = q(16, 20, p), x = r != null || o != null;
  return /* @__PURE__ */ z("div", { className: f, ...d ? { "data-theme": d } : {}, children: [
    x && /* @__PURE__ */ z("div", { className: "flex items-center justify-between ui-checklist-header", children: [
      r != null && /* @__PURE__ */ m("span", { className: "ui-checklist-title", children: r }),
      o != null && /* @__PURE__ */ m("button", { type: "button", disabled: c, onClick: o, className: "ui-checklist-toggleall", children: s ?? (i ? "Deselect all" : "Select all") })
    ] }),
    /* @__PURE__ */ z(
      "div",
      {
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: l ? { maxHeight: l, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const w = h(k.id), N = /* @__PURE__ */ m(Ha, { checked: w, size: b });
            return /* @__PURE__ */ z(
              "button",
              {
                type: "button",
                disabled: c,
                onClick: () => t(k.id),
                "aria-pressed": w,
                className: `ui-checklist-item ${w ? "ui-checklist-item-checked" : ""}`,
                style: { padding: `${v}px ${g}px`, fontSize: y },
                ...k.dataProps,
                children: [
                  u === "leading" && N,
                  k.leading != null && /* @__PURE__ */ m("span", { className: "ui-checklist-leading", children: k.leading }),
                  /* @__PURE__ */ m("span", { className: "ui-checklist-label", children: k.label }),
                  k.secondary != null && /* @__PURE__ */ m("span", { className: "ui-checklist-secondary", children: k.secondary }),
                  u === "trailing" && /* @__PURE__ */ m("span", { className: "ml-auto flex shrink-0", children: N })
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
function sm({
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
  const f = wt(), h = l ? 10 : q(12, 16, f), p = l ? 6 : q(8, 12, f), g = l ? 12 : q(12, 14, f), v = l ? 14 : q(16, 20, f), y = Gn(), b = Gn(), x = i ?? (r != null ? b : void 0);
  return /* @__PURE__ */ z("div", { className: d, ...u ? { "data-theme": u } : {}, children: [
    r != null && /* @__PURE__ */ m("div", { className: "flex items-center justify-between ui-checklist-header", children: /* @__PURE__ */ m("span", { id: b, className: "ui-checklist-title", children: r }) }),
    /* @__PURE__ */ z(
      "div",
      {
        role: "radiogroup",
        "aria-label": x ? void 0 : o,
        "aria-labelledby": x,
        className: `ui-checklist scrollbar-custom ${c ? "ui-checklist-disabled" : ""}`,
        style: a ? { maxHeight: a, overflowY: "auto" } : void 0,
        children: [
          n.map((k) => {
            const w = e === k.id;
            return /* @__PURE__ */ z(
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
                      name: y,
                      value: String(k.id),
                      checked: w,
                      disabled: c,
                      onChange: () => t(k.id)
                    }
                  ),
                  /* @__PURE__ */ m("span", { className: "ui-radio-circle", style: { width: v, height: v }, "aria-hidden": !0, children: w && /* @__PURE__ */ m("span", { className: "ui-radio-dot" }) }),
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
const am = ({
  className: n,
  children: e,
  reference: t,
  placement: r = "top",
  anchorMode: o = "visible",
  offset: i = 8
}) => {
  const s = Io(), { refs: a, floatingStyles: l } = xl({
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
          var b;
          if (o !== "visible") return {};
          const u = (b = c.elements.floating.ownerDocument) == null ? void 0 : b.defaultView;
          if (!u) return {};
          const d = c.rects.reference, f = Math.max(d.x, 0), h = Math.max(d.y, 0), p = Math.min(d.x + d.width, u.innerWidth), g = Math.min(d.y + d.height, u.innerHeight);
          if (p <= f || g <= h) return {};
          const v = r === "left" ? p - (d.x + d.width) : r === "right" ? f - d.x : 0, y = r === "top" ? h - d.y : r === "bottom" ? g - (d.y + d.height) : 0;
          return { x: c.x + v, y: c.y + y };
        }
      },
      wl(i),
      kl({ padding: 8 }),
      Sl({ padding: 8 }),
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
    whileElementsMounted: bl
  });
  return gt(() => {
    t && a.setReference(t);
  }, [t, a]), /* @__PURE__ */ z(Tn, { children: [
    !t && /* @__PURE__ */ m("div", { ref: a.setReference, className: "ui-chrome-anchor", "aria-hidden": !0 }),
    s && Gr(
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
}, lu = 250;
function cu(n, e, t) {
  const [r, o] = je.useState(null), [i, s] = je.useState(!1), a = je.useRef(null), l = je.useRef(t);
  l.current = t;
  const c = je.useCallback(() => {
    var f;
    const d = (f = e.current) == null ? void 0 : f[l.current];
    d && o({ left: d.offsetLeft, width: d.offsetWidth });
  }, [e]);
  je.useLayoutEffect(() => {
    c();
  }, [t, c]), je.useLayoutEffect(() => {
    const d = n.current;
    if (!d) return;
    const f = () => {
      s(!0), a.current && clearTimeout(a.current), a.current = setTimeout(() => s(!1), lu), c();
    }, h = new ResizeObserver(f);
    h.observe(d);
    for (const p of e.current ?? []) p && h.observe(p);
    return () => {
      h.disconnect(), a.current && (clearTimeout(a.current), a.current = null);
    };
  }, [n, e, c]);
  const u = je.useMemo(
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
function Xr() {
  const n = wt(), e = tt, t = e ? q(28, 40, n) : 28, r = e ? q(28, 40, n) : 28, o = e ? q(10, 14, n) : 10, i = e ? q(10, 14, n) : 10, s = e ? q(8, 10, n) : 8;
  return {
    toggle: { width: t, height: t },
    control: { height: r, padding: `0 ${o}px`, fontSize: i },
    input: { height: r, padding: `0 ${s}px`, fontSize: tt ? "max(16px, 1rem)" : i }
  };
}
const lm = tt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-24" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider shrink-0 w-16", uu = tt ? "h-10 px-3.5 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-2 transition-colors" : "h-7 px-2.5 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-30 flex items-center gap-1.5 transition-colors", br = tt ? "h-10 px-3 text-sm font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-1 transition-colors" : "h-7 px-2 text-[10px] font-medium rounded bg-[var(--ui-btn-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-item-hover-bg)] disabled:opacity-25 flex items-center gap-0.5 transition-colors", du = "hover:bg-[var(--ui-danger-hover-bg)] hover:text-[color:var(--ui-danger-hover-text)]", cm = tt ? "h-10 w-10 rounded border flex items-center justify-center disabled:opacity-25 transition-colors" : "h-7 w-7 rounded border flex items-center justify-center disabled:opacity-25 transition-colors", um = "bg-[var(--ui-accent-selected-bg)] border-[var(--ui-border-strong)] text-[color:var(--ui-accent-selected-text)]", dm = "bg-[var(--ui-btn-bg)] border-[color:var(--ui-input-border)] text-[color:var(--ui-text-faint)] hover:bg-[var(--ui-item-hover-bg)]", fu = tt ? "h-10 px-2.5 text-sm bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30" : "h-7 px-2 text-[10px] bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[color:var(--ui-input-text)] placeholder:text-[color:var(--ui-text-disabled)] outline-none focus:border-[var(--ui-input-focus-border)] disabled:opacity-30", fm = tt ? "w-14 h-9 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-sm text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50" : "w-10 h-6 bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] rounded text-[11px] text-center text-[color:var(--ui-input-text)] outline-none focus:border-[var(--ui-input-focus-border)] shrink-0 read-only:opacity-50", xs = tt ? "w-px h-7 bg-[var(--ui-sep)] mx-1" : "w-px h-5 bg-[var(--ui-sep)] mx-0.5", hu = "inline-flex rounded-[var(--ui-radius-btn)] overflow-hidden border border-[var(--ui-border-strong)]", pu = tt ? "h-10 px-3 text-sm rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1" : "h-7 px-2.5 text-[10px] rounded bg-[var(--ui-input-bg)] border border-[color:var(--ui-input-border)] text-[color:var(--ui-input-text)] hover:border-[var(--ui-input-focus-border)] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-between gap-1", wr = ({ onClick: n, disabled: e, title: t, className: r = uu, children: o }) => {
  const i = Xr();
  return /* @__PURE__ */ m(Yt, { content: t, children: /* @__PURE__ */ m("button", { onClick: n, disabled: e, "aria-label": t, style: i.control, className: `${r} ${e ? "disabled:opacity-30 disabled:pointer-events-none" : ""}`, children: o }) });
}, kr = {
  wrap: "border-[color:var(--ui-border-strong)] bg-[var(--ui-seg-track-bg)]",
  pill: "bg-[var(--ui-seg-pill)]",
  active: "text-[color:var(--ui-accent-pill-text)]",
  idle: "text-[color:var(--ui-text-muted)] hover:text-[color:var(--ui-text-strong)] hover:bg-[var(--ui-seg-hover)]"
}, hm = ({ value: n, options: e, onChange: t, disabled: r, active: o, stretch: i, dense: s, variant: a = "chrome", theme: l, tablist: c, iconCollapse: u = !1, iconWithLabel: d = !0, ariaLabel: f }) => {
  const h = bt(), p = l ?? _a(h), g = l === "blue" || l === "emerald" ? l : (h == null ? void 0 : h.accent) ?? "zinc", v = { "data-mode": p === "dark" ? "dark" : "light", "data-accent": g }, y = Xr(), b = wt(), x = s && !tt ? 24 : y.control.height, k = Oo({ px: 12, py: 6, fs: 12 }, { px: 16, py: 10, fs: 14 }), w = tt ? k : { padding: "0 12px", fontSize: 12, height: s ? 20 : 24 }, N = (I) => o ? o(I) : n === I, O = je.useRef(null), S = je.useRef([]), C = Math.max(0, e.findIndex((I) => N(I.v))), T = cu(O, S, C);
  return a === "track" ? /* @__PURE__ */ z(
    "div",
    {
      ref: O,
      role: c ? "tablist" : "group",
      "aria-label": f,
      ...v,
      className: `relative inline-flex items-center rounded-[var(--ui-radius-btn)] border p-0.5 ${tt ? "" : s ? "h-[26px]" : "h-[30px]"} ${i ? "w-full" : ""} ${kr.wrap}`,
      children: [
        T.style && /* @__PURE__ */ m(
          "span",
          {
            "aria-hidden": !0,
            className: `absolute rounded-[var(--ui-radius-inset)] ${kr.pill} ${T.motionClass}`,
            style: { ...T.style, top: 2, bottom: 2 }
          }
        ),
        e.map((I, P) => {
          const W = N(I.v), K = u && !!I.icon;
          return /* @__PURE__ */ m(
            "button",
            {
              ref: (j) => {
                S.current[P] = j;
              },
              ...I.dataProps,
              type: "button",
              disabled: r,
              onClick: () => t(I.v),
              title: I.title,
              role: c ? "tab" : void 0,
              "aria-selected": c ? W : void 0,
              "aria-pressed": c ? void 0 : W,
              "aria-label": I.ariaLabel ?? (I.l ? void 0 : I.title),
              style: w,
              className: `relative z-10 inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[var(--ui-radius-inset)] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${K ? "group gap-0" : "gap-1.5"} ${i ? "flex-1" : ""} ${W ? kr.active : kr.idle}`,
              children: /* @__PURE__ */ m(
                Ya,
                {
                  icon: I.icon,
                  collapse: K,
                  iconWithLabel: d,
                  active: W,
                  gap: q(6, 8, b),
                  children: I.l
                }
              )
            },
            I.v
          );
        })
      ]
    }
  ) : (
    /* Self-scope the chrome track too (the track variant already does): a
       chrome Seg can live in a PORTAL (FloatingChrome), where the app's
       data-mode/data-accent ancestors do not exist — without these attrs the
       selected pill's accent tokens resolve to nothing. */
    /* @__PURE__ */ z("div", { ref: O, ...v, className: `relative ${hu} bg-[var(--ui-seg-track-bg)]${i ? " w-full" : ""}`, children: [
      T.style && /* @__PURE__ */ m(
        "span",
        {
          "aria-hidden": !0,
          className: `absolute bg-[var(--ui-accent-pill-bg)] ${T.motionClass}`,
          style: { ...T.style, top: 0, bottom: 0 }
        }
      ),
      e.map((I, P) => {
        const W = N(I.v);
        return /* @__PURE__ */ z(
          "button",
          {
            ref: (K) => {
              S.current[P] = K;
            },
            ...I.dataProps,
            disabled: r,
            onClick: () => t(I.v),
            title: I.title,
            style: { ...y.control, height: x },
            className: `relative z-10 font-medium transition-colors disabled:opacity-30 ${i ? "flex-1" : ""} ${W ? "text-[color:var(--ui-accent-pill-text)]" : "text-[color:var(--ui-text-muted)] hover:bg-[var(--ui-accent-hover-bg)]"} ${I.v !== e[e.length - 1].v ? "border-r border-[var(--ui-border)]" : ""}`,
            children: [
              I.icon,
              I.l
            ]
          },
          I.v
        );
      })
    ] })
  );
}, pm = ({ children: n }) => /* @__PURE__ */ z("div", { className: "flex items-center gap-2 min-w-max", children: [
  /* @__PURE__ */ m("span", { className: tt ? "text-xs font-semibold text-[color:var(--ui-label)] uppercase tracking-wider" : "text-[9px] font-semibold text-[color:var(--ui-label)] uppercase tracking-wider", children: n }),
  /* @__PURE__ */ m("div", { className: "h-px bg-[var(--ui-sep)]", style: { minWidth: 24, flex: 1 } })
] }), mu = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider mb-1", gu = "text-[10px] font-medium text-[color:var(--ui-label)] uppercase tracking-wider w-28 shrink-0", mm = ({ label: n, children: e, tall: t }) => /* @__PURE__ */ z("div", { className: t ? "flex flex-col gap-1 py-0.5" : "flex items-center gap-2 py-0.5", children: [
  n && /* @__PURE__ */ m("span", { className: t ? mu : gu, children: n }),
  e
] }), gm = ({ leading: n, trailing: e, className: t = "" }) => /* @__PURE__ */ z("div", { className: `flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[var(--ui-card-bg)] border border-[color:var(--ui-card-border)] min-w-0 ${t}`, children: [
  n,
  e && /* @__PURE__ */ m("div", { className: "ml-auto flex flex-wrap items-center justify-end gap-1", children: e })
] }), ym = ({ readOnly: n, onDuplicate: e, onRemove: t, onMove: r, compact: o }) => (
  // One unbreakable cluster: when a header's trailing wraps, the move pair and
  // the duplicate/delete pair stay together (no orphaned icons on a line).
  /* @__PURE__ */ z("div", { className: "flex items-center gap-1 shrink-0", children: [
    /* @__PURE__ */ m(wr, { onClick: () => r(-1), disabled: n, title: "Move up", className: br, children: /* @__PURE__ */ m(il, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m(wr, { onClick: () => r(1), disabled: n, title: "Move down", className: br, children: /* @__PURE__ */ m(sl, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m(wr, { onClick: e, disabled: n, title: "Duplicate", className: br, children: /* @__PURE__ */ m(al, { className: "w-2.5 h-2.5" }) }),
    /* @__PURE__ */ m("div", { className: xs }),
    /* @__PURE__ */ m(wr, { onClick: t, disabled: n, title: "Delete", className: `${br} ${du}`, children: /* @__PURE__ */ m(ll, { className: "w-2.5 h-2.5" }) })
  ] })
);
var ii = Object.defineProperty, yu = (n, e) => {
  let t = {};
  for (var r in n) ii(t, r, {
    get: n[r],
    enumerable: !0
  });
  return ii(t, Symbol.toStringTag, { value: "Module" }), t;
};
function Ge(n) {
  this.content = n;
}
Ge.prototype = {
  constructor: Ge,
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
    return o == -1 ? i.push(t || n, e) : (i[o + 1] = e, t && (i[o] = t)), new Ge(i);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new Ge(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new Ge([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new Ge(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), o = r.content.slice(), i = r.find(n);
    return o.splice(i == -1 ? o.length : i, 0, e, t), new Ge(o);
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
    return n = Ge.from(n), n.size ? new Ge(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = Ge.from(n), n.size ? new Ge(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = Ge.from(n);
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
Ge.from = function(n) {
  if (n instanceof Ge) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new Ge(e);
};
function bs(n, e, t) {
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
      return l && l < s.length && l < a.length && Ss(s.charCodeAt(l - 1)) && ks(s.charCodeAt(l)) && t--, t;
    }
    if (o.content.size || i.content.size) {
      let s = bs(o.content, i.content, t + 1);
      if (s != null)
        return s;
    }
    t += o.nodeSize;
  }
}
function ws(n, e, t, r) {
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
      return d && f && d < c.length && Ss(c.charCodeAt(d - 1)) && ks(c.charCodeAt(d)) && (t++, r++), { a: t, b: r };
    }
    if (s.content.size || a.content.size) {
      let c = ws(s.content, a.content, t - 1, r - 1);
      if (c)
        return c;
    }
    t -= l, r -= l;
  }
}
function ks(n) {
  return n >= 56320 && n < 57344;
}
function Ss(n) {
  return n >= 55296 && n < 56320;
}
class F {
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
    return new F(o, this.size + e.size);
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
    return new F(r, o);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? F.empty : e == 0 && t == this.content.length ? this : new F(this.content.slice(e, t));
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
    return o[e] = t, new F(o, i);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new F([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new F(this.content.concat(e), this.size + e.nodeSize);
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
    return bs(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return ws(this, e, t, r);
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
      let o = this.child(t), i = r + o.nodeSize;
      if (i >= e)
        return i == e ? Sr(t + 1, i) : Sr(t, r);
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
      return F.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return F.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return F.empty;
    let t, r = 0;
    for (let o = 0; o < e.length; o++) {
      let i = e[o];
      r += i.nodeSize, o && i.isText && e[o - 1].sameMarkup(i) ? (t || (t = e.slice(0, o)), t[t.length - 1] = i.withText(t[t.length - 1].text + i.text)) : t && t.push(i);
    }
    return new F(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return F.empty;
    if (e instanceof F)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new F([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
F.empty = new F([], 0);
const oo = { index: 0, offset: 0 };
function Sr(n, e) {
  return oo.index = n, oo.offset = e, oo;
}
function Fr(n, e) {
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
      if (!Fr(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !Fr(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let Ee = class xo {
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
    return this == e || this.type == e.type && Fr(this.attrs, e.attrs);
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
      return xo.none;
    if (e instanceof xo)
      return [e];
    let t = e.slice();
    return t.sort((r, o) => r.type.rank - o.type.rank), t;
  }
};
Ee.none = [];
class Qn extends Error {
}
class _ {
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
    let r = Ms(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new _(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new _(Cs(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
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
      return _.empty;
    let r = t.openStart || 0, o = t.openEnd || 0;
    if (typeof r != "number" || typeof o != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new _(F.fromJSON(e, t.content), r, o);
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
    return new _(e, r, o);
  }
}
_.empty = new _(F.empty, 0, 0);
function Cs(n, e, t) {
  let { index: r, offset: o } = n.findIndex(e), i = n.maybeChild(r), { index: s, offset: a } = n.findIndex(t);
  if (o == e || i.isText) {
    if (a != t && !n.child(s).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != s)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, i.copy(Cs(i.content, e - o - 1, t - o - 1)));
}
function Ms(n, e, t, r, o, i) {
  let { index: s, offset: a } = n.findIndex(e), l = n.maybeChild(s);
  if (a == e || l.isText)
    return i && r <= 0 && o <= 0 && !i.canReplace(s, s, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let c = Ms(l.content, e - a - 1, t, s == 0 ? r - 1 : 0, s == n.childCount - 1 ? o - 1 : 0, l);
  return c && n.replaceChild(s, l.copy(c));
}
function vu(n, e, t) {
  if (t.openStart > n.depth)
    throw new Qn("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Qn("Inconsistent open depths");
  return Ns(n, e, t, 0);
}
function Ns(n, e, t, r) {
  let o = n.index(r), i = n.node(r);
  if (o == e.index(r) && r < n.depth - t.openStart) {
    let s = Ns(n, e, t, r + 1);
    return i.copy(i.content.replaceChild(o, s));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let s = n.parent, a = s.content;
      return Zt(s, a.cut(0, n.parentOffset).append(t.content).append(a.cut(e.parentOffset)));
    } else {
      let { start: s, end: a } = xu(t, n);
      return Zt(i, Es(n, s, a, e, r));
    }
  else return Zt(i, Lr(n, e, r));
}
function Ts(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Qn("Cannot join " + e.type.name + " onto " + n.type.name);
}
function bo(n, e, t) {
  let r = n.node(t);
  return Ts(r, e.node(t)), r;
}
function Xt(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function qn(n, e, t, r) {
  let o = (e || n).node(t), i = 0, s = e ? e.index(t) : o.childCount;
  n && (i = n.index(t), n.depth > t ? i++ : n.textOffset && (Xt(n.nodeAfter, r), i++));
  for (let a = i; a < s; a++)
    Xt(o.child(a), r);
  e && e.depth == t && e.textOffset && Xt(e.nodeBefore, r);
}
function Zt(n, e) {
  if (!n.type.validContent(e))
    throw new Qn("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function Es(n, e, t, r, o) {
  let i = n.depth > o && bo(n, e, o + 1), s = r.depth > o && bo(t, r, o + 1), a = [];
  return qn(null, n, o, a), i && s && e.index(o) == t.index(o) ? (Ts(i, s), Xt(Zt(i, Es(n, e, t, r, o + 1)), a)) : (i && Xt(Zt(i, Lr(n, e, o + 1)), a), qn(e, t, o, a), s && Xt(Zt(s, Lr(t, r, o + 1)), a)), qn(r, null, o, a), new F(a);
}
function Lr(n, e, t) {
  let r = [];
  if (qn(null, n, t, r), n.depth > t) {
    let o = bo(n, e, t + 1);
    Xt(Zt(o, Lr(n, e, t + 1)), r);
  }
  return qn(e, null, t, r), new F(r);
}
function xu(n, e) {
  let t = e.depth - n.openStart, o = e.node(t).copy(n.content);
  for (let i = t - 1; i >= 0; i--)
    o = e.node(i).copy(F.from(o));
  return {
    start: o.resolveNoCache(n.openStart + t),
    end: o.resolveNoCache(o.content.size - n.openEnd - t)
  };
}
class er {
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
      return Ee.none;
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
        return new Br(this, e, r);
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
    return new er(t, r, i);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = si.get(e);
    if (r)
      for (let i = 0; i < r.elts.length; i++) {
        let s = r.elts[i];
        if (s.pos == t)
          return s;
      }
    else
      si.set(e, r = new bu());
    let o = r.elts[r.i] = er.resolve(e, t);
    return r.i = (r.i + 1) % wu, o;
  }
}
class bu {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const wu = 12, si = /* @__PURE__ */ new WeakMap();
class Br {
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
const ku = /* @__PURE__ */ Object.create(null);
let Cn = class wo {
  /**
  @internal
  */
  constructor(e, t, r, o = Ee.none) {
    this.type = e, this.attrs = t, this.marks = o, this.content = r || F.empty;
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
    return this.type == e && Fr(this.attrs, t || e.defaultAttrs || ku) && Ee.sameSet(this.marks, r || Ee.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new wo(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new wo(this.type, this.attrs, this.content, e);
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
      return _.empty;
    let o = this.resolve(e), i = this.resolve(t), s = r ? 0 : o.sharedDepth(t), a = o.start(s), c = o.node(s).content.cut(o.pos - a, i.pos - a);
    return new _(c, o.depth - s, i.depth - s);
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
    return vu(this.resolve(e), this.resolve(t), r);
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
    return er.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return er.resolve(this, e);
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
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), As(this.marks, e);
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
  canReplace(e, t, r = F.empty, o = 0, i = r.childCount) {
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
    this.type.checkContent(this.content), ai(this.type.attrs, this.attrs, "node", this.type.name);
    let e = Ee.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      ai(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!Ee.sameSet(e, this.marks))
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
    let o = F.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, o, r);
  }
};
Cn.prototype.text = void 0;
class Kr extends Cn {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    if (super(e, t, null, o), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : As(this.marks, JSON.stringify(this.text));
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
    return e == this.marks ? this : new Kr(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new Kr(this.type, this.attrs, e, this.marks);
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
function As(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function ai(n, e, t, r) {
  for (let o in e)
    if (!(o in n))
      throw new RangeError(`Unsupported attribute ${o} for ${t} of type ${r}`);
  for (let o in n)
    n[o].validate && n[o].validate(e[o]);
}
class tn {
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
    let r = new Su(e, t);
    if (r.next == null)
      return tn.empty;
    let o = Rs(r);
    r.next && r.err("Unexpected trailing text");
    let i = Ru(Au(o));
    return Iu(i, r), i;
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
        return F.from(a.map((c) => c.createAndFill()));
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
tn.empty = new tn(!0);
class Su {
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
function Rs(n) {
  let e = [];
  do
    e.push(Cu(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Cu(n) {
  let e = [];
  do
    e.push(Mu(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function Mu(n) {
  let e = Eu(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = Nu(n, e);
    else
      break;
  return e;
}
function li(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Nu(n, e) {
  let t = li(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = li(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function Tu(n, e) {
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
function Eu(n) {
  if (n.eat("(")) {
    let e = Rs(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = Tu(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Au(n) {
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
function Is(n, e) {
  return e - n;
}
function ci(n, e) {
  let t = [];
  return r(e), t.sort(Is);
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
function Ru(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(ci(n, 0));
  function t(r) {
    let o = [];
    r.forEach((s) => {
      n[s].forEach(({ term: a, to: l }) => {
        if (!a)
          return;
        let c;
        for (let u = 0; u < o.length; u++)
          o[u][0] == a && (c = o[u][1]);
        ci(n, l).forEach((u) => {
          c || o.push([a, c = []]), c.indexOf(u) == -1 && c.push(u);
        });
      });
    });
    let i = e[r.join(",")] = new tn(r.indexOf(n.length - 1) > -1);
    for (let s = 0; s < o.length; s++) {
      let a = o[s][1].sort(Is);
      i.next.push({ type: o[s][0], next: e[a.join(",")] || t(a) });
    }
    return i;
  }
}
function Iu(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let o = r[t], i = !o.validEnd, s = [];
    for (let a = 0; a < o.next.length; a++) {
      let { type: l, next: c } = o.next[a];
      s.push(l.name), i && !(l.isText || l.hasRequiredAttrs()) && (i = !1), r.indexOf(c) == -1 && r.push(c);
    }
    i && e.err("Only non-generatable nodes (" + s.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function Os(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function zs(n, e) {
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
function Ds(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new zu(n, r, e[r]);
  return t;
}
class Wr {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = Ds(e, r.attrs), this.defaultAttrs = Os(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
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
    return this.contentMatch == tn.empty;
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
    return !e && this.defaultAttrs ? this.defaultAttrs : zs(this.attrs, e);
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
    return new Cn(this, this.computeAttrs(e), F.from(t), Ee.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = F.from(t), this.checkContent(t), new Cn(this, this.computeAttrs(e), t, Ee.setFrom(r));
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
    if (e = this.computeAttrs(e), t = F.from(t), t.size) {
      let s = this.contentMatch.fillBefore(t);
      if (!s)
        return null;
      t = s.append(t);
    }
    let o = this.contentMatch.matchFragment(t), i = o && o.fillBefore(F.empty, !0);
    return i ? new Cn(this, e, t.append(i), Ee.setFrom(r)) : null;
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
    return t ? t.length ? t : Ee.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((i, s) => r[i] = new Wr(i, t, s));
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
function Ou(n, e, t) {
  let r = t.split("|");
  return (o) => {
    let i = o === null ? "null" : typeof o;
    if (r.indexOf(i) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${i}`);
  };
}
class zu {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Ou(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Zr {
  /**
  @internal
  */
  constructor(e, t, r, o) {
    this.name = e, this.rank = t, this.schema = r, this.spec = o, this.attrs = Ds(e, o.attrs), this.excluded = null;
    let i = Os(this.attrs);
    this.instance = i ? new Ee(this, i) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new Ee(this, zs(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), o = 0;
    return e.forEach((i, s) => r[i] = new Zr(i, o++, t, s)), r;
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
class Du {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let o in e)
      t[o] = e[o];
    t.nodes = Ge.from(e.nodes), t.marks = Ge.from(e.marks || {}), this.nodes = Wr.compile(this.spec.nodes, this), this.marks = Zr.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let o in this.nodes) {
      if (o in this.marks)
        throw new RangeError(o + " can not be both a node and a mark");
      let i = this.nodes[o], s = i.spec.content || "", a = i.spec.marks;
      if (i.contentMatch = r[s] || (r[s] = tn.parse(s, this.nodes)), i.inlineContent = i.contentMatch.inlineContent, i.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!i.isInline || !i.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = i;
      }
      i.markSet = a == "_" ? null : a ? ui(this, a.split(" ")) : a == "" || !i.inlineContent ? [] : null;
    }
    for (let o in this.marks) {
      let i = this.marks[o], s = i.spec.excludes;
      i.excluded = s == null ? [i] : s == "" ? [] : ui(this, s.split(" "));
    }
    this.nodeFromJSON = (o) => Cn.fromJSON(this, o), this.markFromJSON = (o) => Ee.fromJSON(this, o), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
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
    else if (e instanceof Wr) {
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
    return new Kr(r, r.defaultAttrs, e, Ee.setFrom(t));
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
function ui(n, e) {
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
function $u(n) {
  return n.tag != null;
}
function Pu(n) {
  return n.style != null;
}
class Mn {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((o) => {
      if ($u(o))
        this.tags.push(o);
      else if (Pu(o)) {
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
    let r = new fi(this, t, !1);
    return r.addAll(e, Ee.none, t.from, t.to), r.finish();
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
    let r = new fi(this, t, !0);
    return r.addAll(e, Ee.none, t.from, t.to), _.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let o = r ? this.tags.indexOf(r) + 1 : 0; o < this.tags.length; o++) {
      let i = this.tags[o];
      if (Bu(e, i.tag) && (i.namespace === void 0 || e.namespaceURI == i.namespace) && (!i.context || t.matchesContext(i.context))) {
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
        r(s = hi(s)), s.mark || s.ignore || s.clearMark || (s.mark = o);
      });
    }
    for (let o in e.nodes) {
      let i = e.nodes[o].spec.parseDOM;
      i && i.forEach((s) => {
        r(s = hi(s)), s.node || s.ignore || s.mark || (s.node = o);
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
    return e.cached.domParser || (e.cached.domParser = new Mn(e, Mn.schemaRules(e)));
  }
}
const $s = {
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
}, Fu = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Ps = { ol: !0, ul: !0 }, tr = 1, ko = 2, Un = 4;
function di(n, e, t) {
  return e != null ? (e ? tr : 0) | (e === "full" ? ko : 0) : n && n.whitespace == "pre" ? tr | ko : t & ~Un;
}
class Cr {
  constructor(e, t, r, o, i, s) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = o, this.options = s, this.content = [], this.activeMarks = Ee.none, this.match = i || (s & Un ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(F.from(e));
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
    if (!(this.options & tr)) {
      let r = this.content[this.content.length - 1], o;
      if (r && r.isText && (o = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let i = r;
        r.text.length == o[0].length ? this.content.pop() : this.content[this.content.length - 1] = i.withText(i.text.slice(0, i.text.length - o[0].length));
      }
    }
    let t = F.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(F.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !$s.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class fi {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let o = t.topNode, i, s = di(null, t.preserveWhitespace, 0) | (r ? Un : 0);
    o ? i = new Cr(o.type, o.attrs, Ee.none, !0, t.topMatch || o.type.contentMatch, s) : r ? i = new Cr(null, null, Ee.none, !0, null, s) : i = new Cr(e.schema.topNodeType, null, Ee.none, !0, null, s), this.nodes = [i], this.find = t.findPositions, this.needsBlock = !1;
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
    let r = e.nodeValue, o = this.top, i = o.options & ko ? "full" : this.localPreserveWS || (o.options & tr) > 0, { schema: s } = this.parser;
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
    Ps.hasOwnProperty(s) && this.parser.normalizeLists && Lu(e);
    let l = this.options.ruleFromNode && this.options.ruleFromNode(e) || (a = this.parser.matchTag(e, this, r));
    e: if (l ? l.ignore : Fu.hasOwnProperty(s))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!l || l.skip || l.closeParent) {
      l && l.closeParent ? this.open = Math.max(0, this.open - 1) : l && l.skip.nodeType && (e = l.skip);
      let c, u = this.needsBlock;
      if ($s.hasOwnProperty(s))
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
      let s = Ee.none;
      for (let a of o.concat(e.marks))
        (i.type ? i.type.allowsMarkType(a.type) : pi(a.type, e.type)) && (s = a.addToSet(s));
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
    let a = di(e, i, s.options);
    s.options & Un && s.content.length == 0 && (a |= Un);
    let l = Ee.none;
    return r = r.filter((c) => (s.type ? s.type.allowsMarkType(c.type) : pi(c.type, e)) ? (l = c.addToSet(l), !1) : !0), this.nodes.push(new Cr(e, t, l, o, null, a)), this.open++, r;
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
      this.localPreserveWS && (this.nodes[t].options |= tr);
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
function Lu(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Ps.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function Bu(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function hi(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function pi(n, e) {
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
const Fs = 65535, Ls = Math.pow(2, 16);
function Ku(n, e) {
  return n + e * Ls;
}
function mi(n) {
  return n & Fs;
}
function Wu(n) {
  return (n - (n & Fs)) / Ls;
}
const Bs = 1, Ks = 2, Ir = 4, Ws = 8;
class So {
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
    return (this.delInfo & Ws) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (Bs | Ir)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Ks | Ir)) > 0;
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
class ft {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && ft.empty)
      return ft.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = mi(e);
    if (!this.inverted)
      for (let o = 0; o < r; o++)
        t += this.ranges[o * 3 + 2] - this.ranges[o * 3 + 1];
    return this.ranges[r * 3] + t + Wu(e);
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
        let p = e == (t < 0 ? l : d) ? null : Ku(a / 3, e - l), g = e == l ? Ks : e == d ? Bs : Ir;
        return (t < 0 ? e != l : e != d) && (g |= Ws), new So(h, g, p);
      }
      o += u - c;
    }
    return r ? e + o : new So(e + o, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, o = mi(t), i = this.inverted ? 2 : 1, s = this.inverted ? 1 : 2;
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
    return new ft(this.ranges, !this.inverted);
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
    return e == 0 ? ft.empty : new ft(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
ft.empty = new ft([]);
class jr {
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
    return new jr(this._maps, this.mirror, e, t);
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
    let e = new jr();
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
    return r ? e : new So(e, o, null);
  }
}
const io = /* @__PURE__ */ Object.create(null);
class rt {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return ft.empty;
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
    let r = io[t.stepType];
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
    if (e in io)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return io[e] = t, t.prototype.jsonID = e, t;
  }
}
class We {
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
    return new We(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new We(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, o) {
    try {
      return We.ok(e.replace(t, r, o));
    } catch (i) {
      if (i instanceof Qn)
        return We.fail(i.message);
      throw i;
    }
  }
}
function Po(n, e, t) {
  let r = [];
  for (let o = 0; o < n.childCount; o++) {
    let i = n.child(o);
    i.content.size && (i = i.copy(Po(i.content, e, i))), i.isInline && (i = e(i, t, o)), r.push(i);
  }
  return F.fromArray(r);
}
class Lt extends rt {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), o = r.node(r.sharedDepth(this.to)), i = new _(Po(t.content, (s, a) => !s.isAtom || !a.type.allowsMarkType(this.mark.type) ? s : s.mark(this.mark.addToSet(s.marks)), o), t.openStart, t.openEnd);
    return We.fromReplace(e, this.from, this.to, i);
  }
  invert() {
    return new St(this.from, this.to, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1);
    return t.deleted && r.deleted || t.pos >= r.pos ? null : new Lt(t.pos, r.pos, this.mark);
  }
  merge(e) {
    return e instanceof Lt && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new Lt(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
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
    return new Lt(t.from, t.to, e.markFromJSON(t.mark));
  }
}
rt.jsonID("addMark", Lt);
class St extends rt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new _(Po(t.content, (o) => o.mark(this.mark.removeFromSet(o.marks)), e), t.openStart, t.openEnd);
    return We.fromReplace(e, this.from, this.to, r);
  }
  invert() {
    return new Lt(this.from, this.to, this.mark);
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
class Bt extends rt {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return We.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return We.fromReplace(e, this.pos, this.pos + 1, new _(F.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let o = 0; o < t.marks.length; o++)
          if (!t.marks[o].isInSet(r))
            return new Bt(this.pos, t.marks[o]);
        return new Bt(this.pos, this.mark);
      }
    }
    return new nn(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Bt(t.pos, this.mark);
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
    return new Bt(t.pos, e.markFromJSON(t.mark));
  }
}
rt.jsonID("addNodeMark", Bt);
class nn extends rt {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return We.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return We.fromReplace(e, this.pos, this.pos + 1, new _(F.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Bt(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new nn(t.pos, this.mark);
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
    return new nn(t.pos, e.markFromJSON(t.mark));
  }
}
rt.jsonID("removeNodeMark", nn);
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
    return this.structure && Co(e, this.from, this.to) ? We.fail("Structure replace would overwrite content") : We.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new ft([this.from, this.to - this.from, this.slice.size]);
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
      let t = this.slice.size + e.slice.size == 0 ? _.empty : new _(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new Ke(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? _.empty : new _(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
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
    return new Ke(t.from, t.to, _.fromJSON(e, t.slice), !!t.structure);
  }
}
Ke.MAP_BIAS = 1;
rt.jsonID("replace", Ke);
class He extends rt {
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
    if (this.structure && (Co(e, this.from, this.gapFrom) || Co(e, this.gapTo, this.to)))
      return We.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return We.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? We.fromReplace(e, this.from, this.to, r) : We.fail("Content does not fit in gap");
  }
  getMap() {
    return new ft([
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
    return new He(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), o = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), i = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || o < t.pos || i > r.pos ? null : new He(t.pos, r.pos, o, i, this.slice, this.insert, this.structure);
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
    return new He(t.from, t.to, t.gapFrom, t.gapTo, _.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
rt.jsonID("replaceAround", He);
function Co(n, e, t) {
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
function ju(n, e, t, r) {
  let o = [], i = [], s, a;
  n.doc.nodesBetween(e, t, (l, c, u) => {
    if (!l.isInline)
      return;
    let d = l.marks;
    if (!r.isInSet(d) && u.type.allowsMarkType(r.type)) {
      let f = Math.max(c, e), h = Math.min(c + l.nodeSize, t), p = r.addToSet(d);
      for (let g = 0; g < d.length; g++)
        d[g].isInSet(p) || (s && s.to == f && s.mark.eq(d[g]) ? s.to = h : o.push(s = new St(f, h, d[g])));
      a && a.to == f ? a.to = h : i.push(a = new Lt(f, h, r));
    }
  }), o.forEach((l) => n.step(l)), i.forEach((l) => n.step(l));
}
function Vu(n, e, t, r) {
  let o = [], i = 0;
  n.doc.nodesBetween(e, t, (s, a) => {
    if (!s.isInline)
      return;
    i++;
    let l = null;
    if (r instanceof Zr) {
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
function Fo(n, e, t, r = t.contentMatch, o = !0) {
  let i = n.doc.nodeAt(e), s = [], a = e + 1;
  for (let l = 0; l < i.childCount; l++) {
    let c = i.child(l), u = a + c.nodeSize, d = r.matchType(c.type);
    if (!d)
      s.push(new Ke(a, u, _.empty));
    else {
      r = d;
      for (let f = 0; f < c.marks.length; f++)
        t.allowsMarkType(c.marks[f].type) || n.step(new St(a, u, c.marks[f]));
      if (o && c.isText && t.whitespace != "pre") {
        let f, h = /\r?\n|\r/g, p;
        for (; f = h.exec(c.text); )
          p || (p = new _(F.from(t.schema.text(" ", t.allowedMarks(c.marks))), 0, 0)), s.push(new Ke(a + f.index, a + f.index + f[0].length, p));
      }
    }
    a = u;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(F.empty, !0);
    n.replace(a, a, new _(l, 0, 0));
  }
  for (let l = s.length - 1; l >= 0; l--)
    n.step(s[l]);
}
function Hu(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Dn(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, o = 0, i = 0; ; --r) {
    let s = n.$from.node(r), a = n.$from.index(r) + o, l = n.$to.indexAfter(r) - i;
    if (r < n.depth && s.canReplace(a, l, t))
      return r;
    if (r == 0 || s.type.spec.isolating || !Hu(s, a, l))
      break;
    a && (o = 1), l < s.childCount && (i = 1);
  }
  return null;
}
function _u(n, e, t) {
  let { $from: r, $to: o, depth: i } = e, s = r.before(i + 1), a = o.after(i + 1), l = s, c = a, u = F.empty, d = 0;
  for (let p = i, g = !1; p > t; p--)
    g || r.index(p) > 0 ? (g = !0, u = F.from(r.node(p).copy(u)), d++) : l--;
  let f = F.empty, h = 0;
  for (let p = i, g = !1; p > t; p--)
    g || o.after(p + 1) < o.end(p) ? (g = !0, f = F.from(o.node(p).copy(f)), h++) : c++;
  n.step(new He(l, c, s, a, new _(u.append(f), d, h), u.size - d, !0));
}
function js(n, e, t = null, r = n) {
  let o = Yu(n, e), i = o && Ju(r, e);
  return i ? o.map(gi).concat({ type: e, attrs: t }).concat(i.map(gi)) : null;
}
function gi(n) {
  return { type: n, attrs: null };
}
function Yu(n, e) {
  let { parent: t, startIndex: r, endIndex: o } = n, i = t.contentMatchAt(r).findWrapping(e);
  if (!i)
    return null;
  let s = i.length ? i[0] : e;
  return t.canReplaceWith(r, o, s) ? i : null;
}
function Ju(n, e) {
  let { parent: t, startIndex: r, endIndex: o } = n, i = t.child(r), s = e.contentMatch.findWrapping(i.type);
  if (!s)
    return null;
  let l = (s.length ? s[s.length - 1] : e).contentMatch;
  for (let c = r; l && c < o; c++)
    l = l.matchType(t.child(c).type);
  return !l || !l.validEnd ? null : s;
}
function qu(n, e, t) {
  let r = F.empty;
  for (let s = t.length - 1; s >= 0; s--) {
    if (r.size) {
      let a = t[s].type.contentMatch.matchFragment(r);
      if (!a || !a.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = F.from(t[s].type.create(t[s].attrs, r));
  }
  let o = e.start, i = e.end;
  n.step(new He(o, i, o, i, new _(r, 0, 0), t.length, !0));
}
function Uu(n, e, t, r, o) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let i = n.steps.length;
  n.doc.nodesBetween(e, t, (s, a) => {
    let l = typeof o == "function" ? o(s) : o;
    if (s.isTextblock && !s.hasMarkup(r, l) && Gu(n.doc, n.mapping.slice(i).map(a), r)) {
      let c = null;
      if (r.schema.linebreakReplacement) {
        let h = r.whitespace == "pre", p = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        h && !p ? c = !1 : !h && p && (c = !0);
      }
      c === !1 && Hs(n, s, a, i), Fo(n, n.mapping.slice(i).map(a, 1), r, void 0, c === null);
      let u = n.mapping.slice(i), d = u.map(a, 1), f = u.map(a + s.nodeSize, 1);
      return n.step(new He(d, f, d + 1, f - 1, new _(F.from(r.create(l, null, s.marks)), 0, 0), 1, !0)), c === !0 && Vs(n, s, a, i), !1;
    }
  });
}
function Vs(n, e, t, r) {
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
function Hs(n, e, t, r) {
  e.forEach((o, i) => {
    if (o.type == o.type.schema.linebreakReplacement) {
      let s = n.mapping.slice(r).map(t + 1 + i);
      n.replaceWith(s, s + 1, e.type.schema.text(`
`));
    }
  });
}
function Gu(n, e, t) {
  let r = n.resolve(e), o = r.index();
  return r.parent.canReplaceWith(o, o + 1, t);
}
function Xu(n, e, t, r, o) {
  let i = n.doc.nodeAt(e);
  if (!i)
    throw new RangeError("No node at given position");
  t || (t = i.type);
  let s = t.create(r, null, o || i.marks);
  if (i.isLeaf)
    return n.replaceWith(e, e + i.nodeSize, s);
  if (!t.validContent(i.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new He(e, e + i.nodeSize, e + 1, e + i.nodeSize - 1, new _(F.from(s), 0, 0), 1, !0));
}
function Rt(n, e, t = 1, r) {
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
function Zu(n, e, t = 1, r) {
  let o = n.doc.resolve(e), i = F.empty, s = F.empty;
  for (let a = o.depth, l = o.depth - t, c = t - 1; a > l; a--, c--) {
    i = F.from(o.node(a).copy(i));
    let u = r && r[c];
    s = F.from(u ? u.type.create(u.attrs, s) : o.node(a).copy(s));
  }
  n.step(new Ke(e, e, new _(i.append(s), t, t), !0));
}
function sn(n, e) {
  let t = n.resolve(e), r = t.index();
  return _s(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function Qu(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let o = 0; o < e.childCount; o++) {
    let i = e.child(o), s = i.type == r ? n.type.schema.nodes.text : i.type;
    if (t = t.matchType(s), !t || !n.type.allowsMarks(i.marks))
      return !1;
  }
  return t.validEnd;
}
function _s(n, e) {
  return !!(n && e && !n.isLeaf && Qu(n, e));
}
function Qr(n, e, t = -1) {
  let r = n.resolve(e);
  for (let o = r.depth; ; o--) {
    let i, s, a = r.index(o);
    if (o == r.depth ? (i = r.nodeBefore, s = r.nodeAfter) : t > 0 ? (i = r.node(o + 1), a++, s = r.node(o).maybeChild(a)) : (i = r.node(o).maybeChild(a - 1), s = r.node(o + 1)), i && !i.isTextblock && _s(i, s) && r.node(o).canReplace(a, a + 1))
      return e;
    if (o == 0)
      break;
    e = t < 0 ? r.before(o) : r.after(o);
  }
}
function ed(n, e, t) {
  let r = null, { linebreakReplacement: o } = n.doc.type.schema, i = n.doc.resolve(e - t), s = i.node().type;
  if (o && s.inlineContent) {
    let u = s.whitespace == "pre", d = !!s.contentMatch.matchType(o);
    u && !d ? r = !1 : !u && d && (r = !0);
  }
  let a = n.steps.length;
  if (r === !1) {
    let u = n.doc.resolve(e + t);
    Hs(n, u.node(), u.before(), a);
  }
  s.inlineContent && Fo(n, e + t - 1, s, i.node().contentMatchAt(i.index()), r == null);
  let l = n.mapping.slice(a), c = l.map(e - t);
  if (n.step(new Ke(c, l.map(e + t, -1), _.empty, !0)), r === !0) {
    let u = n.doc.resolve(c);
    Vs(n, u.node(), u.before(), n.steps.length);
  }
  return n;
}
function td(n, e, t) {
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
function eo(n, e, t = e, r = _.empty) {
  if (e == t && !r.size)
    return null;
  let o = n.resolve(e), i = n.resolve(t);
  return Ys(o, i, r) ? new Ke(e, t, r) : new nd(o, i, r).fit();
}
function Ys(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class nd {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = F.empty;
    for (let o = 0; o <= e.depth; o++) {
      let i = e.node(o);
      this.frontier.push({
        type: i.type,
        match: i.contentMatchAt(e.indexAfter(o))
      });
    }
    for (let o = e.depth; o > 0; o--)
      this.placed = F.from(e.node(o).copy(this.placed));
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
    let l = new _(i, s, a);
    return e > -1 ? new He(r.pos, e, this.$to.pos, this.$to.end(), l, t) : l.size || r.pos != this.$to.pos ? new Ke(r.pos, o.pos, l) : null;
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
        r ? (i = so(this.unplaced.content, r - 1).firstChild, o = i.content) : o = this.unplaced.content;
        let s = o.firstChild;
        for (let a = this.depth; a >= 0; a--) {
          let { type: l, match: c } = this.frontier[a], u, d = null;
          if (t == 1 && (s ? c.matchType(s.type) || (d = c.fillBefore(F.from(s), !1)) : i && l.compatibleContent(i.type)))
            return { sliceDepth: r, frontierDepth: a, parent: i, inject: d };
          if (t == 2 && s && (u = c.findWrapping(s.type)))
            return { sliceDepth: r, frontierDepth: a, parent: i, wrap: u };
          if (i && c.matchType(i.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = so(e, t);
    return !o.childCount || o.firstChild.isLeaf ? !1 : (this.unplaced = new _(e, t + 1, Math.max(r, o.size + t >= e.size - r ? t + 1 : 0)), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, o = so(e, t);
    if (o.childCount <= 1 && t > 0) {
      let i = e.size - t <= t + o.size;
      this.unplaced = new _(_n(e, t - 1, 1), t - 1, i ? t - 1 : r);
    } else
      this.unplaced = new _(_n(e, t, 1), t, r);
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
      let g = a.child(c), v = d.matchType(g.type);
      if (!v)
        break;
      c++, (c > 1 || l == 0 || g.content.size) && (d = v, u.push(Js(g.mark(f.allowedMarks(g.marks)), c == 1 ? l : 0, c == a.childCount ? h : -1)));
    }
    let p = c == a.childCount;
    p || (h = -1), this.placed = Yn(this.placed, t, F.from(u)), this.frontier[t].match = d, p && h < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let g = 0, v = a; g < h; g++) {
      let y = v.lastChild;
      this.frontier.push({ type: y.type, match: y.contentMatchAt(y.childCount) }), v = y.content;
    }
    this.unplaced = p ? e == 0 ? _.empty : new _(_n(s.content, e - 1, 1), e - 1, h < 0 ? s.openEnd : e - 1) : new _(_n(s.content, e, c), s.openStart, s.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !ao(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, o = this.$to.after(r);
    for (; r > 1 && o == this.$to.end(--r); )
      ++o;
    return o;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: o } = this.frontier[t], i = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), s = ao(e, t, o, r, i);
      if (s) {
        for (let a = t - 1; a >= 0; a--) {
          let { match: l, type: c } = this.frontier[a], u = ao(e, a, c, l, !0);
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
    t.fit.childCount && (this.placed = Yn(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let o = e.node(r), i = o.type.contentMatch.fillBefore(o.content, !0, e.index(r));
      this.openFrontierNode(o.type, o.attrs, i);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let o = this.frontier[this.depth];
    o.match = o.match.matchType(e), this.placed = Yn(this.placed, this.depth, F.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(F.empty, !0);
    t.childCount && (this.placed = Yn(this.placed, this.frontier.length, t));
  }
}
function _n(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(_n(n.firstChild.content, e - 1, t)));
}
function Yn(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(Yn(n.lastChild.content, e - 1, t)));
}
function so(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function Js(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, Js(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(F.empty, !0)))), n.copy(r);
}
function ao(n, e, t, r, o) {
  let i = n.node(e), s = o ? n.indexAfter(e) : n.index(e);
  if (s == i.childCount && !t.compatibleContent(i.type))
    return null;
  let a = r.fillBefore(i.content, !0, s);
  return a && !rd(t, i.content, s) ? a : null;
}
function rd(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function od(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function id(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let o = n.doc.resolve(e), i = n.doc.resolve(t);
  if (Ys(o, i, r))
    return n.step(new Ke(e, t, r));
  let s = Us(o, i);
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
    let h = c[f], p = od(h.type);
    if (p && !h.sameMarkup(o.node(Math.abs(a) - 1)))
      u = f;
    else if (p || !h.type.isTextblock)
      break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let h = (f + u + 1) % (r.openStart + 1), p = c[h];
    if (p)
      for (let g = 0; g < s.length; g++) {
        let v = s[(g + l) % s.length], y = !0;
        v < 0 && (y = !1, v = -v);
        let b = o.node(v - 1), x = o.index(v - 1);
        if (b.canReplaceWith(x, x, p.type, p.marks))
          return n.replace(o.before(v), y ? i.after(v) : t, new _(qs(r.content, 0, r.openStart, h), h, r.openEnd));
      }
  }
  let d = n.steps.length;
  for (let f = s.length - 1; f >= 0 && (n.replace(e, t, r), !(n.steps.length > d)); f--) {
    let h = s[f];
    h < 0 || (e = o.before(h), t = i.after(h));
  }
}
function qs(n, e, t, r, o) {
  if (e < t) {
    let i = n.firstChild;
    n = n.replaceChild(0, i.copy(qs(i.content, e + 1, t, r, i)));
  }
  if (e > r) {
    let i = o.contentMatchAt(0), s = i.fillBefore(n).append(n);
    n = s.append(i.matchFragment(s).fillBefore(F.empty, !0));
  }
  return n;
}
function sd(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let o = td(n.doc, e, r.type);
    o != null && (e = t = o);
  }
  n.replaceRange(e, t, new _(F.from(r), 0, 0));
}
function ad(n, e, t) {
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
  let i = Us(r, o);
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
function Us(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let o = r; o >= 0; o--) {
    let i = n.start(o);
    if (i < n.pos - (n.depth - o) || e.end(o) > e.pos + (e.depth - o) || n.node(o).type.spec.isolating || e.node(o).type.spec.isolating)
      break;
    (i == e.start(o) || o == n.depth && o == e.depth && n.parent.inlineContent && e.parent.inlineContent && o && e.start(o - 1) == i - 1) && t.push(o);
  }
  return t;
}
class Nn extends rt {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return We.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in t.attrs)
      r[i] = t.attrs[i];
    r[this.attr] = this.value;
    let o = t.type.create(r, null, t.marks);
    return We.fromReplace(e, this.pos, this.pos + 1, new _(F.from(o), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return ft.empty;
  }
  invert(e) {
    return new Nn(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Nn(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new Nn(t.pos, t.attr, t.value);
  }
}
rt.jsonID("attr", Nn);
class nr extends rt {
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
    return We.ok(r);
  }
  getMap() {
    return ft.empty;
  }
  invert(e) {
    return new nr(this.attr, e.attrs[this.attr]);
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
    return new nr(t.attr, t.value);
  }
}
rt.jsonID("docAttr", nr);
let En = class extends Error {
};
En = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
En.prototype = Object.create(Error.prototype);
En.prototype.constructor = En;
En.prototype.name = "TransformError";
class ld {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new jr();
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
      throw new En(t.failed);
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
  replace(e, t = e, r = _.empty) {
    let o = eo(this.doc, e, t, r);
    return o && this.step(o), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new _(F.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, _.empty);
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
    return id(this, e, t, r), this;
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
    return sd(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return ad(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return _u(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return ed(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return qu(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, o = null) {
    return Uu(this, e, t, r, o), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, o) {
    return Xu(this, e, t, r, o), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new Nn(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new nr(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Bt(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof Ee)
      t.isInSet(r.marks) && this.step(new nn(e, t));
    else {
      let o = r.marks, i, s = [];
      for (; i = t.isInSet(o); )
        s.push(new nn(e, i)), o = i.removeFromSet(o);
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
    return Zu(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return ju(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return Vu(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return Fo(this, e, t, r), this;
  }
}
const lo = /* @__PURE__ */ Object.create(null);
class Pe {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new cd(e.min(t), e.max(t))];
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
  replace(e, t = _.empty) {
    let r = t.content.lastChild, o = null;
    for (let a = 0; a < t.openEnd; a++)
      o = r, r = r.lastChild;
    let i = e.steps.length, s = this.ranges;
    for (let a = 0; a < s.length; a++) {
      let { $from: l, $to: c } = s[a], u = e.mapping.slice(i);
      e.replaceRange(u.map(l.pos), u.map(c.pos), a ? _.empty : t), a == 0 && xi(e, i, (r ? r.isInline : o && o.isTextblock) ? -1 : 1);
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
      i ? e.deleteRange(c, u) : (e.replaceRangeWith(c, u, t), xi(e, r, t.isInline ? -1 : 1));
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
    let o = e.parent.inlineContent ? new ut(e) : yn(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (o)
      return o;
    for (let i = e.depth - 1; i >= 0; i--) {
      let s = t < 0 ? yn(e.node(0), e.node(i), e.before(i + 1), e.index(i), t, r) : yn(e.node(0), e.node(i), e.after(i + 1), e.index(i) + 1, t, r);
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
    return yn(e, e, 0, 0, 1) || new Ct(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return yn(e, e, e.content.size, e.childCount, -1) || new Ct(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = lo[t.type];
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
    if (e in lo)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return lo[e] = t, t.prototype.jsonID = e, t;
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
class cd {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let yi = !1;
function vi(n) {
  !yi && !n.parent.inlineContent && (yi = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class ut extends Pe {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    vi(e), vi(t), super(e, t);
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
  replace(e, t = _.empty) {
    if (super.replace(e, t), t == _.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof ut && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new to(this.anchor, this.head);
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
class to {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new to(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return ut.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class Ae extends Pe {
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
    return r ? Pe.near(i) : new Ae(i);
  }
  content() {
    return new _(F.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof Ae && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new Lo(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new Ae(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new Ae(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
Ae.prototype.visible = !1;
Pe.jsonID("node", Ae);
class Lo {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new to(r, r) : new Lo(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && Ae.isSelectable(r) ? new Ae(t) : Pe.near(t);
  }
}
class Ct extends Pe {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = _.empty) {
    if (t == _.empty) {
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
    return ud;
  }
}
Pe.jsonID("all", Ct);
const ud = {
  map() {
    return this;
  },
  resolve(n) {
    return new Ct(n);
  }
};
function yn(n, e, t, r, o, i = !1) {
  if (e.inlineContent)
    return ut.create(n, t);
  for (let s = r - (o > 0 ? 0 : 1); o > 0 ? s < e.childCount : s >= 0; s += o) {
    let a = e.child(s);
    if (a.isAtom) {
      if (!i && Ae.isSelectable(a))
        return Ae.create(n, t - (o < 0 ? a.nodeSize : 0));
    } else {
      let l = yn(n, a, t + o, o < 0 ? a.childCount : 0, o, i);
      if (l)
        return l;
    }
    t += a.nodeSize * o;
  }
  return null;
}
function xi(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let o = n.steps[r];
  if (!(o instanceof Ke || o instanceof He))
    return;
  let i = n.mapping.maps[r], s;
  i.forEach((a, l, c, u) => {
    s == null && (s = u);
  }), n.setSelection(Pe.near(n.doc.resolve(s), t));
}
function bi(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Mr {
  constructor(e, t, r) {
    this.name = e, this.init = bi(t.init, r), this.apply = bi(t.apply, r);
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
    return n.selection || Pe.atStart(e.doc);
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
const Gs = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function Xs(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const Zs = (n, e, t) => {
  let r = Xs(n, t);
  if (!r)
    return !1;
  let o = Bo(r);
  if (!o) {
    let s = r.blockRange(), a = s && Dn(s);
    return a == null ? !1 : (e && e(n.tr.lift(s, a).scrollIntoView()), !0);
  }
  let i = o.nodeBefore;
  if (aa(n, o, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (An(i, "end") || Ae.isSelectable(i)))
    for (let s = r.depth; ; s--) {
      let a = eo(n.doc, r.before(s), r.after(s), _.empty);
      if (a && a.slice.size < a.to - a.from) {
        if (e) {
          let l = n.tr.step(a);
          l.setSelection(An(i, "end") ? Pe.findFrom(l.doc.resolve(l.mapping.map(o.pos, -1)), -1) : Ae.create(l.doc, o.pos - i.nodeSize)), e(l.scrollIntoView());
        }
        return !0;
      }
      if (s == 1 || r.node(s - 1).childCount > 1)
        break;
    }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos - i.nodeSize, o.pos).scrollIntoView()), !0) : !1;
}, dd = (n, e, t) => {
  let r = Xs(n, t);
  if (!r)
    return !1;
  let o = Bo(r);
  return o ? Qs(n, o, e) : !1;
}, fd = (n, e, t) => {
  let r = ta(n, t);
  if (!r)
    return !1;
  let o = Ko(r);
  return o ? Qs(n, o, e) : !1;
};
function Qs(n, e, t) {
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
  let c = eo(n.doc, i, l, _.empty);
  if (!c || c.from != i || c instanceof Ke && c.slice.size >= l - i)
    return !1;
  if (t) {
    let u = n.tr.step(c);
    u.setSelection(ut.create(u.doc, i)), t(u.scrollIntoView());
  }
  return !0;
}
function An(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const ea = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    i = Bo(r);
  }
  let s = i && i.nodeBefore;
  return !s || !Ae.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(Ae.create(n.doc, i.pos - s.nodeSize)).scrollIntoView()), !0);
};
function Bo(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function ta(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const na = (n, e, t) => {
  let r = ta(n, t);
  if (!r)
    return !1;
  let o = Ko(r);
  if (!o)
    return !1;
  let i = o.nodeAfter;
  if (aa(n, o, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (An(i, "start") || Ae.isSelectable(i))) {
    let s = eo(n.doc, r.before(), r.after(), _.empty);
    if (s && s.slice.size < s.to - s.from) {
      if (e) {
        let a = n.tr.step(s);
        a.setSelection(An(i, "start") ? Pe.findFrom(a.doc.resolve(a.mapping.map(o.pos)), 1) : Ae.create(a.doc, a.mapping.map(o.pos))), e(a.scrollIntoView());
      }
      return !0;
    }
  }
  return i.isAtom && o.depth == r.depth - 1 ? (e && e(n.tr.delete(o.pos, o.pos + i.nodeSize).scrollIntoView()), !0) : !1;
}, ra = (n, e, t) => {
  let { $head: r, empty: o } = n.selection, i = r;
  if (!o)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    i = Ko(r);
  }
  let s = i && i.nodeAfter;
  return !s || !Ae.isSelectable(s) ? !1 : (e && e(n.tr.setSelection(Ae.create(n.doc, i.pos)).scrollIntoView()), !0);
};
function Ko(n) {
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
const hd = (n, e) => {
  let t = n.selection, r = t instanceof Ae, o;
  if (r) {
    if (t.node.isTextblock || !sn(n.doc, t.from))
      return !1;
    o = t.from;
  } else if (o = Qr(n.doc, t.from, -1), o == null)
    return !1;
  if (e) {
    let i = n.tr.join(o);
    r && i.setSelection(Ae.create(i.doc, o - n.doc.resolve(o).nodeBefore.nodeSize)), e(i.scrollIntoView());
  }
  return !0;
}, pd = (n, e) => {
  let t = n.selection, r;
  if (t instanceof Ae) {
    if (t.node.isTextblock || !sn(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Qr(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, md = (n, e) => {
  let { $from: t, $to: r } = n.selection, o = t.blockRange(r), i = o && Dn(o);
  return i == null ? !1 : (e && e(n.tr.lift(o, i).scrollIntoView()), !0);
}, oa = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function Wo(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const gd = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let o = t.node(-1), i = t.indexAfter(-1), s = Wo(o.contentMatchAt(i));
  if (!s || !o.canReplaceWith(i, i, s))
    return !1;
  if (e) {
    let a = t.after(), l = n.tr.replaceWith(a, a, s.createAndFill());
    l.setSelection(Pe.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
  }
  return !0;
}, ia = (n, e) => {
  let t = n.selection, { $from: r, $to: o } = t;
  if (t instanceof Ct || r.parent.inlineContent || o.parent.inlineContent)
    return !1;
  let i = Wo(o.parent.contentMatchAt(o.indexAfter()));
  if (!i || !i.isTextblock)
    return !1;
  if (e) {
    let s = (!r.parentOffset && o.index() < o.parent.childCount ? r : o).pos, a = n.tr.insert(s, i.createAndFill());
    a.setSelection(ut.create(a.doc, s + 1)), e(a.scrollIntoView());
  }
  return !0;
}, sa = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let i = t.before();
    if (Rt(n.doc, i))
      return e && e(n.tr.split(i).scrollIntoView()), !0;
  }
  let r = t.blockRange(), o = r && Dn(r);
  return o == null ? !1 : (e && e(n.tr.lift(r, o).scrollIntoView()), !0);
};
function yd(n) {
  return (e, t) => {
    if (e.selection instanceof Ae && e.selection.node.isBlock) {
      let { $from: h } = e.selection;
      return !h.parentOffset || !Rt(e.doc, h.pos) ? !1 : (t && t(e.tr.split(h.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof ut || e.selection instanceof Ct) && r.deleteSelection();
    let { $from: o } = r.selection, i = r.steps.length, s = [], a, l, c = !1, u = !1;
    for (let h = o.depth; ; h--)
      if (o.node(h).isBlock) {
        c = o.end(h) == o.pos + (o.depth - h), u = o.start(h) == o.pos - (o.depth - h), l = Wo(o.node(h - 1).contentMatchAt(o.indexAfter(h - 1))), s.unshift(c && l ? { type: l } : null), a = h;
        break;
      } else {
        if (h == 1)
          return !1;
        s.unshift(null);
      }
    let d = o.pos, f = Rt(r.doc, d, s.length, s);
    if (f || (s[0] = l ? { type: l } : null, f = Rt(r.doc, d, s.length, s)), !f)
      return !1;
    if (r.split(d, s.length, s), !c && u && o.node(a).type != l) {
      let h = r.mapping.slice(i), p = h.map(o.before(a)), g = r.doc.resolve(p);
      l && o.node(a - 1).canReplaceWith(g.index(), g.index() + 1, l) && r.setNodeMarkup(h.map(o.before(a)), l);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const vd = yd(), xd = (n, e) => {
  let { $from: t, to: r } = n.selection, o, i = t.sharedDepth(r);
  return i == 0 ? !1 : (o = t.before(i), e && e(n.tr.setSelection(Ae.create(n.doc, o))), !0);
};
function bd(n, e, t) {
  let r = e.nodeBefore, o = e.nodeAfter, i = e.index();
  return !r || !o || !r.type.compatibleContent(o.type) ? !1 : !r.content.size && e.parent.canReplace(i - 1, i) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(i, i + 1) || !(o.isTextblock || sn(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function aa(n, e, t, r) {
  let o = e.nodeBefore, i = e.nodeAfter, s, a, l = o.type.spec.isolating || i.type.spec.isolating;
  if (!l && bd(n, e, t))
    return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (s = (a = o.contentMatchAt(o.childCount)).findWrapping(i.type)) && a.matchType(s[0] || i.type).validEnd) {
    if (t) {
      let h = e.pos + i.nodeSize, p = F.empty;
      for (let y = s.length - 1; y >= 0; y--)
        p = F.from(s[y].create(null, p));
      p = F.from(o.copy(p));
      let g = n.tr.step(new He(e.pos - 1, h, e.pos, h, new _(p, 1, 0), s.length, !0)), v = g.doc.resolve(h + 2 * s.length);
      v.nodeAfter && v.nodeAfter.type == o.type && sn(g.doc, v.pos) && g.join(v.pos), t(g.scrollIntoView());
    }
    return !0;
  }
  let u = i.type.spec.isolating || r > 0 && l ? null : Pe.findFrom(e, 1), d = u && u.$from.blockRange(u.$to), f = d && Dn(d);
  if (f != null && f >= e.depth)
    return t && t(n.tr.lift(d, f).scrollIntoView()), !0;
  if (c && An(i, "start", !0) && An(o, "end")) {
    let h = o, p = [];
    for (; p.push(h), !h.isTextblock; )
      h = h.lastChild;
    let g = i, v = 1;
    for (; !g.isTextblock; g = g.firstChild)
      v++;
    if (h.canReplace(h.childCount, h.childCount, g.content)) {
      if (t) {
        let y = F.empty;
        for (let x = p.length - 1; x >= 0; x--)
          y = F.from(p[x].copy(y));
        let b = n.tr.step(new He(e.pos - p.length, e.pos + i.nodeSize, e.pos + v, e.pos + i.nodeSize - v, new _(y, p.length, 0), 0, !0));
        t(b.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function la(n) {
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
const wd = la(-1), kd = la(1);
function Sd(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i), a = s && js(s, n, e);
    return a ? (r && r(t.tr.wrap(s, a).scrollIntoView()), !0) : !1;
  };
}
function wi(n, e = null) {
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
function jo(...n) {
  return function(e, t, r) {
    for (let o = 0; o < n.length; o++)
      if (n[o](e, t, r))
        return !0;
    return !1;
  };
}
jo(Gs, Zs, ea);
jo(Gs, na, ra);
jo(oa, ia, sa, vd);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function Cd(n, e = null) {
  return function(t, r) {
    let { $from: o, $to: i } = t.selection, s = o.blockRange(i);
    if (!s)
      return !1;
    let a = r ? t.tr : null;
    return Md(a, s, n, e) ? (r && r(a.scrollIntoView()), !0) : !1;
  };
}
function Md(n, e, t, r = null) {
  let o = !1, i = e, s = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let l = s.resolve(e.start - 2);
    i = new Br(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Br(e.$from, s.resolve(e.$to.end(e.depth)), e.depth)), o = !0;
  }
  let a = js(i, t, r, e);
  return a ? (n && Nd(n, e, a, o, t), !0) : !1;
}
function Nd(n, e, t, r, o) {
  let i = F.empty;
  for (let u = t.length - 1; u >= 0; u--)
    i = F.from(t[u].type.create(t[u].attrs, i));
  n.step(new He(e.start - (r ? 2 : 0), e.end, e.start, e.end, new _(i, 0, 0), t.length, !0));
  let s = 0;
  for (let u = 0; u < t.length; u++)
    t[u].type == o && (s = u + 1);
  let a = t.length - s, l = e.start + t.length - (r ? 2 : 0), c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, f = !0; u < d; u++, f = !1)
    !f && Rt(n.doc, l, a) && (n.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return n;
}
function Td(n) {
  return function(e, t) {
    let { $from: r, $to: o } = e.selection, i = r.blockRange(o, (s) => s.childCount > 0 && s.firstChild.type == n);
    return i ? t ? r.node(i.depth - 1).type == n ? Ed(e, t, n, i) : Ad(e, t, i) : !0 : !1;
  };
}
function Ed(n, e, t, r) {
  let o = n.tr, i = r.end, s = r.$to.end(r.depth);
  i < s && (o.step(new He(i - 1, s, i, s, new _(F.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Br(o.doc.resolve(r.$from.pos), o.doc.resolve(s), r.depth));
  const a = Dn(r);
  if (a == null)
    return !1;
  o.lift(r, a);
  let l = o.doc.resolve(o.mapping.map(i, -1) - 1);
  return sn(o.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && o.join(l.pos), e(o.scrollIntoView()), !0;
}
function Ad(n, e, t) {
  let r = n.tr, o = t.parent;
  for (let h = t.end, p = t.endIndex - 1, g = t.startIndex; p > g; p--)
    h -= o.child(p).nodeSize, r.delete(h - 1, h + 1);
  let i = r.doc.resolve(t.start), s = i.nodeAfter;
  if (r.mapping.map(t.end) != t.start + i.nodeAfter.nodeSize)
    return !1;
  let a = t.startIndex == 0, l = t.endIndex == o.childCount, c = i.node(-1), u = i.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, s.content.append(l ? F.empty : F.from(o))))
    return !1;
  let d = i.pos, f = d + s.nodeSize;
  return r.step(new He(d - (a ? 1 : 0), f + (l ? 1 : 0), d + 1, f - 1, new _((a ? F.empty : F.from(o.copy(F.empty))).append(l ? F.empty : F.from(o.copy(F.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Rd(n) {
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
      let c = l.lastChild && l.lastChild.type == a.type, u = F.from(c ? n.create() : null), d = new _(F.from(n.create(null, F.from(a.type.create(null, u)))), c ? 3 : 1, 0), f = i.start, h = i.end;
      t(e.tr.step(new He(f - (c ? 3 : 1), h, f, h, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
function ca(n) {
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
var Id = class ua {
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
        const v = this.buildProps(c, t), y = h(...g)(v);
        return a.push(y), d;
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
    const e = ua.createFakeChain();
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
      state: ca({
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
const Od = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), zd = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Dd = () => ({ state: n, tr: e, dispatch: t }) => {
  const { selection: r } = e, { ranges: o } = r;
  return t && o.forEach(({ $from: i, $to: s }) => {
    n.doc.nodesBetween(i.pos, s.pos, (a, l) => {
      if (a.type.isText) return;
      const { doc: c, mapping: u } = e, d = c.resolve(u.map(l)), f = c.resolve(u.map(l + a.nodeSize)), h = d.blockRange(f);
      if (!h) return;
      const p = Dn(h);
      if (a.type.isTextblock) {
        const { defaultType: g } = d.parent.contentMatchAt(d.index());
        e.setNodeMarkup(h.start, g);
      }
      (p || p === 0) && e.lift(h, p);
    });
  }), !0;
}, $d = (n) => (e) => n(e), Pd = () => ({ state: n, dispatch: e }) => ia(n, e), Fd = (n, e) => ({ editor: t, tr: r }) => {
  const { state: o } = t, i = o.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const s = r.mapping.map(e);
  return r.insert(s, i.content), r.setSelection(new Xe(r.doc.resolve(Math.max(s - 1, 0)))), !0;
}, Ld = () => ({ tr: n, dispatch: e }) => {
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
const Bd = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const o = nt(n, t.schema), i = e.selection.$anchor;
  for (let s = i.depth; s > 0; s -= 1) if (i.node(s).type === o) {
    if (r) {
      const a = i.before(s), l = i.after(s);
      e.delete(a, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, Kd = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: o } = n;
  return t && e.delete(r, o), !0;
}, Wd = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, ki = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return Wd(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, jd = (n, e, t) => ({
  from: ki(n, t, "left"),
  to: ki(e, t, "right")
}), Vd = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, o = t.steps.length;
    r.forEach((i) => {
      const s = t.mapping.slice(o), a = t.doc.resolve(s.map(i.$from.pos)), l = t.doc.resolve(s.map(i.$to.pos)), { from: c, to: u } = jd(a, l, n.schema);
      t.deleteRange(c, u);
    }), t.selection.empty || t.setSelection(Xe.near(t.doc.resolve(t.selection.from))), t.scrollIntoView(), e(t);
  }
  return !0;
}, Hd = () => ({ commands: n }) => n.keyboardShortcut("Enter"), _d = () => ({ state: n, dispatch: e }) => gd(n, e);
function Yd(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Vr(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((o) => t.strict ? e[o] === n[o] : Yd(e[o]) ? e[o].test(n[o]) : e[o] === n[o]) : !0;
}
function da(n, e, t = {}) {
  return n.find((r) => r.type === e && Vr(Object.fromEntries(Object.keys(t).map((o) => [o, r.attrs[o]])), t));
}
function Si(n, e, t = {}) {
  return !!da(n, e, t);
}
function fa(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((l) => l.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((l) => l.type === e)) return;
  if (!t) {
    const l = r.node.marks.find((c) => c.type === e);
    l && (t = l.attrs);
  }
  if (!da([...r.node.marks], e, t)) return;
  let o = r.index, i = n.start() + r.offset, s = o + 1, a = i + r.node.nodeSize;
  for (; o > 0 && Si([...n.parent.child(o - 1).marks], e, t); )
    o -= 1, i -= n.parent.child(o).nodeSize;
  for (; s < n.parent.childCount && Si([...n.parent.child(s).marks], e, t); )
    a += n.parent.child(s).nodeSize, s += 1;
  return {
    from: i,
    to: a
  };
}
function Kt(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const Jd = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const i = Kt(n, r.schema), { doc: s, selection: a } = t, { $from: l, from: c, to: u } = a;
  if (o) {
    const d = fa(l, i, e);
    if (d && d.from <= c && d.to >= u) {
      const f = Xe.create(s, d.from, d.to);
      t.setSelection(f);
    }
  }
  return !0;
}, qd = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function ha(n) {
  return n instanceof Xe;
}
function qt(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Ud(n, e = null) {
  if (!e) return null;
  const t = wn.atStart(n), r = wn.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const o = t.from, i = r.to;
  return e === "all" ? Xe.create(n, qt(0, o, i), qt(n.content.size, o, i)) : Xe.create(n, qt(e, o, i), qt(e, o, i));
}
function Ci() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function Hr() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function Gd() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const Xd = (n = null, e = {}) => ({ editor: t, view: r, tr: o, dispatch: i }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const s = () => {
    (Hr() || Ci()) && r.dom.focus(), Gd() && !Hr() && !Ci() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e != null && e.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (i && n === null && !ha(t.state.selection))
    return s(), !0;
  const a = Ud(o.doc, n) || t.state.selection, l = t.state.selection.eq(a);
  return i && (l || o.setSelection(a), l && o.storedMarks && o.setStoredMarks(o.storedMarks), s()), !0;
}, Zd = (n, e) => (t) => n.every((r, o) => e(r, {
  ...t,
  index: o
})), Qd = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), pa = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && pa(r);
  }
  return n;
};
function Nr(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return pa(t);
}
function ma(n) {
  return typeof (n == null ? void 0 : n.nodesBetween) == "function";
}
function Rn(n, e, t) {
  if (ma(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const o = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return F.fromArray(n.map((s) => e.nodeFromJSON(s)));
    const i = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && i.check(), i;
  } catch (i) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: i });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", i), Rn("", e, t);
  }
  if (o) {
    if (t.errorOnInvalidContent) {
      let s = !1, a = "";
      const l = new Du({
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
      if (t.slice ? Mn.fromSchema(l).parseSlice(Nr(n), t.parseOptions) : Mn.fromSchema(l).parse(Nr(n), t.parseOptions), t.errorOnInvalidContent && s) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${a}`) });
    }
    const i = Mn.fromSchema(e);
    return t.slice ? i.parseSlice(Nr(n), t.parseOptions).content : i.parse(Nr(n), t.parseOptions);
  }
  return Rn("", e, t);
}
function ga(n) {
  return !("type" in n);
}
function ya(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const o = n.steps[r];
  if (!(o instanceof Ke || o instanceof He)) return;
  const i = n.mapping.maps[r];
  let s = 0;
  i.forEach((a, l, c, u) => {
    s === 0 && (s = u);
  }), n.setSelection(wn.near(n.doc.resolve(s), t));
}
const ef = (n, e, t) => ({ tr: r, dispatch: o, editor: i }) => {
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
      Rn(e, i.schema, {
        parseOptions: c,
        errorOnInvalidContent: !0
      });
    } catch (v) {
      l(v);
    }
    try {
      var s;
      a = Rn(e, i.schema, {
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
    }, f = !0, h = !0;
    const p = ga(a) ? a.content : [a];
    if (p.forEach((v) => {
      v.check(), f = f ? v.isText && v.marks.length === 0 : !1, h = h ? v.isBlock : !1;
    }), u === d && h) {
      const { parent: v } = r.doc.resolve(u);
      v.isTextblock && !v.type.spec.code && !v.childCount && (u -= 1, d += 1);
    }
    let g;
    if (f)
      Array.isArray(e) ? g = e.map((v) => v.text || "").join("") : ma(e) ? g = p.map((v) => {
        var y;
        return (y = v.text) !== null && y !== void 0 ? y : "";
      }).join("") : typeof e == "object" && e && e.text ? g = e.text : g = e, r.insertText(g, u, d);
    else {
      g = F.from(p);
      const v = r.doc.resolve(u), y = v.node(), b = v.parentOffset === 0, x = y.isText || y.isTextblock, k = y.content.size > 0;
      b && x && k && h && (u = Math.max(0, u - 1)), r.replaceWith(u, d, p);
    }
    t.updateSelection && ya(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: u,
      text: g
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: u,
      text: g
    });
  }
  return !0;
};
function va(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const tf = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: o, attrs: i, content: s, updateSelection: a = !0 } = n;
  let l;
  typeof o == "number" ? l = e.doc.resolve(o) : o ? l = o : l = e.selection.$from;
  const c = va(l.parent.contentMatchAt(l.index()));
  if (!c) return !1;
  const u = Object.keys(c.spec.attrs || {}), d = i ? Object.fromEntries(Object.entries(i).filter(([h]) => u.includes(h))) : {};
  let f;
  if (s) {
    const h = Rn(s, r.schema);
    f = c.createAndFill(d, h);
  } else f = c.createAndFill(d);
  return f ? (t && (e.insert(l.pos, f), a && ya(e, e.steps.length - 1, -1)), !0) : !1;
}, nf = () => ({ state: n, dispatch: e }) => hd(n, e), rf = () => ({ state: n, dispatch: e }) => pd(n, e), of = () => ({ state: n, dispatch: e }) => Zs(n, e), sf = () => ({ state: n, dispatch: e }) => na(n, e), af = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Qr(n.doc, n.selection.$from.pos, -1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, lf = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Qr(n.doc, n.selection.$from.pos, 1);
    return r == null ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, cf = () => ({ state: n, dispatch: e }) => dd(n, e), uf = () => ({ state: n, dispatch: e }) => fd(n, e);
function xa() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function df(n) {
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
      Hr() || xa() ? s = !0 : o = !0;
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return r && (t = `Alt-${t}`), o && (t = `Ctrl-${t}`), s && (t = `Meta-${t}`), i && (t = `Shift-${t}`), t;
}
const ff = (n) => ({ editor: e, view: t, tr: r, dispatch: o }) => {
  const i = df(n).split(/-(?!$)/), s = i.find((c) => ![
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
function Vo(n, e, t = {}) {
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
  const l = o - r, c = a.filter((u) => s ? s.name === u.node.type.name : !0).filter((u) => Vr(u.node.attrs, t, { strict: !1 }));
  return i ? !!c.length : c.reduce((u, d) => u + d.to - d.from, 0) >= l;
}
const hf = (n, e = {}) => ({ state: t, dispatch: r }) => Vo(t, nt(n, t.schema), e) ? md(t, r) : !1, pf = () => ({ state: n, dispatch: e }) => sa(n, e), mf = (n) => ({ state: e, dispatch: t }) => {
  const r = nt(n, e.schema);
  return Td(r)(e, t);
}, gf = () => ({ state: n, dispatch: e }) => oa(n, e);
function ba(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function Mi(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, o) => (t.includes(o) || (r[o] = n[o]), r), {});
}
const yf = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = ba(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = nt(n, r.schema)), a === "mark" && (s = Kt(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    r.doc.nodesBetween(c.$from.pos, c.$to.pos, (u, d) => {
      i && i === u.type && (l = !0, o && t.setNodeMarkup(d, void 0, Mi(u.attrs, e))), s && u.marks.length && u.marks.forEach((f) => {
        s === f.type && (l = !0, o && t.addMark(d, d + u.nodeSize, s.create(Mi(f.attrs, e))));
      });
    });
  }), l;
}, vf = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), xf = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new Al(n.doc);
    n.setSelection(t);
  }
  return !0;
}, bf = () => ({ state: n, dispatch: e }) => ea(n, e), wf = () => ({ state: n, dispatch: e }) => ra(n, e), kf = () => ({ state: n, dispatch: e }) => xd(n, e), Sf = () => ({ state: n, dispatch: e }) => kd(n, e), Cf = () => ({ state: n, dispatch: e }) => wd(n, e);
function Mf(n, e, t = {}, r = {}) {
  return Rn(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Nf = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: o, tr: i, dispatch: s, commands: a }) => {
  const { doc: l } = i;
  if (r.preserveWhitespace !== "full") {
    const c = Mf(n, o.schema, r, { errorOnInvalidContent: e ?? o.options.enableContentCheck });
    if (s) {
      const u = ga(c) ? c.content : [c];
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
function Tf(n, e) {
  const t = Kt(e, n.schema), { from: r, to: o, empty: i } = n.selection, s = [];
  i ? (n.storedMarks && s.push(...n.storedMarks), s.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, o, (l) => {
    s.push(...l.marks);
  });
  const a = s.find((l) => l.type.name === t.name);
  return a ? { ...a.attrs } : {};
}
function Ef(n, e) {
  const t = new ld(n);
  return e.forEach((r) => {
    r.steps.forEach((o) => {
      t.step(o);
    });
  }), t;
}
function Af(n, e) {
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
function Ho(n) {
  return (e) => Af(e.$from, n);
}
function rr(n, e, t) {
  return n.config[e] === void 0 && n.parent ? rr(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? rr(n.parent, e, t) : null
  }) : n.config[e];
}
function Rf(n) {
  return typeof n == "function";
}
function Mo(n, e = void 0, ...t) {
  return Rf(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function wa(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function If(n, e, t) {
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
function Of(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function zf(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const o = e(r);
    return Object.prototype.hasOwnProperty.call(t, o) ? !1 : t[o] = !0;
  });
}
function Df(n) {
  const e = zf(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((o, i) => i !== r).some((o) => t.oldRange.from >= o.oldRange.from && t.oldRange.to <= o.oldRange.to && t.newRange.from >= o.newRange.from && t.newRange.to <= o.newRange.to));
}
function $f(n) {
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
  }), Df(r);
}
function Or(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const o = n.find((i) => i.type === e && i.name === r);
    return o ? o.attribute.keepOnSplit : !1;
  }));
}
function Pf(n, e, t = {}) {
  const { empty: r, ranges: o } = n.selection, i = e ? Kt(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((u) => i ? i.name === u.type.name : !0).find((u) => Vr(u.attrs, t, { strict: !1 }));
  let s = 0;
  const a = [];
  if (o.forEach(({ $from: u, $to: d }) => {
    const f = u.pos, h = d.pos;
    n.doc.nodesBetween(f, h, (p, g) => {
      if (i && p.inlineContent && !p.type.allowsMarkType(i)) return !1;
      if (!p.isText && !p.marks.length) return;
      const v = Math.max(f, g), y = Math.min(h, g + p.nodeSize), b = y - v;
      s += b, a.push(...p.marks.map((x) => ({
        mark: x,
        from: v,
        to: y
      })));
    });
  }), s === 0) return !1;
  const l = a.filter((u) => i ? i.name === u.mark.type.name : !0).filter((u) => Vr(u.mark.attrs, t, { strict: !1 })).reduce((u, d) => u + d.to - d.from, 0), c = a.filter((u) => i ? u.mark.type !== i && u.mark.type.excludes(i) : !0).reduce((u, d) => u + d.to - d.from, 0);
  return (l > 0 ? l + c : l) >= s;
}
function co(n, e) {
  const { nodeExtensions: t } = wa(e), r = t.find((i) => i.name === n);
  if (!r) return !1;
  const o = Mo(rr(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof o != "string" ? !1 : o.split(" ").includes("list");
}
function ka(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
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
      o !== !1 && (ka(i, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (o = !1));
    }), o;
  }
  return !1;
}
function Ff(n, e, t) {
  const { selection: r } = e;
  let o = null;
  if (ha(r) && (o = r.$cursor), o) {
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
const Lf = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = t, { empty: s, ranges: a } = i, l = Kt(n, r.schema);
  if (o)
    if (s) {
      const c = Tf(r, l);
      t.addStoredMark(l.create({
        ...c,
        ...e
      }));
    } else a.forEach((c) => {
      const u = c.$from.pos, d = c.$to.pos;
      r.doc.nodesBetween(u, d, (f, h) => {
        const p = Math.max(h, u), g = Math.min(h + f.nodeSize, d);
        f.marks.find((v) => v.type === l) ? f.marks.forEach((v) => {
          l === v.type && t.addMark(p, g, l.create({
            ...v.attrs,
            ...e
          }));
        }) : t.addMark(p, g, l.create(e));
      });
    });
  return Ff(r, t, l);
}, Bf = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), Kf = (n, e = {}) => ({ state: t, dispatch: r, chain: o }) => {
  const i = nt(n, t.schema);
  let s;
  return t.selection.$anchor.sameParent(t.selection.$head) && (s = t.selection.$anchor.parent.attrs), i.isTextblock ? o().command(({ commands: a }) => wi(i, {
    ...s,
    ...e
  })(t) ? !0 : a.clearNodes()).command(({ state: a }) => wi(i, {
    ...s,
    ...e
  })(a, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, Wf = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, o = qt(n, 0, r.content.size), i = it.create(r, o);
    e.setSelection(i);
  }
  return !0;
}, jf = (n, e) => ({ tr: t, state: r, dispatch: o }) => {
  const { selection: i } = r;
  let s, a;
  return typeof e == "number" ? (s = e, a = e) : e && "from" in e && "to" in e ? (s = e.from, a = e.to) : (s = i.from, a = i.to), o && t.doc.nodesBetween(s, a, (l, c) => {
    l.isText || t.setNodeMarkup(c, void 0, {
      ...l.attrs,
      dir: n
    });
  }), !0;
}, Vf = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: o, to: i } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, s = Xe.atStart(r).from, a = Xe.atEnd(r).to, l = qt(o, s, a), c = qt(i, s, a), u = Xe.create(r, l, c);
    e.setSelection(u);
  }
  return !0;
}, Hf = (n) => ({ state: e, dispatch: t }) => {
  const r = nt(n, e.schema);
  return Rd(r)(e, t);
};
function Ni(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((o) => e == null ? void 0 : e.includes(o.type.name));
    n.tr.ensureMarks(r);
  }
}
const _f = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: o }) => {
  const { selection: i, doc: s } = e, { $from: a, $to: l } = i, c = o.extensionManager.attributes, u = Or(c, a.node().type.name, a.node().attrs);
  if (i instanceof it && i.node.isBlock)
    return !a.parentOffset || !Rt(s, a.pos) ? !1 : (r && (n && Ni(t, o.extensionManager.splittableMarks), e.split(a.pos).scrollIntoView()), !0);
  if (!a.parent.isBlock) return !1;
  const d = l.parentOffset === l.parent.content.size, f = a.depth === 0 ? void 0 : va(a.node(-1).contentMatchAt(a.indexAfter(-1)));
  let h = d && f ? [{
    type: f,
    attrs: u
  }] : void 0, p = Rt(e.doc, e.mapping.map(a.pos), 1, h);
  if (!h && !p && Rt(e.doc, e.mapping.map(a.pos), 1, f ? [{ type: f }] : void 0) && (p = !0, h = f ? [{
    type: f,
    attrs: u
  }] : void 0), r) {
    if (p && (i instanceof Xe && e.deleteSelection(), e.split(e.mapping.map(a.pos), 1, h), f && !d && !a.parentOffset && a.parent.type !== f)) {
      const g = e.mapping.map(a.before()), v = e.doc.resolve(g);
      a.node(-1).canReplaceWith(v.index(), v.index() + 1, f) && e.setNodeMarkup(e.mapping.map(a.before()), f);
    }
    n && Ni(t, o.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return p;
}, Yf = (n, e = {}) => ({ tr: t, state: r, dispatch: o, editor: i }) => {
  const s = nt(n, r.schema), { $from: a, $to: l } = r.selection, c = r.selection.node;
  if (c && c.isBlock || a.depth < 2 || !a.sameParent(l)) return !1;
  const u = a.node(-1);
  if (u.type !== s) return !1;
  const d = i.extensionManager.attributes;
  if (a.parent.content.size === 0 && a.node(-1).childCount === a.indexAfter(-1)) {
    if (a.depth === 2 || a.node(-3).type !== s || a.index(-2) !== a.node(-2).childCount - 1) return !1;
    if (o) {
      var f;
      let y = F.empty;
      const b = a.index(-1) ? 1 : a.index(-2) ? 2 : 3;
      for (let S = a.depth - b; S >= a.depth - 3; S -= 1) y = F.from(a.node(S).copy(y));
      const x = a.indexAfter(-1) < a.node(-2).childCount ? 1 : a.indexAfter(-2) < a.node(-3).childCount ? 2 : 3, k = {
        ...Or(d, a.node().type.name, a.node().attrs),
        ...e
      }, w = ((f = s.contentMatch.defaultType) === null || f === void 0 ? void 0 : f.createAndFill(k)) || void 0;
      y = y.append(F.from(s.createAndFill(null, w) || void 0));
      const N = a.before(a.depth - (b - 1));
      t.replace(N, a.after(-x), new _(y, 4 - b, 0));
      let O = -1;
      t.doc.nodesBetween(N, t.doc.content.size, (S, C) => {
        if (O > -1) return !1;
        S.isTextblock && S.content.size === 0 && (O = C + 1);
      }), O > -1 && t.setSelection(Xe.near(t.doc.resolve(O))), t.scrollIntoView();
    }
    return !0;
  }
  const h = l.pos === a.end() ? u.contentMatchAt(0).defaultType : null, p = {
    ...Or(d, u.type.name, u.attrs),
    ...e
  }, g = {
    ...Or(d, a.node().type.name, a.node().attrs),
    ...e
  };
  t.delete(a.pos, l.pos);
  const v = h ? [{
    type: s,
    attrs: p
  }, {
    type: h,
    attrs: g
  }] : [{
    type: s,
    attrs: p
  }];
  if (!Rt(t.doc, a.pos, 2)) return !1;
  if (o) {
    const { selection: y, storedMarks: b } = r, { splittableMarks: x } = i.extensionManager, k = b || y.$to.parentOffset && y.$from.marks();
    if (t.split(a.pos, 2, v).scrollIntoView(), !k || !o) return !0;
    const w = k.filter((N) => x.includes(N.type.name));
    t.ensureMarks(w);
  }
  return !0;
};
function Ti(n) {
  return !n || n === "1" ? null : n;
}
function Sa(n, e) {
  return Ti(n) === Ti(e);
}
const uo = (n, e) => {
  const t = Ho((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && sn(n.doc, t.pos)) || !Sa(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(t.pos), !0;
}, fo = (n, e) => {
  const t = Ho((i) => i.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const o = n.doc.nodeAt(r);
  return !(t.node.type === (o == null ? void 0 : o.type) && sn(n.doc, r)) || !Sa(t.node.attrs.type, o == null ? void 0 : o.attrs.type) || n.join(r), !0;
};
function Jf(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), o = e.resolve(t.nodeSize - 1);
  return Xe.between(r, o);
}
const qf = (n, e, t, r = {}) => ({ editor: o, tr: i, state: s, dispatch: a, chain: l, commands: c, can: u }) => {
  const { extensions: d, splittableMarks: f } = o.extensionManager, h = nt(n, s.schema), p = nt(e, s.schema), { selection: g, storedMarks: v } = s, { $from: y, $to: b } = g, x = y.blockRange(b), k = v || g.$to.parentOffset && g.$from.marks();
  if (!x) return !1;
  const w = Ho((W) => co(W.type.name, d))(g), N = g.from === 0 && g.to === s.doc.content.size, O = s.doc.content.content, S = O.length === 1 ? O[0] : null, C = N && S && co(S.type.name, d) ? {
    node: S,
    pos: 0
  } : null, T = w ?? C, I = !!w && x.depth >= 1 && x.depth - w.depth <= 1, P = !!C;
  if ((I || P) && T) {
    if (T.node.type === h)
      return N && P ? l().command(({ tr: W, dispatch: K }) => {
        const j = Jf(W);
        return j ? (W.setSelection(j), K && K(W), !0) : !1;
      }).liftListItem(p).run() : c.liftListItem(p);
    if (co(T.node.type.name, d) && h.validContent(T.node.content)) return l().command(() => (i.setNodeMarkup(T.pos, h), !0)).command(() => uo(i, h)).command(() => fo(i, h)).run();
  }
  return !t || !k || !a ? l().command(() => u().wrapInList(h, r) ? !0 : c.clearNodes()).wrapInList(h, r).command(() => uo(i, h)).command(() => fo(i, h)).run() : l().command(() => {
    const W = u().wrapInList(h, r), K = k.filter((j) => f.includes(j.type.name));
    return i.ensureMarks(K), W ? !0 : c.clearNodes();
  }).wrapInList(h, r).command(() => uo(i, h)).command(() => fo(i, h)).run();
}, Uf = (n, e = {}, t = {}) => ({ state: r, commands: o }) => {
  const { extendEmptyMarkRange: i = !1 } = t, s = Kt(n, r.schema);
  return Pf(r, s, e) ? o.unsetMark(s, { extendEmptyMarkRange: i }) : o.setMark(s, e);
}, Gf = (n, e, t = {}) => ({ state: r, commands: o }) => {
  const i = nt(n, r.schema), s = nt(e, r.schema), a = Vo(r, i, t);
  let l;
  return r.selection.$anchor.sameParent(r.selection.$head) && (l = r.selection.$anchor.parent.attrs), a ? o.setNode(s, l) : o.setNode(i, {
    ...l,
    ...t
  });
}, Xf = (n, e = {}) => ({ state: t, commands: r }) => {
  const o = nt(n, t.schema);
  return Vo(t, o, e) ? r.lift(o) : r.wrapIn(o, e);
}, Zf = () => ({ state: n, dispatch: e }) => {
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
}, Qf = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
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
}, eh = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  const { extendEmptyMarkRange: i = !1 } = e, { selection: s } = t, a = Kt(n, r.schema), { $from: l, empty: c, ranges: u } = s;
  if (!o) return !0;
  if (c && i) {
    var d;
    let { from: f, to: h } = s;
    const p = fa(l, a, (d = l.marks().find((g) => g.type === a)) === null || d === void 0 ? void 0 : d.attrs);
    p && (f = p.from, h = p.to), t.removeMark(f, h, a);
  } else u.forEach((f) => {
    t.removeMark(f.$from.pos, f.$to.pos, a);
  });
  return t.removeStoredMark(a), !0;
}, th = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: o } = t;
  let i, s;
  return typeof n == "number" ? (i = n, s = n) : n && "from" in n && "to" in n ? (i = n.from, s = n.to) : (i = o.from, s = o.to), r && e.doc.nodesBetween(i, s, (a, l) => {
    if (a.isText) return;
    const c = { ...a.attrs };
    delete c.dir, e.setNodeMarkup(l, void 0, c);
  }), !0;
}, nh = (n, e = {}) => ({ tr: t, state: r, dispatch: o }) => {
  let i = null, s = null;
  const a = ba(typeof n == "string" ? n : n.name, r.schema);
  if (!a) return !1;
  a === "node" && (i = nt(n, r.schema)), a === "mark" && (s = Kt(n, r.schema));
  let l = !1;
  return t.selection.ranges.forEach((c) => {
    const u = c.$from.pos, d = c.$to.pos;
    let f, h, p, g;
    t.selection.empty ? r.doc.nodesBetween(u, d, (v, y) => {
      i && i === v.type && (l = !0, p = Math.max(y, u), g = Math.min(y + v.nodeSize, d), f = y, h = v);
    }) : r.doc.nodesBetween(u, d, (v, y) => {
      y < u && i && i === v.type && (l = !0, p = Math.max(y, u), g = Math.min(y + v.nodeSize, d), f = y, h = v), y >= u && y <= d && (i && i === v.type && (l = !0, o && t.setNodeMarkup(y, void 0, {
        ...v.attrs,
        ...e
      })), s && v.marks.length && v.marks.forEach((b) => {
        if (s === b.type && (l = !0, o)) {
          const x = Math.max(y, u), k = Math.min(y + v.nodeSize, d);
          t.addMark(x, k, s.create({
            ...b.attrs,
            ...e
          }));
        }
      }));
    }), h && (f !== void 0 && o && t.setNodeMarkup(f, void 0, {
      ...h.attrs,
      ...e
    }), s && h.marks.length && h.marks.forEach((v) => {
      s === v.type && o && t.addMark(p, g, s.create({
        ...v.attrs,
        ...e
      }));
    }));
  }), l;
}, rh = new kt("__tiptap_decorations__"), oh = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(rh, {
  type: "force",
  name: n
}), !0), ih = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = nt(n, t.schema);
  return Sd(o, e)(t, r);
}, sh = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const o = nt(n, t.schema);
  return Cd(o, e)(t, r);
};
var ah = /* @__PURE__ */ yu({
  blur: () => Od,
  clearContent: () => zd,
  clearNodes: () => Dd,
  command: () => $d,
  createParagraphNear: () => Pd,
  cut: () => Fd,
  deleteCurrentNode: () => Ld,
  deleteNode: () => Bd,
  deleteRange: () => Kd,
  deleteSelection: () => Vd,
  enter: () => Hd,
  exitCode: () => _d,
  extendMarkRange: () => Jd,
  first: () => qd,
  focus: () => Xd,
  forEach: () => Zd,
  insertContent: () => Qd,
  insertContentAt: () => ef,
  insertDefaultBlock: () => tf,
  joinBackward: () => of,
  joinDown: () => rf,
  joinForward: () => sf,
  joinItemBackward: () => af,
  joinItemForward: () => lf,
  joinTextblockBackward: () => cf,
  joinTextblockForward: () => uf,
  joinUp: () => nf,
  keyboardShortcut: () => ff,
  lift: () => hf,
  liftEmptyBlock: () => pf,
  liftListItem: () => mf,
  newlineInCode: () => gf,
  resetAttributes: () => yf,
  scrollIntoView: () => vf,
  selectAll: () => xf,
  selectNodeBackward: () => bf,
  selectNodeForward: () => wf,
  selectParentNode: () => kf,
  selectTextblockEnd: () => Sf,
  selectTextblockStart: () => Cf,
  setContent: () => Nf,
  setMark: () => Lf,
  setMeta: () => Bf,
  setNode: () => Kf,
  setNodeSelection: () => Wf,
  setTextDirection: () => jf,
  setTextSelection: () => Vf,
  sinkListItem: () => Hf,
  splitBlock: () => _f,
  splitListItem: () => Yf,
  toggleList: () => qf,
  toggleMark: () => Uf,
  toggleNode: () => Gf,
  toggleWrap: () => Xf,
  undoInputRule: () => Zf,
  unsetAllMarks: () => Qf,
  unsetMark: () => eh,
  unsetTextDirection: () => th,
  updateAttributes: () => nh,
  updateDecorations: () => oh,
  wrapIn: () => ih,
  wrapInList: () => sh
});
typeof process < "u" && process.env.NODE_ENV;
function lh(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Tr(n) {
  return lh(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function Ca(n, e) {
  const t = { ...n };
  return Tr(n) && Tr(e) && Object.keys(e).forEach((r) => {
    Tr(e[r]) && Tr(n[r]) ? t[r] = Ca(n[r], e[r]) : t[r] = e[r];
  }), t;
}
var Ma = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...Mo(rr(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...Mo(rr(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => Ca(this.options, n)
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
}, ch = class Na extends Ma {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Na(t);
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
}, ht = class Ta extends Ma {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new Ta(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
ht.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new Tt({
      key: new kt("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: o } = e, i = Of(t), { blockSeparator: s } = this.options, a = {
          ...s !== void 0 ? { blockSeparator: s } : {},
          textSerializers: i
        };
        return [...o.ranges].sort((l, c) => l.$from.pos - c.$from.pos).map(({ $from: l, $to: c }) => If(r, {
          from: l.pos,
          to: c.pos
        }, a)).join(s ?? `

`);
      } }
    })];
  }
});
ht.create({
  name: "commands",
  addCommands() {
    return { ...ah };
  }
});
ht.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const o = () => {
      var i, s, a;
      if ((i = (s = this.editor.options.coreExtensionOptions) === null || s === void 0 || (s = s.delete) === null || s === void 0 || (a = s.filterTransaction) === null || a === void 0 ? void 0 : a.call(s, n)) !== null && i !== void 0 ? i : n.getMeta("y-sync$")) return;
      const l = Ef(n.before, [n, ...e]);
      $f(l).forEach((u) => {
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
          const p = c.slice(d).map(u.from, -1), g = c.slice(d).map(u.to), v = c.invert().map(p, -1), y = c.invert().map(g), b = p > 0 ? (f = l.doc.nodeAt(p - 1)) === null || f === void 0 ? void 0 : f.marks.some((k) => k.eq(u.mark)) : !1, x = (h = l.doc.nodeAt(g)) === null || h === void 0 ? void 0 : h.marks.some((k) => k.eq(u.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: u.mark,
            from: u.from,
            to: u.to,
            deletedRange: {
              from: v,
              to: y
            },
            newRange: {
              from: p,
              to: g
            },
            partial: !!(x || b),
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
ht.create({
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
ht.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new Tt({
      key: new kt("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
});
const uh = new kt("focusEvents");
ht.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new Tt({
      key: uh,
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
ht.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: s }) => [
      () => s.undoInputRule(),
      () => s.command(({ tr: a }) => {
        const { selection: l, doc: c } = a, { empty: u, $anchor: d } = l, { pos: f, parent: h } = d, p = d.parent.isTextblock && f > 0 ? a.doc.resolve(f - 1) : d, g = p.parent.type.spec.isolating, v = d.pos - d.parentOffset, y = g && p.parent.childCount === 1 ? v === d.pos : wn.atStart(c).from === f;
        return !u || !h.type.isTextblock || h.textContent.length || !y || y && d.parent.type.name === "paragraph" ? !1 : s.clearNodes();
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
    return Hr() || xa() ? i : o;
  },
  addProseMirrorPlugins() {
    return [new Tt({
      key: new kt("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((h) => h.getMeta("composition"))) return;
        const r = n.some((h) => h.docChanged) && !e.doc.eq(t.doc), o = n.some((h) => h.getMeta("preventClearDocument"));
        if (!r || o) return;
        const { empty: i, from: s, to: a } = e.selection, l = wn.atStart(e.doc).from, c = wn.atEnd(e.doc).to;
        if (i || !(s === l && a === c) || !ka(t.doc)) return;
        const u = t.tr, d = ca({
          state: t,
          transaction: u
        }), { commands: f } = new Id({
          editor: this.editor,
          state: d
        });
        if (f.clearNodes(), !!u.steps.length)
          return u;
      }
    })];
  }
});
ht.create({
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
ht.create({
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
ht.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = wa(this.extensions);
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
const dh = /* @__PURE__ */ new Set(["b", "strong", "i", "em", "u", "s", "strike", "br", "div", "p", "span", "a"]), fh = /* @__PURE__ */ new Set([
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration",
  "text-align",
  "color"
]), hh = /^(https?:\/\/|mailto:)/i;
function ph(n) {
  if (!n) return "";
  const e = [];
  for (const t of n.split(";")) {
    const r = t.indexOf(":");
    if (r < 0) continue;
    const o = t.slice(0, r).trim().toLowerCase(), i = t.slice(r + 1).trim();
    fh.has(o) && i && e.push(`${o}: ${i}`);
  }
  return e.join("; ");
}
function No(n) {
  if (n.nodeType === Node.TEXT_NODE) return n;
  if (n.nodeType !== Node.ELEMENT_NODE) return document.createTextNode("");
  const e = n, t = e.tagName.toLowerCase(), r = () => {
    const a = document.createDocumentFragment();
    for (const l of Array.from(e.childNodes)) a.appendChild(No(l));
    return a;
  };
  if (!dh.has(t)) return r();
  if (t === "a") {
    const a = e.getAttribute("href") || "";
    if (!hh.test(a)) return r();
  }
  const o = document.createElement(t), i = e.getAttribute("style"), s = ph(i || "");
  if (s && o.setAttribute("style", s), t === "span") {
    const a = e.getAttribute("data-text-style");
    a && o.setAttribute("data-text-style", a);
  }
  if (t === "a") {
    o.setAttribute("href", e.getAttribute("href"));
    const a = e.getAttribute("target"), l = e.getAttribute("rel");
    a && o.setAttribute("target", a), l && o.setAttribute("rel", l);
  }
  for (const a of Array.from(e.childNodes)) o.appendChild(No(a));
  return o;
}
function Ea(n) {
  return n.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
}
function mh(n) {
  const e = Ea(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  t.innerHTML = e;
  const r = document.createDocumentFragment();
  for (const s of Array.from(t.content.childNodes)) r.appendChild(No(s));
  const o = document.createElement("div");
  return o.appendChild(r), o.innerHTML.replace(/<strong(\s|>)/gi, "<b$1").replace(/<\/strong>/gi, "</b>").replace(/<em(\s|>)/gi, "<i$1").replace(/<\/em>/gi, "</i>").replace(/<p([^>]*)><\/p>/gi, "<p$1><br></p>");
}
function vm(n) {
  const e = Ea(n);
  if (!e || !e.includes("<")) return e;
  const t = document.createElement("template");
  return t.innerHTML = e, (t.content.textContent || "").replace(/\u00A0/g, " ").replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
}
function xm(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function gh(n) {
  return n.replace(/<span data-type="token"[^>]*>\{\{([^{}]+)\}\}<\/span>/g, "{{$1}}");
}
function Ei(n) {
  return n.replace(/\{\{([^{}]+)\}\}/g, (e, t) => `<span data-type="token" data-field="${t}">{{${t}}}</span>`);
}
const yh = { text: "#52525b" }, vh = ({ node: n, selected: e, extension: t, editor: r, view: o, getPos: i }) => {
  var f;
  const s = n.attrs.field ?? "", a = t.options, l = ((f = a.resolve) == null ? void 0 : f.call(a, s)) ?? null, c = (l == null ? void 0 : l.color) ?? yh, u = (l == null ? void 0 : l.label) ?? `{{${s}}}`, d = l == null ? void 0 : l.nested;
  return /* @__PURE__ */ m(
    Nl,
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
        var x, k;
        if (h.button !== 0 || !r.isEditable) return;
        h.preventDefault(), r.isFocused || r.commands.focus();
        const p = typeof i == "function" ? i() : null;
        if (p == null) return;
        const g = h.currentTarget.getBoundingClientRect();
        if (o.state.selection instanceof it && o.state.selection.from === p) {
          const w = r.commands.activateTokenPart;
          if (w != null && w(p)) {
            (x = a.onTokenClick) == null || x.call(a, s, g, p);
            return;
          }
        }
        const y = o.state.doc.resolve(p), b = y.nodeAfter;
        b && it.isSelectable(b) && o.dispatch(o.state.tr.setSelection(new it(y))), (k = a.onTokenClick) == null || k.call(a, s, g, p);
      },
      children: d ? /* @__PURE__ */ m("span", { className: "rt-token-nested", children: u }) : u
    }
  );
}, xh = Bl.extend({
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
    return Ml(vh);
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
    return ["span", Cl({ "data-type": "token" }, e), `{{${n.attrs.field ?? ""}}}`];
  },
  renderText({ node: n }) {
    return `{{${n.attrs.field ?? ""}}}`;
  }
});
function Fe(n) {
  var e;
  return !!n && ((e = n.type) == null ? void 0 : e.name) === "token";
}
function or(n) {
  var e;
  return Fe(n) ? String(((e = n.attrs) == null ? void 0 : e.field) ?? "") : "";
}
function bh(n, e) {
  const t = n.resolve(e);
  if (!Fe(t.nodeAfter)) return null;
  const r = t.parent;
  let o = t.parentOffset, i = 0;
  for (; i < r.childCount && o !== 0; ) {
    const a = r.child(i);
    if (o < a.nodeSize) return null;
    o -= a.nodeSize, i++;
  }
  if (o !== 0) return null;
  const s = r.maybeChild(i);
  return Fe(s) ? { parent: r, index: i, node: s } : null;
}
function rn(n, e, t) {
  return Fe(n) && Fe(e) && t(or(n), or(e));
}
function At(n, e, t) {
  const r = bh(n, e);
  if (!r) return null;
  const { parent: o, index: i } = r;
  let s = i, a = i;
  for (; s > 0; ) {
    const h = o.maybeChild(s - 1), p = o.maybeChild(s);
    if (!rn(h, p, t)) break;
    s--;
  }
  for (; a + 1 < o.childCount; ) {
    const h = o.maybeChild(a), p = o.maybeChild(a + 1);
    if (!rn(h, p, t)) break;
    a++;
  }
  let l = e;
  for (let h = i - 1; h >= s; h--) l -= o.child(h).nodeSize;
  let c = e + o.child(i).nodeSize;
  for (let h = i + 1; h <= a; h++) c += o.child(h).nodeSize;
  const u = [], d = [];
  let f = l;
  for (let h = s; h <= a; h++)
    u.push(f), d.push(or(o.child(h))), f += o.child(h).nodeSize;
  return { start: l, end: c, positions: u, keys: d };
}
function xn(n, e, t) {
  const r = n.resolve(e);
  return r.parentOffset <= 0 || r.parentOffset >= r.parent.content.size ? !1 : rn(r.nodeBefore, r.nodeAfter, t);
}
function bn(n, e, t) {
  const r = n.resolve(e), o = r.nodeBefore, i = r.nodeAfter;
  return rn(o, i, t) ? At(n, e - o.nodeSize, t) : Fe(i) ? At(n, e, t) : Fe(o) ? At(n, e - o.nodeSize, t) : null;
}
function To(n, e, t) {
  const r = n.resolve(e), o = r.nodeAfter, i = r.nodeBefore;
  return !Fe(o) || !rn(i, o, t) ? null : or(i);
}
function wh(n, e) {
  const t = /* @__PURE__ */ new Map();
  return n.descendants((r, o, i, s) => {
    if (r.type.name !== "token") return;
    const a = i == null ? void 0 : i.maybeChild(s - 1), l = i == null ? void 0 : i.maybeChild(s + 1);
    return t.set(o, {
      linkedPrev: rn(a, r, e),
      linkedNext: rn(r, l, e)
    }), !1;
  }), t;
}
function kh(n, e, t, r) {
  if (e == null || !t || !r || t.left === 0 && t.right === 0 && r.left === 0 && r.right === 0) return n.start;
  const o = Math.min(t.left, r.left), i = Math.max(t.right, r.right);
  return e < (o + i) / 2 ? n.start : n.end;
}
function Sh(n, e, t, r, o) {
  var l, c, u, d;
  if (e.kind === "node") {
    const f = n.nodeAt(e.pos);
    if (!Fe(f)) return null;
    const h = At(n, e.pos, o);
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
      if (xn(n, f, o))
        h = ((l = bn(n, f, o)) == null ? void 0 : l.start) ?? null;
      else {
        const p = n.resolve(f).nodeBefore;
        if (Fe(p)) {
          const g = At(n, f - p.nodeSize, o);
          g && g.positions.length > 1 && g.end === f && (h = g.start);
        }
      }
    else if (xn(n, f, o))
      h = ((c = bn(n, f, o)) == null ? void 0 : c.end) ?? null;
    else {
      const p = n.resolve(f).nodeAfter;
      if (Fe(p)) {
        const g = At(n, f, o);
        g && g.positions.length > 1 && g.start === f && (h = g.end);
      }
    }
    return h == null ? null : { kind: "text", anchor: h, head: h };
  }
  let a = null;
  if (t === "ArrowLeft")
    if (xn(n, s, o))
      a = ((u = bn(n, s, o)) == null ? void 0 : u.start) ?? null;
    else {
      const f = n.resolve(s).nodeBefore;
      if (Fe(f)) {
        const h = At(n, s - f.nodeSize, o);
        h && h.positions.length > 1 && h.end === s && (a = h.start);
      }
    }
  else if (xn(n, s, o))
    a = ((d = bn(n, s, o)) == null ? void 0 : d.end) ?? null;
  else {
    const f = n.resolve(s).nodeAfter;
    if (Fe(f)) {
      const h = At(n, s, o);
      h && h.positions.length > 1 && h.start === s && (a = h.end);
    }
  }
  return a == null || a === s ? null : { kind: "text", anchor: i, head: a };
}
function Ai(n, e, t) {
  if (e.kind === "node") {
    const a = n.nodeAt(e.pos);
    return Fe(a) && To(n, e.pos, t) != null ? e.pos : null;
  }
  if (e.empty) return null;
  const { from: r, to: o } = e;
  if (r >= o) return null;
  const i = n.nodeAt(r);
  if (!Fe(i)) return null;
  if (r + i.nodeSize === o)
    return To(n, r, t) != null ? r : null;
  const s = At(n, r, t);
  return s && s.start === r && s.end === o && s.positions.length > 1 ? s.positions[s.positions.length - 1] : null;
}
function Ch(n, e, t = !0) {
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
const Pt = new kt("tokenCompounds"), ho = { activePos: null, savedSelection: null, savedDoc: null };
function Ri() {
  return typeof performance < "u" && typeof performance.now == "function" ? performance.now() : Date.now();
}
function Eo(n) {
  var t, r;
  const e = n;
  return !e || e.nodeType !== 1 ? null : (t = e.classList) != null && t.contains("rt-token") ? e : ((r = e.querySelector) == null ? void 0 : r.call(e, ".rt-token")) ?? null;
}
function Er(n) {
  return n instanceof it && Fe(n.node) ? { kind: "node", pos: n.from } : n instanceof Xe ? {
    kind: "text",
    anchor: n.anchor,
    head: n.head,
    from: n.from,
    to: n.to,
    empty: n.empty
  } : null;
}
function Ii(n, e, t) {
  const r = n.nodeAt(e);
  if (!Fe(r)) return null;
  const o = To(n, e, t);
  return o == null ? null : { key: or(r), parentKey: o };
}
function Mh(n, e) {
  const t = wh(n.state.doc, e);
  for (const [r, o] of t) {
    const i = Eo(n.nodeDOM(r));
    i && (o.linkedPrev ? i.dataset.linkedPrev = "true" : delete i.dataset.linkedPrev, o.linkedNext ? i.dataset.linkedNext = "true" : delete i.dataset.linkedNext);
  }
}
const Nh = ht.create({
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
      const a = Eo(n.view.nodeDOM(o));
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
          const u = Er(i.selection);
          l = u ? Ai(i.doc, u, t) : null;
        }
        if (l == null) return !1;
        const c = Ii(i.doc, l, t);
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
            Fe(c) && it.isSelectable(c) && i.setSelection(it.create(o.doc, a.activePos));
          }
          i.setMeta(Pt, { type: "cancel" }), s(i), n.view.focus(), (l = e.onCancel) == null || l.call(e);
        }
        return !0;
      },
      replaceTokenPart: (o, i) => ({ state: s, tr: a, dispatch: l }) => {
        var f, h;
        const c = ((f = Pt.getState(s)) == null ? void 0 : f.activePos) ?? null;
        let u = i ?? c;
        if (u == null && s.selection instanceof it && Fe(s.selection.node) && (u = s.selection.from), u == null) return !1;
        const d = s.doc.nodeAt(u);
        if (!Fe(d)) return !1;
        if (String(((h = d.attrs) == null ? void 0 : h.field) ?? "") !== o) {
          a.setNodeMarkup(u, void 0, { ...d.attrs, field: o });
          const p = a.doc.resolve(u);
          Fe(p.nodeAfter) && it.isSelectable(p.nodeAfter) && a.setSelection(it.create(a.doc, u));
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
      !t || typeof u.clientX != "number" || !(d instanceof Node) || !t.dom.contains(d) || (r = { x: u.clientX, at: Ri() });
    }, i = () => r && Ri() - r.at < 1200 ? r.x : null, s = (c) => {
      const u = c;
      return !u || typeof u.getBoundingClientRect != "function" ? null : u.getBoundingClientRect();
    }, a = (c, u, d) => {
      const f = s(c.nodeDOM(u.positions[0])), h = s(c.nodeDOM(u.positions[u.positions.length - 1]));
      return kh(u, d, f, h);
    }, l = (c, u) => {
      var h;
      const d = Ii(c.state.doc, u, e);
      if (!d) return !1;
      c.dispatch(
        c.state.tr.setMeta(Pt, {
          type: "activate",
          pos: u,
          selection: c.state.selection,
          doc: c.state.doc
        })
      );
      const f = Eo(c.nodeDOM(u));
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
          init: () => ho,
          apply(c, u) {
            const d = c.getMeta(Pt);
            if ((d == null ? void 0 : d.type) === "activate")
              return { activePos: d.pos, savedSelection: d.selection, savedDoc: d.doc };
            if ((d == null ? void 0 : d.type) === "cancel" || (d == null ? void 0 : d.type) === "clear") return ho;
            if (u.activePos != null && c.docChanged) {
              const f = c.mapping.mapResult(u.activePos, 1);
              return f.deleted ? ho : { ...u, activePos: f.pos, savedDoc: null, savedSelection: null };
            }
            return u;
          }
        },
        props: {
          decorations(c) {
            const u = typeof n.spaceMarkers == "function" ? n.spaceMarkers() === !0 : n.spaceMarkers === !0;
            if (!u) return null;
            const d = Er(c.selection), f = Ch(c.doc, d, u);
            return f.length === 0 ? null : Vn.create(
              c.doc,
              f.map((h) => Zi.inline(h.from, h.to, { class: "rt-token-space-marker" }))
            );
          },
          handleKeyDown(c, u) {
            if (!c.editable || u.defaultPrevented || on(u) || u.metaKey || u.ctrlKey || u.altKey || c.composing) return !1;
            if (u.key === "ArrowLeft" || u.key === "ArrowRight") {
              const d = Er(c.state.selection);
              if (!d) return !1;
              const f = Sh(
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
                if (!Fe(p) || !it.isSelectable(p)) return !1;
                h.setSelection(it.create(c.state.doc, f.pos));
              } else
                h.setSelection(Xe.create(c.state.doc, f.anchor, f.head));
              return c.dispatch(h), !0;
            }
            if (u.key === "Enter" && !u.shiftKey) {
              const d = Er(c.state.selection);
              if (!d) return !1;
              const f = Ai(c.state.doc, d, e);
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
              if (!h || !xn(c.state.doc, h.pos, e)) return !1;
              const p = bn(c.state.doc, h.pos, e);
              if (!p) return !1;
              d.preventDefault(), d.stopPropagation();
              const g = a(c, p, d.clientX);
              return c.focus(), c.dispatch(
                c.state.tr.setSelection(Xe.create(c.state.doc, g, g))
              ), !0;
            }
          }
        },
        appendTransaction(c, u, d) {
          if (!t || t.composing || !t.editable || !c.some((g) => g.selectionSet || g.docChanged)) return null;
          const f = d.selection;
          if (!(f instanceof Xe) || !f.empty || !xn(d.doc, f.from, e)) return null;
          const h = bn(d.doc, f.from, e);
          if (!h) return null;
          const p = a(t, h, i());
          return p === f.from ? null : d.tr.setSelection(Xe.create(d.doc, p, p));
        },
        view(c) {
          t = c;
          let u = !1, d = null;
          const f = () => {
            u || c.isDestroyed || Mh(c, e);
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
}), Th = 240, Eh = 280, Ah = ({ props: n, onApi: e }) => {
  const t = Ja();
  qa(typeof document < "u" ? document : null);
  const r = D(e);
  r.current = e, oe(() => {
    r.current(t);
  }, [t]);
  const o = D(null);
  oe(() => {
    var s;
    t.pointerDriven || Ua((s = o.current) == null ? void 0 : s.querySelector(".ui-item-highlighted"));
  }, [t.highlightedIndex, t.pointerDriven]), oe(() => {
    n.items.length > 0 && t.highlightedIndex === -1 && t.setHighlighted(0, "keyboard");
  }, [n.items.length, t.highlightedIndex, t]);
  const i = Yi();
  return /* @__PURE__ */ m(Ga.Provider, { value: t, children: /* @__PURE__ */ m(
    "div",
    {
      role: "listbox",
      "data-token-popup": !0,
      className: "ui-menu rounded-lg shadow-xl p-1 flex flex-col min-w-[220px] overflow-y-auto",
      style: { width: Eh, maxHeight: Th },
      onMouseDown: (s) => s.preventDefault(),
      children: /* @__PURE__ */ m("div", { ref: o, children: n.items.map((s) => /* @__PURE__ */ m(
        Rh,
        {
          item: s,
          d: i,
          command: () => n.command({ field: s.key })
        },
        s.key
      )) })
    }
  ) });
}, Rh = ({ item: n, d: e, command: t }) => {
  const { highlighted: r, pointerMove: o } = Xa({
    label: () => n.label,
    activate: t
  }), i = wt(), s = { padding: `${q(8, 12, i)}px ${q(12, 16, i)}px`, fontSize: q(12, 14, i) };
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
}, Oi = () => {
  let n = null;
  const e = (r) => {
    n && (n.props = r, n.holder.style.display = r.items.length > 0 ? "" : "none", n.root.render(
      /* @__PURE__ */ m(Ah, { props: r, onApi: (o) => {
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
      const i = Kl(o);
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
        if (a === "Enter" && on(r)) return !1;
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
}, Ih = ch.create({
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
}), zr = new kt("retainedSelectionHighlight"), Oh = ht.create({
  name: "retainedSelectionHighlight",
  addProseMirrorPlugins() {
    return [
      new Tt({
        key: zr,
        state: {
          init: () => ({ held: !1, decorations: Vn.empty }),
          apply(n, e) {
            const t = n.getMeta(zr), r = t ? t.held : e.held;
            if (!r) return { held: !1, decorations: Vn.empty };
            const { from: o, to: i, empty: s } = n.selection;
            return {
              held: r,
              decorations: s ? Vn.empty : Vn.create(n.doc, [Zi.inline(o, i, { class: "rt-retained-selection" })])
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
}), bm = {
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
function Aa(n, e) {
  const t = n.state.doc.resolve(e).nodeBefore;
  return t && t.type.name === "token" ? t.attrs.field ?? "" : null;
}
function zh(n) {
  const e = n.state.selection.$from, t = e.nodeBefore;
  if (!(t != null && t.isText)) return null;
  const r = t.text || "", o = r.lastIndexOf(".");
  if (o < 0) return null;
  const i = e.pos - r.length + o, s = Aa(n, i);
  return s == null ? null : { chipKey: s, dotPos: i };
}
const Dh = je.forwardRef(({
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
  markBoundarySpaces: v
}, y) => {
  const b = bt(), x = (b == null ? void 0 : b.mode) ?? "dark", k = (b == null ? void 0 : b.accent) ?? "zinc", w = D(l);
  w.current = l;
  const N = D(c);
  N.current = c;
  const O = D(u);
  O.current = u;
  const S = D(d);
  S.current = d;
  const C = D(f);
  C.current = f;
  const T = D(h);
  T.current = h;
  const I = D(p);
  I.current = p;
  const P = D(g);
  P.current = g;
  const W = D(v);
  W.current = v;
  const K = D(null), j = D(null), L = D(e);
  L.current = e;
  const H = D(r);
  H.current = r;
  const $ = D(a);
  $.current = a;
  const G = D(null), Me = (J) => {
    var Z;
    const Q = J.getAttributes("textStyle"), se = J.getAttributes("reportTextStyle"), { from: Ne, to: U, empty: he } = J.state.selection;
    let ke = !1, ge = !1, Oe = !1;
    if (!he) {
      const ye = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Set(), at = /* @__PURE__ */ new Set();
      J.state.doc.nodesBetween(Ne, U, (Ye) => {
        if (!Ye.isText) return;
        const Te = Ye.marks.find((Je) => Je.type.name === "textStyle");
        ye.add((Te == null ? void 0 : Te.attrs.fontFamily) || ""), ue.add((Te == null ? void 0 : Te.attrs.fontSize) || "");
        const ze = Ye.marks.find((Je) => Je.type.name === "reportTextStyle");
        at.add((ze == null ? void 0 : ze.attrs.styleId) || "");
      }), ke = ye.size > 1, ge = ue.size > 1, Oe = at.size > 1;
    }
    const xe = {
      bold: J.isActive("bold"),
      italic: J.isActive("italic"),
      underline: J.isActive("underline"),
      strike: J.isActive("strike"),
      link: J.isActive("link"),
      color: Q.color || "",
      fontFamily: Q.fontFamily || "",
      fontSize: Q.fontSize || "",
      textStyle: se.styleId || "",
      hasSelection: !he,
      fontFamilyMixed: ke,
      fontSizeMixed: ge,
      textStyleMixed: Oe
    }, E = G.current;
    E && E.bold === xe.bold && E.italic === xe.italic && E.underline === xe.underline && E.strike === xe.strike && E.link === xe.link && E.color === xe.color && E.fontFamily === xe.fontFamily && E.fontSize === xe.fontSize && E.textStyle === xe.textStyle && E.hasSelection === xe.hasSelection && E.fontFamilyMixed === xe.fontFamilyMixed && E.fontSizeMixed === xe.fontSizeMixed && E.textStyleMixed === xe.textStyleMixed || (G.current = xe, (Z = $.current) == null || Z.call($, xe));
  }, ae = (J) => {
    var he;
    const Q = J.state.selection;
    let se = null;
    Q instanceof it && Q.node.type.name === "token" ? (se = { key: Q.node.attrs.field ?? "", pos: Q.from }, K.current = Q.from) : K.current != null && (K.current = J.state.tr.mapping.map(K.current));
    const Ne = j.current, U = Ne && se && Ne.key === se.key && Ne.pos === se.pos;
    !Ne && !se || U || (j.current = se, (he = C.current) == null || he.call(C, se));
  }, re = (J) => {
    const Q = mh(gh(J));
    return /^(<p[^>]*>(?:<br\s*\/?>)?<\/p>)+$/.test(Q) ? "" : Q;
  }, Ie = je.useMemo(() => {
    const J = {
      char: "@",
      // Any prefix — `@` fires mid-word too (emails aren't a concern in the
      // film-schedule text blocks); a space-only prefix made the popup feel
      // dead when typing after a letter.
      allowedPrefixes: null,
      items: ({ query: U }) => {
        var he;
        return ((he = N.current) == null ? void 0 : he.call(N, U)) ?? [];
      },
      command: ({ editor: U, range: he, props: ke }) => {
        U.chain().focus().insertContentAt(he, { type: "token", attrs: { field: ke.field } }).run();
      },
      render: Oi
    }, Q = xh.configure({
      resolve: w.current ?? null,
      suggestion: J,
      onTokenClick: (U, he, ke) => {
        var ge;
        K.current = ke, (ge = S.current) == null || ge.call(S, U, he, ke);
      }
    }), se = ht.create({
      name: "tokenAttributeSuggestion",
      addProseMirrorPlugins() {
        return [
          Ll({
            pluginKey: new kt("tokenAttributeSuggestion"),
            editor: this.editor,
            char: ".",
            // The gate is `shouldShow` (a chip must sit immediately before the
            // dot), not the prefix rule — the prefix here is an atom, not text.
            allowedPrefixes: null,
            decorationClass: "suggestion-attr",
            shouldShow: ({ editor: U, range: he }) => Aa(U, he.from) != null,
            items: ({ editor: U, query: he }) => {
              var ge;
              const ke = zh(U);
              return ke ? ((ge = O.current) == null ? void 0 : ge.call(O, ke.chipKey, he)) ?? [] : [];
            },
            command: ({ editor: U, range: he, props: ke }) => {
              U.chain().focus().insertContentAt(he, { type: "token", attrs: { field: ke.field } }).run();
            },
            render: Oi
          })
        ];
      }
    }), Ne = Nh.configure({
      related: (U, he) => {
        var ke;
        return ((ke = T.current) == null ? void 0 : ke.call(T, U, he)) ?? !1;
      },
      onActivate: (U) => {
        var he;
        return (he = I.current) == null ? void 0 : he.call(I, U);
      },
      onCancel: () => {
        var U;
        return (U = P.current) == null ? void 0 : U.call(P);
      },
      spaceMarkers: () => W.current === !0
    });
    return [Q, se, Ne];
  }, []), Ze = je.useMemo(() => {
    if (!(!i && !s))
      return {
        role: "textbox",
        "aria-multiline": "true",
        ...s ? { "aria-labelledby": s } : { "aria-label": i ?? "" }
      };
  }, [i, s]), _e = je.useMemo(
    () => Ze ? { attributes: Ze } : void 0,
    [Ze]
  ), X = Tl({
    immediatelyRender: !1,
    /* TipTap owns the editable node; `editorProps.attributes` is its supported
       hook for ARIA. An unnamed rich-text region is announced as a bare
       "textbox" — consumers pass the block's name ("Notes", "Call sheet
       prose"). */
    ..._e ? { editorProps: _e } : {},
    extensions: [
      Rl,
      Il.configure({ placeholder: t }),
      Ol,
      zl,
      Dl,
      Ih,
      Oh,
      $l,
      Fl,
      // Links: typed/pasted URLs auto-link; anchors open in a new tab and are
      // inert while editing (openOnClick false). Stored HTML keeps the <a>
      // (sanitizer whitelists it) so print/PDF anchors stay clickable.
      Pl.configure({
        openOnClick: !1,
        autolink: !0,
        linkOnPaste: !0,
        HTMLAttributes: { target: "_blank", rel: "noreferrer" }
      }),
      ...Ie
    ],
    content: Ei(n || ""),
    editable: !r,
    onUpdate: ({ editor: J }) => {
      L.current(re(J.getHTML()));
    },
    // Every transaction — including storedMarks-only toggles with a collapsed
    // caret, which never reach `update` (doc unchanged) yet DO change what
    // the next keystroke applies. reportState skips unchanged values.
    onTransaction: ({ editor: J }) => {
      Me(J), ae(J);
    }
  });
  return oe(() => {
    if (!X || X.isFocused) return;
    re(X.getHTML()) !== n && (G.current = null, X.commands.setContent(Ei(n || ""), { emitUpdate: !1 }), Me(X));
  }, [n, X]), oe(() => {
    X && X.setEditable(!r);
  }, [r, X]), oe(() => {
    X && (G.current = null, Me(X), ae(X));
  }, [X]), Ji(y, () => ({
    exec: (J, Q, se) => {
      if (!X || H.current) return;
      const Ne = X.chain(), U = (se == null ? void 0 : se.focus) === !1 ? Ne : Ne.focus();
      switch (J) {
        case "bold":
          U.toggleBold().run();
          break;
        case "italic":
          U.toggleItalic().run();
          break;
        case "underline":
          U.toggleUnderline().run();
          break;
        case "strikeThrough":
          U.toggleStrike().run();
          break;
        case "foreColor":
          Q && U.setColor(Q).run();
          break;
        case "unsetColor":
          U.unsetColor().run();
          break;
        case "fontFamily":
          Q && U.setFontFamily(Q).run();
          break;
        case "unsetFontFamily":
          U.unsetFontFamily().run();
          break;
        case "fontSize":
          Q && U.setFontSize(Q).run();
          break;
        case "unsetFontSize":
          U.unsetFontSize().run();
          break;
        // Linked named style: mark the run with the consumer's style id. Direct
        // font family/size on the range is cleared so the linked style's
        // typography takes effect (the object-level precedent); bold/italic
        // marks stay — direct character formatting still wins (Word).
        case "textStyle":
          Q && U.setMark("reportTextStyle", { styleId: Q }).unsetFontFamily().unsetFontSize().run();
          break;
        case "unsetTextStyle":
          U.unsetMark("reportTextStyle").run();
          break;
        // Clear every inline mark (bold/italic/underline/strike/color/font/
        // link) and normalize the block — the cell-chrome Reset path.
        case "clearFormatting":
          U.unsetAllMarks().clearNodes().run();
          break;
        case "link":
          Q && U.extendMarkRange("link").setLink({ href: Q }).run();
          break;
        case "unlink":
          U.extendMarkRange("link").unsetLink().run();
          break;
      }
    },
    focus: (J) => X == null ? void 0 : X.commands.focus(J),
    insertToken: (J) => {
      !X || H.current || X.chain().focus().insertContent({ type: "token", attrs: { field: J } }).run();
    },
    replaceToken: (J) => {
      if (!X || H.current) return;
      const Q = K.current;
      Q != null && X.commands.command(({ tr: se }) => {
        const Ne = se.doc.nodeAt(Q);
        if (!Ne || Ne.type.name !== "token") return !1;
        se.setNodeMarkup(Q, void 0, { field: J });
        const U = se.doc.resolve(Q);
        return U.nodeAfter && U.nodeAfter.type.name === "token" && se.setSelection(new it(U)), !0;
      });
    },
    holdSelectionHighlight: (J) => {
      !X || X.isDestroyed || X.view.dispatch(X.state.tr.setMeta(zr, { held: J }));
    },
    activateTokenPart: (J) => !X || X.isDestroyed || H.current ? !1 : X.commands.activateTokenPart(J),
    cancelTokenActivation: () => {
      !X || X.isDestroyed || H.current || X.commands.cancelTokenActivation();
    },
    replaceTokenPart: (J, Q) => !X || X.isDestroyed || H.current ? !1 : X.commands.replaceTokenPart(J, Q)
  }), [X]), /* @__PURE__ */ m("div", { "data-mode": x, "data-accent": k, className: "contents", children: /* @__PURE__ */ m(El, { editor: X, className: `richtext-editor ${o || ""}` }) });
});
Dh.displayName = "RichTextEditor";
const $h = ["Helvetica", "Arial", "Times New Roman", "Georgia", "Courier New"], Ph = ["#b91c1c", "#b45309", "#15803d", "#1d4ed8", "#7c3aed", "#6b7280"], zi = ({ className: n = "w-3 h-3" }) => /* @__PURE__ */ m("span", { className: `${n} rounded-full border border-[color:var(--ui-input-border)] relative inline-flex items-center justify-center shrink-0`, children: /* @__PURE__ */ m("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-[var(--ui-text-muted)] -rotate-45" }) }), Fh = ({ value: n, disabled: e, onChange: t, mixed: r }) => {
  const [o, i] = ee(!1), s = bt();
  s == null || s.mode;
  const a = Jr(s);
  return /* @__PURE__ */ m(
    qr,
    {
      open: o,
      onOpenChange: i,
      theme: a,
      width: "w-44",
      trigger: /* @__PURE__ */ z("button", { type: "button", disabled: e, className: `${pu} w-28 justify-between`, children: [
        r ? /* @__PURE__ */ m("span", { className: "truncate italic text-[color:var(--ui-text-faint)]", children: "Mixed" }) : /* @__PURE__ */ m("span", { className: "truncate", style: { fontFamily: n || "Helvetica" }, children: n || "Helvetica" }),
        /* @__PURE__ */ m(Qt, { className: "w-3 h-3 text-[color:var(--ui-text-faint)] shrink-0" })
      ] }),
      children: $h.map((l) => /* @__PURE__ */ m(jn, { onClick: () => {
        t(l), i(!1);
      }, icon: !r && l === n ? /* @__PURE__ */ m(Ur, { className: "w-3.5 h-3.5" }) : void 0, children: /* @__PURE__ */ m("span", { style: { fontFamily: l }, children: l }) }, l))
    }
  );
}, Lh = ({ editorRef: n, disabled: e, active: t }) => {
  const [r, o] = ee(!1), i = Xr(), s = bt(), a = (s == null ? void 0 : s.mode) ?? "dark", l = Jr(s), [c, u] = ee(""), d = () => {
    var h;
    const f = c.trim();
    f && ((h = n.current) == null || h.exec("link", f), o(!1));
  };
  return /* @__PURE__ */ m(
    qr,
    {
      open: r,
      onOpenChange: o,
      theme: l,
      width: "w-64",
      trigger: /* @__PURE__ */ m(
        et,
        {
          theme: a,
          active: t,
          disabled: e,
          onMouseDown: (f) => f.preventDefault(),
          style: { ...i.toggle, padding: 0 },
          className: "justify-center",
          title: "Link",
          "aria-label": "Link",
          children: /* @__PURE__ */ m(fl, { className: "w-3 h-3" })
        }
      ),
      children: /* @__PURE__ */ z("div", { className: "p-2 flex flex-col gap-2", children: [
        /* @__PURE__ */ m(
          "input",
          {
            value: c,
            onChange: (f) => u(f.target.value),
            placeholder: "https://…",
            autoFocus: !0,
            onKeyDown: (f) => {
              if (f.key === "Enter") {
                if (f.preventDefault(), on(f)) return;
                d();
              }
            },
            style: i.input,
            className: fu + " w-full ui-touch-editable"
          }
        ),
        /* @__PURE__ */ z("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ m(et, { theme: a, onClick: d, style: i.control, disabled: !c.trim(), children: "Apply" }),
          /* @__PURE__ */ m(
            et,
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
}, wm = ({ editorRef: n, disabled: e, active: t, lockedFormatting: r, trailing: o, font: i, fontSizeSlot: s, showClearFormatting: a, dividers: l = !0 }) => {
  const [c, u] = ee(!1), d = (x, k) => {
    var w;
    return (w = n.current) == null ? void 0 : w.exec(x, k);
  }, f = Xr(), h = bt(), p = (h == null ? void 0 : h.mode) ?? "dark", g = Jr(h), v = (x) => !!(r != null && r[x]), y = "flex items-center gap-1 shrink-0", b = l ? /* @__PURE__ */ m("div", { className: xs }) : null;
  return /* @__PURE__ */ z("div", { className: `flex flex-wrap items-center ${l ? "gap-x-1" : "gap-x-2"} gap-y-1.5`, children: [
    /* @__PURE__ */ z("div", { className: y, children: [
      /* @__PURE__ */ m(Yt, { content: (r == null ? void 0 : r.bold) || "Bold", children: /* @__PURE__ */ m(et, { theme: p, "aria-label": "Bold", active: ((t == null ? void 0 : t.bold) ?? !1) || v("bold"), disabled: e || v("bold"), onMouseDown: (x) => x.preventDefault(), onClick: () => d("bold"), style: { ...f.toggle, padding: 0 }, className: "justify-center font-bold", children: "B" }) }),
      /* @__PURE__ */ m(Yt, { content: (r == null ? void 0 : r.italic) || "Italic", children: /* @__PURE__ */ m(et, { theme: p, "aria-label": "Italic", active: ((t == null ? void 0 : t.italic) ?? !1) || v("italic"), disabled: e || v("italic"), onMouseDown: (x) => x.preventDefault(), onClick: () => d("italic"), style: { ...f.toggle, padding: 0 }, className: "justify-center italic", children: "I" }) }),
      /* @__PURE__ */ m(Yt, { content: "Underline", children: /* @__PURE__ */ m(et, { theme: p, "aria-label": "Underline", active: (t == null ? void 0 : t.underline) ?? !1, disabled: e, onMouseDown: (x) => x.preventDefault(), onClick: () => d("underline"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(cl, { className: "w-3 h-3" }) }) }),
      /* @__PURE__ */ m(Yt, { content: "Strikethrough", children: /* @__PURE__ */ m(et, { theme: p, "aria-label": "Strikethrough", active: (t == null ? void 0 : t.strike) ?? !1, disabled: e, onMouseDown: (x) => x.preventDefault(), onClick: () => d("strikeThrough"), style: { ...f.toggle, padding: 0 }, className: "justify-center", children: /* @__PURE__ */ m(ul, { className: "w-3 h-3" }) }) })
    ] }),
    b,
    /* @__PURE__ */ m("div", { className: y, children: /* @__PURE__ */ m(Lh, { editorRef: n, disabled: e, active: (t == null ? void 0 : t.link) ?? !1 }) }),
    b,
    /* @__PURE__ */ m("div", { className: y, children: /* @__PURE__ */ m(
      qr,
      {
        open: c,
        onOpenChange: u,
        theme: g,
        width: "w-36",
        trigger: /* @__PURE__ */ z(et, { theme: p, disabled: e, style: f.control, className: "justify-between min-w-0", title: "Text color", children: [
          t != null && t.color ? /* @__PURE__ */ m("span", { className: "w-3 h-3 rounded-full border border-[color:var(--ui-input-border)] shrink-0", style: { background: t.color } }) : /* @__PURE__ */ m(zi, {}),
          /* @__PURE__ */ m(Qt, { className: "w-3 h-3 text-[color:var(--ui-text-faint)]" })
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
              children: /* @__PURE__ */ m(zi, { className: "w-3.5 h-3.5" })
            }
          ),
          Ph.map((x) => /* @__PURE__ */ m(
            "button",
            {
              onClick: () => {
                d("foreColor", x), u(!1);
              },
              className: `w-7 h-7 rounded border border-[color:var(--ui-input-border)] hover:border-[var(--ui-input-focus-border)] transition-colors ${x === (t == null ? void 0 : t.color) ? "ring-2 ring-[var(--ui-check-ring)]" : ""}`,
              style: { background: x },
              title: x
            },
            x
          ))
        ] })
      }
    ) }),
    (i || s || a) && /* @__PURE__ */ z(Tn, { children: [
      b,
      /* @__PURE__ */ z("div", { className: "flex min-w-0 flex-wrap items-center gap-1", children: [
        i && /* @__PURE__ */ m(Fh, { value: i.value || "Helvetica", mixed: i.mixed, disabled: e, onChange: i.onChange }),
        /* @__PURE__ */ z("div", { className: "flex shrink-0 items-center gap-1", children: [
          s,
          a && /* @__PURE__ */ m(Yt, { content: "Clear formatting", children: /* @__PURE__ */ m(
            et,
            {
              theme: p,
              "aria-label": "Clear formatting",
              disabled: e,
              onMouseDown: (x) => x.preventDefault(),
              onClick: () => d("clearFormatting"),
              style: { ...f.toggle, padding: 0 },
              className: "justify-center",
              children: /* @__PURE__ */ m(dl, { className: "w-3 h-3" })
            }
          ) })
        ] })
      ] })
    ] }),
    o && /* @__PURE__ */ z(Tn, { children: [
      b,
      /* @__PURE__ */ m("div", { className: y, children: o })
    ] })
  ] });
};
function _o(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function Bh(n, e, t, r, o) {
  return _o(n + e * o, t, r);
}
const Kh = 2;
function Wh(n, e, t, r, o) {
  return _o(n + Math.trunc(e / Kh) * o, t, r);
}
const jh = 3;
function km({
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
  const [h, p] = ee(null), [g, v] = ee(!1), y = D(!1), b = D(null), x = D(null), k = D(null), w = wt(), N = Hi(), O = c === void 0;
  oe(() => () => {
    var $;
    return ($ = b.current) == null ? void 0 : $.call(b);
  }, []), gt(() => {
    const $ = k.current, G = x.current;
    !O && $ && G && (G.style.color = getComputedStyle($).color);
  }, [O, c]), oe(() => {
    y.current || p(null);
  }, [n]);
  const S = n ?? r, C = h !== null ? h : n != null ? String(n) : d ? "" : String(r), T = ($) => _o($, e, t), I = ($) => {
    const G = Bh(S, $, e, t, i);
    G !== S && (y.current && p(String(G)), o(G));
  }, P = ($) => {
    if (a || s || $.pointerType !== "mouse" || $.button !== 0) return;
    const G = $.currentTarget, Me = $.clientY, ae = S;
    let re = ae, Ie = !1;
    const Ze = (X) => {
      const J = Me - X.clientY;
      if (!Ie) {
        if (Math.abs(J) < jh) return;
        Ie = !0, G.blur(), G.style.userSelect = "none";
      }
      const Q = Wh(ae, J, e, t, i);
      Q !== re && (re = Q, o(Q));
    }, _e = () => {
      b.current = null, window.removeEventListener("pointermove", Ze), window.removeEventListener("pointerup", _e), window.removeEventListener("pointercancel", _e), G.style.userSelect = "", Ie && G.blur();
    };
    b.current = _e, window.addEventListener("pointermove", Ze), window.addEventListener("pointerup", _e), window.addEventListener("pointercancel", _e);
  }, W = ($) => ({
    type: "button",
    tabIndex: -1,
    "aria-label": $ === 1 ? "Increase" : "Decrease",
    disabled: !!a || !!s || ($ === 1 ? S >= t : S <= e),
    /* Keep the input's focus (desktop) WITHOUT killing the tap: WebKit
       suppresses the click when a pointerdown's default is cancelled, so an
       iPhone/iPad stepper tap went dead. `mousedown` preserves the focus but
       does not cancel the click. */
    onMouseDown: (G) => G.preventDefault(),
    onClick: () => I($)
  }), K = O ? q(22, 30, w) : q(16, 22, w), j = O ? q(14, 18, w) : q(11, 15, w), L = Math.max(0, Math.ceil((24 - (K - 2)) / 2)), H = Math.round(q(11, 5, w));
  return /* @__PURE__ */ z(
    "span",
    {
      ref: x,
      className: `ui-number ${O ? "ui-number-box" : ""}`,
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
            value: C,
            readOnly: s,
            disabled: a,
            className: c ?? "ui-input w-20",
            style: {
              ...O ? { ...N, minHeight: q(28, 36, w) } : {},
              paddingRight: K + 2,
              cursor: a || s ? void 0 : g ? "text" : "ns-resize"
            },
            onFocus: () => {
              y.current = !0, v(!0);
            },
            onChange: ($) => {
              const G = $.target.value;
              p(G);
              const Me = parseInt(G, 10);
              G !== "" && !Number.isNaN(Me) && o(T(Me));
            },
            onBlur: () => {
              if (y.current = !1, v(!1), h === null) return;
              const $ = parseInt(h, 10);
              Number.isNaN($) || o(T($)), p(null);
            },
            onKeyDown: ($) => {
              if ($.key === "Enter") {
                if (on($)) return;
                $.target.blur();
              }
              $.key === "Escape" && (p(null), $.target.blur()), !s && !a && ($.key === "ArrowUp" || $.key === "ArrowDown") && ($.preventDefault(), I($.key === "ArrowUp" ? 1 : -1));
            },
            onPointerDown: P
          }
        ),
        /* @__PURE__ */ z(
          "span",
          {
            className: "ui-number-steppers",
            style: {
              width: K,
              "--ui-number-step-hit-x": `${L}px`,
              "--ui-number-step-overhang": `${H}px`
            },
            children: [
              /* @__PURE__ */ m("button", { ...W(1), className: "ui-number-step", children: /* @__PURE__ */ m(hl, { style: { width: j, height: j } }) }),
              /* @__PURE__ */ m("button", { ...W(-1), className: "ui-number-step", children: /* @__PURE__ */ m(Qt, { style: { width: j, height: j } }) })
            ]
          }
        )
      ]
    }
  );
}
function Sm({ title: n, icon: e, count: t, tone: r = "default", collapsed: o, onToggle: i, trailing: s, bodyClass: a, className: l = "", dataProps: c, children: u }) {
  const d = wt(), f = Oo({ px: 12, py: 8, fs: 12 }, { px: 14, py: 12, fs: 14 }), h = q(14, 16, d), p = { width: h, height: h }, g = q(10, 12, d);
  return /* @__PURE__ */ z("div", { ...c, className: `ui-card ${r === "danger" ? "ui-card-danger" : ""} ${l}`, children: [
    /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 bg-[var(--ui-card-header-bg)] text-[color:var(--ui-card-header-text)] hover:bg-[var(--ui-card-header-hover)] transition-colors", style: f, children: [
      /* @__PURE__ */ z(
        "button",
        {
          type: "button",
          onClick: i,
          className: "flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer",
          children: [
            o ? /* @__PURE__ */ m(Gi, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: p }) : /* @__PURE__ */ m(Qt, { className: "text-[color:var(--ui-card-header-muted)] shrink-0", style: p }),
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
function Vh({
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
      children: /* @__PURE__ */ m(pl, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
    }
  );
}
const Ra = 4;
function Hh(n, e, t = Ra) {
  return Math.hypot(n, e) >= t;
}
function Di(n, e, t) {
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
function _h(n, e, t, r, o) {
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
function Yh({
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
  const s = D(null), [a, l] = ee(null), c = ie((f) => {
    const h = f.grip.ownerDocument.defaultView ?? window;
    h.removeEventListener("pointermove", f.onMove, !0), h.removeEventListener("pointerup", f.onUp, !0), h.removeEventListener("pointercancel", f.onCancel, !0), h.removeEventListener("keydown", f.onKey, !0), f.grip.removeEventListener("lostpointercapture", f.onLost), f.activated && f.doc && (f.doc.body.style.userSelect = f.prevUserSelect);
    try {
      f.grip.hasPointerCapture(f.pointerId) && f.grip.releasePointerCapture(f.pointerId);
    } catch {
    }
    s.current === f && (s.current = null), l(null);
  }, []);
  oe(() => () => {
    const f = s.current;
    f && c(f);
  }, [c]);
  const u = ie((f) => ({
    onPointerDown: (h) => {
      if (s.current || !h.isPrimary || h.pointerType === "mouse" && h.button !== 0) return;
      const p = r.current.find((x) => x.key === f);
      if (!p || p.draggable === !1) return;
      const g = h.currentTarget, v = g.ownerDocument, y = v.defaultView ?? window;
      try {
        g.focus({ preventScroll: !0 });
      } catch {
      }
      const b = {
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
      b.onMove = (x) => {
        if (s.current !== b || x.pointerId !== b.pointerId) return;
        const k = x.clientX - b.startX, w = x.clientY - b.startY;
        if (!b.activated) {
          if (!Hh(k, w, Ra)) return;
          const T = b.rows.map((P) => {
            var j;
            if (!(P.draggable !== !1)) return { key: P.key, zone: P.zone, draggable: !1, top: 0, height: 0 };
            const K = (j = o.current(P.key)) == null ? void 0 : j.getBoundingClientRect();
            return {
              key: P.key,
              zone: P.zone,
              draggable: !0,
              top: (K == null ? void 0 : K.top) ?? 0,
              height: (K == null ? void 0 : K.height) ?? 0
            };
          }), I = T.find((P) => P.key === b.key);
          if (!I || I.height <= 0) {
            c(b);
            return;
          }
          b.activated = !0, b.geometry = T, b.doc = v, b.prevUserSelect = v.body.style.userSelect, v.body.style.userSelect = "none";
        }
        x.preventDefault();
        const N = b.geometry, O = N.find((T) => T.key === b.key), S = O.top + O.height / 2 + (x.clientY - b.startY), C = Di(N, b.key, S) ?? b.key;
        l({ key: b.key, overKey: C, deltaY: x.clientY - b.startY, geometry: N });
      }, b.onUp = (x) => {
        if (s.current !== b || x.pointerId !== b.pointerId) return;
        if (!b.activated) {
          c(b);
          return;
        }
        x.preventDefault();
        const k = b.geometry, w = k.find((S) => S.key === b.key), N = w ? Di(k, b.key, w.top + w.height / 2 + (x.clientY - b.startY)) ?? b.key : b.key, O = b.key;
        c(b), N !== O && i.current(O, N);
      }, b.onCancel = (x) => {
        s.current !== b || x.pointerId !== b.pointerId || c(b);
      }, b.onKey = (x) => {
        x.key !== "Escape" || s.current !== b || (x.preventDefault(), x.stopPropagation(), x.stopImmediatePropagation(), c(b));
      }, b.onLost = () => {
        s.current === b && c(b);
      }, s.current = b, y.addEventListener("pointermove", b.onMove, !0), y.addEventListener("pointerup", b.onUp, !0), y.addEventListener("pointercancel", b.onCancel, !0), y.addEventListener("keydown", b.onKey, !0), g.addEventListener("lostpointercapture", b.onLost);
      try {
        g.setPointerCapture(h.pointerId);
      } catch {
      }
    }
  }), [c]), d = ie((f) => {
    if (!a) return;
    const h = a.geometry.find((v) => v.key === a.key);
    if (!h) return;
    if (f === a.key)
      return {
        transform: `translateY(${Math.round(a.deltaY)}px)`,
        transition: "none",
        zIndex: 30,
        position: "relative"
      };
    const g = _h(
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
const st = "all", In = "All columns", Yo = 1, Jh = "glide-column-view:v1";
function Jo(n) {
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
function On(n) {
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
function _r(n) {
  return {
    mode: n.mode,
    order: [...n.order],
    visible: n.visible ? [...n.visible] : null,
    frozen: [...n.frozen],
    ...n.widths ? { widths: { ...n.widths } } : {}
  };
}
function $i(n) {
  const e = Jo(n);
  if (!e.some((o) => o.defaultVisible === !1 && !o.locked))
    return { mode: "all", order: [], visible: null, frozen: [] };
  const r = e.filter((o) => o.locked || o.defaultVisible !== !1).map((o) => o.key);
  return r.length === 0 ? { mode: "all", order: [], visible: null, frozen: [] } : { mode: "custom", order: e.map((o) => o.key), visible: r, frozen: [] };
}
function xt(n, e, t) {
  const r = Jo(n), o = new Map(r.map((C) => [C.key, C])), i = r.map((C) => C.key), s = new Set(i), a = r.filter((C) => C.locked).map((C) => C.key), l = new Set(a), c = new Set(r.filter((C) => C.identity && !C.locked).map((C) => C.key)), u = e ?? (t == null ? void 0 : t.defaultLayout) ?? $i(r), d = (C, T, I, P, W) => {
    const K = i.filter((G) => !l.has(G)), j = K.filter((G) => P.includes(G) && c.has(G)), L = K.filter((G) => !j.includes(G)), H = [...a, ...j, ...L], $ = [...H];
    return Pi(
      r,
      o,
      a,
      c,
      $,
      H,
      j,
      { mode: C, order: [], visible: null, frozen: j, ...W ? { widths: W } : {} }
    );
  };
  if (!u || u.mode !== "custom") {
    const C = Array.isArray(u == null ? void 0 : u.frozen) ? u.frozen.filter((I) => typeof I == "string") : [], T = On(u == null ? void 0 : u.widths);
    return d("all", [], null, C, T);
  }
  const f = Array.isArray(u.order) ? u.order.filter((C) => typeof C == "string") : [], h = Array.isArray(u.visible) ? u.visible.filter((C) => typeof C == "string") : [], p = Array.isArray(u.frozen) ? u.frozen.filter((C) => typeof C == "string") : [], g = On(u.widths), v = /* @__PURE__ */ new Set([...f, ...h]), y = [], b = /* @__PURE__ */ new Set();
  for (const C of f)
    s.has(C) && !b.has(C) && (y.push(C), b.add(C));
  for (const C of h)
    s.has(C) && !b.has(C) && (y.push(C), b.add(C));
  for (const C of i)
    b.has(C) || (y.push(C), b.add(C), v.has(C) || v.add(C));
  const x = /* @__PURE__ */ new Set();
  for (const C of h) s.has(C) && x.add(C);
  for (const C of a) x.add(C);
  if (x.size === 0)
    return xt(r, $i(r));
  const k = /* @__PURE__ */ new Set();
  for (const C of p)
    c.has(C) && x.has(C) && k.add(C);
  const w = qh(y, a, x, k, c), N = w.filter((C) => x.has(C)), O = w.filter((C) => k.has(C) && x.has(C) && !l.has(C)), S = w;
  return Pi(
    r,
    o,
    a,
    c,
    N,
    S,
    O,
    {
      mode: "custom",
      order: S,
      visible: N,
      frozen: O,
      ...g ? { widths: g } : {}
    }
  );
}
function qh(n, e, t, r, o) {
  const i = e.filter((d) => t.has(d)), s = new Set(i), a = n.filter((d) => r.has(d) && o.has(d) && t.has(d) && !s.has(d)), l = new Set(a);
  for (const d of r)
    o.has(d) && t.has(d) && !s.has(d) && !l.has(d) && (a.push(d), l.add(d));
  const c = /* @__PURE__ */ new Set([...i, ...a]), u = n.filter((d) => !c.has(d));
  return [...i, ...a, ...u];
}
function Pi(n, e, t, r, o, i, s, a) {
  const l = new Set(o), c = new Set(s), u = new Set(t), d = i.map((y, b) => {
    const x = e.get(y);
    return x ? {
      spec: x,
      visible: l.has(y),
      frozen: c.has(y) && !u.has(y),
      orderIndex: b
    } : null;
  }).filter((y) => y != null), f = d.filter((y) => y.visible), h = d.filter((y) => !y.visible), p = t.filter((y) => l.has(y)), g = s.filter((y) => l.has(y)), v = [...p, ...g];
  return {
    specs: n,
    ordered: d,
    visible: f,
    visibleKeys: f.map((y) => y.spec.key),
    hidden: h,
    hiddenKeys: h.map((y) => y.spec.key),
    hiddenCount: h.length,
    lockedKeys: p,
    frozenKeys: g,
    pinnedKeys: v,
    pinnedCount: v.length,
    layout: a
  };
}
function Cm(n, e) {
  const t = On(e);
  return {
    mode: "custom",
    order: n.layout.mode === "custom" && n.layout.order.length > 0 ? [...n.layout.order] : n.ordered.map((r) => r.spec.key),
    visible: [...n.visibleKeys],
    frozen: [...n.frozenKeys],
    ...t ? { widths: t } : {}
  };
}
function ar(n, e, t, r, o) {
  return xt(n, {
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
function Mm(n, e, t, r) {
  const o = xt(e, n), i = o.ordered.find((u) => u.spec.key === t);
  if (!i) return o.layout;
  if (i.spec.locked && r !== !0) return n ?? o.layout;
  const s = r ?? !i.visible;
  if (s === i.visible || !s && o.visibleKeys.length <= 1) return n ?? o.layout;
  const a = new Set(o.visibleKeys);
  s ? a.add(t) : a.delete(t);
  const l = lr(o), c = l.filter((u) => a.has(u));
  return ar(e, l, c, o.frozenKeys, n == null ? void 0 : n.widths);
}
function Nm(n, e, t) {
  const r = xt(e, n), o = new Set(t), i = new Set(r.visibleKeys);
  let s = !1;
  for (const c of r.ordered)
    c.spec.locked || !c.visible && o.has(c.spec.key) && (i.add(c.spec.key), s = !0);
  if (!s) return n ?? r.layout;
  const a = lr(r), l = a.filter((c) => i.has(c));
  return ar(e, a, l, r.frozenKeys, n == null ? void 0 : n.widths);
}
function Uh(n, e) {
  const t = xt(e, n);
  return xt(e, {
    mode: "all",
    order: [],
    visible: null,
    frozen: [...t.frozenKeys],
    ...n != null && n.widths ? { widths: n.widths } : {}
  }).layout;
}
function Gh(n) {
  const e = new Set(n.lockedKeys), t = new Set(n.frozenKeys), r = [], o = [], i = [];
  for (const a of n.ordered) {
    const l = a.spec.key;
    e.has(l) ? r.push(a) : t.has(l) ? o.push(a) : i.push(a);
  }
  const s = [];
  return r.length > 0 && s.push({ zone: "locked", label: "Always", columns: r }), o.length > 0 && s.push({ zone: "frozen", label: "Frozen", columns: o }), i.length > 0 && s.push({ zone: "rest", label: "Columns", columns: i }), s;
}
function ir(n, e) {
  return n.ordered.find((r) => r.spec.key === e) ? n.lockedKeys.includes(e) ? "locked" : n.frozenKeys.includes(e) ? "frozen" : "rest" : null;
}
function zn(n, e) {
  const t = ir(n, e);
  if (!t) return [];
  if (t === "locked") return [...n.lockedKeys];
  const r = new Set(n.lockedKeys), o = new Set(n.frozenKeys), i = lr(n);
  return t === "frozen" ? i.filter((s) => o.has(s)) : i.filter((s) => !r.has(s) && !o.has(s));
}
function Xh(n, e, t) {
  if (!e || !t || e === t) return -1;
  const r = ir(n, e), o = ir(n, t);
  if (!r || r !== o || r === "locked") return -1;
  const i = zn(n, e), s = i.indexOf(e), a = i.indexOf(t);
  return s < 0 || a < 0 || s === a ? -1 : a;
}
function Zh(n, e, t) {
  const r = zn(n, e), o = r.indexOf(e);
  return o < 0 || t < 0 || t >= r.length || o === t ? 0 : t > o ? 1 : -1;
}
function Qh(n, e, t, r) {
  const o = xt(e, n);
  if (!t || !r || t === r) return n ?? o.layout;
  const i = ir(o, t), s = ir(o, r);
  if (!i || i !== s || i === "locked") return n ?? o.layout;
  const a = zn(o, t), l = a.indexOf(t), c = a.indexOf(r);
  if (l < 0 || c < 0 || l === c) return n ?? o.layout;
  const u = [...a];
  u.splice(l, 1), u.splice(c, 0, t);
  const d = new Set(o.lockedKeys), f = new Set(o.frozenKeys);
  let h = 0;
  const p = lr(o).map((y) => (i === "frozen" ? f.has(y) : !d.has(y) && !f.has(y)) ? u[h++] : y), g = new Set(o.visibleKeys), v = p.filter((y) => g.has(y));
  return ar(e, p, v, o.frozenKeys, n == null ? void 0 : n.widths);
}
function Tm(n, e, t, r) {
  const o = xt(e, n), i = o.ordered.find((c) => c.spec.key === t);
  if (!i || i.spec.locked) return n ?? o.layout;
  const s = zn(o, t), a = s.indexOf(t), l = a + r;
  return a < 0 || l < 0 || l >= s.length ? n ?? o.layout : Qh(n, e, t, s[l]);
}
function Em(n, e, t, r) {
  const o = xt(e, n), i = o.ordered.find((l) => l.spec.key === t);
  if (!i || !i.spec.identity || i.spec.locked || !i.visible || i.frozen === r) return n ?? o.layout;
  const s = new Set(o.frozenKeys);
  r ? s.add(t) : s.delete(t);
  const a = lr(o);
  return ar(e, a, o.visibleKeys, [...s], n == null ? void 0 : n.widths);
}
function Am(n, e) {
  const t = xt(e, n), r = Jo(e).map((s) => s.key), o = new Set(t.visibleKeys), i = r.filter((s) => o.has(s));
  return ar(e, r, i, t.frozenKeys, n == null ? void 0 : n.widths);
}
function ep() {
  return {
    id: st,
    name: In,
    builtin: !0,
    layout: { mode: "all", order: [], visible: null, frozen: [] }
  };
}
function tp(n) {
  return [ep(), ...n.presets.map((e) => ({ ...e, layout: _r(e.layout) }))];
}
function np(n) {
  return tp({ presets: [...n] });
}
let Fi = 0;
function rp(n) {
  const e = new Set(n.presets.map((r) => r.id));
  let t;
  do
    Fi += 1, t = `preset-${Date.now().toString(36)}-${Fi.toString(36)}`;
  while (e.has(t));
  return t;
}
function op(n, e, t = {}) {
  const r = n.trim();
  if (!r) return "Enter a preset name.";
  const o = r.toLowerCase();
  if (o === In.toLowerCase())
    return `“${In}” is reserved for the built-in view.`;
  if (!t.allowExistingUpdate) {
    const i = e.find((s) => s.id !== t.excludeId && s.name.trim().toLowerCase() === o);
    if (i) return `A preset named “${i.name}” already exists.`;
  }
  return null;
}
function Rm(n, e, t, r) {
  const o = e.trim();
  if (!o || o.toLowerCase() === In.toLowerCase())
    return { store: n, preset: null };
  const i = o.toLowerCase(), s = n.presets.find((u) => u.name.trim().toLowerCase() === i), l = {
    id: (s == null ? void 0 : s.id) ?? (r && r !== st && !n.presets.some((u) => u.id === r) ? r : rp(n)),
    name: o,
    layout: _r(t)
  }, c = s ? n.presets.map((u) => u.id === s.id ? l : u) : [...n.presets, l];
  return { store: { ...n, presets: c }, preset: l };
}
function Im(n, e, t) {
  const r = t.trim();
  if (!r || e === st || r.toLowerCase() === In.toLowerCase()) return n;
  const o = n.presets.find((s) => s.id === e);
  if (!o) return n;
  const i = r.toLowerCase();
  return n.presets.some((s) => s.id !== e && s.name.trim().toLowerCase() === i) || o.name === r ? n : { ...n, presets: n.presets.map((s) => s.id === e ? { ...s, name: r } : s) };
}
function Om(n, e) {
  return e === st || !n.presets.some((t) => t.id === e) ? n : {
    ...n,
    presets: n.presets.filter((t) => t.id !== e),
    activePresetId: n.activePresetId === e ? null : n.activePresetId
  };
}
function zm(n, e, t) {
  if (e === st) {
    const i = Uh(n.layout, t);
    return { ...n, layout: Li(i), activePresetId: st };
  }
  const r = n.presets.find((i) => i.id === e);
  if (!r) return n;
  const o = xt(t, r.layout).layout;
  return { ...n, layout: Li(o), activePresetId: e };
}
function Li(n) {
  const { widths: e, ...t } = n;
  return t;
}
function ip(n) {
  if (!n || n.builtin) return;
  const e = On(n.layout.widths);
  return e ? { ...e } : void 0;
}
function sp(n, e) {
  if (!n && !e) return !0;
  if (!n || !e) return !1;
  const t = Object.keys(n), r = Object.keys(e);
  if (t.length !== r.length) return !1;
  for (const o of t) if (n[o] !== e[o]) return !1;
  return !0;
}
function Bi(n) {
  return JSON.stringify({
    mode: n.mode,
    order: n.mode === "all" ? [] : n.order,
    visible: n.mode === "all" ? null : n.visible,
    frozen: n.frozen
  });
}
function Dm(n, e, t, r) {
  const o = n.layout;
  if (o.mode === "all") return st;
  const i = Bi(o), s = On(r);
  for (const a of e) {
    if (a.builtin || a.id === st) continue;
    const l = xt(t, a.layout).layout;
    if (l.mode === "custom" && Bi(l) === i && sp(ip(a), s))
      return a.id;
  }
  return null;
}
function ap(n, e) {
  const t = e.trim().toLowerCase();
  return t ? n.filter((r) => `${r.label} ${r.group ?? ""} ${r.key} ${r.description ?? ""}`.toLowerCase().includes(t)) : [...n];
}
function $m(n) {
  var r;
  const e = [], t = /* @__PURE__ */ new Map();
  for (const o of n) {
    const i = ((r = o.group) == null ? void 0 : r.trim()) || "Columns";
    let s = t.get(i);
    s || (s = { group: i, columns: [] }, t.set(i, s), e.push(s)), s.columns.push(o);
  }
  return e;
}
const Ao = () => ({
  version: Yo,
  layout: null,
  activePresetId: null,
  presets: []
});
function Pm() {
  return Ao();
}
function Ki(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return null;
  const e = n, t = e.mode === "all" || e.mode === "custom" ? e.mode : null;
  if (!t) return null;
  const r = (l) => Array.isArray(l) ? l.filter((c) => typeof c == "string" && c.length > 0) : [], o = t === "all" ? [] : r(e.order), i = t === "all" ? null : r(e.visible), s = r(e.frozen), a = On(e.widths);
  return t === "custom" && !Array.isArray(e.visible) ? null : {
    mode: t,
    order: o,
    visible: i,
    frozen: s,
    ...a ? { widths: a } : {}
  };
}
function Fm(n) {
  let e = n;
  if (typeof n == "string")
    try {
      e = JSON.parse(n);
    } catch {
      return Ao();
    }
  if (!e || typeof e != "object" || Array.isArray(e)) return Ao();
  const t = e, r = Ki(t.layout), o = [], i = /* @__PURE__ */ new Set([st]);
  if (Array.isArray(t.presets))
    for (const l of t.presets) {
      if (!l || typeof l != "object") continue;
      const c = l;
      if (typeof c.id != "string" || !c.id || i.has(c.id) || typeof c.name != "string" || !c.name.trim() || c.name.trim().toLowerCase() === In.toLowerCase()) continue;
      const u = Ki(c.layout);
      u && (i.add(c.id), o.push({ id: c.id, name: c.name.trim(), layout: u }));
    }
  const s = t.activePresetId, a = typeof s == "string" && (s === st || o.some((l) => l.id === s)) ? s : null;
  return { version: Yo, layout: r, activePresetId: a, presets: o };
}
function Lm(n) {
  const e = {
    version: Yo,
    layout: n.layout ? _r(n.layout) : null,
    activePresetId: n.activePresetId ?? null,
    presets: n.presets.map((t) => ({ id: t.id, name: t.name, layout: _r(t.layout) }))
  };
  return JSON.stringify(e);
}
function Bm(n) {
  var i, s;
  const e = (a) => encodeURIComponent(a || ""), t = e(((i = n.userId) == null ? void 0 : i.trim()) || "local"), r = e(((s = n.projectId) == null ? void 0 : s.trim()) || "none"), o = e(n.gridKey.trim());
  return `${Jh}:${t}:${r}:${o}`;
}
function Km(n, e, t) {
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
function lp({
  model: n,
  query: e,
  onQueryChange: t
}) {
  const { resolved: r, moveColumn: o, reorderColumn: i } = n, s = D(null), a = Le(() => new Set(r.lockedKeys), [r.lockedKeys]), l = Le(() => new Set(r.frozenKeys), [r.frozenKeys]), c = r.visibleKeys.length, u = r.hiddenCount, d = Le(() => Gh(r), [r]), f = Le(() => {
    if (!e.trim()) return d;
    const C = new Set(
      ap(r.ordered.map((T) => T.spec), e).map((T) => T.key)
    );
    return d.map((T) => ({ ...T, columns: T.columns.filter((I) => C.has(I.spec.key)) })).filter((T) => T.columns.length > 0);
  }, [d, r.ordered, e]), h = ie((S, C) => {
    if (a.has(S)) return !1;
    const T = zn(r, S), I = T.indexOf(S), P = I + C;
    return I >= 0 && P >= 0 && P < T.length;
  }, [a, r]), p = D(/* @__PURE__ */ new Map()), g = D(/* @__PURE__ */ new Map()), v = ie((S) => p.current.get(S) ?? null, []), [y, b] = ee(null), x = ie((S, C) => {
    if (i) {
      i(S, C);
      return;
    }
    const T = Xh(r, S, C);
    T < 0 || b({ key: S, targetIndex: T, lastLayout: null, lastIndex: null });
  }, [i, r]);
  oe(() => {
    if (!y || y.lastLayout === r.layout) return;
    const C = zn(r, y.key).indexOf(y.key);
    if (C < 0) {
      b(null);
      return;
    }
    if (y.lastIndex !== null && C === y.lastIndex) {
      b(null);
      return;
    }
    const T = Zh(r, y.key, y.targetIndex);
    if (T === 0) {
      b(null);
      return;
    }
    b({ ...y, lastLayout: r.layout, lastIndex: C }), o(y.key, T);
  }, [y, r, o]);
  const [k, w] = ee(null);
  oe(() => {
    if (!k) return;
    const S = g.current.get(k);
    if (!S) {
      w(null);
      return;
    }
    S.focus({ preventScroll: !0 }), w(null);
  }, [k, r.visibleKeys]);
  const N = Le(() => f.flatMap(
    (S) => S.columns.map((C) => ({
      key: C.spec.key,
      zone: S.zone,
      draggable: !a.has(C.spec.key)
    }))
  ), [f, a]), O = Yh({
    rows: N,
    rowElement: v,
    onReorder: x
  });
  return /* @__PURE__ */ z("div", { className: "space-y-3", "data-glide-column-panel": !0, children: [
    /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ z("div", { className: "relative min-w-[180px] flex-1", children: [
        /* @__PURE__ */ m(ml, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 }),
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
            className: `w-full pl-8 pr-8 ${Jn("sm")}`,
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
            children: /* @__PURE__ */ m(Ui, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
          }
        )
      ] }),
      /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-1", "data-glide-reset-actions": !0, children: [
        /* @__PURE__ */ m(
          et,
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
          et,
          {
            variant: "subtle",
            size: "minimal",
            onClick: () => n.resetOrder(),
            icon: /* @__PURE__ */ m(Xn, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": !0 }),
            children: "Reset order"
          }
        ),
        n.canResetWidths && /* @__PURE__ */ m(
          et,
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
        children: f.length === 0 ? /* @__PURE__ */ m("p", { className: "px-3 py-6 text-center text-xs text-[color:var(--ui-text-muted)]", "data-glide-column-search-empty": !0, children: e.trim() ? `No columns match “${e.trim()}”.` : "No columns." }) : f.map((S) => /* @__PURE__ */ z(je.Fragment, { children: [
          /* @__PURE__ */ m(
            "div",
            {
              "data-glide-zone": S.zone,
              className: "bg-[var(--ui-card-band)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--ui-text-faint)]",
              children: S.label
            }
          ),
          S.columns.map((C) => {
            const T = C.spec.key, I = C.spec.label, P = C.visible, W = a.has(T), K = l.has(T), j = P && c <= 1, L = O.draggingKey === T;
            return /* @__PURE__ */ z(
              "div",
              {
                ref: (H) => {
                  H ? p.current.set(T, H) : p.current.delete(T);
                },
                "data-glide-order-row": T,
                "data-glide-column-row": T,
                "data-column-zone": S.zone,
                "data-column-visible": P ? "true" : "false",
                "data-dragging": L ? "true" : void 0,
                "data-drop-target": O.draggingKey && O.overKey === T ? "true" : void 0,
                style: O.rowStyle(T),
                className: `flex items-center gap-2 px-2.5 py-1.5 text-xs hover:bg-[var(--ui-item-hover-bg)] ${L ? "z-30 opacity-80 shadow-lg bg-[var(--ui-card-bg)]" : P ? "" : "opacity-60"}`,
                children: [
                  W ? /* @__PURE__ */ m("span", { className: "w-6 shrink-0", "aria-hidden": !0 }) : /* @__PURE__ */ m(
                    Vh,
                    {
                      ref: (H) => {
                        H ? g.current.set(T, H) : g.current.delete(T);
                      },
                      label: I,
                      ...O.gripProps(T),
                      onKeyDown: (H) => {
                        if (H.key !== "ArrowUp" && H.key !== "ArrowDown") return;
                        H.preventDefault(), H.stopPropagation();
                        const $ = H.key === "ArrowUp" ? -1 : 1;
                        h(T, $) && (o(T, $), w(T));
                      }
                    }
                  ),
                  W ? /* @__PURE__ */ z("span", { className: "flex min-w-0 flex-1 items-center gap-1.5 font-medium text-[color:var(--ui-text-strong)]", children: [
                    /* @__PURE__ */ m("span", { className: "truncate", title: I, children: I }),
                    C.spec.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: C.spec.group })
                  ] }) : /* @__PURE__ */ m(
                    _i,
                    {
                      variant: "plain",
                      checked: P,
                      disabled: j,
                      onChange: (H) => n.toggleColumn(T, H),
                      label: /* @__PURE__ */ z("span", { className: "flex min-w-0 items-center gap-1.5", children: [
                        /* @__PURE__ */ m("span", { className: `truncate ${P ? "text-[color:var(--ui-text-strong)]" : "text-[color:var(--ui-text-muted)]"}`, title: I, children: I }),
                        C.spec.group && /* @__PURE__ */ m("span", { className: "shrink-0 text-[10px] font-normal text-[color:var(--ui-text-faint)]", children: C.spec.group }),
                        !P && /* @__PURE__ */ m("span", { className: "shrink-0 rounded border border-[color:var(--ui-border)] px-1 py-0.5 text-[9px] uppercase tracking-wide text-[color:var(--ui-text-faint)]", children: "Hidden" })
                      ] }),
                      labelClassName: "min-w-0 flex-1 text-left",
                      className: "min-w-0 flex-1"
                    }
                  ),
                  W ? /* @__PURE__ */ z("span", { className: "inline-flex shrink-0 items-center gap-1 text-[10px] text-[color:var(--ui-text-faint)]", children: [
                    /* @__PURE__ */ m(gl, { className: "w-3 h-3", "aria-hidden": !0 }),
                    " Pinned"
                  ] }) : C.spec.identity && /* @__PURE__ */ m(
                    et,
                    {
                      variant: "subtle",
                      size: "minimal",
                      iconOnly: !0,
                      active: K,
                      disabled: !P,
                      onClick: () => n.setFrozen(T, !K),
                      "aria-label": K ? `Unfreeze ${I}` : `Freeze ${I}`,
                      title: K ? `Unfreeze ${I}` : `Freeze ${I}`,
                      children: K ? /* @__PURE__ */ m(yl, { className: "w-3.5 h-3.5", "aria-hidden": !0 }) : /* @__PURE__ */ m(vl, { className: "w-3.5 h-3.5", "aria-hidden": !0 })
                    }
                  )
                ]
              },
              T
            );
          })
        ] }, S.zone))
      }
    )
  ] });
}
function Ia(n) {
  const e = np(n.presets), t = n.resolved.layout;
  let r = n.activePresetId ?? null;
  r === st && t.mode !== "all" && (r = null), r === null && t.mode === "all" && (r = st);
  const o = r ? e.find((i) => i.id === r) ?? null : null;
  return o ? { presets: e, activeId: o.id, label: o.name } : { presets: e, activeId: null, label: "Custom" };
}
function cp(n, e, t) {
  const r = n.trim(), o = r.toLowerCase(), i = e.find((s) => s.builtin && s.name.trim().toLowerCase() === o);
  return i && i.id !== st ? `“${i.name}” is reserved for the built-in view.` : op(r, e, { excludeId: t });
}
function up({ open: n, onClose: e, model: t, theme: r }) {
  const o = bt(), i = r ?? (o == null ? void 0 : o.mode) ?? "dark", { specs: s, resolved: a, presets: l, activePresetId: c, canResetWidths: u } = t, [d, f] = ee(""), [h, p] = ee(!1), g = D(null), v = D(0), y = Le(
    () => Ia(t),
    [t.resolved, t.presets, t.activePresetId]
  ), b = a.hiddenCount, x = a.visibleKeys.length, k = Le(
    () => y.presets.map((P) => ({
      id: P.id,
      name: P.name,
      builtin: !!P.builtin
    })),
    [y.presets]
  );
  oe(() => {
    n && (f(""), p(!1), g.current = null);
  }, [n]);
  const w = ie((P) => {
    p(P), P || (g.current = null);
  }, []), N = ie((P) => {
    t.applyPreset(P);
  }, [t]), O = ie(() => {
    v.current += 1;
    const P = `draft-view-${Date.now().toString(36)}-${v.current}`;
    return g.current = P, P;
  }, []), S = ie((P, W) => {
    const K = y.presets.find((H) => H.id === P);
    if (K && (K.builtin || K.id === st))
      return "Built-in views cannot be renamed.";
    const j = P === g.current && !K, L = cp(W, y.presets, j ? null : P);
    if (L) return L;
    j ? (g.current = null, t.savePreset(W.trim())) : t.renamePreset(P, W.trim());
  }, [y.presets, t]), C = ie((P) => {
    const W = y.presets.find((K) => K.id === P);
    !W || W.builtin || P === st || t.deletePreset(P);
  }, [y.presets, t]), T = /* @__PURE__ */ z(vo, { children: [
    /* @__PURE__ */ m(
      "span",
      {
        className: "mr-auto text-[11px] text-[color:var(--ui-text-muted)]",
        "data-glide-hidden-count": b,
        children: b > 0 ? `${b} hidden · ${x} of ${s.length} columns shown` : `${s.length} column${s.length === 1 ? "" : "s"} shown`
      }
    ),
    /* @__PURE__ */ m(Ft, { variant: "hero", onClick: e, children: "Done" })
  ] }), I = /* @__PURE__ */ z(
    et,
    {
      variant: "subtle",
      size: "minimal",
      theme: i,
      "data-glide-current-view-trigger": !0,
      "data-glide-current-view": y.activeId ?? "custom",
      "aria-label": `Current view: ${y.label}`,
      title: "Column views",
      children: [
        /* @__PURE__ */ m("span", { className: "max-w-[220px] truncate", children: y.label }),
        /* @__PURE__ */ m(Qt, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]", "aria-hidden": !0 })
      ]
    }
  );
  return /* @__PURE__ */ m(
    Pr,
    {
      open: n,
      onClose: e,
      title: "Columns",
      icon: /* @__PURE__ */ m(Xi, { className: "w-4 h-4" }),
      width: "max-w-[640px]",
      theme: r,
      footer: T,
      children: /* @__PURE__ */ z("div", { className: "p-4 sm:p-5 space-y-3", "data-glide-column-manager": !0, children: [
        /* @__PURE__ */ z("div", { className: "flex flex-wrap items-center gap-2", "data-glide-manager-view": !0, children: [
          /* @__PURE__ */ m("span", { className: "text-xs font-medium text-[color:var(--ui-text-muted)]", children: "View" }),
          /* @__PURE__ */ m(
            Za,
            {
              open: h,
              onClose: w,
              items: k,
              activeId: y.activeId ?? "",
              onSelect: N,
              onRename: S,
              onDelete: C,
              onCreate: O,
              closeOnSelect: !0,
              theme: i,
              label: "view",
              header: "Column views",
              itemLabel: "view",
              trigger: I
            }
          )
        ] }),
        /* @__PURE__ */ m(
          lp,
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
function Wi() {
  const n = Yi(el());
  return /* @__PURE__ */ m(Wl.Separator, { className: n.separator });
}
function Wm({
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
  const u = bt(), d = o ?? ((u == null ? void 0 : u.mode) === "dark" ? "dark" : "light"), f = d === "dark" ? "dark" : "light", [h, p] = ee(!1), [g, v] = ee(!1), y = D(null), { resolved: b, canResetWidths: x } = n, k = b.hiddenCount, w = Le(
    () => Ia(n),
    [n.resolved, n.presets, n.activePresetId]
  ), N = w.presets, O = w.activeId, S = k > 0 ? /* @__PURE__ */ m(
    "span",
    {
      "data-glide-hidden-count": !0,
      className: "ml-1 inline-flex min-w-4 items-center justify-center rounded-full bg-[var(--ui-item-active-bg)] px-1 text-[10px] font-semibold tabular-nums text-[color:var(--ui-text-strong)]",
      children: k
    }
  ) : null, C = k > 0 ? `${l} — ${k} hidden` : l, T = ie(() => {
    p(!1), v(!0);
  }, []), I = ie(() => {
    var K;
    const W = (K = y.current) == null ? void 0 : K.querySelector('button, [role="button"]');
    W == null || W.focus(), T();
  }, [T]), P = t ? /* @__PURE__ */ z(
    et,
    {
      theme: f,
      variant: "subtle",
      title: C,
      "aria-label": C,
      icon: /* @__PURE__ */ m(Ar, { className: "w-3.5 h-3.5 shrink-0" }),
      collapse: k === 0,
      revealOnHover: k === 0,
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        S,
        /* @__PURE__ */ m(Qt, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  ) : /* @__PURE__ */ z(
    et,
    {
      theme: f,
      variant: "subtle",
      size: "minimal",
      title: C,
      "aria-label": C,
      icon: /* @__PURE__ */ m(Ar, { className: "w-3.5 h-3.5 shrink-0" }),
      ...s ? { "data-presence-anchor": s } : {},
      children: [
        "View",
        S,
        /* @__PURE__ */ m(Qt, { className: "w-3 h-3 shrink-0 text-[color:var(--ui-text-faint)]" })
      ]
    }
  );
  return /* @__PURE__ */ z("span", { ref: y, className: `inline-flex ${a}`, "data-glide-view-menu": r ? "compact" : void 0, "data-testid": c, children: [
    /* @__PURE__ */ z(
      qr,
      {
        open: h,
        onOpenChange: p,
        width: "w-64",
        theme: d,
        align: i,
        trigger: P,
        children: [
          /* @__PURE__ */ m(
            jn,
            {
              onClick: I,
              icon: /* @__PURE__ */ m(Xi, { className: "w-3.5 h-3.5 shrink-0" }),
              trailing: k > 0 ? /* @__PURE__ */ z("span", { "data-glide-hidden-count": !0, className: "text-[10px] tabular-nums text-[color:var(--ui-text-faint)]", children: [
                k,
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
              disabled: k === 0 && b.layout.mode === "all",
              icon: /* @__PURE__ */ m(Ar, { className: "w-3.5 h-3.5 shrink-0" }),
              children: "Show all columns"
            }
          ),
          /* @__PURE__ */ m(
            jn,
            {
              onClick: () => {
                n.resetOrder(), x && n.resetWidths(), p(!1);
              },
              icon: /* @__PURE__ */ m(Xn, { className: "w-3.5 h-3.5 shrink-0" }),
              children: x ? "Reset order & widths" : "Reset order"
            }
          ),
          /* @__PURE__ */ m(Wi, {}),
          /* @__PURE__ */ m(Qa, { id: "glide-column-views", label: "Column views", width: "w-64", children: N.map((W) => {
            const K = O === W.id;
            return /* @__PURE__ */ m(
              jn,
              {
                selected: K,
                onClick: () => {
                  n.applyPreset(W.id), p(!1);
                },
                trailing: K ? /* @__PURE__ */ m(Ur, { className: "w-3.5 h-3.5 shrink-0" }) : void 0,
                children: W.name
              },
              W.id
            );
          }) }),
          e ? /* @__PURE__ */ z(Tn, { children: [
            /* @__PURE__ */ m(Wi, {}),
            e
          ] }) : null
        ]
      }
    ),
    /* @__PURE__ */ m(
      up,
      {
        open: g,
        onClose: () => v(!1),
        model: n,
        theme: f
      }
    )
  ] });
}
export {
  st as ALL_COLUMNS_PRESET_ID,
  In as ALL_COLUMNS_PRESET_NAME,
  et as Button,
  Sm as CardSection,
  Ha as CheckMark,
  _i as Checkbox,
  im as Checklist,
  gm as ChromeHeader,
  mm as ContentRow,
  Hm as ContextMenu,
  _m as ContextMenuDivider,
  Ym as ContextMenuItem,
  Jm as ContextMenuSub,
  zo as DATE_TIME_SUPPORTED_OPERATORS,
  Jl as DEFAULT_STAT_EXCLUDED_ROLES,
  Ra as DRAG_ACTIVATION_DISTANCE,
  qm as DROPDOWN_MAX_HEIGHT,
  om as DatePicker,
  Qp as DialogProvider,
  Vh as DragGrip,
  jn as DropdownItem,
  qr as DropdownMenu,
  Qa as DropdownSubmenu,
  Um as DropdownThemeContext,
  $h as FONTS,
  am as FloatingChrome,
  rm as FloatingToggle,
  Fh as FontMenu,
  wm as FormatToolbar,
  Xp as FormulaBrowserDialog,
  Gp as FormulaInput,
  Jh as GLIDE_COLUMN_STORE_PREFIX,
  Yo as GLIDE_COLUMN_STORE_VERSION,
  Bp as GhostValueText,
  up as GlideColumnManagerDialog,
  Wm as GlideViewMenu,
  tt as IS_COARSE,
  Va as IS_TOUCH_CAPABLE,
  Za as ItemManagerDropdown,
  tm as LongPressMenuProvider,
  Dr as MORPH_EASE,
  Ut as MORPH_MS,
  Gm as MORPH_OPACITY_MS,
  Ga as MenuHighlightContext,
  Xm as MenuSearchContext,
  Pr as Modal,
  vo as ModalFooter,
  Ft as ModalFooterButton,
  Zm as MorphActionField,
  Qm as MorphSearchField,
  eg as NO_SELECTION_IDS,
  km as NumberInput,
  tg as PickerField,
  ng as PopoutWindowContext,
  bm as RICH_TEXT_STATE_IDLE,
  sm as RadioList,
  Dh as RichTextEditor,
  rg as RowDisclosureButton,
  Kh as SCRUB_PX_PER_STEP,
  Da as SearchMenu,
  pm as SectionHeader,
  hm as Seg,
  og as SelectionCheck,
  ig as SelectionContext,
  sg as SelectionFooter,
  Pp as SelectionStatsBar,
  ym as StructureControls,
  ag as SubmenuContext,
  lg as TAB_PILL,
  uu as TB_BTN,
  br as TB_BTN_ICON,
  du as TB_DANGER,
  xs as TB_DIVIDER,
  fu as TB_INPUT,
  fm as TB_NUM,
  pu as TB_PICKER,
  lm as TB_ROW_LABEL,
  hu as TB_SEG,
  cm as TB_TOGGLE,
  dm as TB_TOGGLE_OFF,
  um as TB_TOGGLE_ON,
  Ya as TabFace,
  cg as ThemeProvider,
  ug as ThemeScope,
  xh as Token,
  vh as TokenChipView,
  Nh as TokenCompounds,
  wr as ToolButton,
  Yt as Tooltip,
  dg as ZOOM_FROM,
  Dm as activeGlideColumnPresetId,
  Mc as addClockMinutes,
  ds as applyCalendarOffset,
  zm as applyGlideColumnPreset,
  ts as buildEditCommitBatch,
  fg as buildSearchMenuRows,
  ep as builtInAllColumnsPreset,
  hg as buttonCloudOf,
  pg as canEditRecordItem,
  _o as clampNumber,
  fs as clockMinutes,
  mg as cloneOverlayClose,
  q as coarsePx,
  Rp as commitEditOperation,
  gg as composeEditedMultiText,
  Xl as computeSelectionStats,
  oc as computeSelectionStatsChunked,
  yg as countHidden,
  Zl as countReducer,
  Up as createCatalogSuggestionProvider,
  jp as createClockAdapter,
  Wp as createDateAdapter,
  Vp as createDurationAdapter,
  Ip as createEditSession,
  $i as defaultGlideColumnLayout,
  Dp as defaultSelectionStatReducers,
  ic as defaultSelectionStatView,
  Om as deleteGlideColumnPreset,
  Zn as editCellKey,
  Pm as emptyGlideColumnStore,
  Ai as enterTarget,
  xm as escapeHtml,
  Cc as formatClockTime,
  Ac as formatDateTimeOperator,
  Kp as formatDateValue,
  Nc as formatDurationValue,
  vg as formatPickerValues,
  Sn as formulaCatalogCategory,
  yo as formulaCatalogGroups,
  Pc as formulaDecorationSegments,
  ps as formulaFragmentAt,
  xg as frameFromParts,
  bg as getCoarseScale,
  Yi as getDropdownClasses,
  wg as getHardwareKeyboard,
  kg as getLastPointerType,
  lc as ghostCanReset,
  Lp as ghostOriginLabel,
  ac as ghostPresentation,
  cc as ghostResetLabel,
  sc as ghostValue,
  Fp as ghostValueFromLayer,
  tp as glideColumnPresetList,
  Xh as glideColumnReorderTargetIndex,
  Bm as glideColumnStoreKey,
  zn as glideColumnZoneKeys,
  ir as glideColumnZoneOfKey,
  Gh as glideColumnZones,
  op as glidePresetNameError,
  ip as glidePresetWidths,
  Ap as glideRowTheme,
  $m as groupGlideColumns,
  Sg as groupSelectionState,
  Cg as hasPickerMatch,
  Jn as inputCls,
  $c as insertFormulaText,
  Hh as isDragActivated,
  ay as isGlideCellSelectable,
  on as isImeConfirm,
  nu as isInteractiveElement,
  xn as isLinkedBoundary,
  Mg as isPhoneViewport,
  po as isTouchLike,
  ns as iterateSelectionCells,
  Ng as lastPickerSegment,
  To as linkedParentOf,
  Tg as matchSearchItem,
  nc as maxReducer,
  ec as meanReducer,
  Op as medianReducer,
  Eg as menuAttributesOf,
  Jr as menuThemeOf,
  tc as minReducer,
  Tm as moveGlideColumn,
  kh as nearestChainEdge,
  Di as nearestDragTarget,
  Ag as nearestOverlayOrigin,
  Zh as nextGlideColumnMove,
  Qi as normalizeEditOperation,
  Jo as normalizeGlideColumnSpecs,
  Ea as normalizeSpaces,
  La as observeFrame,
  Rg as orderByCatalogue,
  Ig as overlayMorphEnabled,
  wc as parseCalendarOffset,
  Sc as parseClockInput,
  bc as parseDateInput,
  Do as parseDurationInput,
  Fm as parseGlideColumnStore,
  Og as parseSearchTags,
  Ec as parseTypedMathInput,
  zg as pickerCommittedKeys,
  Dg as pickerItemKey,
  $g as pickerItemLabel,
  Pg as pickerSegments,
  Hp as planDateTimeEntry,
  Yp as planDateTimeMath,
  Jp as planDateTimeMathAcrossTargets,
  _p as planDateTimePaste,
  _l as planEditOperation,
  Fg as playOverlayClose,
  Lg as playOverlayOpen,
  Ei as preprocessTokenHtml,
  np as presetListFor,
  Dc as previewTypedMath,
  rc as rangeReducer,
  Ba as readFrame,
  Km as remapGlideSpan,
  Im as renameGlideColumnPreset,
  Qh as reorderGlideColumn,
  Am as resetGlideColumnOrder,
  Sh as resolveCompoundArrow,
  Fc as resolveFormulaBrowserAction,
  xt as resolveGlideColumns,
  Bg as resolvePickerSegment,
  Kg as resolvePickerText,
  Wg as resolveRecordEdit,
  Nm as revealGlideColumns,
  Ua as revealRowInScroller,
  jg as safeAreaInsets,
  Vg as sameSelection,
  mh as sanitizeRichText,
  Rm as saveGlideColumnPreset,
  Wh as scrubbedValue,
  ms as searchFormulaCatalog,
  ap as searchGlideColumns,
  Hg as searchMenuContent,
  _a as segModeOf,
  Ul as selectionStatsRanges,
  Lm as serializeGlideColumnStore,
  _g as setCoarseScale,
  Em as setGlideColumnFrozen,
  Yg as setSelected,
  Uh as showAllGlideColumns,
  Cm as snapshotGlideColumnLayout,
  qp as splitFormulaEntry,
  Bh as steppedValue,
  Jt as stripFormulaEntryPrefix,
  vm as stripRichText,
  gh as stripTokenWrappers,
  Ql as sumReducer,
  Mm as toggleGlideColumn,
  Jg as toggleSelected,
  At as tokenChainAt,
  bn as tokenChainAtBoundary,
  bh as tokenIndexAt,
  or as tokenKey,
  wh as tokenLinkFlags,
  Ch as tokenSpaceMarkerRanges,
  zp as uniqueCountReducer,
  qg as unknownPickerValues,
  Ug as useCoarse,
  Gg as useCoarseItemTap,
  wt as useCoarseScale,
  Oo as useCoarseSize,
  ji as useCurrentDocument,
  Io as useCurrentWindow,
  Zp as useDialog,
  Oa as useDropdownPosition,
  el as useDropdownTheme,
  $p as useGlideSelectionStats,
  Xg as useHardwareKeyboard,
  Hi as useInputSize,
  Zg as useItemSize,
  bt as useKitTheme,
  ja as useLastPointerType,
  em as useLongPressOptOut,
  Qg as useMenuHighlight,
  ey as useMenuSearch,
  za as useOverlayMorph,
  ty as usePopoutWindow,
  Yr as usePortalTarget,
  ny as useRevealRowOnOpen,
  ry as useSelection,
  oy as useSelectionContext,
  cu as useSlidingPill,
  nm as useTouchMode,
  Yh as useVerticalDragReorder,
  _h as verticalDragTransforms,
  iy as visualViewportBox,
  ly as withGlideCellSelectable
};
