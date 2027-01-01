"use client";
import { GridCellKind as w, CompactSelection as Z, drawTextCell as oe } from "@glideapps/glide-data-grid";
import { p as ie } from "./roles-CVhqGQUB.js";
function x(e, t = {}) {
  return {
    kind: w.Text,
    data: e,
    displayData: t.displayData ?? e,
    allowOverlay: t.allowOverlay ?? !0,
    readonly: t.readonly ?? !1,
    contentAlign: t.align,
    cursor: t.cursor,
    themeOverride: t.themeOverride,
    selectionRange: t.selectionRange,
    ...t.span ? { span: t.span } : {},
    ...t.role ? { glideRole: t.role } : {},
    ...t.selectable !== void 0 ? { selectable: t.selectable } : {}
  };
}
function Oe(e, t = {}) {
  return x(e, {
    ...t,
    selectionRange: e.length > 0 ? [0, e.length] : void 0
  });
}
function Re(e, t = {}) {
  return x(e, { ...t, allowOverlay: !1, readonly: !0, cursor: t.cursor ?? "default", role: t.role ?? "read-only" });
}
function De(e = {}) {
  return {
    kind: w.Text,
    data: "",
    displayData: "",
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    cursor: e.readonly ? "default" : "pointer",
    themeOverride: e.hovered && e.hoverBg ? { bgCell: e.hoverBg, bgCellMedium: e.hoverBg } : void 0
  };
}
function Ge(e, t, n, i) {
  var r, a;
  const o = [];
  for (let l = n.y; l < n.y + n.height; l++) {
    if (l >= e.length) continue;
    const d = [];
    for (let s = n.x; s < n.x + n.width; s++) {
      const c = (r = t[s]) == null ? void 0 : r.key;
      !c || c === "actions" || d.push(i && !i(l, s) ? "" : String(((a = e[l]) == null ? void 0 : a[c]) ?? ""));
    }
    o.push(d.join("	"));
  }
  return o.join(`
`);
}
function Le(e, t, n, i) {
  var a, l;
  const o = [], r = [];
  for (let d = n.y; d < n.y + n.height; d++) {
    if (d >= e.length) continue;
    const s = [];
    for (let c = n.x; c < n.x + n.width; c++) {
      const h = (a = t[c]) == null ? void 0 : a.key;
      if (!h || h === "actions") continue;
      const u = i ? i(d, c) : !0;
      s.push(u ? String(((l = e[d]) == null ? void 0 : l[h]) ?? "") : ""), u && r.push({ row: d, colKey: h });
    }
    o.push(s.join("	"));
  }
  return { text: o.join(`
`), committers: r };
}
const he = 0.18;
function C(e) {
  return parseInt(e, 16);
}
function O(e) {
  return Math.max(0, Math.min(255, Math.round(e)));
}
function I(e) {
  return Math.max(0, Math.min(1, e));
}
function ue(e, t, n) {
  const i = (1 - Math.abs(2 * n - 1)) * t, o = (e % 360 + 360) % 360 / 60, r = i * (1 - Math.abs(o % 2 - 1));
  let a = 0, l = 0, d = 0;
  o < 1 ? (a = i, l = r) : o < 2 ? (a = r, l = i) : o < 3 ? (l = i, d = r) : o < 4 ? (l = r, d = i) : o < 5 ? (a = r, d = i) : (a = i, d = r);
  const s = n - i / 2;
  return [O((a + s) * 255), O((l + s) * 255), O((d + s) * 255)];
}
function fe(e) {
  const t = e.trim().toLowerCase(), n = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(t);
  if (n) {
    const c = n[1];
    return c.length === 3 || c.length === 4 ? {
      r: C(c[0] + c[0]),
      g: C(c[1] + c[1]),
      b: C(c[2] + c[2]),
      a: c.length === 4 ? I(C(c[3] + c[3]) / 255) : 1
    } : {
      r: C(c.slice(0, 2)),
      g: C(c.slice(2, 4)),
      b: C(c.slice(4, 6)),
      a: c.length === 8 ? I(C(c.slice(6, 8)) / 255) : 1
    };
  }
  const i = /^rgba?\(([^)]+)\)$/.exec(t);
  if (i) {
    const c = i[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (c.length < 3 || !c.slice(0, 3).every(Number.isFinite)) return null;
    const h = c.length >= 4 && Number.isFinite(c[3]) ? I(c[3]) : 1;
    return {
      r: O(c[0]),
      g: O(c[1]),
      b: O(c[2]),
      a: h
    };
  }
  const o = /^hsla?\(([^)]+)\)$/.exec(t);
  if (!o) return null;
  const r = o[1].split(/[\s,/]+/).filter(Boolean).map((c) => parseFloat(c));
  if (r.length < 3 || !r.slice(0, 3).every(Number.isFinite)) return null;
  const a = r.length >= 4 && Number.isFinite(r[3]) ? I(r[3]) : 1, [l, d, s] = ue(r[0], Math.max(0, Math.min(1, r[1] / 100)), Math.max(0, Math.min(1, r[2] / 100)));
  return { r: l, g: d, b: s, a };
}
function He(e, t = 1) {
  const n = fe(e);
  if (!n) return e;
  const i = Math.max(1, Math.floor(t) || 1), o = n.a >= 1 ? he : n.a, r = 1 - Math.pow(1 - o, i);
  return `rgba(${n.r}, ${n.g}, ${n.b}, ${Number(r.toFixed(4))})`;
}
function Ie(e, t) {
  const { bg: n, text: i } = typeof t == "string" ? { bg: t, text: void 0 } : t, o = e.themeOverride ?? {}, r = {
    ...e,
    themeOverride: {
      ...o,
      bgCell: n,
      bgCellMedium: n,
      ...i === void 0 ? {} : { textDark: i }
    }
  };
  return delete r.glideRoleBg, r;
}
function xe(e, t) {
  const n = e.themeOverride ?? {};
  return {
    ...e,
    themeOverride: {
      ...n,
      bgCell: t,
      bgCellMedium: t
    },
    glideRoleBg: !0
  };
}
function X(e, t) {
  const n = [];
  for (const i of e)
    i >= 0 && i < t && n.push(i);
  return n;
}
function Ne(e, t, n) {
  var o;
  if (!e) return null;
  const i = (o = e.current) == null ? void 0 : o.range;
  if (i && i.width > 0 && i.height > 0)
    return { x: i.x, y: i.y, width: i.width, height: i.height };
  if (e.rows.length > 0) {
    const r = X(e.rows, t);
    return r.length === 0 ? null : { x: 0, y: r[0], width: n, height: r[r.length - 1] - r[0] + 1 };
  }
  if (e.columns.length > 0) {
    const r = X(e.columns, n);
    return r.length === 0 ? null : { x: r[0], y: 0, width: r[r.length - 1] - r[0] + 1, height: t };
  }
  return null;
}
function $e(e, t, n, i) {
  var l;
  const o = [], r = e.x, a = e.x + e.width;
  for (let d = e.y; d < e.y + e.height; d++)
    for (let s = r; s < a; s++) {
      const c = (l = t[s]) == null ? void 0 : l.key;
      c && c !== "actions" && o.push({ row: d, colKey: c, val: n });
    }
  return o;
}
function We(e, t, n, i, o) {
  var s;
  const r = [];
  if (t.length === 0) return r;
  const a = o && o.height > t.length ? o.height : t.length, l = Math.max(...t.map((c) => c.length)), d = o && o.width > l ? o.width : l;
  for (let c = 0; c < a; c++) {
    const h = t[c % t.length], u = e[1] + c;
    if (u >= n) continue;
    const g = h.length || 1;
    for (let f = 0; f < d; f++) {
      const v = e[0] + f, m = (s = i[v]) == null ? void 0 : s.key;
      !m || m === "actions" || r.push({ row: u, colKey: m, val: h[f % g] ?? "" });
    }
  }
  return r;
}
function Be(e, t, n) {
  var o;
  const i = [];
  for (let r = e.y; r < e.y + e.height; r++)
    for (let a = e.x; a < e.x + e.width; a++) {
      const l = (o = t[a]) == null ? void 0 : o.key;
      l && n.has(l) && i.push({ row: r, colKey: l, val: "" });
    }
  return i;
}
function Ee(e) {
  return e.split(/\r\n|\n|\r/).map((t) => t.split("	"));
}
function _e(e, t, n) {
  if (!e) return null;
  const i = e.current;
  if (!i) return null;
  const [o, r] = i.cell;
  if (n.length === 0)
    return { columns: e.columns, rows: Z.empty(), current: void 0 };
  const a = r >= 0 && r < t.length ? t[r] : void 0;
  let l = a !== void 0 ? n.indexOf(a) : -1;
  if (l < 0) {
    const g = new Set(n);
    for (let f = Math.min(r - 1, t.length - 1); f >= 0; f--)
      if (g.has(t[f])) {
        l = n.indexOf(t[f]);
        break;
      }
    if (l < 0) {
      for (let f = Math.max(0, r + 1); f < t.length; f++)
        if (g.has(t[f])) {
          l = n.indexOf(t[f]);
          break;
        }
    }
    l < 0 && (l = Math.min(Math.max(0, r), n.length - 1));
  }
  const d = Math.max(0, o), s = i.range;
  if (l === r && s.width === 1 && s.height === 1 && s.x === d && s.y === r && i.rangeStack.length === 0) return null;
  const h = e.rows.length > 0 ? Z.empty() : e.rows;
  return {
    columns: e.columns,
    rows: h,
    current: {
      cell: [d, l],
      range: { x: d, y: l, width: 1, height: 1 },
      rangeStack: []
    }
  };
}
function qe(e, t, n) {
  if (!Number.isInteger(t) || !Number.isInteger(n)) return null;
  const i = e[t], o = e[n];
  return !i || !o || i === o ? null : { fromKey: i, toKey: o };
}
function N(e) {
  const t = e.bgCell.replace("#", "");
  if (t.length !== 6) return e.textDark === "#ffffff";
  const n = parseInt(t, 16);
  return (0.2126 * (n >> 16 & 255) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255 < 0.5;
}
function je(e, t, n, i, o, r) {
  const a = Math.min(r, o / 2, i / 2);
  e.beginPath(), e.moveTo(t + a, n), e.lineTo(t + i - a, n), e.quadraticCurveTo(t + i, n, t + i, n + a), e.lineTo(t + i, n + o - a), e.quadraticCurveTo(t + i, n + o, t + i - a, n + o), e.lineTo(t + a, n + o), e.quadraticCurveTo(t, n + o, t, n + o - a), e.lineTo(t, n + a), e.quadraticCurveTo(t, n, t + a, n), e.closePath();
}
function $(e, t, n, i, o, r) {
  e.save(), e.strokeStyle = r, e.lineWidth = Math.max(1.25, o / 10), e.lineCap = "round", e.lineJoin = "round";
  const a = o / 2, l = n + a, d = i + a;
  if (e.beginPath(), t === "plus")
    e.moveTo(n + o * 0.15, d), e.lineTo(n + o * 0.85, d), e.moveTo(l, i + o * 0.15), e.lineTo(l, i + o * 0.85);
  else if (t === "trash") {
    const s = i + o * 0.28;
    e.moveTo(n + o * 0.16, s), e.lineTo(n + o * 0.84, s), e.moveTo(n + o * 0.3, s), e.lineTo(n + o * 0.34, i + o * 0.14), e.lineTo(n + o * 0.66, i + o * 0.14), e.lineTo(n + o * 0.7, s), e.moveTo(n + o * 0.26, s), e.lineTo(n + o * 0.32, i + o * 0.86), e.lineTo(n + o * 0.68, i + o * 0.86), e.lineTo(n + o * 0.74, s);
  } else if (t === "x")
    e.moveTo(n + o * 0.24, i + o * 0.24), e.lineTo(n + o * 0.76, i + o * 0.76), e.moveTo(n + o * 0.76, i + o * 0.24), e.lineTo(n + o * 0.24, i + o * 0.76);
  else if (t === "chevron")
    e.moveTo(n + o * 0.35, i + o * 0.24), e.lineTo(n + o * 0.62, d), e.lineTo(n + o * 0.35, i + o * 0.76);
  else if (t === "search") {
    const s = o * 0.28;
    e.arc(l - o * 0.06, d - o * 0.06, s, 0, Math.PI * 2), e.moveTo(l + s * 0.45, d + s * 0.45), e.lineTo(n + o * 0.86, i + o * 0.86);
  } else if (t === "info") {
    const s = o * 0.42;
    e.arc(l, d, s, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.moveTo(l, d - s * 0.12), e.lineTo(l, d + s * 0.55), e.stroke(), e.beginPath(), e.moveTo(l, d - s * 0.52), e.lineTo(l, d - s * 0.46), e.stroke(), e.restore();
    return;
  } else if (t === "lock" || t === "unlock") {
    const s = i + o * 0.48;
    if (e.strokeRect(n + o * 0.22, s, o * 0.56, o * 0.36), e.beginPath(), t === "lock") {
      const c = i + o * 0.34, h = o * 0.16;
      e.moveTo(l - h, s), e.lineTo(l - h, c), e.arc(l, c, h, Math.PI, 0, !1), e.lineTo(l + h, s);
    } else {
      const c = i + o * 0.27, h = o * 0.15;
      e.moveTo(l - h, s), e.lineTo(l - h, c), e.arc(l, c, h, Math.PI, 0, !1), e.lineTo(l + h, c - o * 0.02);
    }
    e.stroke(), e.beginPath(), e.moveTo(l, s + o * 0.11), e.lineTo(l, s + o * 0.25), e.stroke(), e.restore();
    return;
  } else
    e.moveTo(n + o * 0.18, d), e.lineTo(n + o * 0.42, i + o * 0.74), e.lineTo(n + o * 0.84, i + o * 0.28);
  e.stroke(), e.restore();
}
const V = 24, b = 24, F = 4;
function Y(e, t, n, i, o = {}) {
  const r = Math.max(0, e);
  if (t === "full") return { laneStart: 0, laneWidth: r, bodyWidth: 0 };
  const a = Math.min(r, Math.max(0, t)), l = o.padding ?? 8, d = o.gap ?? F, s = Math.max(0, r - a);
  if (n === "after-text") {
    const h = Math.min(s, Math.max(0, l + Math.max(0, i) + d));
    return { laneStart: h, laneWidth: a, bodyWidth: h };
  }
  const c = s;
  return { laneStart: c, laneWidth: a, bodyWidth: c };
}
function z(e, t, n, i, o, r = {}) {
  if (!Number.isFinite(e) || t <= 0) return !1;
  const a = Y(t, n, i, o, r);
  return e >= a.laneStart && e <= a.laneStart + a.laneWidth;
}
const M = 28, ee = 90;
function R(e, t, n) {
  if (n === "full") return e >= 0 && e <= t;
  if (!Number.isFinite(e) || t <= 0) return !1;
  const i = t - Math.max(0, n);
  return e >= i && e <= t;
}
function k(e, t, n) {
  if (e === "full") return e;
  const i = (n == null ? void 0 : n.glideControlLane) ?? t;
  return e === void 0 || e === t ? i : e;
}
function W(e, t) {
  return e.glideGlyphSize ?? t;
}
function Ve(e) {
  const { align: t, ...n } = e;
  return {
    kind: w.Custom,
    allowOverlay: !0,
    readonly: !1,
    glideRole: "editable",
    copyData: n.label ?? n.value,
    contentAlign: t,
    ...n.selectable !== void 0 ? { selectable: n.selectable } : {},
    data: { kind: "kit-picker", ...n }
  };
}
const Ke = ["trash", "plus", "chevron", "check", "x", "info", "lock", "unlock"];
function Ye(e) {
  return {
    kind: w.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: e.label,
    ...e.selectable !== void 0 ? { selectable: e.selectable } : {},
    data: { kind: "kit-glyph", lane: M, ...e }
  };
}
function me(e) {
  return {
    kind: w.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: e.buttons.map((t) => t.label).join(" / "),
    ...e.selectable !== void 0 ? { selectable: e.selectable } : {},
    data: { kind: "kit-glyph-group", lane: M, ...e }
  };
}
function Je(e) {
  const { align: t, readonly: n = !1, allowOverlay: i, role: o, span: r, cursor: a, themeOverride: l, action: d, lane: s, actionPlacement: c, selectable: h, ...u } = e, g = c ?? (o === "structural" ? "after-text" : "trailing");
  return {
    kind: w.Custom,
    allowOverlay: i ?? !n,
    readonly: n,
    copyData: u.value,
    contentAlign: t,
    cursor: a,
    themeOverride: l,
    ...r ? { span: r } : {},
    ...o ? { glideRole: o } : {},
    ...h !== void 0 ? { selectable: h } : {},
    ...d ? { glideActionLabel: d.label } : {},
    data: {
      kind: "kit-action-field",
      value: u.value,
      ...u.displayValue !== void 0 ? { displayValue: u.displayValue } : {},
      ...u.placeholder !== void 0 ? { placeholder: u.placeholder } : {},
      ...d ? { action: d } : {},
      lane: s ?? b,
      actionPlacement: g
    }
  };
}
function re(e) {
  var t;
  return ((t = e == null ? void 0 : e.data) == null ? void 0 : t.kind) === "kit-action-field";
}
function Qe(e, t) {
  const n = e.data.action;
  return n ? {
    ...e,
    data: {
      ...e.data,
      action: {
        ...n,
        onActivate: () => {
          var i;
          t(), (i = n.onActivate) == null || i.call(n);
        }
      }
    }
  } : e;
}
function Ue(e, t) {
  const n = e.data.buttons.map((i, o) => ({
    ...i,
    onActivate: () => {
      var r;
      t(o, i), (r = i.onActivate) == null || r.call(i);
    }
  }));
  return { ...e, data: { ...e.data, buttons: n } };
}
function Ze(e) {
  return re(e) ? e.data.value : void 0;
}
function ge(e) {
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
function B(e) {
  var n;
  const t = (n = e == null ? void 0 : e.data) == null ? void 0 : n.kind;
  return t === "kit-picker" || t === "kit-glyph" || t === "kit-glyph-group" ? t : void 0;
}
function ve(e) {
  return B(e) === "kit-picker";
}
function pe(e) {
  return B(e) === "kit-glyph";
}
function ye(e) {
  return B(e) === "kit-glyph-group";
}
function Xe(e) {
  return B(e) !== void 0;
}
const T = /* @__PURE__ */ new Map();
function G(e, t) {
  return `${t ?? ""}#${e}`;
}
function ze(e, t) {
  T.set(G(e[1], t), performance.now());
}
function E(e, t, n, i) {
  const o = G(e, t), r = T.get(o);
  if (r === void 0) return 0;
  const a = n - r;
  return a >= ee || a < -1e3 ? (T.delete(o), 0) : (i(), 1 - Math.max(0, a) / ee);
}
function D(e, t) {
  const n = t === "full" ? e.width : Math.min(e.width, Math.max(0, t));
  return { x: e.x + e.width - n, y: e.y, width: n, height: e.height };
}
function ke(e, t) {
  return /^#[0-9a-f]{6}$/i.test(e) ? `${e}${Math.round(Math.max(0, Math.min(1, t)) * 255).toString(16).padStart(2, "0")}` : e;
}
function _(e, t, n) {
  return e === "danger" ? n ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : e === "accent" ? ke(t.accentColor, 0.14) : n ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
function H(e, t, n, i = 1) {
  t.width <= 0 || t.height <= 0 || (e.save(), e.globalAlpha = i, e.fillStyle = n, e.fillRect(t.x, t.y, t.width, t.height), e.restore());
}
function q(e, t, n, i) {
  i <= 0 || H(e, t, n ? "#ffffff" : "#000000", (n ? 0.16 : 0.1) * i);
}
function ae(e, t) {
  return e.actionFocus ? { focused: e.actionFocus.focused, activeIndex: e.actionFocus.activeIndex } : { focused: !!t, activeIndex: 0 };
}
function J(e, t, n, i) {
  return e === "danger" ? n ? i ? "#fca5a5" : "#f87171" : i ? "#b91c1c" : "#dc2626" : e === "accent" ? t.accentColor : i ? t.textDark : t.textMedium;
}
function te(e, t, n, i) {
  if (i === void 0 || n <= 0 || t <= 0 || i < e || i > e + t) return -1;
  const o = t / n;
  return o <= 0 ? -1 : Math.min(n - 1, Math.max(0, Math.floor((i - e) / o)));
}
function ne(e, t) {
  return t === "full" ? 0 : e - Math.min(e, Math.max(0, t));
}
function we(e, t, n) {
  const i = e.width / t;
  return { x: e.x + i * n, y: e.y, width: i, height: e.height };
}
const Ce = {
  kind: w.Custom,
  isMatch: ve,
  needsHover: !0,
  needsHoverPosition: !0,
  getControlRects: (e, t, n) => t.width > 0 && t.height > 0 ? [D(t, k(void 0, V, n))] : [],
  draw: (e, t) => {
    var y;
    const { ctx: n, rect: i, theme: o, hoverX: r } = e, a = t.data, l = N(o), d = k(void 0, V, o), s = D(i, d), c = Math.max(0, i.width - s.width), h = r !== void 0 && R(r, i.width, d), u = o.glideHoverMode !== "none", g = h && u, f = E(e.row, a.label, e.frameTime, e.requestAnimationFrame);
    if (c > 0) {
      n.save(), n.beginPath(), n.rect(i.x, i.y, c, i.height), n.clip();
      const S = a.value || a.placeholder || "";
      oe(
        {
          ...e,
          rect: { ...i, width: c },
          // A placeholder is the grid's faint text, not the value colour.
          theme: a.value ? o : { ...o, textDark: o.textLight }
        },
        S,
        t.contentAlign
      ), n.restore();
    }
    g && H(n, s, a.hoverBg ?? _("neutral", o, l)), q(n, s, l, f);
    const v = Math.max(10, Math.min(W(o, 14), i.height - 12)), m = s.x + s.width / 2, p = i.y + i.height / 2;
    n.save(), n.translate(m, p), n.rotate(Math.PI / 2), $(n, "chevron", -v / 2, -v / 2, v, g ? o.textDark : o.textMedium), n.restore(), r !== void 0 && ((y = e.overrideCursor) == null || y.call(e, h ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: i, location: o, theme: r }) => {
    var a, l;
    R(t, n.width, k(void 0, V, r)) && (T.set(G(o[1], e.data.label), performance.now()), (l = (a = e.data).onOpen) == null || l.call(a), i());
  }
}, Me = {
  kind: w.Custom,
  isMatch: pe,
  needsHover: !0,
  needsHoverPosition: !0,
  getControlRects: (e, t, n) => t.width > 0 && t.height > 0 ? [D(t, k(e.data.lane ?? "full", M, n))] : [],
  draw: (e, t) => {
    var p;
    const { ctx: n, rect: i, theme: o, hoverX: r } = e, a = t.data, l = N(o), d = k(a.lane ?? "full", M, o), s = D(i, d), c = r !== void 0 && R(r, i.width, d), h = o.glideHoverMode !== "none", u = ae(a, e.highlighted), f = c && h || u.focused, v = E(e.row, a.label, e.frameTime, e.requestAnimationFrame);
    f && H(n, s, a.hoverBg ?? _(a.tone, o, l)), q(n, s, l, v);
    const m = Math.max(12, Math.min(Math.max(12, W(o, 16)), i.height - 12));
    $(
      n,
      a.icon,
      s.x + (s.width - m) / 2,
      i.y + (i.height - m) / 2,
      m,
      J(a.tone, o, l, f)
    ), r !== void 0 && ((p = e.overrideCursor) == null || p.call(e, c ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: i, location: o, theme: r }) => {
    var l, d;
    const a = k(e.data.lane ?? "full", M, r);
    R(t, n.width, a) && (T.set(G(o[1], e.data.label), performance.now()), (d = (l = e.data).onActivate) == null || d.call(l), i());
  }
};
let L;
function le(e, t) {
  return !t || typeof document > "u" || (L === void 0 && (L = document.createElement("canvas").getContext("2d")), !L) ? 0 : (L.font = e.baseFontFull ?? `${e.baseFontStyle} ${e.fontFamily}`, L.measureText(t).width);
}
function K(e) {
  return (e.displayValue !== void 0 ? e.displayValue : e.value) || e.placeholder || "";
}
function be(e, t, n) {
  if (!e.action || !(t.width > 0) || !(t.height > 0)) return [];
  const i = k(e.lane ?? b, b, n), o = e.actionPlacement ?? "trailing", r = o === "after-text" ? le(n, K(e)) : 0, a = Y(t.width, i, o, r, {
    padding: n.cellHorizontalPadding ?? 8,
    gap: F
  });
  return a.laneWidth > 0 ? [{ x: t.x + a.laneStart, y: t.y, width: a.laneWidth, height: t.height }] : [];
}
function Te(e, t, n) {
  if (!t || n <= 0) return "";
  if (e.measureText(t).width <= n) return t;
  const i = "…";
  if (e.measureText(i).width > n) return "";
  let o = 0, r = t.length;
  for (; o < r; ) {
    const a = Math.ceil((o + r) / 2);
    e.measureText(`${t.slice(0, a)}${i}`).width <= n ? o = a : r = a - 1;
  }
  return o > 0 ? `${t.slice(0, o).replace(/\s+$/, "")}${i}` : i;
}
const Se = {
  kind: w.Custom,
  isMatch: re,
  needsHover: !0,
  needsHoverPosition: !0,
  getControlRects: (e, t, n) => be(e.data, t, n),
  draw: (e, t) => {
    var U;
    const { ctx: n, rect: i, theme: o, hoverX: r } = e, a = t.data, l = N(o), d = a.action, s = k(a.lane ?? b, b, o), c = a.actionPlacement ?? "trailing", h = o.cellHorizontalPadding ?? 8, u = a.displayValue !== void 0 ? a.displayValue : a.value, g = K(a), f = o.glideHoverMode !== "none";
    let v = 0;
    g && (n.save(), n.font = o.baseFontFull, v = n.measureText(g).width, n.restore());
    const m = d ? Y(i.width, s, c, c === "after-text" ? v : 0, { padding: h, gap: F }) : { laneStart: i.width, laneWidth: 0, bodyWidth: i.width }, p = m.bodyWidth, y = { x: i.x + m.laneStart, y: i.y, width: m.laneWidth, height: i.height }, S = !!d && r !== void 0 && z(r, i.width, s, c, c === "after-text" ? v : 0, { padding: h, gap: F }), Q = d ? E(e.row, d.label, e.frameTime, e.requestAnimationFrame) : 0;
    if (p > 0) {
      const se = Math.max(0, p - h - F);
      n.save(), n.font = o.baseFontFull;
      const de = Te(n, g, se);
      n.restore(), n.save(), n.beginPath(), n.rect(i.x, i.y, p, i.height), n.clip(), oe(
        {
          ...e,
          rect: { ...i, width: p },
          theme: u ? o : { ...o, textDark: o.textLight }
        },
        de,
        t.contentAlign
      ), n.restore();
    }
    if (!d) return;
    const j = S && f || e.highlighted;
    j && H(n, y, d.hoverBg ?? _(d.tone, o, l)), q(n, y, l, Q);
    const A = Math.max(10, Math.min(W(o, 14), i.height - 12)), P = y.x + y.width / 2, ce = i.y + i.height / 2;
    n.save(), n.translate(P, ce), d.icon === "chevron" && n.rotate(Math.PI / 2), $(
      n,
      d.icon,
      -A / 2,
      -A / 2,
      A,
      J(d.tone, o, l, j)
    ), n.restore(), r !== void 0 && ((U = e.overrideCursor) == null || U.call(e, S ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: i, location: o, theme: r }) => {
    var h;
    const a = e.data, l = a.action;
    if (!l) return;
    const d = k(a.lane ?? b, b, r), s = a.actionPlacement ?? "trailing";
    (s === "after-text" ? z(t, n.width, d, s, le(r, K(a)), {
      padding: r.cellHorizontalPadding ?? 8,
      gap: F
    }) : R(t, n.width, d)) && (T.set(G(o[1], l.label), performance.now()), (h = l.onActivate) == null || h.call(l), i());
  },
  onDelete: (e) => ge(e)
}, Ae = {
  kind: w.Custom,
  isMatch: ye,
  needsHover: !0,
  needsHoverPosition: !0,
  getControlRects: (e, t, n) => t.width > 0 && t.height > 0 ? [D(t, k(e.data.lane ?? "full", M, n))] : [],
  draw: (e, t) => {
    var v;
    const { ctx: n, rect: i, theme: o, hoverX: r } = e, a = t.data, l = N(o), d = k(a.lane ?? "full", M, o), s = D(i, d), c = Math.max(1, a.buttons.length), h = o.glideHoverMode !== "none", u = te(ne(i.width, d), s.width, c, r), g = ae(a, e.highlighted), f = g.focused ? Math.min(c - 1, Math.max(0, Math.floor(g.activeIndex) || 0)) : -1;
    a.buttons.forEach((m, p) => {
      const y = we(s, c, p), S = E(e.row, m.label, e.frameTime, e.requestAnimationFrame), A = p === f || h && p === u;
      A && H(n, y, m.hoverBg ?? _(m.tone, o, l)), q(n, y, l, S);
      const P = Math.max(10, Math.min(Math.max(12, W(o, 16)), Math.min(y.width - 8, i.height - 12)));
      P <= 0 || $(
        n,
        m.icon,
        y.x + (y.width - P) / 2,
        i.y + (i.height - P) / 2,
        P,
        J(m.tone, o, l, A)
      );
    }), r !== void 0 && ((v = e.overrideCursor) == null || v.call(e, u >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: t, bounds: n, preventDefault: i, location: o, theme: r }) => {
    var u;
    const a = e.data, l = k(a.lane ?? "full", M, r);
    if (!R(t, n.width, l)) return;
    const d = ne(n.width, l), s = n.width - d, c = te(d, s, Math.max(1, a.buttons.length), t);
    if (c < 0) return;
    const h = a.buttons[c];
    T.set(G(o[1], h.label), performance.now()), (u = h.onActivate) == null || u.call(h), i();
  }
}, et = [
  Ce,
  Me,
  Ae,
  Se
];
function tt(e) {
  const t = ie(e.mode ?? "light"), n = e.align;
  if (e.disabled)
    return x("", {
      readonly: !0,
      allowOverlay: !1,
      selectable: !1,
      displayData: "—",
      align: n,
      themeOverride: { textDark: t.textMedium }
    });
  const i = String(e.value ?? ""), o = e.placeholder, r = e.editable !== !1, a = e.error ? { textDark: t.error } : void 0, l = !i && o ? { textDark: t.placeholder } : void 0;
  return x(i, {
    readonly: !r,
    allowOverlay: r,
    align: n,
    displayData: i || o || "",
    ...a || l ? { themeOverride: a ?? l } : {}
  });
}
function nt(e) {
  return me({
    lane: "full",
    buttons: [
      { icon: "check", label: e.confirmLabel, tone: e.confirmTone ?? "accent", onActivate: e.onConfirm },
      { icon: "x", label: e.discardLabel, tone: e.discardTone ?? "danger", onActivate: e.onDiscard }
    ]
  });
}
function ot(e = "light") {
  const t = ie(e);
  return {
    bgCell: t.bgCell,
    bgCellMedium: t.bgCellMedium,
    textDark: t.textDark,
    textMedium: t.textMedium,
    textLight: t.textLight,
    palette: t
  };
}
export {
  b as A,
  Ue as B,
  V as C,
  N as D,
  je as E,
  $ as F,
  he as G,
  qe as H,
  De as I,
  Ne as J,
  Ke as K,
  $e as L,
  We as M,
  Ge as N,
  Le as O,
  ee as P,
  Be as Q,
  Ee as R,
  Oe as S,
  Re as T,
  x as U,
  F as a,
  M as b,
  Ze as c,
  Y as d,
  ge as e,
  et as f,
  He as g,
  Xe as h,
  z as i,
  R as j,
  re as k,
  pe as l,
  ye as m,
  ve as n,
  Je as o,
  Ye as p,
  me as q,
  Ve as r,
  nt as s,
  ot as t,
  tt as u,
  ze as v,
  _e as w,
  Ie as x,
  xe as y,
  Qe as z
};
