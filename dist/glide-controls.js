import { GridCellKind as k, drawTextCell as K, CompactSelection as Y } from "@glideapps/glide-data-grid";
function L(t) {
  const n = t.bgCell.replace("#", "");
  if (n.length !== 6) return t.textDark === "#ffffff";
  const e = parseInt(n, 16);
  return (0.2126 * (e >> 16 & 255) + 0.7152 * (e >> 8 & 255) + 0.0722 * (e & 255)) / 255 < 0.5;
}
function O(t, n, e, i, o, r) {
  t.save(), t.strokeStyle = r, t.lineWidth = Math.max(1.25, o / 10), t.lineCap = "round", t.lineJoin = "round";
  const a = o / 2, l = e + a, u = i + a;
  if (t.beginPath(), n === "plus")
    t.moveTo(e + o * 0.15, u), t.lineTo(e + o * 0.85, u), t.moveTo(l, i + o * 0.15), t.lineTo(l, i + o * 0.85);
  else if (n === "trash") {
    const c = i + o * 0.28;
    t.moveTo(e + o * 0.16, c), t.lineTo(e + o * 0.84, c), t.moveTo(e + o * 0.3, c), t.lineTo(e + o * 0.34, i + o * 0.14), t.lineTo(e + o * 0.66, i + o * 0.14), t.lineTo(e + o * 0.7, c), t.moveTo(e + o * 0.26, c), t.lineTo(e + o * 0.32, i + o * 0.86), t.lineTo(e + o * 0.68, i + o * 0.86), t.lineTo(e + o * 0.74, c);
  } else if (n === "chevron")
    t.moveTo(e + o * 0.35, i + o * 0.24), t.lineTo(e + o * 0.62, u), t.lineTo(e + o * 0.35, i + o * 0.76);
  else if (n === "search") {
    const c = o * 0.28;
    t.arc(l - o * 0.06, u - o * 0.06, c, 0, Math.PI * 2), t.moveTo(l + c * 0.45, u + c * 0.45), t.lineTo(e + o * 0.86, i + o * 0.86);
  } else if (n === "info") {
    const c = o * 0.42;
    t.arc(l, u, c, 0, Math.PI * 2), t.stroke(), t.beginPath(), t.moveTo(l, u - c * 0.12), t.lineTo(l, u + c * 0.55), t.stroke(), t.beginPath(), t.moveTo(l, u - c * 0.52), t.lineTo(l, u - c * 0.46), t.stroke(), t.restore();
    return;
  } else if (n === "lock" || n === "unlock") {
    const c = i + o * 0.48;
    if (t.strokeRect(e + o * 0.22, c, o * 0.56, o * 0.36), t.beginPath(), n === "lock") {
      const d = i + o * 0.34, s = o * 0.16;
      t.moveTo(l - s, c), t.lineTo(l - s, d), t.arc(l, d, s, Math.PI, 0, !1), t.lineTo(l + s, c);
    } else {
      const d = i + o * 0.27, s = o * 0.15;
      t.moveTo(l - s, c), t.lineTo(l - s, d), t.arc(l, d, s, Math.PI, 0, !1), t.lineTo(l + s, d - o * 0.02);
    }
    t.stroke(), t.beginPath(), t.moveTo(l, c + o * 0.11), t.lineTo(l, c + o * 0.25), t.stroke(), t.restore();
    return;
  } else
    t.moveTo(e + o * 0.18, u), t.lineTo(e + o * 0.42, i + o * 0.74), t.lineTo(e + o * 0.84, i + o * 0.28);
  t.stroke(), t.restore();
}
const $ = 24, N = 24, F = 4;
function X(t, n, e, i, o = {}) {
  const r = Math.max(0, t);
  if (n === "full") return { laneStart: 0, laneWidth: r, bodyWidth: 0 };
  const a = Math.min(r, Math.max(0, n)), l = o.padding ?? 8, u = o.gap ?? F, c = Math.max(0, r - a);
  if (e === "after-text") {
    const s = Math.min(c, Math.max(0, l + Math.max(0, i) + u));
    return { laneStart: s, laneWidth: a, bodyWidth: s };
  }
  const d = c;
  return { laneStart: d, laneWidth: a, bodyWidth: d };
}
function j(t, n, e, i, o, r = {}) {
  if (!Number.isFinite(t) || n <= 0) return !1;
  const a = X(n, e, i, o, r);
  return t >= a.laneStart && t <= a.laneStart + a.laneWidth;
}
const z = 28, J = 90;
function T(t, n, e) {
  if (e === "full") return t >= 0 && t <= n;
  if (!Number.isFinite(t) || n <= 0) return !1;
  const i = n - Math.max(0, e);
  return t >= i && t <= n;
}
function Tt(t) {
  const { align: n, ...e } = t;
  return {
    kind: k.Custom,
    allowOverlay: !0,
    readonly: !1,
    glideRole: "editable",
    copyData: e.label ?? e.value,
    contentAlign: n,
    data: { kind: "kit-picker", ...e }
  };
}
const At = ["trash", "plus", "chevron", "check", "info", "lock", "unlock"];
function St(t) {
  return {
    kind: k.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.label,
    data: { kind: "kit-glyph", lane: z, ...t }
  };
}
function Ft(t) {
  return {
    kind: k.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.buttons.map((n) => n.label).join(" / "),
    data: { kind: "kit-glyph-group", lane: z, ...t }
  };
}
function Pt(t) {
  const { align: n, readonly: e = !1, allowOverlay: i, role: o, span: r, cursor: a, themeOverride: l, action: u, lane: c, actionPlacement: d, ...s } = t, f = d ?? (o === "structural" ? "after-text" : "trailing");
  return {
    kind: k.Custom,
    allowOverlay: i ?? !e,
    readonly: e,
    copyData: s.value,
    contentAlign: n,
    cursor: a,
    themeOverride: l,
    ...r ? { span: r } : {},
    ...o ? { glideRole: o } : {},
    ...u ? { glideActionLabel: u.label } : {},
    data: {
      kind: "kit-action-field",
      value: s.value,
      ...s.displayValue !== void 0 ? { displayValue: s.displayValue } : {},
      ...s.placeholder !== void 0 ? { placeholder: s.placeholder } : {},
      ...u ? { action: u } : {},
      lane: c ?? N,
      actionPlacement: f
    }
  };
}
function tt(t) {
  var n;
  return ((n = t == null ? void 0 : t.data) == null ? void 0 : n.kind) === "kit-action-field";
}
function Ht(t, n) {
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
function Gt(t) {
  return tt(t) ? t.data.value : void 0;
}
function at(t) {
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
function R(t) {
  var e;
  const n = (e = t == null ? void 0 : t.data) == null ? void 0 : e.kind;
  return n === "kit-picker" || n === "kit-glyph" || n === "kit-glyph-group" ? n : void 0;
}
function lt(t) {
  return R(t) === "kit-picker";
}
function ct(t) {
  return R(t) === "kit-glyph";
}
function dt(t) {
  return R(t) === "kit-glyph-group";
}
function Lt(t) {
  return R(t) !== void 0;
}
const C = /* @__PURE__ */ new Map();
function A(t, n) {
  return `${n ?? ""}#${t}`;
}
function Ot(t, n) {
  C.set(A(t[1], n), performance.now());
}
function E(t, n, e, i) {
  const o = A(t, n), r = C.get(o);
  if (r === void 0) return 0;
  const a = e - r;
  return a >= J || a < -1e3 ? (C.delete(o), 0) : (i(), 1 - Math.max(0, a) / J);
}
function W(t, n) {
  const e = n === "full" ? t.width : Math.min(t.width, Math.max(0, n));
  return { x: t.x + t.width - e, y: t.y, width: e, height: t.height };
}
function ut(t, n) {
  return /^#[0-9a-f]{6}$/i.test(t) ? `${t}${Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0")}` : t;
}
function D(t, n, e) {
  return t === "danger" ? e ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : t === "accent" ? ut(n.accentColor, 0.14) : e ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const H = 1;
function P(t, n, e, i = 1) {
  const o = n.width - H * 2, r = n.height - H * 2;
  o <= 0 || r <= 0 || (t.save(), t.globalAlpha = i, t.fillStyle = e, t.fillRect(n.x + H, n.y + H, o, r), t.restore());
}
function I(t, n, e, i) {
  i <= 0 || P(t, n, e ? "#ffffff" : "#000000", (e ? 0.16 : 0.1) * i);
}
function V(t, n, e, i) {
  return t === "danger" ? e ? i ? "#fca5a5" : "#f87171" : i ? "#b91c1c" : "#dc2626" : t === "accent" ? n.accentColor : i ? n.textDark : n.textMedium;
}
function U(t, n, e, i) {
  if (i === void 0 || e <= 0 || n <= 0 || i < t || i > t + n) return -1;
  const o = n / e;
  return o <= 0 ? -1 : Math.min(e - 1, Math.max(0, Math.floor((i - t) / o)));
}
function Q(t, n) {
  return n === "full" ? 0 : t - Math.min(t, Math.max(0, n));
}
function st(t, n, e) {
  const i = t.width / n;
  return { x: t.x + i * e, y: t.y, width: i, height: t.height };
}
const ht = {
  kind: k.Custom,
  isMatch: lt,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var p;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, a = n.data, l = L(o), u = W(i, $), c = Math.max(0, i.width - u.width), d = r !== void 0 && T(r, i.width, $), s = o.glideHoverMode !== "none", f = d && s, m = E(t.row, a.label, t.frameTime, t.requestAnimationFrame);
    if (c > 0) {
      e.save(), e.beginPath(), e.rect(i.x, i.y, c, i.height), e.clip();
      const M = a.value || a.placeholder || "";
      K(
        {
          ...t,
          rect: { ...i, width: c },
          // A placeholder is the grid's faint text, not the value colour.
          theme: a.value ? o : { ...o, textDark: o.textLight }
        },
        M,
        n.contentAlign
      ), e.restore();
    }
    f && P(e, u, a.hoverBg ?? D("neutral", o, l)), I(e, u, l, m);
    const h = Math.max(10, Math.min(14, i.height - 14)), g = u.x + u.width / 2, v = i.y + i.height / 2;
    e.save(), e.translate(g, v), e.rotate(Math.PI / 2), O(e, "chevron", -h / 2, -h / 2, h, f ? o.textDark : o.textMedium), e.restore(), r !== void 0 && ((p = t.overrideCursor) == null || p.call(t, d ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var r, a;
    T(n, e.width, $) && (C.set(A(o[1], t.data.label), performance.now()), (a = (r = t.data).onOpen) == null || a.call(r), i());
  }
}, ft = {
  kind: k.Custom,
  isMatch: ct,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var g;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, a = n.data, l = L(o), u = a.lane ?? "full", c = W(i, u), d = r !== void 0 && T(r, i.width, u), s = o.glideHoverMode !== "none", f = d && s || t.highlighted && s, m = E(t.row, a.label, t.frameTime, t.requestAnimationFrame);
    f && P(e, c, a.hoverBg ?? D(a.tone, o, l)), I(e, c, l, m);
    const h = Math.max(12, Math.min(16, i.height - 12));
    O(
      e,
      a.icon,
      c.x + (c.width - h) / 2,
      i.y + (i.height - h) / 2,
      h,
      V(a.tone, o, l, f)
    ), r !== void 0 && ((g = t.overrideCursor) == null || g.call(t, d ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var a, l;
    const r = t.data.lane ?? "full";
    T(n, e.width, r) && (C.set(A(o[1], t.data.label), performance.now()), (l = (a = t.data).onActivate) == null || l.call(a), i());
  }
};
let S;
function mt(t, n) {
  return !n || typeof document > "u" || (S === void 0 && (S = document.createElement("canvas").getContext("2d")), !S) ? 0 : (S.font = t.baseFontFull ?? `${t.baseFontStyle} ${t.fontFamily}`, S.measureText(n).width);
}
function Z(t) {
  return (t.displayValue !== void 0 ? t.displayValue : t.value) || t.placeholder || "";
}
function gt(t, n, e) {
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
const vt = {
  kind: k.Custom,
  isMatch: tt,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var q;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, a = n.data, l = L(o), u = a.action, c = a.lane ?? N, d = a.actionPlacement ?? "trailing", s = o.cellHorizontalPadding ?? 8, f = a.displayValue !== void 0 ? a.displayValue : a.value, m = Z(a), h = o.glideHoverMode !== "none";
    let g = 0;
    m && (e.save(), e.font = o.baseFontFull, g = e.measureText(m).width, e.restore());
    const v = u ? X(i.width, c, d, d === "after-text" ? g : 0, { padding: s, gap: F }) : { laneStart: i.width, laneWidth: 0, bodyWidth: i.width }, p = v.bodyWidth, M = { x: i.x + v.laneStart, y: i.y, width: v.laneWidth, height: i.height }, w = !!u && r !== void 0 && j(r, i.width, c, d, d === "after-text" ? g : 0, { padding: s, gap: F }), et = u ? E(t.row, u.label, t.frameTime, t.requestAnimationFrame) : 0;
    if (p > 0) {
      const it = Math.max(0, p - s - F);
      e.save(), e.font = o.baseFontFull;
      const rt = gt(e, m, it);
      e.restore(), e.save(), e.beginPath(), e.rect(i.x, i.y, p, i.height), e.clip(), K(
        {
          ...t,
          rect: { ...i, width: p },
          theme: f ? o : { ...o, textDark: o.textLight }
        },
        rt,
        n.contentAlign
      ), e.restore();
    }
    if (!u) return;
    const x = w && h || t.highlighted && h;
    x && P(e, M, u.hoverBg ?? D(u.tone, o, l)), I(e, M, l, et);
    const _ = Math.max(10, Math.min(14, i.height - 14)), nt = M.x + M.width / 2, ot = i.y + i.height / 2;
    e.save(), e.translate(nt, ot), u.icon === "chevron" && e.rotate(Math.PI / 2), O(
      e,
      u.icon,
      -_ / 2,
      -_ / 2,
      _,
      V(u.tone, o, l, x)
    ), e.restore(), r !== void 0 && ((q = t.overrideCursor) == null || q.call(t, w ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o, theme: r }) => {
    var s;
    const a = t.data, l = a.action;
    if (!l) return;
    const u = a.lane ?? N, c = a.actionPlacement ?? "trailing";
    (c === "after-text" ? j(n, e.width, u, c, mt(r, Z(a)), {
      padding: r.cellHorizontalPadding ?? 8,
      gap: F
    }) : T(n, e.width, u)) && (C.set(A(o[1], l.label), performance.now()), (s = l.onActivate) == null || s.call(l), i());
  },
  onDelete: (t) => at(t)
}, pt = {
  kind: k.Custom,
  isMatch: dt,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var m;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, a = n.data, l = L(o), u = a.lane ?? "full", c = W(i, u), d = Math.max(1, a.buttons.length), s = o.glideHoverMode !== "none", f = U(Q(i.width, u), c.width, d, r);
    a.buttons.forEach((h, g) => {
      const v = st(c, d, g), p = E(t.row, h.label, t.frameTime, t.requestAnimationFrame), M = s && (g === f || t.highlighted && g === 0);
      M && P(e, v, h.hoverBg ?? D(h.tone, o, l)), I(e, v, l, p);
      const w = Math.max(10, Math.min(16, Math.min(v.width - 8, i.height - 12)));
      w <= 0 || O(
        e,
        h.icon,
        v.x + (v.width - w) / 2,
        i.y + (i.height - w) / 2,
        w,
        V(h.tone, o, l, M)
      );
    }), r !== void 0 && ((m = t.overrideCursor) == null || m.call(t, f >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var s;
    const r = t.data, a = r.lane ?? "full";
    if (!T(n, e.width, a)) return;
    const l = Q(e.width, a), u = e.width - l, c = U(l, u, Math.max(1, r.buttons.length), n);
    if (c < 0) return;
    const d = r.buttons[c];
    C.set(A(o[1], d.label), performance.now()), (s = d.onActivate) == null || s.call(d), i();
  }
}, Rt = [
  ht,
  ft,
  pt,
  vt
], Et = [
  "editable",
  "calculated",
  "read-only",
  "structural",
  "action"
], Dt = ["none", "cell", "row"], Mt = "cell";
function B(t) {
  return t === "none" || t === "cell" || t === "row" ? t : Mt;
}
function It(t) {
  return B(t) !== "none";
}
function _t(t, n, e, i) {
  if (!n) return !1;
  const o = B(t);
  return o === "none" ? !1 : o === "cell" ? n[0] === e && n[1] === i : n[1] === i;
}
function bt(t, n) {
  const e = t == null ? void 0 : t.glideRole;
  return e === "structural" || e === "action" || e === "calculated" || e === "read-only" ? e : !n.gridReadOnly && n.columnEditable && (t == null ? void 0 : t.readonly) !== !0 ? "editable" : "read-only";
}
function $t(t, n) {
  return bt(t, n) === "editable";
}
function Nt(t) {
  return t === "editable";
}
function Wt(t) {
  return t !== "action";
}
function Vt(t) {
  return t === "editable";
}
function Bt(t) {
  switch (t) {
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
function xt(t, n) {
  return { ...t, glideRole: n };
}
function qt(t) {
  const n = t == null ? void 0 : t.glideRole;
  return n === "editable" || n === "calculated" || n === "read-only" || n === "structural" || n === "action" ? n : void 0;
}
function Yt(t, n) {
  return { ...t, glideHoverMode: B(n) };
}
const kt = 0.18;
function b(t) {
  return parseInt(t, 16);
}
function y(t) {
  return Math.max(0, Math.min(255, Math.round(t)));
}
function G(t) {
  return Math.max(0, Math.min(1, t));
}
function wt(t, n, e) {
  const i = (1 - Math.abs(2 * e - 1)) * n, o = (t % 360 + 360) % 360 / 60, r = i * (1 - Math.abs(o % 2 - 1));
  let a = 0, l = 0, u = 0;
  o < 1 ? (a = i, l = r) : o < 2 ? (a = r, l = i) : o < 3 ? (l = i, u = r) : o < 4 ? (l = r, u = i) : o < 5 ? (a = r, u = i) : (a = i, u = r);
  const c = e - i / 2;
  return [y((a + c) * 255), y((l + c) * 255), y((u + c) * 255)];
}
function Ct(t) {
  const n = t.trim().toLowerCase(), e = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(n);
  if (e) {
    const d = e[1];
    return d.length === 3 || d.length === 4 ? {
      r: b(d[0] + d[0]),
      g: b(d[1] + d[1]),
      b: b(d[2] + d[2]),
      a: d.length === 4 ? G(b(d[3] + d[3]) / 255) : 1
    } : {
      r: b(d.slice(0, 2)),
      g: b(d.slice(2, 4)),
      b: b(d.slice(4, 6)),
      a: d.length === 8 ? G(b(d.slice(6, 8)) / 255) : 1
    };
  }
  const i = /^rgba?\(([^)]+)\)$/.exec(n);
  if (i) {
    const d = i[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (d.length < 3 || !d.slice(0, 3).every(Number.isFinite)) return null;
    const s = d.length >= 4 && Number.isFinite(d[3]) ? G(d[3]) : 1;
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
  const a = r.length >= 4 && Number.isFinite(r[3]) ? G(r[3]) : 1, [l, u, c] = wt(r[0], Math.max(0, Math.min(1, r[1] / 100)), Math.max(0, Math.min(1, r[2] / 100)));
  return { r: l, g: u, b: c, a };
}
function jt(t, n = 1) {
  const e = Ct(t);
  if (!e) return t;
  const i = Math.max(1, Math.floor(n) || 1), o = e.a >= 1 ? kt : e.a, r = 1 - Math.pow(1 - o, i);
  return `rgba(${e.r}, ${e.g}, ${e.b}, ${Number(r.toFixed(4))})`;
}
function Jt(t, n) {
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
function Ut(t, n) {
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
function Qt(t, n, e) {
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
    for (let h = Math.min(r - 1, n.length - 1); h >= 0; h--)
      if (m.has(n[h])) {
        l = e.indexOf(n[h]);
        break;
      }
    if (l < 0) {
      for (let h = Math.max(0, r + 1); h < n.length; h++)
        if (m.has(n[h])) {
          l = e.indexOf(n[h]);
          break;
        }
    }
    l < 0 && (l = Math.min(Math.max(0, r), e.length - 1));
  }
  const u = Math.max(0, o), c = i.range;
  if (l === r && c.width === 1 && c.height === 1 && c.x === u && c.y === r && i.rangeStack.length === 0) return null;
  const s = t.rows.length > 0 ? Y.empty() : t.rows;
  return {
    columns: t.columns,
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
  Mt as DEFAULT_GLIDE_HOVER_MODE,
  Et as GLIDE_CELL_ROLES,
  Dt as GLIDE_HOVER_MODES,
  kt as GLIDE_SELECTION_WASH_ALPHA,
  z as GLYPH_LANE,
  At as KIT_GLYPH_ICONS,
  J as PRESS_MS,
  Gt as actionFieldCellText,
  X as actionFieldLaneGeometry,
  at as clearActionFieldCell,
  Rt as controlCellRenderers,
  qt as glideCellRoleOf,
  It as glideHoverIsActive,
  Nt as glideRoleAcceptsWrites,
  Vt as glideRoleAllowsFill,
  Bt as glideRoleDescription,
  Wt as glideRoleShowsDataFocus,
  jt as glideSelectionWash,
  j as isActionFieldLaneHit,
  Lt as isControlCell,
  T as isControlHit,
  $t as isGlideCellEditable,
  _t as isGlideCellHovered,
  tt as isKitActionFieldCell,
  ct as isKitGlyphCell,
  dt as isKitGlyphGroupCell,
  lt as isKitPickerCell,
  Pt as kitActionFieldCell,
  St as kitGlyphCell,
  Ft as kitGlyphGroupCell,
  Tt as kitPickerCell,
  B as normalizeGlideHoverMode,
  Ot as pressControlCell,
  Qt as remapGlideSelectionAfterRows,
  bt as resolveGlideCellRole,
  xt as withGlideCellRole,
  Jt as withGlideCellTint,
  Yt as withGlideHoverMode,
  Ut as withGlideRoleSurface,
  Ht as wrapActionFieldActivation
};
