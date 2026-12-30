"use client";
const p = "__pendingDraft", D = "__pendingDraftKey";
function _(e = "light") {
  return e === "dark" ? {
    bgCell: "#1b2430",
    bgCellMedium: "#222e3d",
    textDark: "#f4f4f5",
    textMedium: "#d4d4d8",
    textLight: "#a1a1aa",
    outline: "#7d8ea8",
    placeholder: "#a1a1aa",
    error: "#fca5a5"
  } : {
    bgCell: "#f4f7fc",
    bgCellMedium: "#e8eef8",
    textDark: "#18181b",
    textMedium: "#3f3f46",
    textLight: "#52525b",
    outline: "#8a9ab5",
    placeholder: "#52525b",
    error: "#b91c1c"
  };
}
function v(e, t) {
  if (!e)
    return { ok: !0, errors: {}, messages: [], ...t !== void 0 ? { value: t } : {} };
  if (e.ok) return { ok: !0, errors: {}, messages: [], value: e.value };
  const r = { ...e.errors ?? {} }, a = [];
  for (const s of Object.values(r)) s && !a.includes(s) && a.push(s);
  for (const s of e.messages ?? []) s && !a.includes(s) && a.push(s);
  return e.message && !a.includes(e.message) && a.push(e.message), a.length === 0 && a.push("Enter the draft row details."), { ok: !1, errors: r, messages: a };
}
function m(e) {
  return (e == null ? void 0 : e[p]) === "1";
}
function b(e) {
  const t = e == null ? void 0 : e[D];
  return typeof t == "string" && t ? t : null;
}
function A(e) {
  const t = (n, o) => {
    var u;
    return ((u = e.getRowKey) == null ? void 0 : u.call(e, n, o)) ?? n.key ?? String(o);
  }, r = e.rows.map((n, o) => t(n, o)), a = new Set(r), s = /* @__PURE__ */ new Map(), i = [];
  for (const n of e.drafts)
    if (n.insertAfterKey && a.has(n.insertAfterKey)) {
      const o = s.get(n.insertAfterKey) ?? [];
      o.push(n), s.set(n.insertAfterKey, o);
    } else
      i.push(n);
  const l = (n) => ({
    ...n.values,
    key: n.key,
    [p]: "1",
    [D]: n.key
  }), f = [], c = [], h = [], y = /* @__PURE__ */ new Map(), d = (n, o, u) => {
    y.set(o, f.length), f.push(n), c.push(o), u && h.push(o);
  };
  e.rows.forEach((n, o) => {
    const u = r[o];
    d(n, u, !1);
    for (const R of s.get(u) ?? []) d(l(R), R.key, !0);
  });
  for (const n of i) d(l(n), n.key, !0);
  return {
    rows: f,
    rowKeys: c,
    draftRowKeys: h,
    realRowKeys: r,
    isDraftRow: (n, o) => m(n) || !!n && b(n) === c[o],
    draftKeyAt: (n, o) => b(n) ?? (m(n) ? c[o] ?? null : null),
    displayIndexByKey: y
  };
}
function C(e) {
  const t = /* @__PURE__ */ new Map();
  let r = 0, a = 0;
  for (const s of e)
    if (s.messages.length !== 0) {
      r += 1, a += s.messages.length;
      for (const i of s.messages) {
        let l = t.get(i);
        l || (l = { message: i, count: 0, drafts: [] }, t.set(i, l)), l.count += 1, l.drafts.includes(s.label) || l.drafts.push(s.label);
      }
    }
  return {
    totalDrafts: e.length,
    draftsWithIssues: r,
    totalIssues: a,
    groups: [...t.values()].sort((s, i) => i.count - s.count || s.message.localeCompare(i.message))
  };
}
function G(e) {
  let t = 2166136261;
  for (const r of e) {
    for (let a = 0; a < r.length; a++)
      t ^= r.charCodeAt(a), t = Math.imul(t, 16777619);
    t ^= 31, t = Math.imul(t, 16777619);
  }
  return `d${(t >>> 0).toString(16)}:${e.length}`;
}
const K = [
  "editable",
  "calculated",
  "read-only",
  "structural",
  "action"
], M = ["none", "cell", "row"], w = "cell";
function g(e) {
  return e === "none" || e === "cell" || e === "row" ? e : w;
}
function k(e) {
  return g(e) !== "none";
}
function O(e, t, r, a) {
  if (!t) return !1;
  const s = g(e);
  return s === "none" ? !1 : s === "cell" ? t[0] === r && t[1] === a : t[1] === a;
}
function I(e) {
  return (e == null ? void 0 : e.selectable) !== !1;
}
function L(e, t) {
  return { ...e, selectable: t };
}
function E(e, t) {
  const r = e == null ? void 0 : e.glideRole;
  return r === "structural" || r === "action" || r === "calculated" || r === "read-only" ? r : !t.gridReadOnly && t.columnEditable && (e == null ? void 0 : e.readonly) !== !0 ? "editable" : "read-only";
}
function S(e, t) {
  return E(e, t) === "editable";
}
function F(e) {
  return e === "editable";
}
function H(e) {
  return e !== "action";
}
function P(e) {
  return e === "editable";
}
function x(e) {
  switch (e) {
    case "calculated":
      return "Calculated value";
    case "read-only":
      return "Read-only";
    case "structural":
      return "Heading";
    case "action":
      return "Action";
    default:
      return;
  }
}
function N(e, t) {
  return { ...e, glideRole: t };
}
function W(e) {
  const t = e == null ? void 0 : e.glideRole;
  return t === "editable" || t === "calculated" || t === "read-only" || t === "structural" || t === "action" ? t : void 0;
}
function z(e, t) {
  return { ...e, glideHoverMode: g(t) };
}
export {
  w as D,
  K as G,
  p as P,
  M as a,
  k as b,
  F as c,
  P as d,
  x as e,
  H as f,
  W as g,
  O as h,
  S as i,
  I as j,
  L as k,
  z as l,
  D as m,
  g as n,
  A as o,
  _ as p,
  m as q,
  E as r,
  v as s,
  b as t,
  C as u,
  G as v,
  N as w
};
