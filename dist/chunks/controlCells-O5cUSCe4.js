"use client";
import { CompactSelection as Y, GridCellKind as M, drawTextCell as X } from "@glideapps/glide-data-grid";
const at = 0.18;
function b(t) {
  return parseInt(t, 16);
}
function T(t) {
  return Math.max(0, Math.min(255, Math.round(t)));
}
function H(t) {
  return Math.max(0, Math.min(1, t));
}
function lt(t, n, e) {
  const i = (1 - Math.abs(2 * e - 1)) * n, o = (t % 360 + 360) % 360 / 60, r = i * (1 - Math.abs(o % 2 - 1));
  let a = 0, l = 0, h = 0;
  o < 1 ? (a = i, l = r) : o < 2 ? (a = r, l = i) : o < 3 ? (l = i, h = r) : o < 4 ? (l = r, h = i) : o < 5 ? (a = r, h = i) : (a = i, h = r);
  const c = e - i / 2;
  return [T((a + c) * 255), T((l + c) * 255), T((h + c) * 255)];
}
function st(t) {
  const n = t.trim().toLowerCase(), e = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(n);
  if (e) {
    const s = e[1];
    return s.length === 3 || s.length === 4 ? {
      r: b(s[0] + s[0]),
      g: b(s[1] + s[1]),
      b: b(s[2] + s[2]),
      a: s.length === 4 ? H(b(s[3] + s[3]) / 255) : 1
    } : {
      r: b(s.slice(0, 2)),
      g: b(s.slice(2, 4)),
      b: b(s.slice(4, 6)),
      a: s.length === 8 ? H(b(s.slice(6, 8)) / 255) : 1
    };
  }
  const i = /^rgba?\(([^)]+)\)$/.exec(n);
  if (i) {
    const s = i[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (s.length < 3 || !s.slice(0, 3).every(Number.isFinite)) return null;
    const u = s.length >= 4 && Number.isFinite(s[3]) ? H(s[3]) : 1;
    return {
      r: T(s[0]),
      g: T(s[1]),
      b: T(s[2]),
      a: u
    };
  }
  const o = /^hsla?\(([^)]+)\)$/.exec(n);
  if (!o) return null;
  const r = o[1].split(/[\s,/]+/).filter(Boolean).map((s) => parseFloat(s));
  if (r.length < 3 || !r.slice(0, 3).every(Number.isFinite)) return null;
  const a = r.length >= 4 && Number.isFinite(r[3]) ? H(r[3]) : 1, [l, h, c] = lt(r[0], Math.max(0, Math.min(1, r[1] / 100)), Math.max(0, Math.min(1, r[2] / 100)));
  return { r: l, g: h, b: c, a };
}
function Ct(t, n = 1) {
  const e = st(t);
  if (!e) return t;
  const i = Math.max(1, Math.floor(n) || 1), o = e.a >= 1 ? at : e.a, r = 1 - Math.pow(1 - o, i);
  return `rgba(${e.r}, ${e.g}, ${e.b}, ${Number(r.toFixed(4))})`;
}
function Tt(t, n) {
  const { bg: e, text: i } = typeof n == "string" ? { bg: n, text: void 0 } : n, o = t.themeOverride ?? {}, r = {
    ...t,
    themeOverride: {
      ...o,
      bgCell: e,
      bgCellMedium: e,
      ...i === void 0 ? {} : { textDark: i }
    }
  };
  return delete r.glideRoleBg, r;
}
function yt(t, n) {
  const e = t.themeOverride ?? {};
  return {
    ...t,
    themeOverride: {
      ...e,
      bgCell: n,
      bgCellMedium: n
    },
    glideRoleBg: !0
  };
}
function j(t, n) {
  const e = [];
  for (const i of t)
    i >= 0 && i < n && e.push(i);
  return e;
}
function At(t, n, e) {
  var o;
  if (!t) return null;
  const i = (o = t.current) == null ? void 0 : o.range;
  if (i && i.width > 0 && i.height > 0)
    return { x: i.x, y: i.y, width: i.width, height: i.height };
  if (t.rows.length > 0) {
    const r = j(t.rows, n);
    return r.length === 0 ? null : { x: 0, y: r[0], width: e, height: r[r.length - 1] - r[0] + 1 };
  }
  if (t.columns.length > 0) {
    const r = j(t.columns, e);
    return r.length === 0 ? null : { x: r[0], y: 0, width: r[r.length - 1] - r[0] + 1, height: n };
  }
  return null;
}
function St(t, n, e, i) {
  var l;
  const o = [], r = t.x, a = t.x + t.width;
  for (let h = t.y; h < t.y + t.height; h++)
    for (let c = r; c < a; c++) {
      const s = (l = n[c]) == null ? void 0 : l.key;
      s && s !== "actions" && o.push({ row: h, colKey: s, val: e });
    }
  return o;
}
function Pt(t, n, e, i, o) {
  var c;
  const r = [];
  if (n.length === 0) return r;
  const a = o && o.height > n.length ? o.height : n.length, l = Math.max(...n.map((s) => s.length)), h = o && o.width > l ? o.width : l;
  for (let s = 0; s < a; s++) {
    const u = n[s % n.length], f = t[1] + s;
    if (f >= e) continue;
    const m = u.length || 1;
    for (let d = 0; d < h; d++) {
      const p = t[0] + d, g = (c = i[p]) == null ? void 0 : c.key;
      !g || g === "actions" || r.push({ row: f, colKey: g, val: u[d % m] ?? "" });
    }
  }
  return r;
}
function Ft(t, n, e) {
  var o;
  const i = [];
  for (let r = t.y; r < t.y + t.height; r++)
    for (let a = t.x; a < t.x + t.width; a++) {
      const l = (o = n[a]) == null ? void 0 : o.key;
      l && e.has(l) && i.push({ row: r, colKey: l, val: "" });
    }
  return i;
}
function Gt(t) {
  return t.split(/\r\n|\n|\r/).map((n) => n.split("	"));
}
function Ht(t, n, e) {
  if (!t) return null;
  const i = t.current;
  if (!i) return null;
  const [o, r] = i.cell;
  if (e.length === 0)
    return { columns: t.columns, rows: Y.empty(), current: void 0 };
  const a = r >= 0 && r < n.length ? n[r] : void 0;
  let l = a !== void 0 ? e.indexOf(a) : -1;
  if (l < 0) {
    const m = new Set(e);
    for (let d = Math.min(r - 1, n.length - 1); d >= 0; d--)
      if (m.has(n[d])) {
        l = e.indexOf(n[d]);
        break;
      }
    if (l < 0) {
      for (let d = Math.max(0, r + 1); d < n.length; d++)
        if (m.has(n[d])) {
          l = e.indexOf(n[d]);
          break;
        }
    }
    l < 0 && (l = Math.min(Math.max(0, r), e.length - 1));
  }
  const h = Math.max(0, o), c = i.range;
  if (l === r && c.width === 1 && c.height === 1 && c.x === h && c.y === r && i.rangeStack.length === 0) return null;
  const u = t.rows.length > 0 ? Y.empty() : t.rows;
  return {
    columns: t.columns,
    rows: u,
    current: {
      cell: [h, l],
      range: { x: h, y: l, width: 1, height: 1 },
      rangeStack: []
    }
  };
}
function It(t, n, e) {
  if (!Number.isInteger(n) || !Number.isInteger(e)) return null;
  const i = t[n], o = t[e];
  return !i || !o || i === o ? null : { fromKey: i, toKey: o };
}
function I(t) {
  const n = t.bgCell.replace("#", "");
  if (n.length !== 6) return t.textDark === "#ffffff";
  const e = parseInt(n, 16);
  return (0.2126 * (e >> 16 & 255) + 0.7152 * (e >> 8 & 255) + 0.0722 * (e & 255)) / 255 < 0.5;
}
function Lt(t, n, e, i, o, r) {
  const a = Math.min(r, o / 2, i / 2);
  t.beginPath(), t.moveTo(n + a, e), t.lineTo(n + i - a, e), t.quadraticCurveTo(n + i, e, n + i, e + a), t.lineTo(n + i, e + o - a), t.quadraticCurveTo(n + i, e + o, n + i - a, e + o), t.lineTo(n + a, e + o), t.quadraticCurveTo(n, e + o, n, e + o - a), t.lineTo(n, e + a), t.quadraticCurveTo(n, e, n + a, e), t.closePath();
}
function L(t, n, e, i, o, r) {
  t.save(), t.strokeStyle = r, t.lineWidth = Math.max(1.25, o / 10), t.lineCap = "round", t.lineJoin = "round";
  const a = o / 2, l = e + a, h = i + a;
  if (t.beginPath(), n === "plus")
    t.moveTo(e + o * 0.15, h), t.lineTo(e + o * 0.85, h), t.moveTo(l, i + o * 0.15), t.lineTo(l, i + o * 0.85);
  else if (n === "trash") {
    const c = i + o * 0.28;
    t.moveTo(e + o * 0.16, c), t.lineTo(e + o * 0.84, c), t.moveTo(e + o * 0.3, c), t.lineTo(e + o * 0.34, i + o * 0.14), t.lineTo(e + o * 0.66, i + o * 0.14), t.lineTo(e + o * 0.7, c), t.moveTo(e + o * 0.26, c), t.lineTo(e + o * 0.32, i + o * 0.86), t.lineTo(e + o * 0.68, i + o * 0.86), t.lineTo(e + o * 0.74, c);
  } else if (n === "chevron")
    t.moveTo(e + o * 0.35, i + o * 0.24), t.lineTo(e + o * 0.62, h), t.lineTo(e + o * 0.35, i + o * 0.76);
  else if (n === "search") {
    const c = o * 0.28;
    t.arc(l - o * 0.06, h - o * 0.06, c, 0, Math.PI * 2), t.moveTo(l + c * 0.45, h + c * 0.45), t.lineTo(e + o * 0.86, i + o * 0.86);
  } else if (n === "info") {
    const c = o * 0.42;
    t.arc(l, h, c, 0, Math.PI * 2), t.stroke(), t.beginPath(), t.moveTo(l, h - c * 0.12), t.lineTo(l, h + c * 0.55), t.stroke(), t.beginPath(), t.moveTo(l, h - c * 0.52), t.lineTo(l, h - c * 0.46), t.stroke(), t.restore();
    return;
  } else if (n === "lock" || n === "unlock") {
    const c = i + o * 0.48;
    if (t.strokeRect(e + o * 0.22, c, o * 0.56, o * 0.36), t.beginPath(), n === "lock") {
      const s = i + o * 0.34, u = o * 0.16;
      t.moveTo(l - u, c), t.lineTo(l - u, s), t.arc(l, s, u, Math.PI, 0, !1), t.lineTo(l + u, c);
    } else {
      const s = i + o * 0.27, u = o * 0.15;
      t.moveTo(l - u, c), t.lineTo(l - u, s), t.arc(l, s, u, Math.PI, 0, !1), t.lineTo(l + u, s - o * 0.02);
    }
    t.stroke(), t.beginPath(), t.moveTo(l, c + o * 0.11), t.lineTo(l, c + o * 0.25), t.stroke(), t.restore();
    return;
  } else
    t.moveTo(e + o * 0.18, h), t.lineTo(e + o * 0.42, i + o * 0.74), t.lineTo(e + o * 0.84, i + o * 0.28);
  t.stroke(), t.restore();
}
const W = 24, _ = 24, F = 4;
function z(t, n, e, i, o = {}) {
  const r = Math.max(0, t);
  if (n === "full") return { laneStart: 0, laneWidth: r, bodyWidth: 0 };
  const a = Math.min(r, Math.max(0, n)), l = o.padding ?? 8, h = o.gap ?? F, c = Math.max(0, r - a);
  if (e === "after-text") {
    const u = Math.min(c, Math.max(0, l + Math.max(0, i) + h));
    return { laneStart: u, laneWidth: a, bodyWidth: u };
  }
  const s = c;
  return { laneStart: s, laneWidth: a, bodyWidth: s };
}
function J(t, n, e, i, o, r = {}) {
  if (!Number.isFinite(t) || n <= 0) return !1;
  const a = z(n, e, i, o, r);
  return t >= a.laneStart && t <= a.laneStart + a.laneWidth;
}
const tt = 28, Q = 90;
function y(t, n, e) {
  if (e === "full") return t >= 0 && t <= n;
  if (!Number.isFinite(t) || n <= 0) return !1;
  const i = n - Math.max(0, e);
  return t >= i && t <= n;
}
function Nt(t) {
  const { align: n, ...e } = t;
  return {
    kind: M.Custom,
    allowOverlay: !0,
    readonly: !1,
    glideRole: "editable",
    copyData: e.label ?? e.value,
    contentAlign: n,
    ...e.selectable !== void 0 ? { selectable: e.selectable } : {},
    data: { kind: "kit-picker", ...e }
  };
}
const Ot = ["trash", "plus", "chevron", "check", "info", "lock", "unlock"];
function Rt(t) {
  return {
    kind: M.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.label,
    ...t.selectable !== void 0 ? { selectable: t.selectable } : {},
    data: { kind: "kit-glyph", lane: tt, ...t }
  };
}
function $t(t) {
  return {
    kind: M.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.buttons.map((n) => n.label).join(" / "),
    ...t.selectable !== void 0 ? { selectable: t.selectable } : {},
    data: { kind: "kit-glyph-group", lane: tt, ...t }
  };
}
function Dt(t) {
  const { align: n, readonly: e = !1, allowOverlay: i, role: o, span: r, cursor: a, themeOverride: l, action: h, lane: c, actionPlacement: s, selectable: u, ...f } = t, m = s ?? (o === "structural" ? "after-text" : "trailing");
  return {
    kind: M.Custom,
    allowOverlay: i ?? !e,
    readonly: e,
    copyData: f.value,
    contentAlign: n,
    cursor: a,
    themeOverride: l,
    ...r ? { span: r } : {},
    ...o ? { glideRole: o } : {},
    ...u !== void 0 ? { selectable: u } : {},
    ...h ? { glideActionLabel: h.label } : {},
    data: {
      kind: "kit-action-field",
      value: f.value,
      ...f.displayValue !== void 0 ? { displayValue: f.displayValue } : {},
      ...f.placeholder !== void 0 ? { placeholder: f.placeholder } : {},
      ...h ? { action: h } : {},
      lane: c ?? _,
      actionPlacement: m
    }
  };
}
function et(t) {
  var n;
  return ((n = t == null ? void 0 : t.data) == null ? void 0 : n.kind) === "kit-action-field";
}
function Et(t, n) {
  const e = t.data.action;
  return e ? {
    ...t,
    data: {
      ...t.data,
      action: {
        ...e,
        onActivate: () => {
          var i;
          n(), (i = e.onActivate) == null || i.call(e);
        }
      }
    }
  } : t;
}
function Wt(t) {
  return et(t) ? t.data.value : void 0;
}
function ct(t) {
  return {
    ...t,
    copyData: "",
    data: {
      ...t.data,
      value: "",
      displayValue: ""
    }
  };
}
function N(t) {
  var e;
  const n = (e = t == null ? void 0 : t.data) == null ? void 0 : e.kind;
  return n === "kit-picker" || n === "kit-glyph" || n === "kit-glyph-group" ? n : void 0;
}
function ht(t) {
  return N(t) === "kit-picker";
}
function ut(t) {
  return N(t) === "kit-glyph";
}
function dt(t) {
  return N(t) === "kit-glyph-group";
}
function _t(t) {
  return N(t) !== void 0;
}
const w = /* @__PURE__ */ new Map();
function A(t, n) {
  return `${n ?? ""}#${t}`;
}
function Bt(t, n) {
  w.set(A(t[1], n), performance.now());
}
function O(t, n, e, i) {
  const o = A(t, n), r = w.get(o);
  if (r === void 0) return 0;
  const a = e - r;
  return a >= Q || a < -1e3 ? (w.delete(o), 0) : (i(), 1 - Math.max(0, a) / Q);
}
function B(t, n) {
  const e = n === "full" ? t.width : Math.min(t.width, Math.max(0, n));
  return { x: t.x + t.width - e, y: t.y, width: e, height: t.height };
}
function ft(t, n) {
  return /^#[0-9a-f]{6}$/i.test(t) ? `${t}${Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0")}` : t;
}
function R(t, n, e) {
  return t === "danger" ? e ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : t === "accent" ? ft(n.accentColor, 0.14) : e ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const $ = 1;
function G(t, n, e, i = 1, o = $) {
  const r = n.width - o * 2, a = n.height - o * 2;
  r <= 0 || a <= 0 || (t.save(), t.globalAlpha = i, t.fillStyle = e, t.fillRect(n.x + o, n.y + o, r, a), t.restore());
}
function D(t, n, e, i, o = $) {
  i <= 0 || G(t, n, e ? "#ffffff" : "#000000", (e ? 0.16 : 0.1) * i, o);
}
function q(t, n, e, i) {
  return t === "danger" ? e ? i ? "#fca5a5" : "#f87171" : i ? "#b91c1c" : "#dc2626" : t === "accent" ? n.accentColor : i ? n.textDark : n.textMedium;
}
function U(t, n, e, i) {
  if (i === void 0 || e <= 0 || n <= 0 || i < t || i > t + n) return -1;
  const o = n / e;
  return o <= 0 ? -1 : Math.min(e - 1, Math.max(0, Math.floor((i - t) / o)));
}
function Z(t, n) {
  return n === "full" ? 0 : t - Math.min(t, Math.max(0, n));
}
function mt(t, n, e) {
  const i = t.width / n;
  return { x: t.x + i * e, y: t.y, width: i, height: t.height };
}
const pt = {
  kind: M.Custom,
  isMatch: ht,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var v;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, a = n.data, l = I(o), h = B(i, W), c = Math.max(0, i.width - h.width), s = r !== void 0 && y(r, i.width, W), u = o.glideHoverMode !== "none", f = s && u, m = O(t.row, a.label, t.frameTime, t.requestAnimationFrame);
    if (c > 0) {
      e.save(), e.beginPath(), e.rect(i.x, i.y, c, i.height), e.clip();
      const k = a.value || a.placeholder || "";
      X(
        {
          ...t,
          rect: { ...i, width: c },
          // A placeholder is the grid's faint text, not the value colour.
          theme: a.value ? o : { ...o, textDark: o.textLight }
        },
        k,
        n.contentAlign
      ), e.restore();
    }
    f && G(e, h, a.hoverBg ?? R("neutral", o, l)), D(e, h, l, m);
    const d = Math.max(10, Math.min(14, i.height - 14)), p = h.x + h.width / 2, g = i.y + i.height / 2;
    e.save(), e.translate(p, g), e.rotate(Math.PI / 2), L(e, "chevron", -d / 2, -d / 2, d, f ? o.textDark : o.textMedium), e.restore(), r !== void 0 && ((v = t.overrideCursor) == null || v.call(t, s ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var r, a;
    y(n, e.width, W) && (w.set(A(o[1], t.data.label), performance.now()), (a = (r = t.data).onOpen) == null || a.call(r), i());
  }
}, gt = {
  kind: M.Custom,
  isMatch: ut,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var g;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, a = n.data, l = I(o), h = a.lane ?? "full", c = B(i, h), s = r !== void 0 && y(r, i.width, h), u = o.glideHoverMode !== "none", f = s && u || t.highlighted && u, m = O(t.row, a.label, t.frameTime, t.requestAnimationFrame), d = h === "full" ? 0 : $;
    f && G(e, c, a.hoverBg ?? R(a.tone, o, l), 1, d), D(e, c, l, m, d);
    const p = Math.max(12, Math.min(16, i.height - 12));
    L(
      e,
      a.icon,
      c.x + (c.width - p) / 2,
      i.y + (i.height - p) / 2,
      p,
      q(a.tone, o, l, f)
    ), r !== void 0 && ((g = t.overrideCursor) == null || g.call(t, s ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var a, l;
    const r = t.data.lane ?? "full";
    y(n, e.width, r) && (w.set(A(o[1], t.data.label), performance.now()), (l = (a = t.data).onActivate) == null || l.call(a), i());
  }
};
let P;
function vt(t, n) {
  return !n || typeof document > "u" || (P === void 0 && (P = document.createElement("canvas").getContext("2d")), !P) ? 0 : (P.font = t.baseFontFull ?? `${t.baseFontStyle} ${t.fontFamily}`, P.measureText(n).width);
}
function x(t) {
  return (t.displayValue !== void 0 ? t.displayValue : t.value) || t.placeholder || "";
}
function kt(t, n, e) {
  if (!n || e <= 0) return "";
  if (t.measureText(n).width <= e) return n;
  const i = "…";
  if (t.measureText(i).width > e) return "";
  let o = 0, r = n.length;
  for (; o < r; ) {
    const a = Math.ceil((o + r) / 2);
    t.measureText(`${n.slice(0, a)}${i}`).width <= e ? o = a : r = a - 1;
  }
  return o > 0 ? `${n.slice(0, o).replace(/\s+$/, "")}${i}` : i;
}
const bt = {
  kind: M.Custom,
  isMatch: et,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var K;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, a = n.data, l = I(o), h = a.action, c = a.lane ?? _, s = a.actionPlacement ?? "trailing", u = o.cellHorizontalPadding ?? 8, f = a.displayValue !== void 0 ? a.displayValue : a.value, m = x(a), d = o.glideHoverMode !== "none";
    let p = 0;
    m && (e.save(), e.font = o.baseFontFull, p = e.measureText(m).width, e.restore());
    const g = h ? z(i.width, c, s, s === "after-text" ? p : 0, { padding: u, gap: F }) : { laneStart: i.width, laneWidth: 0, bodyWidth: i.width }, v = g.bodyWidth, k = { x: i.x + g.laneStart, y: i.y, width: g.laneWidth, height: i.height }, S = !!h && r !== void 0 && J(r, i.width, c, s, s === "after-text" ? p : 0, { padding: u, gap: F }), C = h ? O(t.row, h.label, t.frameTime, t.requestAnimationFrame) : 0;
    if (v > 0) {
      const it = Math.max(0, v - u - F);
      e.save(), e.font = o.baseFontFull;
      const rt = kt(e, m, it);
      e.restore(), e.save(), e.beginPath(), e.rect(i.x, i.y, v, i.height), e.clip(), X(
        {
          ...t,
          rect: { ...i, width: v },
          theme: f ? o : { ...o, textDark: o.textLight }
        },
        rt,
        n.contentAlign
      ), e.restore();
    }
    if (!h) return;
    const V = S && d || t.highlighted && d;
    V && G(e, k, h.hoverBg ?? R(h.tone, o, l)), D(e, k, l, C);
    const E = Math.max(10, Math.min(14, i.height - 14)), nt = k.x + k.width / 2, ot = i.y + i.height / 2;
    e.save(), e.translate(nt, ot), h.icon === "chevron" && e.rotate(Math.PI / 2), L(
      e,
      h.icon,
      -E / 2,
      -E / 2,
      E,
      q(h.tone, o, l, V)
    ), e.restore(), r !== void 0 && ((K = t.overrideCursor) == null || K.call(t, S ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o, theme: r }) => {
    var u;
    const a = t.data, l = a.action;
    if (!l) return;
    const h = a.lane ?? _, c = a.actionPlacement ?? "trailing";
    (c === "after-text" ? J(n, e.width, h, c, vt(r, x(a)), {
      padding: r.cellHorizontalPadding ?? 8,
      gap: F
    }) : y(n, e.width, h)) && (w.set(A(o[1], l.label), performance.now()), (u = l.onActivate) == null || u.call(l), i());
  },
  onDelete: (t) => ct(t)
}, Mt = {
  kind: M.Custom,
  isMatch: dt,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var d;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, a = n.data, l = I(o), h = a.lane ?? "full", c = B(i, h), s = Math.max(1, a.buttons.length), u = o.glideHoverMode !== "none", f = h === "full" ? 0 : $, m = U(Z(i.width, h), c.width, s, r);
    a.buttons.forEach((p, g) => {
      const v = mt(c, s, g), k = O(t.row, p.label, t.frameTime, t.requestAnimationFrame), S = u && (g === m || t.highlighted && g === 0);
      S && G(e, v, p.hoverBg ?? R(p.tone, o, l), 1, f), D(e, v, l, k, f);
      const C = Math.max(10, Math.min(16, Math.min(v.width - 8, i.height - 12)));
      C <= 0 || L(
        e,
        p.icon,
        v.x + (v.width - C) / 2,
        i.y + (i.height - C) / 2,
        C,
        q(p.tone, o, l, S)
      );
    }), r !== void 0 && ((d = t.overrideCursor) == null || d.call(t, m >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var u;
    const r = t.data, a = r.lane ?? "full";
    if (!y(n, e.width, a)) return;
    const l = Z(e.width, a), h = e.width - l, c = U(l, h, Math.max(1, r.buttons.length), n);
    if (c < 0) return;
    const s = r.buttons[c];
    w.set(A(o[1], s.label), performance.now()), (u = s.onActivate) == null || u.call(s), i();
  }
}, qt = [
  pt,
  gt,
  Mt,
  bt
];
export {
  _ as A,
  It as B,
  W as C,
  At as D,
  St as E,
  Pt as F,
  at as G,
  Ft as H,
  Gt as I,
  Ot as K,
  Q as P,
  F as a,
  tt as b,
  Wt as c,
  z as d,
  ct as e,
  qt as f,
  Ct as g,
  _t as h,
  J as i,
  y as j,
  et as k,
  ut as l,
  dt as m,
  ht as n,
  Dt as o,
  Rt as p,
  $t as q,
  Nt as r,
  Bt as s,
  Ht as t,
  yt as u,
  Et as v,
  Tt as w,
  I as x,
  Lt as y,
  L as z
};
