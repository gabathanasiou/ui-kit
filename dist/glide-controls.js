import { GridCellKind as k, drawTextCell as K, CompactSelection as Y } from "@glideapps/glide-data-grid";
function L(e) {
  const n = e.bgCell.replace("#", "");
  if (n.length !== 6) return e.textDark === "#ffffff";
  const t = parseInt(n, 16);
  return (0.2126 * (t >> 16 & 255) + 0.7152 * (t >> 8 & 255) + 0.0722 * (t & 255)) / 255 < 0.5;
}
function O(e, n, t, i, o, r) {
  e.save(), e.strokeStyle = r, e.lineWidth = Math.max(1.25, o / 10), e.lineCap = "round", e.lineJoin = "round";
  const a = o / 2, l = t + a, u = i + a;
  if (e.beginPath(), n === "plus")
    e.moveTo(t + o * 0.15, u), e.lineTo(t + o * 0.85, u), e.moveTo(l, i + o * 0.15), e.lineTo(l, i + o * 0.85);
  else if (n === "trash") {
    const c = i + o * 0.28;
    e.moveTo(t + o * 0.16, c), e.lineTo(t + o * 0.84, c), e.moveTo(t + o * 0.3, c), e.lineTo(t + o * 0.34, i + o * 0.14), e.lineTo(t + o * 0.66, i + o * 0.14), e.lineTo(t + o * 0.7, c), e.moveTo(t + o * 0.26, c), e.lineTo(t + o * 0.32, i + o * 0.86), e.lineTo(t + o * 0.68, i + o * 0.86), e.lineTo(t + o * 0.74, c);
  } else if (n === "chevron")
    e.moveTo(t + o * 0.35, i + o * 0.24), e.lineTo(t + o * 0.62, u), e.lineTo(t + o * 0.35, i + o * 0.76);
  else if (n === "search") {
    const c = o * 0.28;
    e.arc(l - o * 0.06, u - o * 0.06, c, 0, Math.PI * 2), e.moveTo(l + c * 0.45, u + c * 0.45), e.lineTo(t + o * 0.86, i + o * 0.86);
  } else if (n === "info") {
    const c = o * 0.42;
    e.arc(l, u, c, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.moveTo(l, u - c * 0.12), e.lineTo(l, u + c * 0.55), e.stroke(), e.beginPath(), e.moveTo(l, u - c * 0.52), e.lineTo(l, u - c * 0.46), e.stroke(), e.restore();
    return;
  } else if (n === "lock" || n === "unlock") {
    const c = i + o * 0.48;
    if (e.strokeRect(t + o * 0.22, c, o * 0.56, o * 0.36), e.beginPath(), n === "lock") {
      const d = i + o * 0.34, s = o * 0.16;
      e.moveTo(l - s, c), e.lineTo(l - s, d), e.arc(l, d, s, Math.PI, 0, !1), e.lineTo(l + s, c);
    } else {
      const d = i + o * 0.27, s = o * 0.15;
      e.moveTo(l - s, c), e.lineTo(l - s, d), e.arc(l, d, s, Math.PI, 0, !1), e.lineTo(l + s, d - o * 0.02);
    }
    e.stroke(), e.beginPath(), e.moveTo(l, c + o * 0.11), e.lineTo(l, c + o * 0.25), e.stroke(), e.restore();
    return;
  } else
    e.moveTo(t + o * 0.18, u), e.lineTo(t + o * 0.42, i + o * 0.74), e.lineTo(t + o * 0.84, i + o * 0.28);
  e.stroke(), e.restore();
}
const $ = 24, N = 24, F = 4;
function X(e, n, t, i, o = {}) {
  const r = Math.max(0, e);
  if (n === "full") return { laneStart: 0, laneWidth: r, bodyWidth: 0 };
  const a = Math.min(r, Math.max(0, n)), l = o.padding ?? 8, u = o.gap ?? F, c = Math.max(0, r - a);
  if (t === "after-text") {
    const s = Math.min(c, Math.max(0, l + Math.max(0, i) + u));
    return { laneStart: s, laneWidth: a, bodyWidth: s };
  }
  const d = c;
  return { laneStart: d, laneWidth: a, bodyWidth: d };
}
function j(e, n, t, i, o, r = {}) {
  if (!Number.isFinite(e) || n <= 0) return !1;
  const a = X(n, t, i, o, r);
  return e >= a.laneStart && e <= a.laneStart + a.laneWidth;
}
const z = 28, J = 90;
function T(e, n, t) {
  if (t === "full") return e >= 0 && e <= n;
  if (!Number.isFinite(e) || n <= 0) return !1;
  const i = n - Math.max(0, t);
  return e >= i && e <= n;
}
function Te(e) {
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
const Se = ["trash", "plus", "chevron", "check", "info", "lock", "unlock"];
function Ae(e) {
  return {
    kind: k.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: e.label,
    ...e.selectable !== void 0 ? { selectable: e.selectable } : {},
    data: { kind: "kit-glyph", lane: z, ...e }
  };
}
function Fe(e) {
  return {
    kind: k.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: e.buttons.map((n) => n.label).join(" / "),
    ...e.selectable !== void 0 ? { selectable: e.selectable } : {},
    data: { kind: "kit-glyph-group", lane: z, ...e }
  };
}
function Pe(e) {
  const { align: n, readonly: t = !1, allowOverlay: i, role: o, span: r, cursor: a, themeOverride: l, action: u, lane: c, actionPlacement: d, selectable: s, ...f } = e, m = d ?? (o === "structural" ? "after-text" : "trailing");
  return {
    kind: k.Custom,
    allowOverlay: i ?? !t,
    readonly: t,
    copyData: f.value,
    contentAlign: n,
    cursor: a,
    themeOverride: l,
    ...r ? { span: r } : {},
    ...o ? { glideRole: o } : {},
    ...s !== void 0 ? { selectable: s } : {},
    ...u ? { glideActionLabel: u.label } : {},
    data: {
      kind: "kit-action-field",
      value: f.value,
      ...f.displayValue !== void 0 ? { displayValue: f.displayValue } : {},
      ...f.placeholder !== void 0 ? { placeholder: f.placeholder } : {},
      ...u ? { action: u } : {},
      lane: c ?? N,
      actionPlacement: m
    }
  };
}
function ee(e) {
  var n;
  return ((n = e == null ? void 0 : e.data) == null ? void 0 : n.kind) === "kit-action-field";
}
function Ge(e, n) {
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
function He(e) {
  return ee(e) ? e.data.value : void 0;
}
function ae(e) {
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
function R(e) {
  var t;
  const n = (t = e == null ? void 0 : e.data) == null ? void 0 : t.kind;
  return n === "kit-picker" || n === "kit-glyph" || n === "kit-glyph-group" ? n : void 0;
}
function le(e) {
  return R(e) === "kit-picker";
}
function ce(e) {
  return R(e) === "kit-glyph";
}
function de(e) {
  return R(e) === "kit-glyph-group";
}
function Le(e) {
  return R(e) !== void 0;
}
const C = /* @__PURE__ */ new Map();
function S(e, n) {
  return `${n ?? ""}#${e}`;
}
function Oe(e, n) {
  C.set(S(e[1], n), performance.now());
}
function E(e, n, t, i) {
  const o = S(e, n), r = C.get(o);
  if (r === void 0) return 0;
  const a = t - r;
  return a >= J || a < -1e3 ? (C.delete(o), 0) : (i(), 1 - Math.max(0, a) / J);
}
function W(e, n) {
  const t = n === "full" ? e.width : Math.min(e.width, Math.max(0, n));
  return { x: e.x + e.width - t, y: e.y, width: t, height: e.height };
}
function ue(e, n) {
  return /^#[0-9a-f]{6}$/i.test(e) ? `${e}${Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0")}` : e;
}
function D(e, n, t) {
  return e === "danger" ? t ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : e === "accent" ? ue(n.accentColor, 0.14) : t ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const G = 1;
function P(e, n, t, i = 1) {
  const o = n.width - G * 2, r = n.height - G * 2;
  o <= 0 || r <= 0 || (e.save(), e.globalAlpha = i, e.fillStyle = t, e.fillRect(n.x + G, n.y + G, o, r), e.restore());
}
function I(e, n, t, i) {
  i <= 0 || P(e, n, t ? "#ffffff" : "#000000", (t ? 0.16 : 0.1) * i);
}
function V(e, n, t, i) {
  return e === "danger" ? t ? i ? "#fca5a5" : "#f87171" : i ? "#b91c1c" : "#dc2626" : e === "accent" ? n.accentColor : i ? n.textDark : n.textMedium;
}
function U(e, n, t, i) {
  if (i === void 0 || t <= 0 || n <= 0 || i < e || i > e + n) return -1;
  const o = n / t;
  return o <= 0 ? -1 : Math.min(t - 1, Math.max(0, Math.floor((i - e) / o)));
}
function Q(e, n) {
  return n === "full" ? 0 : e - Math.min(e, Math.max(0, n));
}
function se(e, n, t) {
  const i = e.width / n;
  return { x: e.x + i * t, y: e.y, width: i, height: e.height };
}
const he = {
  kind: k.Custom,
  isMatch: le,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var p;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = L(o), u = W(i, $), c = Math.max(0, i.width - u.width), d = r !== void 0 && T(r, i.width, $), s = o.glideHoverMode !== "none", f = d && s, m = E(e.row, a.label, e.frameTime, e.requestAnimationFrame);
    if (c > 0) {
      t.save(), t.beginPath(), t.rect(i.x, i.y, c, i.height), t.clip();
      const b = a.value || a.placeholder || "";
      K(
        {
          ...e,
          rect: { ...i, width: c },
          // A placeholder is the grid's faint text, not the value colour.
          theme: a.value ? o : { ...o, textDark: o.textLight }
        },
        b,
        n.contentAlign
      ), t.restore();
    }
    f && P(t, u, a.hoverBg ?? D("neutral", o, l)), I(t, u, l, m);
    const h = Math.max(10, Math.min(14, i.height - 14)), v = u.x + u.width / 2, g = i.y + i.height / 2;
    t.save(), t.translate(v, g), t.rotate(Math.PI / 2), O(t, "chevron", -h / 2, -h / 2, h, f ? o.textDark : o.textMedium), t.restore(), r !== void 0 && ((p = e.overrideCursor) == null || p.call(e, d ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o }) => {
    var r, a;
    T(n, t.width, $) && (C.set(S(o[1], e.data.label), performance.now()), (a = (r = e.data).onOpen) == null || a.call(r), i());
  }
}, fe = {
  kind: k.Custom,
  isMatch: ce,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var v;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = L(o), u = a.lane ?? "full", c = W(i, u), d = r !== void 0 && T(r, i.width, u), s = o.glideHoverMode !== "none", f = d && s || e.highlighted && s, m = E(e.row, a.label, e.frameTime, e.requestAnimationFrame);
    f && P(t, c, a.hoverBg ?? D(a.tone, o, l)), I(t, c, l, m);
    const h = Math.max(12, Math.min(16, i.height - 12));
    O(
      t,
      a.icon,
      c.x + (c.width - h) / 2,
      i.y + (i.height - h) / 2,
      h,
      V(a.tone, o, l, f)
    ), r !== void 0 && ((v = e.overrideCursor) == null || v.call(e, d ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o }) => {
    var a, l;
    const r = e.data.lane ?? "full";
    T(n, t.width, r) && (C.set(S(o[1], e.data.label), performance.now()), (l = (a = e.data).onActivate) == null || l.call(a), i());
  }
};
let A;
function me(e, n) {
  return !n || typeof document > "u" || (A === void 0 && (A = document.createElement("canvas").getContext("2d")), !A) ? 0 : (A.font = e.baseFontFull ?? `${e.baseFontStyle} ${e.fontFamily}`, A.measureText(n).width);
}
function Z(e) {
  return (e.displayValue !== void 0 ? e.displayValue : e.value) || e.placeholder || "";
}
function ve(e, n, t) {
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
const ge = {
  kind: k.Custom,
  isMatch: ee,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var q;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = L(o), u = a.action, c = a.lane ?? N, d = a.actionPlacement ?? "trailing", s = o.cellHorizontalPadding ?? 8, f = a.displayValue !== void 0 ? a.displayValue : a.value, m = Z(a), h = o.glideHoverMode !== "none";
    let v = 0;
    m && (t.save(), t.font = o.baseFontFull, v = t.measureText(m).width, t.restore());
    const g = u ? X(i.width, c, d, d === "after-text" ? v : 0, { padding: s, gap: F }) : { laneStart: i.width, laneWidth: 0, bodyWidth: i.width }, p = g.bodyWidth, b = { x: i.x + g.laneStart, y: i.y, width: g.laneWidth, height: i.height }, w = !!u && r !== void 0 && j(r, i.width, c, d, d === "after-text" ? v : 0, { padding: s, gap: F }), te = u ? E(e.row, u.label, e.frameTime, e.requestAnimationFrame) : 0;
    if (p > 0) {
      const ie = Math.max(0, p - s - F);
      t.save(), t.font = o.baseFontFull;
      const re = ve(t, m, ie);
      t.restore(), t.save(), t.beginPath(), t.rect(i.x, i.y, p, i.height), t.clip(), K(
        {
          ...e,
          rect: { ...i, width: p },
          theme: f ? o : { ...o, textDark: o.textLight }
        },
        re,
        n.contentAlign
      ), t.restore();
    }
    if (!u) return;
    const x = w && h || e.highlighted && h;
    x && P(t, b, u.hoverBg ?? D(u.tone, o, l)), I(t, b, l, te);
    const _ = Math.max(10, Math.min(14, i.height - 14)), ne = b.x + b.width / 2, oe = i.y + i.height / 2;
    t.save(), t.translate(ne, oe), u.icon === "chevron" && t.rotate(Math.PI / 2), O(
      t,
      u.icon,
      -_ / 2,
      -_ / 2,
      _,
      V(u.tone, o, l, x)
    ), t.restore(), r !== void 0 && ((q = e.overrideCursor) == null || q.call(e, w ? "pointer" : "default"));
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o, theme: r }) => {
    var s;
    const a = e.data, l = a.action;
    if (!l) return;
    const u = a.lane ?? N, c = a.actionPlacement ?? "trailing";
    (c === "after-text" ? j(n, t.width, u, c, me(r, Z(a)), {
      padding: r.cellHorizontalPadding ?? 8,
      gap: F
    }) : T(n, t.width, u)) && (C.set(S(o[1], l.label), performance.now()), (s = l.onActivate) == null || s.call(l), i());
  },
  onDelete: (e) => ae(e)
}, pe = {
  kind: k.Custom,
  isMatch: de,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (e, n) => {
    var m;
    const { ctx: t, rect: i, theme: o, hoverX: r } = e, a = n.data, l = L(o), u = a.lane ?? "full", c = W(i, u), d = Math.max(1, a.buttons.length), s = o.glideHoverMode !== "none", f = U(Q(i.width, u), c.width, d, r);
    a.buttons.forEach((h, v) => {
      const g = se(c, d, v), p = E(e.row, h.label, e.frameTime, e.requestAnimationFrame), b = s && (v === f || e.highlighted && v === 0);
      b && P(t, g, h.hoverBg ?? D(h.tone, o, l)), I(t, g, l, p);
      const w = Math.max(10, Math.min(16, Math.min(g.width - 8, i.height - 12)));
      w <= 0 || O(
        t,
        h.icon,
        g.x + (g.width - w) / 2,
        i.y + (i.height - w) / 2,
        w,
        V(h.tone, o, l, b)
      );
    }), r !== void 0 && ((m = e.overrideCursor) == null || m.call(e, f >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: e }) => {
    e();
  },
  onClick: ({ cell: e, posX: n, bounds: t, preventDefault: i, location: o }) => {
    var s;
    const r = e.data, a = r.lane ?? "full";
    if (!T(n, t.width, a)) return;
    const l = Q(t.width, a), u = t.width - l, c = U(l, u, Math.max(1, r.buttons.length), n);
    if (c < 0) return;
    const d = r.buttons[c];
    C.set(S(o[1], d.label), performance.now()), (s = d.onActivate) == null || s.call(d), i();
  }
}, Re = [
  he,
  fe,
  pe,
  ge
], Ee = [
  "editable",
  "calculated",
  "read-only",
  "structural",
  "action"
], De = ["none", "cell", "row"], be = "cell";
function B(e) {
  return e === "none" || e === "cell" || e === "row" ? e : be;
}
function Ie(e) {
  return B(e) !== "none";
}
function _e(e, n, t, i) {
  if (!n) return !1;
  const o = B(e);
  return o === "none" ? !1 : o === "cell" ? n[0] === t && n[1] === i : n[1] === i;
}
function $e(e) {
  return (e == null ? void 0 : e.selectable) !== !1;
}
function Ne(e, n) {
  return { ...e, selectable: n };
}
function Me(e, n) {
  const t = e == null ? void 0 : e.glideRole;
  return t === "structural" || t === "action" || t === "calculated" || t === "read-only" ? t : !n.gridReadOnly && n.columnEditable && (e == null ? void 0 : e.readonly) !== !0 ? "editable" : "read-only";
}
function We(e, n) {
  return Me(e, n) === "editable";
}
function Ve(e) {
  return e === "editable";
}
function Be(e) {
  return e !== "action";
}
function xe(e) {
  return e === "editable";
}
function qe(e) {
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
function Ye(e, n) {
  return { ...e, glideRole: n };
}
function je(e) {
  const n = e == null ? void 0 : e.glideRole;
  return n === "editable" || n === "calculated" || n === "read-only" || n === "structural" || n === "action" ? n : void 0;
}
function Je(e, n) {
  return { ...e, glideHoverMode: B(n) };
}
const ke = 0.18;
function M(e) {
  return parseInt(e, 16);
}
function y(e) {
  return Math.max(0, Math.min(255, Math.round(e)));
}
function H(e) {
  return Math.max(0, Math.min(1, e));
}
function we(e, n, t) {
  const i = (1 - Math.abs(2 * t - 1)) * n, o = (e % 360 + 360) % 360 / 60, r = i * (1 - Math.abs(o % 2 - 1));
  let a = 0, l = 0, u = 0;
  o < 1 ? (a = i, l = r) : o < 2 ? (a = r, l = i) : o < 3 ? (l = i, u = r) : o < 4 ? (l = r, u = i) : o < 5 ? (a = r, u = i) : (a = i, u = r);
  const c = t - i / 2;
  return [y((a + c) * 255), y((l + c) * 255), y((u + c) * 255)];
}
function Ce(e) {
  const n = e.trim().toLowerCase(), t = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(n);
  if (t) {
    const d = t[1];
    return d.length === 3 || d.length === 4 ? {
      r: M(d[0] + d[0]),
      g: M(d[1] + d[1]),
      b: M(d[2] + d[2]),
      a: d.length === 4 ? H(M(d[3] + d[3]) / 255) : 1
    } : {
      r: M(d.slice(0, 2)),
      g: M(d.slice(2, 4)),
      b: M(d.slice(4, 6)),
      a: d.length === 8 ? H(M(d.slice(6, 8)) / 255) : 1
    };
  }
  const i = /^rgba?\(([^)]+)\)$/.exec(n);
  if (i) {
    const d = i[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (d.length < 3 || !d.slice(0, 3).every(Number.isFinite)) return null;
    const s = d.length >= 4 && Number.isFinite(d[3]) ? H(d[3]) : 1;
    return {
      r: y(d[0]),
      g: y(d[1]),
      b: y(d[2]),
      a: s
    };
  }
  const o = /^hsla?\(([^)]+)\)$/.exec(n);
  if (!o) return null;
  const r = o[1].split(/[\s,/]+/).filter(Boolean).map((d) => parseFloat(d));
  if (r.length < 3 || !r.slice(0, 3).every(Number.isFinite)) return null;
  const a = r.length >= 4 && Number.isFinite(r[3]) ? H(r[3]) : 1, [l, u, c] = we(r[0], Math.max(0, Math.min(1, r[1] / 100)), Math.max(0, Math.min(1, r[2] / 100)));
  return { r: l, g: u, b: c, a };
}
function Ue(e, n = 1) {
  const t = Ce(e);
  if (!t) return e;
  const i = Math.max(1, Math.floor(n) || 1), o = t.a >= 1 ? ke : t.a, r = 1 - Math.pow(1 - o, i);
  return `rgba(${t.r}, ${t.g}, ${t.b}, ${Number(r.toFixed(4))})`;
}
function Qe(e, n) {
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
function Ze(e, n) {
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
function Ke(e, n, t) {
  if (!e) return null;
  const i = e.current;
  if (!i) return null;
  const [o, r] = i.cell;
  if (t.length === 0)
    return { columns: e.columns, rows: Y.empty(), current: void 0 };
  const a = r >= 0 && r < n.length ? n[r] : void 0;
  let l = a !== void 0 ? t.indexOf(a) : -1;
  if (l < 0) {
    const m = new Set(t);
    for (let h = Math.min(r - 1, n.length - 1); h >= 0; h--)
      if (m.has(n[h])) {
        l = t.indexOf(n[h]);
        break;
      }
    if (l < 0) {
      for (let h = Math.max(0, r + 1); h < n.length; h++)
        if (m.has(n[h])) {
          l = t.indexOf(n[h]);
          break;
        }
    }
    l < 0 && (l = Math.min(Math.max(0, r), t.length - 1));
  }
  const u = Math.max(0, o), c = i.range;
  if (l === r && c.width === 1 && c.height === 1 && c.x === u && c.y === r && i.rangeStack.length === 0) return null;
  const s = e.rows.length > 0 ? Y.empty() : e.rows;
  return {
    columns: e.columns,
    rows: s,
    current: {
      cell: [u, l],
      range: { x: u, y: l, width: 1, height: 1 },
      rangeStack: []
    }
  };
}
export {
  N as ACTION_LANE,
  F as ACTION_LANE_GAP,
  $ as CONTROL_LANE,
  be as DEFAULT_GLIDE_HOVER_MODE,
  Ee as GLIDE_CELL_ROLES,
  De as GLIDE_HOVER_MODES,
  ke as GLIDE_SELECTION_WASH_ALPHA,
  z as GLYPH_LANE,
  Se as KIT_GLYPH_ICONS,
  J as PRESS_MS,
  He as actionFieldCellText,
  X as actionFieldLaneGeometry,
  ae as clearActionFieldCell,
  Re as controlCellRenderers,
  je as glideCellRoleOf,
  Ie as glideHoverIsActive,
  Ve as glideRoleAcceptsWrites,
  xe as glideRoleAllowsFill,
  qe as glideRoleDescription,
  Be as glideRoleShowsDataFocus,
  Ue as glideSelectionWash,
  j as isActionFieldLaneHit,
  Le as isControlCell,
  T as isControlHit,
  We as isGlideCellEditable,
  _e as isGlideCellHovered,
  $e as isGlideCellSelectable,
  ee as isKitActionFieldCell,
  ce as isKitGlyphCell,
  de as isKitGlyphGroupCell,
  le as isKitPickerCell,
  Pe as kitActionFieldCell,
  Ae as kitGlyphCell,
  Fe as kitGlyphGroupCell,
  Te as kitPickerCell,
  B as normalizeGlideHoverMode,
  Oe as pressControlCell,
  Ke as remapGlideSelectionAfterRows,
  Me as resolveGlideCellRole,
  Ye as withGlideCellRole,
  Ne as withGlideCellSelectable,
  Qe as withGlideCellTint,
  Je as withGlideHoverMode,
  Ze as withGlideRoleSurface,
  Ge as wrapActionFieldActivation
};
