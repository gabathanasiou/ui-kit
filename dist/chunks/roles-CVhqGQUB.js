"use client";
import { useRef as p, useState as j, useCallback as E, useEffect as T } from "react";
const _ = {
  zinc: "#52525b",
  blue: "#2563eb",
  emerald: "#059669"
};
function B(e = "zinc") {
  return _[e] ?? _.zinc;
}
const V = [
  "bgIconHeader",
  "fgIconHeader",
  "textHeader",
  "textHeaderSelected",
  "bgHeader",
  "bgHeaderHasFocus",
  "bgHeaderHovered"
];
function W(e = "light") {
  return e === "dark" ? {
    bgIconHeader: "#27272a",
    fgIconHeader: "#a1a1aa",
    textHeader: "#a1a1aa",
    textHeaderSelected: "#ffffff",
    bgHeader: "#27272a",
    bgHeaderHasFocus: "#3f3f46",
    bgHeaderHovered: "#3f3f46"
  } : {
    bgIconHeader: "#ffffff",
    fgIconHeader: "#52525b",
    textHeader: "#71717a",
    textHeaderSelected: "#ffffff",
    bgHeader: "#ffffff",
    bgHeaderHasFocus: "#e4e4e7",
    bgHeaderHovered: "#f4f4f5"
  };
}
function Y(e, t) {
  const n = W(e);
  if (!t) return n;
  for (const s of V) {
    const r = t[s];
    typeof r == "string" && r.length > 0 && (n[s] = r);
  }
  return n;
}
function ee({
  mode: e = "light",
  accent: t = "zinc",
  overrides: n
} = {}) {
  return {
    mode: e,
    header: Y(e, n),
    accentColor: (n == null ? void 0 : n.accentColor) ?? B(t)
  };
}
function te(e, t) {
  return {
    "--glide-header-bg": e.bgHeader,
    "--glide-header-fg": e.textHeader,
    "--glide-header-fg-selected": e.textHeaderSelected,
    "--glide-header-hover-bg": e.bgHeaderHovered,
    "--glide-header-focus-bg": e.bgHeaderHasFocus,
    "--glide-dom-accent": t
  };
}
function ne(e) {
  const t = String(e ?? "").trim(), n = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);
  if (!n) return;
  const s = n[1].length === 3 ? n[1].split("").map((c) => c + c).join("") : n[1], r = Number.parseInt(s, 16);
  return (0.2126 * (r >> 16 & 255) + 0.7152 * (r >> 8 & 255) + 0.0722 * (r & 255)) / 255 < 0.45;
}
const x = Object.freeze([]), F = Symbol("glideOriginalActionLabel");
function L(e, t, n) {
  const s = typeof e == "string" ? e.trim() : "";
  return s.length > 0 ? s : n > 1 ? `Action ${t + 1}` : "Action";
}
function U(e) {
  return e.kind === "kit-action-field" ? !0 : e.value !== void 0 || e.displayValue !== void 0 || e.state !== void 0 || e.actions !== void 0;
}
function q(e) {
  const t = e;
  if (!t || typeof t != "object" || t.selectable === !1 || t.glideRole !== "action") return x;
  const n = t.data;
  if (!n || typeof n != "object" || U(n)) return x;
  if (n.kind === "kit-glyph-group") {
    const r = Array.isArray(n.buttons) ? n.buttons : [];
    return r.length === 0 ? x : r.map((o, c) => L(o == null ? void 0 : o.label, c, r.length));
  }
  if (n.kind === "kit-glyph") return [L(n.label, 0, 1)];
  const s = Array.isArray(t.glideActionLabels) ? t.glideActionLabels : Array.isArray(n.glideActionLabels) ? n.glideActionLabels : null;
  return !s || s.length === 0 ? x : s.map((r, o) => L(r, o, s.length));
}
function O(e, t) {
  return !Number.isFinite(e) || t <= 0 ? 0 : Math.min(t - 1, Math.max(0, Math.floor(e)));
}
function X(e) {
  const t = Number.isFinite(e.actionCount) ? Math.max(0, Math.floor(e.actionCount)) : 0;
  if (t < 2) return { kind: "none", consume: !1 };
  const n = O(e.activeIndex, t), s = !!(e.metaKey || e.ctrlKey || e.altKey), r = s || !!e.shiftKey;
  return e.key === "ArrowUp" || e.key === "ArrowDown" ? { kind: "reset", consume: !1, index: 0 } : e.key === "ArrowLeft" ? r ? { kind: "none", consume: !1 } : n > 0 ? { kind: "move", consume: !0, index: n - 1 } : { kind: "none", consume: !1 } : e.key === "ArrowRight" ? r ? { kind: "none", consume: !1 } : n < t - 1 ? { kind: "move", consume: !0, index: n + 1 } : { kind: "none", consume: !1 } : e.key === "Enter" ? s ? { kind: "none", consume: !1 } : { kind: "activate", consume: !0, index: n } : e.key === " " || e.key === "Spacebar" ? r ? { kind: "none", consume: !1 } : { kind: "activate", consume: !0, index: n } : e.key === "Escape" || e.key === "Esc" ? r ? { kind: "none", consume: !1 } : n > 0 ? { kind: "escape", consume: !0, index: 0 } : { kind: "none", consume: !1 } : { kind: "none", consume: !1 };
}
function re(e, t) {
  if (!e || typeof e != "object") return e;
  const n = q(e);
  if (n.length === 0) return e;
  const s = e, r = { ...s.data ?? {} }, o = r.kind, c = r.actionFocus !== void 0, m = s[F] ?? (c ? void 0 : s.glideActionLabel), d = { ...e, data: r };
  if (t) {
    const g = O(t.activeIndex, n.length);
    r.actionFocus = { activeIndex: g, focused: !!t.focused };
    const A = n[g];
    d.glideActionLabel = n.length > 1 ? `${A} (${g + 1} of ${n.length})` : A, m !== void 0 && o !== "kit-action-field" && Object.defineProperty(d, F, { value: m, enumerable: !1, configurable: !0 });
  } else
    delete r.actionFocus, o === "kit-action-field" || (m !== void 0 ? d.glideActionLabel = m : delete d.glideActionLabel);
  return d;
}
function H(e) {
  return e ? `${e[0]}:${e[1]}` : null;
}
function D(e, t) {
  return !Number.isFinite(e) || t <= 0 ? 0 : Math.min(t - 1, Math.max(0, Math.floor(e)));
}
function se(e) {
  const t = p(e);
  t.current = e;
  const n = H(e.cell), s = e.resetKey, r = e.actions, o = n === null ? 0 : r.length, [c, m] = j(null), d = p(c);
  d.current = c;
  const g = E((i, u, f) => {
    if (i === null) return;
    const y = { cellKey: i, resetKey: u, index: f };
    d.current = y, m((h) => h && h.cellKey === y.cellKey && h.resetKey === y.resetKey && h.index === y.index ? h : y);
  }, []);
  T(() => {
    m((i) => {
      if (n === null) return i === null ? i : null;
      if (i && i.cellKey === n && i.resetKey === s) {
        const u = D(i.index, o);
        return u === i.index ? i : { cellKey: n, resetKey: s, index: u };
      }
      return { cellKey: n, resetKey: s, index: 0 };
    });
  }, [n, s, o]);
  const k = c !== null && c.cellKey === n && c.resetKey === s && o > 0 ? D(c.index, o) : 0, a = o > 1, l = o > 0 ? r[k] ?? r[0] ?? null : null, b = a && l ? `${l}, action ${k + 1} of ${o}` : "", R = E((i) => {
    var M;
    const u = t.current, f = H(u.cell), y = u.actions, h = f === null ? 0 : y.length;
    if (h < 2) return !1;
    const K = d.current, C = K !== null && K.cellKey === f && K.resetKey === u.resetKey, w = C ? D(K.index, h) : 0, v = X({
      key: i.key,
      activeIndex: w,
      actionCount: h,
      metaKey: i.metaKey,
      ctrlKey: i.ctrlKey,
      altKey: i.altKey,
      shiftKey: i.shiftKey
    });
    switch (v.kind) {
      case "none":
        return !1;
      case "reset":
        return (!C || w !== 0) && g(f, u.resetKey, 0), !1;
      case "move":
      case "escape":
        return g(f, u.resetKey, v.index), !0;
      case "activate":
        return (M = u.onActivate) == null || M.call(u, v.index, y[v.index] ?? "", i.key), !0;
    }
  }, [g]), P = E((i, u) => {
    const f = t.current, y = H(u || f.cell);
    if (y === null) return;
    const K = y === H(f.cell) ? f.actions.length : 0, C = K > 0 ? D(i, K) : Math.max(0, Number.isFinite(i) ? Math.floor(i) : 0);
    g(y, f.resetKey, C);
  }, [g]), z = E(() => {
    const i = t.current, u = H(i.cell);
    if (u === null) return;
    const f = d.current;
    f && f.cellKey === u && f.resetKey === i.resetKey && f.index === 0 || g(u, i.resetKey, 0);
  }, [g]);
  return {
    activeIndex: k,
    activeLabel: l,
    multi: a,
    announcement: b,
    handleKeyDown: R,
    syncFromPointer: P,
    reset: z
  };
}
const $ = "__pendingDraft", N = "__pendingDraftKey";
function ae(e = "light") {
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
function oe(e, t) {
  if (!e)
    return { ok: !0, errors: {}, messages: [], ...t !== void 0 ? { value: t } : {} };
  if (e.ok) return { ok: !0, errors: {}, messages: [], value: e.value };
  const n = { ...e.errors ?? {} }, s = [];
  for (const r of Object.values(n)) r && !s.includes(r) && s.push(r);
  for (const r of e.messages ?? []) r && !s.includes(r) && s.push(r);
  return e.message && !s.includes(e.message) && s.push(e.message), s.length === 0 && s.push("Enter the draft row details."), { ok: !1, errors: n, messages: s };
}
function G(e) {
  return (e == null ? void 0 : e[$]) === "1";
}
function S(e) {
  const t = e == null ? void 0 : e[N];
  return typeof t == "string" && t ? t : null;
}
function ie(e) {
  const t = (a, l) => {
    var b;
    return ((b = e.getRowKey) == null ? void 0 : b.call(e, a, l)) ?? a.key ?? String(l);
  }, n = e.rows.map((a, l) => t(a, l)), s = new Set(n), r = /* @__PURE__ */ new Map(), o = [];
  for (const a of e.drafts)
    if (a.insertAfterKey && s.has(a.insertAfterKey)) {
      const l = r.get(a.insertAfterKey) ?? [];
      l.push(a), r.set(a.insertAfterKey, l);
    } else
      o.push(a);
  const c = (a) => ({
    ...a.values,
    key: a.key,
    [$]: "1",
    [N]: a.key
  }), m = [], d = [], g = [], A = /* @__PURE__ */ new Map(), k = (a, l, b) => {
    A.set(l, m.length), m.push(a), d.push(l), b && g.push(l);
  };
  e.rows.forEach((a, l) => {
    const b = n[l];
    k(a, b, !1);
    for (const R of r.get(b) ?? []) k(c(R), R.key, !0);
  });
  for (const a of o) k(c(a), a.key, !0);
  return {
    rows: m,
    rowKeys: d,
    draftRowKeys: g,
    realRowKeys: n,
    isDraftRow: (a, l) => G(a) || !!a && S(a) === d[l],
    draftKeyAt: (a, l) => S(a) ?? (G(a) ? d[l] ?? null : null),
    displayIndexByKey: A
  };
}
function ce(e) {
  const t = /* @__PURE__ */ new Map();
  let n = 0, s = 0;
  for (const r of e)
    if (r.messages.length !== 0) {
      n += 1, s += r.messages.length;
      for (const o of r.messages) {
        let c = t.get(o);
        c || (c = { message: o, count: 0, drafts: [] }, t.set(o, c)), c.count += 1, c.drafts.includes(r.label) || c.drafts.push(r.label);
      }
    }
  return {
    totalDrafts: e.length,
    draftsWithIssues: n,
    totalIssues: s,
    groups: [...t.values()].sort((r, o) => o.count - r.count || r.message.localeCompare(o.message))
  };
}
function le(e) {
  let t = 2166136261;
  for (const n of e) {
    for (let s = 0; s < n.length; s++)
      t ^= n.charCodeAt(s), t = Math.imul(t, 16777619);
    t ^= 31, t = Math.imul(t, 16777619);
  }
  return `d${(t >>> 0).toString(16)}:${e.length}`;
}
const ue = [
  "editable",
  "calculated",
  "read-only",
  "structural",
  "action"
], fe = ["none", "cell", "row"], J = "cell";
function I(e) {
  return e === "none" || e === "cell" || e === "row" ? e : J;
}
function de(e) {
  return I(e) !== "none";
}
function ge(e, t, n, s) {
  if (!t) return !1;
  const r = I(e);
  return r === "none" ? !1 : r === "cell" ? t[0] === n && t[1] === s : t[1] === s;
}
function ye(e) {
  return (e == null ? void 0 : e.selectable) !== !1;
}
function me(e, t) {
  return { ...e, selectable: t };
}
function Q(e, t) {
  const n = e == null ? void 0 : e.glideRole;
  return n === "structural" || n === "action" || n === "calculated" || n === "read-only" ? n : !t.gridReadOnly && t.columnEditable && (e == null ? void 0 : e.readonly) !== !0 ? "editable" : "read-only";
}
function he(e, t) {
  return Q(e, t) === "editable";
}
function be(e) {
  return e === "editable";
}
function ke(e) {
  return e !== "action";
}
function Ke(e) {
  return e === "editable";
}
function Ae(e) {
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
function xe(e, t) {
  return { ...e, glideRole: t };
}
function He(e) {
  const t = e == null ? void 0 : e.glideRole;
  return t === "editable" || t === "calculated" || t === "read-only" || t === "structural" || t === "action" ? t : void 0;
}
function Re(e, t) {
  return { ...e, glideHoverMode: I(t) };
}
export {
  G as A,
  oe as B,
  S as C,
  J as D,
  ce as E,
  le as F,
  ue as G,
  ee as H,
  $ as P,
  fe as a,
  He as b,
  W as c,
  de as d,
  be as e,
  Ke as f,
  q as g,
  Ae as h,
  ke as i,
  he as j,
  ge as k,
  ye as l,
  Q as m,
  I as n,
  xe as o,
  ae as p,
  me as q,
  X as r,
  Re as s,
  B as t,
  se as u,
  te as v,
  re as w,
  ne as x,
  N as y,
  ie as z
};
