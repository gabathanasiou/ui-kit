"use client";
import { GridCellKind as b, CompactSelection as K, drawTextCell as z } from "@glideapps/glide-data-grid";
import { p as ee } from "./roles-D7gkMzdR.js";
function L(e, n = {}) {
  return {
    kind: b.Text,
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
function Se(e, n = {}) {
  return L(e, {
    ...n,
    selectionRange: e.length > 0 ? [0, e.length] : void 0
  });
}
function Pe(e, n = {}) {
  return L(e, { ...n, allowOverlay: !1, readonly: !0, cursor: n.cursor ?? "default", role: n.role ?? "read-only" });
}
function Fe(e = {}) {
  return {
    kind: b.Text,
    data: "",
    displayData: "",
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    cursor: e.readonly ? "default" : "pointer",
    themeOverride: e.hovered && e.hoverBg ? { bgCell: e.hoverBg, bgCellMedium: e.hoverBg } : void 0
  };
}
function Oe(e, n, t, i) {
  var r, a;
  const o = [];
  for (let l = t.y; l < t.y + t.height; l++) {
    if (l >= e.length) continue;
    const s = [];
    for (let u = t.x; u < t.x + t.width; u++) {
      const c = (r = n[u]) == null ? void 0 : r.key;
      !c || c === "actions" || s.push(i && !i(l, u) ? "" : String(((a = e[l]) == null ? void 0 : a[c]) ?? ""));
    }
    o.push(s.join("	"));
  }
  return o.join(`
`);
}
function De(e, n, t, i) {
  var a, l;
  const o = [], r = [];
  for (let s = t.y; s < t.y + t.height; s++) {
    if (s >= e.length) continue;
    const u = [];
    for (let c = t.x; c < t.x + t.width; c++) {
      const h = (a = n[c]) == null ? void 0 : a.key;
      if (!h || h === "actions") continue;
      const f = i ? i(s, c) : !0;
      u.push(f ? String(((l = e[s]) == null ? void 0 : l[h]) ?? "") : ""), f && r.push({ row: s, colKey: h });
    }
    o.push(u.join("	"));
  }
  return { text: o.join(`
`), committers: r };
}
const ce = 0.18;
function y(e) {
  return parseInt(e, 16);
}
function C(e) {
  return Math.max(0, Math.min(255, Math.round(e)));
}
function D(e) {
  return Math.max(0, Math.min(1, e));
}
function se(e, n, t) {
  const i = (1 - Math.abs(2 * t - 1)) * n, o = (e % 360 + 360) % 360 / 60, r = i * (1 - Math.abs(o % 2 - 1));
  let a = 0, l = 0, s = 0;
  o < 1 ? (a = i, l = r) : o < 2 ? (a = r, l = i) : o < 3 ? (l = i, s = r) : o < 4 ? (l = r, s = i) : o < 5 ? (a = r, s = i) : (a = i, s = r);
  const u = t - i / 2;
  return [C((a + u) * 255), C((l + u) * 255), C((s + u) * 255)];
}
function ue(e) {
  const n = e.trim().toLowerCase(), t = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(n);
  if (t) {
    const c = t[1];
    return c.length === 3 || c.length === 4 ? {
      r: y(c[0] + c[0]),
      g: y(c[1] + c[1]),
      b: y(c[2] + c[2]),
      a: c.length === 4 ? D(y(c[3] + c[3]) / 255) : 1
    } : {
      r: y(c.slice(0, 2)),
      g: y(c.slice(2, 4)),
      b: y(c.slice(4, 6)),
      a: c.length === 8 ? D(y(c.slice(6, 8)) / 255) : 1
    };
  }
  const i = /^rgba?\(([^)]+)\)$/.exec(n);
  if (i) {
    const c = i[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (c.length < 3 || !c.slice(0, 3).every(Number.isFinite)) return null;
    const h = c.length >= 4 && Number.isFinite(c[3]) ? D(c[3]) : 1;
    return {
      r: C(c[0]),
      g: C(c[1]),
      b: C(c[2]),
      a: h
    };
  }
  const o = /^hsla?\(([^)]+)\)$/.exec(n);
  if (!o) return null;
  const r = o[1].split(/[\s,/]+/).filter(Boolean).map((c) => parseFloat(c));
  if (r.length < 3 || !r.slice(0, 3).every(Number.isFinite)) return null;
  const a = r.length >= 4 && Number.isFinite(r[3]) ? D(r[3]) : 1, [l, s, u] = se(r[0], Math.max(0, Math.min(1, r[1] / 100)), Math.max(0, Math.min(1, r[2] / 100)));
  return { r: l, g: s, b: u, a };
}
function Le(e, n = 1) {
  const t = ue(e);
  if (!t) return e;
  const i = Math.max(1, Math.floor(n) || 1), o = t.a >= 1 ? ce : t.a, r = 1 - Math.pow(1 - o, i);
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
function Ge(e, n) {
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
function Y(e, n) {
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
    const r = Y(e.rows, n);
    return r.length === 0 ? null : { x: 0, y: r[0], width: t, height: r[r.length - 1] - r[0] + 1 };
  }
  if (e.columns.length > 0) {
    const r = Y(e.columns, t);
    return r.length === 0 ? null : { x: r[0], y: 0, width: r[r.length - 1] - r[0] + 1, height: n };
  }
  return null;
}
function Ie(e, n, t, i) {
  var l;
  const o = [], r = e.x, a = e.x + e.width;
  for (let s = e.y; s < e.y + e.height; s++)
    for (let u = r; u < a; u++) {
      const c = (l = n[u]) == null ? void 0 : l.key;
      c && c !== "actions" && o.push({ row: s, colKey: c, val: t });
    }
  return o;
}
function Ne(e, n, t, i, o) {
  var u;
  const r = [];
  if (n.length === 0) return r;
  const a = o && o.height > n.length ? o.height : n.length, l = Math.max(...n.map((c) => c.length)), s = o && o.width > l ? o.width : l;
  for (let c = 0; c < a; c++) {
    const h = n[c % n.length], f = e[1] + c;
    if (f >= t) continue;
    const m = h.length || 1;
    for (let d = 0; d < s; d++) {
      const g = e[0] + d, v = (u = i[g]) == null ? void 0 : u.key;
      !v || v === "actions" || r.push({ row: f, colKey: v, val: h[d % m] ?? "" });
    }
  }
  return r;
}
function $e(e, n, t) {
  var o;
  const i = [];
  for (let r = e.y; r < e.y + e.height; r++)
    for (let a = e.x; a < e.x + e.width; a++) {
      const l = (o = n[a]) == null ? void 0 : o.key;
      l && t.has(l) && i.push({ row: r, colKey: l, val: "" });
    }
  return i;
}
function Ee(e) {
  return e.split(/\r\n|\n|\r/).map((n) => n.split("	"));
}
function We(e, n, t) {
  if (!e) return null;
  const i = e.current;
  if (!i) return null;
  const [o, r] = i.cell;
  if (t.length === 0)
    return { columns: e.columns, rows: K.empty(), current: void 0 };
  const a = r >= 0 && r < n.length ? n[r] : void 0;
  let l = a !== void 0 ? t.indexOf(a) : -1;
  if (l < 0) {
    const m = new Set(t);
    for (let d = Math.min(r - 1, n.length - 1); d >= 0; d--)
      if (m.has(n[d])) {
        l = t.indexOf(n[d]);
        break;
      }
    if (l < 0) {
      for (let d = Math.max(0, r + 1); d < n.length; d++)
        if (m.has(n[d])) {
          l = t.indexOf(n[d]);
          break;
        }
    }
    l < 0 && (l = Math.min(Math.max(0, r), t.length - 1));
  }
  const s = Math.max(0, o), u = i.range;
  if (l === r && u.width === 1 && u.height === 1 && u.x === s && u.y === r && i.rangeStack.length === 0) return null;
  const h = e.rows.length > 0 ? K.empty() : e.rows;
  return {
    columns: e.columns,
    rows: h,
    current: {
      cell: [s, l],
      range: { x: s, y: l, width: 1, height: 1 },
      rangeStack: []
    }
  };
}
function Be(e, n, t) {
  if (!Number.isInteger(n) || !Number.isInteger(t)) return null;
  const i = e[n], o = e[t];
  return !i || !o || i === o ? null : { fromKey: i, toKey: o };
}
function R(e) {
  const n = e.bgCell.replace("#", "");
  if (n.length !== 6) return e.textDark === "#ffffff";
  const t = parseInt(n, 16);
  return (0.2126 * (t >> 16 & 255) + 0.7152 * (t >> 8 & 255) + 0.0722 * (t & 255)) / 255 < 0.5;
}
function _e(e, n, t, i, o, r) {
  const a = Math.min(r, o / 2, i / 2);
  e.beginPath(), e.moveTo(n + a, t), e.lineTo(n + i - a, t), e.quadraticCurveTo(n + i, t, n + i, t + a), e.lineTo(n + i, t + o - a), e.quadraticCurveTo(n + i, t + o, n + i - a, t + o), e.lineTo(n + a, t + o), e.quadraticCurveTo(n, t + o, n, t + o - a), e.lineTo(n, t + a), e.quadraticCurveTo(n, t, n + a, t), e.closePath();
}
function G(e, n, t, i, o, r) {
  e.save(), e.strokeStyle = r, e.lineWidth = Math.max(1.25, o / 10), e.lineCap = "round", e.lineJoin = "round";
  const a = o / 2, l = t + a, s = i + a;
  if (e.beginPath(), n === "plus")
    e.moveTo(t + o * 0.15, s), e.lineTo(t + o * 0.85, s), e.moveTo(l, i + o * 0.15), e.lineTo(l, i + o * 0.85);
  else if (n === "trash") {
    const u = i + o * 0.28;
    e.moveTo(t + o * 0.16, u), e.lineTo(t + o * 0.84, u), e.moveTo(t + o * 0.3, u), e.lineTo(t + o * 0.34, i + o * 0.14), e.lineTo(t + o * 0.66, i + o * 0.14), e.lineTo(t + o * 0.7, u), e.moveTo(t + o * 0.26, u), e.lineTo(t + o * 0.32, i + o * 0.86), e.lineTo(t + o * 0.68, i + o * 0.86), e.lineTo(t + o * 0.74, u);
  } else if (n === "x")
    e.moveTo(t + o * 0.24, i + o * 0.24), e.lineTo(t + o * 0.76, i + o * 0.76), e.moveTo(t + o * 0.76, i + o * 0.24), e.lineTo(t + o * 0.24, i + o * 0.76);
  else if (n === "chevron")
    e.moveTo(t + o * 0.35, i + o * 0.24), e.lineTo(t + o * 0.62, s), e.lineTo(t + o * 0.35, i + o * 0.76);
  else if (n === "search") {
    const u = o * 0.28;
    e.arc(l - o * 0.06, s - o * 0.06, u, 0, Math.PI * 2), e.moveTo(l + u * 0.45, s + u * 0.45), e.lineTo(t + o * 0.86, i + o * 0.86);
  } else if (n === "info") {
    const u = o * 0.42;
    e.arc(l, s, u, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.moveTo(l, s - u * 0.12), e.lineTo(l, s + u * 0.55), e.stroke(), e.beginPath(), e.moveTo(l, s - u * 0.52), e.lineTo(l, s - u * 0.46), e.stroke(), e.restore();
    return;
  } else if (n === "lock" || n === "unlock") {
    const u = i + o * 0.48;
    if (e.strokeRect(t + o * 0.22, u, o * 0.56, o * 0.36), e.beginPath(), n === "lock") {
      const c = i + o * 0.34, h = o * 0.16;
      e.moveTo(l - h, u), e.lineTo(l - h, c), e.arc(l, c, h, Math.PI, 0, !1), e.lineTo(l + h, u);
    } else {
      const c = i + o * 0.27, h = o * 0.15;
      e.moveTo(l - h, u), e.lineTo(l - h, c), e.arc(l, c, h, Math.PI, 0, !1), e.lineTo(l + h, c - o * 0.02);
    }
    e.stroke(), e.beginPath(), e.moveTo(l, u + o * 0.11), e.lineTo(l, u + o * 0.25), e.stroke(), e.restore();
    return;
  } else
    e.moveTo(t + o * 0.18, s), e.lineTo(t + o * 0.42, i + o * 0.74), e.lineTo(t + o * 0.84, i + o * 0.28);
  e.stroke(), e.restore();
}
const B = 24, _ = 24, F = 4;
function te(e, n, t, i, o = {}) {
  const r = Math.max(0, e);
  if (n === "full") return { laneStart: 0, laneWidth: r, bodyWidth: 0 };
  const a = Math.min(r, Math.max(0, n)), l = o.padding ?? 8, s = o.gap ?? F, u = Math.max(0, r - a);
  if (t === "after-text") {
    const h = Math.min(u, Math.max(0, l + Math.max(0, i) + s));
    return { laneStart: h, laneWidth: a, bodyWidth: h };
  }
  const c = u;
  return { laneStart: c, laneWidth: a, bodyWidth: c };
}
function J(e, n, t, i, o, r = {}) {
  if (!Number.isFinite(e) || n <= 0) return !1;
  const a = te(n, t, i, o, r);
  return e >= a.laneStart && e <= a.laneStart + a.laneWidth;
}
const ne = 28, Q = 90;
function T(e, n, t) {
  if (t === "full") return e >= 0 && e <= n;
  if (!Number.isFinite(e) || n <= 0) return !1;
  const i = n - Math.max(0, t);
  return e >= i && e <= n;
}
function xe(e) {
  const { align: n, ...t } = e;
  return {
    kind: b.Custom,
    allowOverlay: !0,
    readonly: !1,
    glideRole: "editable",
    copyData: t.label ?? t.value,
    contentAlign: n,
    ...t.selectable !== void 0 ? { selectable: t.selectable } : {},
    data: { kind: "kit-picker", ...t }
  };
}
const qe = ["trash", "plus", "chevron", "check", "x", "info", "lock", "unlock"];
function je(e) {
  return {
    kind: b.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: e.label,
    ...e.selectable !== void 0 ? { selectable: e.selectable } : {},
    data: { kind: "kit-glyph", lane: ne, ...e }
  };
}
function he(e) {
  return {
    kind: b.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: e.buttons.map((n) => n.label).join(" / "),
    ...e.selectable !== void 0 ? { selectable: e.selectable } : {},
    data: { kind: "kit-glyph-group", lane: ne, ...e }
  };
}
function Ve(e) {
  const { align: n, readonly: t = !1, allowOverlay: i, role: o, span: r, cursor: a, themeOverride: l, action: s, lane: u, actionPlacement: c, selectable: h, ...f } = e, m = c ?? (o === "structural" ? "after-text" : "trailing");
  return {
    kind: b.Custom,
    allowOverlay: i ?? !t,
    readonly: t,
    copyData: f.value,
    contentAlign: n,
    cursor: a,
    themeOverride: l,
    ...r ? { span: r } : {},
    ...o ? { glideRole: o } : {},
    ...h !== void 0 ? { selectable: h } : {},
    ...s ? { glideActionLabel: s.label } : {},
    data: {
      kind: "kit-action-field",
      value: f.value,
      ...f.displayValue !== void 0 ? { displayValue: f.displayValue } : {},
      ...f.placeholder !== void 0 ? { placeholder: f.placeholder } : {},
      ...s ? { action: s } : {},
      lane: u ?? _,
      actionPlacement: m
    }
  };
}
function oe(e) {
  var n;
  return ((n = e == null ? void 0 : e.data) == null ? void 0 : n.kind) === "kit-action-field";
}
function Ke(e, n) {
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
function Ye(e) {
  return oe(e) ? e.data.value : void 0;
}
function de(e) {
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
function H(e) {
  var t;
  const n = (t = e == null ? void 0 : e.data) == null ? void 0 : t.kind;
  return n === "kit-picker" || n === "kit-glyph" || n === "kit-glyph-group" ? n : void 0;
}
function fe(e) {
  return H(e) === "kit-picker";
}
function me(e) {
  return H(e) === "kit-glyph";
}
function ge(e) {
  return H(e) === "kit-glyph-group";
}
function Je(e) {
  return H(e) !== void 0;
}
const M = /* @__PURE__ */ new Map();
function A(e, n) {
  return `${n ?? ""}#${e}`;
}
function Qe(e, n) {
  M.set(A(e[1], n), performance.now());
}
function I(e, n, t, i) {
  const o = A(e, n), r = M.get(o);
  if (r === void 0) return 0;
  const a = t - r;
  return a >= Q || a < -1e3 ? (M.delete(o), 0) : (i(), 1 - Math.max(0, a) / Q);
}
function x(e, n) {
  const t = n === "full" ? e.width : Math.min(e.width, Math.max(0, n));
  return { x: e.x + e.width - t, y: e.y, width: t, height: e.height };
}
function ve(e, n) {
  return /^#[0-9a-f]{6}$/i.test(e) ? `${e}${Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0")}` : e;
}
function N(e, n, t) {
  return e === "danger" ? t ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : e === "accent" ? ve(n.accentColor, 0.14) : t ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const $ = 1;
function O(e, n, t, i = 1, o = $) {
  const r = n.width - o * 2, a = n.height - o * 2;
  r <= 0 || a <= 0 || (e.save(), e.globalAlpha = i, e.fillStyle = t, e.fillRect(n.x + o, n.y + o, r, a), e.restore());
}
function E(e, n, t, i, o = $) {
  i <= 0 || O(e, n, t ? "#ffffff" : "#000000", (t ? 0.16 : 0.1) * i, o);
}
function q(e, n, t, i) {
  return e === "danger" ? t ? i ? "#fca5a5" : "#f87171" : i ? "#b91c1c" : "#dc2626" : e === "accent" ? n.accentColor : i ? n.textDark : n.textMedium;
}
function U(e, n, t, i) {
  if (i === void 0 || t <= 0 || n <= 0 || i < e || i > e + n) return -1;
  const o = n / t;
  return o <= 0 ? -1 : Math.min(t - 1, Math.max(0, Math.floor((i - e) / o)));
}
function Z(e, n) {
  return n === "full" ? 0 : e - Math.min(e, Math.max(0, n));
}
function pe(e, n, t) {
  const i = e.width / n;
  return { x: e.x + i * t, y: e.y, width: i, height: e.height };
}
const be = {
  kind: b.Custom,
  isMatch: fe,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var p;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = R(o), s = x(i, B), u = Math.max(0, i.width - s.width), c = r !== void 0 && T(r, i.width, B), h = o.glideHoverMode !== "none", f = c && h, m = I(e.row, a.label, e.frameTime, e.requestAnimationFrame);
    if (u > 0) {
      t.save(), t.beginPath(), t.rect(i.x, i.y, u, i.height), t.clip();
      const k = a.value || a.placeholder || "";
      z(
        {
          ...e,
          rect: { ...i, width: u },
          // A placeholder is the grid's faint text, not the value colour.
          theme: a.value ? o : { ...o, textDark: o.textLight }
        },
        k,
        n.contentAlign
      ), t.restore();
    }
    f && O(t, s, a.hoverBg ?? N("neutral", o, l)), E(t, s, l, m);
    const d = Math.max(10, Math.min(14, i.height - 14)), g = s.x + s.width / 2, v = i.y + i.height / 2;
    t.save(), t.translate(g, v), t.rotate(Math.PI / 2), G(t, "chevron", -d / 2, -d / 2, d, f ? o.textDark : o.textMedium), t.restore(), r !== void 0 && ((p = e.overrideCursor) == null || p.call(e, c ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o }) => {
    var r, a;
    T(n, t.width, B) && (M.set(A(o[1], e.data.label), performance.now()), (a = (r = e.data).onOpen) == null || a.call(r), i());
  }
}, ke = {
  kind: b.Custom,
  isMatch: me,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var v;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = R(o), s = a.lane ?? "full", u = x(i, s), c = r !== void 0 && T(r, i.width, s), h = o.glideHoverMode !== "none", f = c && h || e.highlighted && h, m = I(e.row, a.label, e.frameTime, e.requestAnimationFrame), d = s === "full" ? 0 : $;
    f && O(t, u, a.hoverBg ?? N(a.tone, o, l), 1, d), E(t, u, l, m, d);
    const g = Math.max(12, Math.min(16, i.height - 12));
    G(
      t,
      a.icon,
      u.x + (u.width - g) / 2,
      i.y + (i.height - g) / 2,
      g,
      q(a.tone, o, l, f)
    ), r !== void 0 && ((v = e.overrideCursor) == null || v.call(e, c ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o }) => {
    var a, l;
    const r = e.data.lane ?? "full";
    T(n, t.width, r) && (M.set(A(o[1], e.data.label), performance.now()), (l = (a = e.data).onActivate) == null || l.call(a), i());
  }
};
let P;
function ye(e, n) {
  return !n || typeof document > "u" || (P === void 0 && (P = document.createElement("canvas").getContext("2d")), !P) ? 0 : (P.font = e.baseFontFull ?? `${e.baseFontStyle} ${e.fontFamily}`, P.measureText(n).width);
}
function X(e) {
  return (e.displayValue !== void 0 ? e.displayValue : e.value) || e.placeholder || "";
}
function Me(e, n, t) {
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
  kind: b.Custom,
  isMatch: oe,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var V;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = R(o), s = a.action, u = a.lane ?? _, c = a.actionPlacement ?? "trailing", h = o.cellHorizontalPadding ?? 8, f = a.displayValue !== void 0 ? a.displayValue : a.value, m = X(a), d = o.glideHoverMode !== "none";
    let g = 0;
    m && (t.save(), t.font = o.baseFontFull, g = t.measureText(m).width, t.restore());
    const v = s ? te(i.width, u, c, c === "after-text" ? g : 0, { padding: h, gap: F }) : { laneStart: i.width, laneWidth: 0, bodyWidth: i.width }, p = v.bodyWidth, k = { x: i.x + v.laneStart, y: i.y, width: v.laneWidth, height: i.height }, S = !!s && r !== void 0 && J(r, i.width, u, c, c === "after-text" ? g : 0, { padding: h, gap: F }), w = s ? I(e.row, s.label, e.frameTime, e.requestAnimationFrame) : 0;
    if (p > 0) {
      const ae = Math.max(0, p - h - F);
      t.save(), t.font = o.baseFontFull;
      const le = Me(t, m, ae);
      t.restore(), t.save(), t.beginPath(), t.rect(i.x, i.y, p, i.height), t.clip(), z(
        {
          ...e,
          rect: { ...i, width: p },
          theme: f ? o : { ...o, textDark: o.textLight }
        },
        le,
        n.contentAlign
      ), t.restore();
    }
    if (!s) return;
    const j = S && d || e.highlighted && d;
    j && O(t, k, s.hoverBg ?? N(s.tone, o, l)), E(t, k, l, w);
    const W = Math.max(10, Math.min(14, i.height - 14)), ie = k.x + k.width / 2, re = i.y + i.height / 2;
    t.save(), t.translate(ie, re), s.icon === "chevron" && t.rotate(Math.PI / 2), G(
      t,
      s.icon,
      -W / 2,
      -W / 2,
      W,
      q(s.tone, o, l, j)
    ), t.restore(), r !== void 0 && ((V = e.overrideCursor) == null || V.call(e, S ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o, theme: r }) => {
    var h;
    const a = e.data, l = a.action;
    if (!l) return;
    const s = a.lane ?? _, u = a.actionPlacement ?? "trailing";
    (u === "after-text" ? J(n, t.width, s, u, ye(r, X(a)), {
      padding: r.cellHorizontalPadding ?? 8,
      gap: F
    }) : T(n, t.width, s)) && (M.set(A(o[1], l.label), performance.now()), (h = l.onActivate) == null || h.call(l), i());
  },
  onDelete: (e) => de(e)
}, Ce = {
  kind: b.Custom,
  isMatch: ge,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var d;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = R(o), s = a.lane ?? "full", u = x(i, s), c = Math.max(1, a.buttons.length), h = o.glideHoverMode !== "none", f = s === "full" ? 0 : $, m = U(Z(i.width, s), u.width, c, r);
    a.buttons.forEach((g, v) => {
      const p = pe(u, c, v), k = I(e.row, g.label, e.frameTime, e.requestAnimationFrame), S = h && (v === m || e.highlighted && v === 0);
      S && O(t, p, g.hoverBg ?? N(g.tone, o, l), 1, f), E(t, p, l, k, f);
      const w = Math.max(10, Math.min(16, Math.min(p.width - 8, i.height - 12)));
      w <= 0 || G(
        t,
        g.icon,
        p.x + (p.width - w) / 2,
        i.y + (i.height - w) / 2,
        w,
        q(g.tone, o, l, S)
      );
    }), r !== void 0 && ((d = e.overrideCursor) == null || d.call(e, m >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o }) => {
    var h;
    const r = e.data, a = r.lane ?? "full";
    if (!T(n, t.width, a)) return;
    const l = Z(t.width, a), s = t.width - l, u = U(l, s, Math.max(1, r.buttons.length), n);
    if (u < 0) return;
    const c = r.buttons[u];
    M.set(A(o[1], c.label), performance.now()), (h = c.onActivate) == null || h.call(c), i();
  }
}, Ue = [
  be,
  ke,
  Ce,
  we
];
function Ze(e) {
  const n = ee(e.mode ?? "light"), t = e.align;
  if (e.disabled)
    return L("", {
      readonly: !0,
      allowOverlay: !1,
      selectable: !1,
      displayData: "—",
      align: t,
      themeOverride: { textDark: n.textMedium }
    });
  const i = String(e.value ?? ""), o = e.placeholder, r = e.editable !== !1, a = e.error ? { textDark: n.error } : void 0, l = !i && o ? { textDark: n.placeholder } : void 0;
  return L(i, {
    readonly: !r,
    allowOverlay: r,
    align: t,
    displayData: i || o || "",
    ...a || l ? { themeOverride: a ?? l } : {}
  });
}
function Xe(e) {
  return he({
    lane: "full",
    buttons: [
      { icon: "check", label: e.confirmLabel, tone: e.confirmTone ?? "accent", onActivate: e.onConfirm },
      { icon: "x", label: e.discardLabel, tone: e.discardTone ?? "danger", onActivate: e.onDiscard }
    ]
  });
}
function ze(e = "light") {
  const n = ee(e);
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
  _ as A,
  R as B,
  B as C,
  _e as D,
  G as E,
  Be as F,
  ce as G,
  Fe as H,
  He as I,
  Ie as J,
  qe as K,
  Ne as L,
  Oe as M,
  De as N,
  $e as O,
  Q as P,
  Ee as Q,
  Se as R,
  Pe as S,
  L as T,
  F as a,
  ne as b,
  Ye as c,
  te as d,
  de as e,
  Ue as f,
  Le as g,
  Je as h,
  J as i,
  T as j,
  oe as k,
  me as l,
  ge as m,
  fe as n,
  Ve as o,
  je as p,
  he as q,
  xe as r,
  Xe as s,
  ze as t,
  Ze as u,
  Qe as v,
  We as w,
  Re as x,
  Ge as y,
  Ke as z
};
