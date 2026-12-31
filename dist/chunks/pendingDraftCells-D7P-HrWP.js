"use client";
import { GridCellKind as k, CompactSelection as Y, drawTextCell as te } from "@glideapps/glide-data-grid";
import { p as ne } from "./roles-CVhqGQUB.js";
function H(e, n = {}) {
  return {
    kind: k.Text,
    data: e,
    displayData: n.displayData ?? e,
    allowOverlay: n.allowOverlay ?? !0,
    readonly: n.readonly ?? !1,
    contentAlign: n.align,
    cursor: n.cursor,
    themeOverride: n.themeOverride,
    selectionRange: n.selectionRange,
    ...n.span ? { span: n.span } : {},
    ...n.role ? { glideRole: n.role } : {},
    ...n.selectable !== void 0 ? { selectable: n.selectable } : {}
  };
}
function Pe(e, n = {}) {
  return H(e, {
    ...n,
    selectionRange: e.length > 0 ? [0, e.length] : void 0
  });
}
function Fe(e, n = {}) {
  return H(e, { ...n, allowOverlay: !1, readonly: !0, cursor: n.cursor ?? "default", role: n.role ?? "read-only" });
}
function Oe(e = {}) {
  return {
    kind: k.Text,
    data: "",
    displayData: "",
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    cursor: e.readonly ? "default" : "pointer",
    themeOverride: e.hovered && e.hoverBg ? { bgCell: e.hoverBg, bgCellMedium: e.hoverBg } : void 0
  };
}
function De(e, n, t, i) {
  var r, a;
  const o = [];
  for (let l = t.y; l < t.y + t.height; l++) {
    if (l >= e.length) continue;
    const u = [];
    for (let s = t.x; s < t.x + t.width; s++) {
      const c = (r = n[s]) == null ? void 0 : r.key;
      !c || c === "actions" || u.push(i && !i(l, s) ? "" : String(((a = e[l]) == null ? void 0 : a[c]) ?? ""));
    }
    o.push(u.join("	"));
  }
  return o.join(`
`);
}
function Ge(e, n, t, i) {
  var a, l;
  const o = [], r = [];
  for (let u = t.y; u < t.y + t.height; u++) {
    if (u >= e.length) continue;
    const s = [];
    for (let c = t.x; c < t.x + t.width; c++) {
      const d = (a = n[c]) == null ? void 0 : a.key;
      if (!d || d === "actions") continue;
      const h = i ? i(u, c) : !0;
      s.push(h ? String(((l = e[u]) == null ? void 0 : l[d]) ?? "") : ""), h && r.push({ row: u, colKey: d });
    }
    o.push(s.join("	"));
  }
  return { text: o.join(`
`), committers: r };
}
const se = 0.18;
function y(e) {
  return parseInt(e, 16);
}
function S(e) {
  return Math.max(0, Math.min(255, Math.round(e)));
}
function I(e) {
  return Math.max(0, Math.min(1, e));
}
function ue(e, n, t) {
  const i = (1 - Math.abs(2 * t - 1)) * n, o = (e % 360 + 360) % 360 / 60, r = i * (1 - Math.abs(o % 2 - 1));
  let a = 0, l = 0, u = 0;
  o < 1 ? (a = i, l = r) : o < 2 ? (a = r, l = i) : o < 3 ? (l = i, u = r) : o < 4 ? (l = r, u = i) : o < 5 ? (a = r, u = i) : (a = i, u = r);
  const s = t - i / 2;
  return [S((a + s) * 255), S((l + s) * 255), S((u + s) * 255)];
}
function de(e) {
  const n = e.trim().toLowerCase(), t = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(n);
  if (t) {
    const c = t[1];
    return c.length === 3 || c.length === 4 ? {
      r: y(c[0] + c[0]),
      g: y(c[1] + c[1]),
      b: y(c[2] + c[2]),
      a: c.length === 4 ? I(y(c[3] + c[3]) / 255) : 1
    } : {
      r: y(c.slice(0, 2)),
      g: y(c.slice(2, 4)),
      b: y(c.slice(4, 6)),
      a: c.length === 8 ? I(y(c.slice(6, 8)) / 255) : 1
    };
  }
  const i = /^rgba?\(([^)]+)\)$/.exec(n);
  if (i) {
    const c = i[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (c.length < 3 || !c.slice(0, 3).every(Number.isFinite)) return null;
    const d = c.length >= 4 && Number.isFinite(c[3]) ? I(c[3]) : 1;
    return {
      r: S(c[0]),
      g: S(c[1]),
      b: S(c[2]),
      a: d
    };
  }
  const o = /^hsla?\(([^)]+)\)$/.exec(n);
  if (!o) return null;
  const r = o[1].split(/[\s,/]+/).filter(Boolean).map((c) => parseFloat(c));
  if (r.length < 3 || !r.slice(0, 3).every(Number.isFinite)) return null;
  const a = r.length >= 4 && Number.isFinite(r[3]) ? I(r[3]) : 1, [l, u, s] = ue(r[0], Math.max(0, Math.min(1, r[1] / 100)), Math.max(0, Math.min(1, r[2] / 100)));
  return { r: l, g: u, b: s, a };
}
function Le(e, n = 1) {
  const t = de(e);
  if (!t) return e;
  const i = Math.max(1, Math.floor(n) || 1), o = t.a >= 1 ? se : t.a, r = 1 - Math.pow(1 - o, i);
  return `rgba(${t.r}, ${t.g}, ${t.b}, ${Number(r.toFixed(4))})`;
}
function Re(e, n) {
  const { bg: t, text: i } = typeof n == "string" ? { bg: n, text: void 0 } : n, o = e.themeOverride ?? {}, r = {
    ...e,
    themeOverride: {
      ...o,
      bgCell: t,
      bgCellMedium: t,
      ...i === void 0 ? {} : { textDark: i }
    }
  };
  return delete r.glideRoleBg, r;
}
function Ie(e, n) {
  const t = e.themeOverride ?? {};
  return {
    ...e,
    themeOverride: {
      ...t,
      bgCell: n,
      bgCellMedium: n
    },
    glideRoleBg: !0
  };
}
function J(e, n) {
  const t = [];
  for (const i of e)
    i >= 0 && i < n && t.push(i);
  return t;
}
function He(e, n, t) {
  var o;
  if (!e) return null;
  const i = (o = e.current) == null ? void 0 : o.range;
  if (i && i.width > 0 && i.height > 0)
    return { x: i.x, y: i.y, width: i.width, height: i.height };
  if (e.rows.length > 0) {
    const r = J(e.rows, n);
    return r.length === 0 ? null : { x: 0, y: r[0], width: t, height: r[r.length - 1] - r[0] + 1 };
  }
  if (e.columns.length > 0) {
    const r = J(e.columns, t);
    return r.length === 0 ? null : { x: r[0], y: 0, width: r[r.length - 1] - r[0] + 1, height: n };
  }
  return null;
}
function Ne(e, n, t, i) {
  var l;
  const o = [], r = e.x, a = e.x + e.width;
  for (let u = e.y; u < e.y + e.height; u++)
    for (let s = r; s < a; s++) {
      const c = (l = n[s]) == null ? void 0 : l.key;
      c && c !== "actions" && o.push({ row: u, colKey: c, val: t });
    }
  return o;
}
function $e(e, n, t, i, o) {
  var s;
  const r = [];
  if (n.length === 0) return r;
  const a = o && o.height > n.length ? o.height : n.length, l = Math.max(...n.map((c) => c.length)), u = o && o.width > l ? o.width : l;
  for (let c = 0; c < a; c++) {
    const d = n[c % n.length], h = e[1] + c;
    if (h >= t) continue;
    const v = d.length || 1;
    for (let f = 0; f < u; f++) {
      const g = e[0] + f, m = (s = i[g]) == null ? void 0 : s.key;
      !m || m === "actions" || r.push({ row: h, colKey: m, val: d[f % v] ?? "" });
    }
  }
  return r;
}
function xe(e, n, t) {
  var o;
  const i = [];
  for (let r = e.y; r < e.y + e.height; r++)
    for (let a = e.x; a < e.x + e.width; a++) {
      const l = (o = n[a]) == null ? void 0 : o.key;
      l && t.has(l) && i.push({ row: r, colKey: l, val: "" });
    }
  return i;
}
function We(e) {
  return e.split(/\r\n|\n|\r/).map((n) => n.split("	"));
}
function Be(e, n, t) {
  if (!e) return null;
  const i = e.current;
  if (!i) return null;
  const [o, r] = i.cell;
  if (t.length === 0)
    return { columns: e.columns, rows: Y.empty(), current: void 0 };
  const a = r >= 0 && r < n.length ? n[r] : void 0;
  let l = a !== void 0 ? t.indexOf(a) : -1;
  if (l < 0) {
    const v = new Set(t);
    for (let f = Math.min(r - 1, n.length - 1); f >= 0; f--)
      if (v.has(n[f])) {
        l = t.indexOf(n[f]);
        break;
      }
    if (l < 0) {
      for (let f = Math.max(0, r + 1); f < n.length; f++)
        if (v.has(n[f])) {
          l = t.indexOf(n[f]);
          break;
        }
    }
    l < 0 && (l = Math.min(Math.max(0, r), t.length - 1));
  }
  const u = Math.max(0, o), s = i.range;
  if (l === r && s.width === 1 && s.height === 1 && s.x === u && s.y === r && i.rangeStack.length === 0) return null;
  const d = e.rows.length > 0 ? Y.empty() : e.rows;
  return {
    columns: e.columns,
    rows: d,
    current: {
      cell: [u, l],
      range: { x: u, y: l, width: 1, height: 1 },
      rangeStack: []
    }
  };
}
function Ee(e, n, t) {
  if (!Number.isInteger(n) || !Number.isInteger(t)) return null;
  const i = e[n], o = e[t];
  return !i || !o || i === o ? null : { fromKey: i, toKey: o };
}
function N(e) {
  const n = e.bgCell.replace("#", "");
  if (n.length !== 6) return e.textDark === "#ffffff";
  const t = parseInt(n, 16);
  return (0.2126 * (t >> 16 & 255) + 0.7152 * (t >> 8 & 255) + 0.0722 * (t & 255)) / 255 < 0.5;
}
function _e(e, n, t, i, o, r) {
  const a = Math.min(r, o / 2, i / 2);
  e.beginPath(), e.moveTo(n + a, t), e.lineTo(n + i - a, t), e.quadraticCurveTo(n + i, t, n + i, t + a), e.lineTo(n + i, t + o - a), e.quadraticCurveTo(n + i, t + o, n + i - a, t + o), e.lineTo(n + a, t + o), e.quadraticCurveTo(n, t + o, n, t + o - a), e.lineTo(n, t + a), e.quadraticCurveTo(n, t, n + a, t), e.closePath();
}
function $(e, n, t, i, o, r) {
  e.save(), e.strokeStyle = r, e.lineWidth = Math.max(1.25, o / 10), e.lineCap = "round", e.lineJoin = "round";
  const a = o / 2, l = t + a, u = i + a;
  if (e.beginPath(), n === "plus")
    e.moveTo(t + o * 0.15, u), e.lineTo(t + o * 0.85, u), e.moveTo(l, i + o * 0.15), e.lineTo(l, i + o * 0.85);
  else if (n === "trash") {
    const s = i + o * 0.28;
    e.moveTo(t + o * 0.16, s), e.lineTo(t + o * 0.84, s), e.moveTo(t + o * 0.3, s), e.lineTo(t + o * 0.34, i + o * 0.14), e.lineTo(t + o * 0.66, i + o * 0.14), e.lineTo(t + o * 0.7, s), e.moveTo(t + o * 0.26, s), e.lineTo(t + o * 0.32, i + o * 0.86), e.lineTo(t + o * 0.68, i + o * 0.86), e.lineTo(t + o * 0.74, s);
  } else if (n === "x")
    e.moveTo(t + o * 0.24, i + o * 0.24), e.lineTo(t + o * 0.76, i + o * 0.76), e.moveTo(t + o * 0.76, i + o * 0.24), e.lineTo(t + o * 0.24, i + o * 0.76);
  else if (n === "chevron")
    e.moveTo(t + o * 0.35, i + o * 0.24), e.lineTo(t + o * 0.62, u), e.lineTo(t + o * 0.35, i + o * 0.76);
  else if (n === "search") {
    const s = o * 0.28;
    e.arc(l - o * 0.06, u - o * 0.06, s, 0, Math.PI * 2), e.moveTo(l + s * 0.45, u + s * 0.45), e.lineTo(t + o * 0.86, i + o * 0.86);
  } else if (n === "info") {
    const s = o * 0.42;
    e.arc(l, u, s, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.moveTo(l, u - s * 0.12), e.lineTo(l, u + s * 0.55), e.stroke(), e.beginPath(), e.moveTo(l, u - s * 0.52), e.lineTo(l, u - s * 0.46), e.stroke(), e.restore();
    return;
  } else if (n === "lock" || n === "unlock") {
    const s = i + o * 0.48;
    if (e.strokeRect(t + o * 0.22, s, o * 0.56, o * 0.36), e.beginPath(), n === "lock") {
      const c = i + o * 0.34, d = o * 0.16;
      e.moveTo(l - d, s), e.lineTo(l - d, c), e.arc(l, c, d, Math.PI, 0, !1), e.lineTo(l + d, s);
    } else {
      const c = i + o * 0.27, d = o * 0.15;
      e.moveTo(l - d, s), e.lineTo(l - d, c), e.arc(l, c, d, Math.PI, 0, !1), e.lineTo(l + d, c - o * 0.02);
    }
    e.stroke(), e.beginPath(), e.moveTo(l, s + o * 0.11), e.lineTo(l, s + o * 0.25), e.stroke(), e.restore();
    return;
  } else
    e.moveTo(t + o * 0.18, u), e.lineTo(t + o * 0.42, i + o * 0.74), e.lineTo(t + o * 0.84, i + o * 0.28);
  e.stroke(), e.restore();
}
const Q = 24, G = 24, L = 4;
function oe(e, n, t, i, o = {}) {
  const r = Math.max(0, e);
  if (n === "full") return { laneStart: 0, laneWidth: r, bodyWidth: 0 };
  const a = Math.min(r, Math.max(0, n)), l = o.padding ?? 8, u = o.gap ?? L, s = Math.max(0, r - a);
  if (t === "after-text") {
    const d = Math.min(s, Math.max(0, l + Math.max(0, i) + u));
    return { laneStart: d, laneWidth: a, bodyWidth: d };
  }
  const c = s;
  return { laneStart: c, laneWidth: a, bodyWidth: c };
}
function U(e, n, t, i, o, r = {}) {
  if (!Number.isFinite(e) || n <= 0) return !1;
  const a = oe(n, t, i, o, r);
  return e >= a.laneStart && e <= a.laneStart + a.laneWidth;
}
const P = 28, Z = 90;
function F(e, n, t) {
  if (t === "full") return e >= 0 && e <= n;
  if (!Number.isFinite(e) || n <= 0) return !1;
  const i = n - Math.max(0, t);
  return e >= i && e <= n;
}
function M(e, n, t) {
  if (e === "full") return e;
  const i = (t == null ? void 0 : t.glideControlLane) ?? n;
  return e === void 0 || e === n ? i : e;
}
function qe(e) {
  const { align: n, ...t } = e;
  return {
    kind: k.Custom,
    allowOverlay: !0,
    readonly: !1,
    glideRole: "editable",
    copyData: t.label ?? t.value,
    contentAlign: n,
    ...t.selectable !== void 0 ? { selectable: t.selectable } : {},
    data: { kind: "kit-picker", ...t }
  };
}
const je = ["trash", "plus", "chevron", "check", "x", "info", "lock", "unlock"];
function Ve(e) {
  return {
    kind: k.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: e.label,
    ...e.selectable !== void 0 ? { selectable: e.selectable } : {},
    data: { kind: "kit-glyph", lane: P, ...e }
  };
}
function he(e) {
  return {
    kind: k.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: e.buttons.map((n) => n.label).join(" / "),
    ...e.selectable !== void 0 ? { selectable: e.selectable } : {},
    data: { kind: "kit-glyph-group", lane: P, ...e }
  };
}
function Ke(e) {
  const { align: n, readonly: t = !1, allowOverlay: i, role: o, span: r, cursor: a, themeOverride: l, action: u, lane: s, actionPlacement: c, selectable: d, ...h } = e, v = c ?? (o === "structural" ? "after-text" : "trailing");
  return {
    kind: k.Custom,
    allowOverlay: i ?? !t,
    readonly: t,
    copyData: h.value,
    contentAlign: n,
    cursor: a,
    themeOverride: l,
    ...r ? { span: r } : {},
    ...o ? { glideRole: o } : {},
    ...d !== void 0 ? { selectable: d } : {},
    ...u ? { glideActionLabel: u.label } : {},
    data: {
      kind: "kit-action-field",
      value: h.value,
      ...h.displayValue !== void 0 ? { displayValue: h.displayValue } : {},
      ...h.placeholder !== void 0 ? { placeholder: h.placeholder } : {},
      ...u ? { action: u } : {},
      lane: s ?? G,
      actionPlacement: v
    }
  };
}
function ie(e) {
  var n;
  return ((n = e == null ? void 0 : e.data) == null ? void 0 : n.kind) === "kit-action-field";
}
function Ye(e, n) {
  const t = e.data.action;
  return t ? {
    ...e,
    data: {
      ...e.data,
      action: {
        ...t,
        onActivate: () => {
          var i;
          n(), (i = t.onActivate) == null || i.call(t);
        }
      }
    }
  } : e;
}
function Je(e, n) {
  const t = e.data.buttons.map((i, o) => ({
    ...i,
    onActivate: () => {
      var r;
      n(o, i), (r = i.onActivate) == null || r.call(i);
    }
  }));
  return { ...e, data: { ...e.data, buttons: t } };
}
function Qe(e) {
  return ie(e) ? e.data.value : void 0;
}
function fe(e) {
  return {
    ...e,
    copyData: "",
    data: {
      ...e.data,
      value: "",
      displayValue: ""
    }
  };
}
function x(e) {
  var t;
  const n = (t = e == null ? void 0 : e.data) == null ? void 0 : t.kind;
  return n === "kit-picker" || n === "kit-glyph" || n === "kit-glyph-group" ? n : void 0;
}
function me(e) {
  return x(e) === "kit-picker";
}
function ve(e) {
  return x(e) === "kit-glyph";
}
function ge(e) {
  return x(e) === "kit-glyph-group";
}
function Ue(e) {
  return x(e) !== void 0;
}
const C = /* @__PURE__ */ new Map();
function O(e, n) {
  return `${n ?? ""}#${e}`;
}
function Ze(e, n) {
  C.set(O(e[1], n), performance.now());
}
function W(e, n, t, i) {
  const o = O(e, n), r = C.get(o);
  if (r === void 0) return 0;
  const a = t - r;
  return a >= Z || a < -1e3 ? (C.delete(o), 0) : (i(), 1 - Math.max(0, a) / Z);
}
function q(e, n) {
  const t = n === "full" ? e.width : Math.min(e.width, Math.max(0, n));
  return { x: e.x + e.width - t, y: e.y, width: t, height: e.height };
}
function pe(e, n) {
  return /^#[0-9a-f]{6}$/i.test(e) ? `${e}${Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0")}` : e;
}
function B(e, n, t) {
  return e === "danger" ? t ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : e === "accent" ? pe(n.accentColor, 0.14) : t ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
function R(e, n, t, i = 1) {
  n.width <= 0 || n.height <= 0 || (e.save(), e.globalAlpha = i, e.fillStyle = t, e.fillRect(n.x, n.y, n.width, n.height), e.restore());
}
function E(e, n, t, i) {
  i <= 0 || R(e, n, t ? "#ffffff" : "#000000", (t ? 0.16 : 0.1) * i);
}
function re(e, n) {
  return e.actionFocus ? { focused: e.actionFocus.focused, activeIndex: e.actionFocus.activeIndex } : { focused: !!n, activeIndex: 0 };
}
function j(e, n, t, i) {
  return e === "danger" ? t ? i ? "#fca5a5" : "#f87171" : i ? "#b91c1c" : "#dc2626" : e === "accent" ? n.accentColor : i ? n.textDark : n.textMedium;
}
function X(e, n, t, i) {
  if (i === void 0 || t <= 0 || n <= 0 || i < e || i > e + n) return -1;
  const o = n / t;
  return o <= 0 ? -1 : Math.min(t - 1, Math.max(0, Math.floor((i - e) / o)));
}
function z(e, n) {
  return n === "full" ? 0 : e - Math.min(e, Math.max(0, n));
}
function be(e, n, t) {
  const i = e.width / n;
  return { x: e.x + i * t, y: e.y, width: i, height: e.height };
}
const ke = {
  kind: k.Custom,
  isMatch: me,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var b;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = N(o), u = M(void 0, Q, o), s = q(i, u), c = Math.max(0, i.width - s.width), d = r !== void 0 && F(r, i.width, u), h = o.glideHoverMode !== "none", v = d && h, f = W(e.row, a.label, e.frameTime, e.requestAnimationFrame);
    if (c > 0) {
      t.save(), t.beginPath(), t.rect(i.x, i.y, c, i.height), t.clip();
      const w = a.value || a.placeholder || "";
      te(
        {
          ...e,
          rect: { ...i, width: c },
          // A placeholder is the grid's faint text, not the value colour.
          theme: a.value ? o : { ...o, textDark: o.textLight }
        },
        w,
        n.contentAlign
      ), t.restore();
    }
    v && R(t, s, a.hoverBg ?? B("neutral", o, l)), E(t, s, l, f);
    const g = Math.max(10, Math.min(14, i.height - 14)), m = s.x + s.width / 2, p = i.y + i.height / 2;
    t.save(), t.translate(m, p), t.rotate(Math.PI / 2), $(t, "chevron", -g / 2, -g / 2, g, v ? o.textDark : o.textMedium), t.restore(), r !== void 0 && ((b = e.overrideCursor) == null || b.call(e, d ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o, theme: r }) => {
    var a, l;
    F(n, t.width, M(void 0, Q, r)) && (C.set(O(o[1], e.data.label), performance.now()), (l = (a = e.data).onOpen) == null || l.call(a), i());
  }
}, ye = {
  kind: k.Custom,
  isMatch: ve,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var p;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = N(o), u = M(a.lane ?? "full", P, o), s = q(i, u), c = r !== void 0 && F(r, i.width, u), d = o.glideHoverMode !== "none", h = re(a, e.highlighted), f = c && d || h.focused, g = W(e.row, a.label, e.frameTime, e.requestAnimationFrame);
    f && R(t, s, a.hoverBg ?? B(a.tone, o, l)), E(t, s, l, g);
    const m = Math.max(12, Math.min(16, i.height - 12));
    $(
      t,
      a.icon,
      s.x + (s.width - m) / 2,
      i.y + (i.height - m) / 2,
      m,
      j(a.tone, o, l, f)
    ), r !== void 0 && ((p = e.overrideCursor) == null || p.call(e, c ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o, theme: r }) => {
    var l, u;
    const a = M(e.data.lane ?? "full", P, r);
    F(n, t.width, a) && (C.set(O(o[1], e.data.label), performance.now()), (u = (l = e.data).onActivate) == null || u.call(l), i());
  }
};
let D;
function Me(e, n) {
  return !n || typeof document > "u" || (D === void 0 && (D = document.createElement("canvas").getContext("2d")), !D) ? 0 : (D.font = e.baseFontFull ?? `${e.baseFontStyle} ${e.fontFamily}`, D.measureText(n).width);
}
function ee(e) {
  return (e.displayValue !== void 0 ? e.displayValue : e.value) || e.placeholder || "";
}
function Ce(e, n, t) {
  if (!n || t <= 0) return "";
  if (e.measureText(n).width <= t) return n;
  const i = "…";
  if (e.measureText(i).width > t) return "";
  let o = 0, r = n.length;
  for (; o < r; ) {
    const a = Math.ceil((o + r) / 2);
    e.measureText(`${n.slice(0, a)}${i}`).width <= t ? o = a : r = a - 1;
  }
  return o > 0 ? `${n.slice(0, o).replace(/\s+$/, "")}${i}` : i;
}
const we = {
  kind: k.Custom,
  isMatch: ie,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var K;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = N(o), u = a.action, s = M(a.lane ?? G, G, o), c = a.actionPlacement ?? "trailing", d = o.cellHorizontalPadding ?? 8, h = a.displayValue !== void 0 ? a.displayValue : a.value, v = ee(a), f = o.glideHoverMode !== "none";
    let g = 0;
    v && (t.save(), t.font = o.baseFontFull, g = t.measureText(v).width, t.restore());
    const m = u ? oe(i.width, s, c, c === "after-text" ? g : 0, { padding: d, gap: L }) : { laneStart: i.width, laneWidth: 0, bodyWidth: i.width }, p = m.bodyWidth, b = { x: i.x + m.laneStart, y: i.y, width: m.laneWidth, height: i.height }, w = !!u && r !== void 0 && U(r, i.width, s, c, c === "after-text" ? g : 0, { padding: d, gap: L }), V = u ? W(e.row, u.label, e.frameTime, e.requestAnimationFrame) : 0;
    if (p > 0) {
      const le = Math.max(0, p - d - L);
      t.save(), t.font = o.baseFontFull;
      const ce = Ce(t, v, le);
      t.restore(), t.save(), t.beginPath(), t.rect(i.x, i.y, p, i.height), t.clip(), te(
        {
          ...e,
          rect: { ...i, width: p },
          theme: h ? o : { ...o, textDark: o.textLight }
        },
        ce,
        n.contentAlign
      ), t.restore();
    }
    if (!u) return;
    const _ = w && f || e.highlighted;
    _ && R(t, b, u.hoverBg ?? B(u.tone, o, l)), E(t, b, l, V);
    const T = Math.max(10, Math.min(14, i.height - 14)), A = b.x + b.width / 2, ae = i.y + i.height / 2;
    t.save(), t.translate(A, ae), u.icon === "chevron" && t.rotate(Math.PI / 2), $(
      t,
      u.icon,
      -T / 2,
      -T / 2,
      T,
      j(u.tone, o, l, _)
    ), t.restore(), r !== void 0 && ((K = e.overrideCursor) == null || K.call(e, w ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o, theme: r }) => {
    var d;
    const a = e.data, l = a.action;
    if (!l) return;
    const u = M(a.lane ?? G, G, r), s = a.actionPlacement ?? "trailing";
    (s === "after-text" ? U(n, t.width, u, s, Me(r, ee(a)), {
      padding: r.cellHorizontalPadding ?? 8,
      gap: L
    }) : F(n, t.width, u)) && (C.set(O(o[1], l.label), performance.now()), (d = l.onActivate) == null || d.call(l), i());
  },
  onDelete: (e) => fe(e)
}, Te = {
  kind: k.Custom,
  isMatch: ge,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var g;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = N(o), u = M(a.lane ?? "full", P, o), s = q(i, u), c = Math.max(1, a.buttons.length), d = o.glideHoverMode !== "none", h = X(z(i.width, u), s.width, c, r), v = re(a, e.highlighted), f = v.focused ? Math.min(c - 1, Math.max(0, Math.floor(v.activeIndex) || 0)) : -1;
    a.buttons.forEach((m, p) => {
      const b = be(s, c, p), w = W(e.row, m.label, e.frameTime, e.requestAnimationFrame), T = p === f || d && p === h;
      T && R(t, b, m.hoverBg ?? B(m.tone, o, l)), E(t, b, l, w);
      const A = Math.max(10, Math.min(16, Math.min(b.width - 8, i.height - 12)));
      A <= 0 || $(
        t,
        m.icon,
        b.x + (b.width - A) / 2,
        i.y + (i.height - A) / 2,
        A,
        j(m.tone, o, l, T)
      );
    }), r !== void 0 && ((g = e.overrideCursor) == null || g.call(e, h >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o, theme: r }) => {
    var h;
    const a = e.data, l = M(a.lane ?? "full", P, r);
    if (!F(n, t.width, l)) return;
    const u = z(t.width, l), s = t.width - u, c = X(u, s, Math.max(1, a.buttons.length), n);
    if (c < 0) return;
    const d = a.buttons[c];
    C.set(O(o[1], d.label), performance.now()), (h = d.onActivate) == null || h.call(d), i();
  }
}, Xe = [
  ke,
  ye,
  Te,
  we
];
function ze(e) {
  const n = ne(e.mode ?? "light"), t = e.align;
  if (e.disabled)
    return H("", {
      readonly: !0,
      allowOverlay: !1,
      selectable: !1,
      displayData: "—",
      align: t,
      themeOverride: { textDark: n.textMedium }
    });
  const i = String(e.value ?? ""), o = e.placeholder, r = e.editable !== !1, a = e.error ? { textDark: n.error } : void 0, l = !i && o ? { textDark: n.placeholder } : void 0;
  return H(i, {
    readonly: !r,
    allowOverlay: r,
    align: t,
    displayData: i || o || "",
    ...a || l ? { themeOverride: a ?? l } : {}
  });
}
function et(e) {
  return he({
    lane: "full",
    buttons: [
      { icon: "check", label: e.confirmLabel, tone: e.confirmTone ?? "accent", onActivate: e.onConfirm },
      { icon: "x", label: e.discardLabel, tone: e.discardTone ?? "danger", onActivate: e.onDiscard }
    ]
  });
}
function tt(e = "light") {
  const n = ne(e);
  return {
    bgCell: n.bgCell,
    bgCellMedium: n.bgCellMedium,
    textDark: n.textDark,
    textMedium: n.textMedium,
    textLight: n.textLight,
    palette: n
  };
}
export {
  G as A,
  Je as B,
  Q as C,
  N as D,
  _e as E,
  $ as F,
  se as G,
  Ee as H,
  Oe as I,
  He as J,
  je as K,
  Ne as L,
  $e as M,
  De as N,
  Ge as O,
  Z as P,
  xe as Q,
  We as R,
  Pe as S,
  Fe as T,
  H as U,
  L as a,
  P as b,
  Qe as c,
  oe as d,
  fe as e,
  Xe as f,
  Le as g,
  Ue as h,
  U as i,
  F as j,
  ie as k,
  ve as l,
  ge as m,
  me as n,
  Ke as o,
  Ve as p,
  he as q,
  qe as r,
  et as s,
  tt as t,
  ze as u,
  Ze as v,
  Be as w,
  Re as x,
  Ie as y,
  Ye as z
};
