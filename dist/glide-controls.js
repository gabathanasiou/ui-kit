import { GridCellKind as w, drawTextCell as Q, CompactSelection as B } from "@glideapps/glide-data-grid";
function F(t) {
  const n = t.bgCell.replace("#", "");
  if (n.length !== 6) return t.textDark === "#ffffff";
  const e = parseInt(n, 16);
  return (0.2126 * (e >> 16 & 255) + 0.7152 * (e >> 8 & 255) + 0.0722 * (e & 255)) / 255 < 0.5;
}
function H(t, n, e, i, o, l) {
  t.save(), t.strokeStyle = l, t.lineWidth = Math.max(1.25, o / 10), t.lineCap = "round", t.lineJoin = "round";
  const r = o / 2, a = e + r, c = i + r;
  if (t.beginPath(), n === "plus")
    t.moveTo(e + o * 0.15, c), t.lineTo(e + o * 0.85, c), t.moveTo(a, i + o * 0.15), t.lineTo(a, i + o * 0.85);
  else if (n === "trash") {
    const d = i + o * 0.28;
    t.moveTo(e + o * 0.16, d), t.lineTo(e + o * 0.84, d), t.moveTo(e + o * 0.3, d), t.lineTo(e + o * 0.34, i + o * 0.14), t.lineTo(e + o * 0.66, i + o * 0.14), t.lineTo(e + o * 0.7, d), t.moveTo(e + o * 0.26, d), t.lineTo(e + o * 0.32, i + o * 0.86), t.lineTo(e + o * 0.68, i + o * 0.86), t.lineTo(e + o * 0.74, d);
  } else if (n === "chevron")
    t.moveTo(e + o * 0.35, i + o * 0.24), t.lineTo(e + o * 0.62, c), t.lineTo(e + o * 0.35, i + o * 0.76);
  else if (n === "search") {
    const d = o * 0.28;
    t.arc(a - o * 0.06, c - o * 0.06, d, 0, Math.PI * 2), t.moveTo(a + d * 0.45, c + d * 0.45), t.lineTo(e + o * 0.86, i + o * 0.86);
  } else if (n === "info") {
    const d = o * 0.42;
    t.arc(a, c, d, 0, Math.PI * 2), t.stroke(), t.beginPath(), t.moveTo(a, c - d * 0.12), t.lineTo(a, c + d * 0.55), t.stroke(), t.beginPath(), t.moveTo(a, c - d * 0.52), t.lineTo(a, c - d * 0.46), t.stroke(), t.restore();
    return;
  } else if (n === "lock" || n === "unlock") {
    const d = i + o * 0.48;
    if (t.strokeRect(e + o * 0.22, d, o * 0.56, o * 0.36), t.beginPath(), n === "lock") {
      const h = i + o * 0.34, u = o * 0.16;
      t.moveTo(a - u, d), t.lineTo(a - u, h), t.arc(a, h, u, Math.PI, 0, !1), t.lineTo(a + u, d);
    } else {
      const h = i + o * 0.27, u = o * 0.15;
      t.moveTo(a - u, d), t.lineTo(a - u, h), t.arc(a, h, u, Math.PI, 0, !1), t.lineTo(a + u, h - o * 0.02);
    }
    t.stroke(), t.beginPath(), t.moveTo(a, d + o * 0.11), t.lineTo(a, d + o * 0.25), t.stroke(), t.restore();
    return;
  } else
    t.moveTo(e + o * 0.18, c), t.lineTo(e + o * 0.42, i + o * 0.74), t.lineTo(e + o * 0.84, i + o * 0.28);
  t.stroke(), t.restore();
}
const D = 24, I = 24, A = 4;
function Z(t, n, e, i, o = {}) {
  const l = Math.max(0, t);
  if (n === "full") return { laneStart: 0, laneWidth: l, bodyWidth: 0 };
  const r = Math.min(l, Math.max(0, n)), a = o.padding ?? 8, c = o.gap ?? A, d = Math.max(0, l - r);
  if (e === "after-text") {
    const u = Math.min(d, Math.max(0, a + Math.max(0, i) + c));
    return { laneStart: u, laneWidth: r, bodyWidth: u };
  }
  const h = d;
  return { laneStart: h, laneWidth: r, bodyWidth: h };
}
function q(t, n, e, i, o, l = {}) {
  if (!Number.isFinite(t) || n <= 0) return !1;
  const r = Z(n, e, i, o, l);
  return t >= r.laneStart && t <= r.laneStart + r.laneWidth;
}
const K = 28, Y = 90;
function T(t, n, e) {
  if (e === "full") return t >= 0 && t <= n;
  if (!Number.isFinite(t) || n <= 0) return !1;
  const i = n - Math.max(0, e);
  return t >= i && t <= n;
}
function kt(t) {
  const { align: n, ...e } = t;
  return {
    kind: w.Custom,
    allowOverlay: !0,
    readonly: !1,
    glideRole: "editable",
    copyData: e.label ?? e.value,
    contentAlign: n,
    data: { kind: "kit-picker", ...e }
  };
}
const wt = ["trash", "plus", "chevron", "check", "info", "lock", "unlock"];
function Mt(t) {
  return {
    kind: w.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.label,
    data: { kind: "kit-glyph", lane: K, ...t }
  };
}
function yt(t) {
  return {
    kind: w.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.buttons.map((n) => n.label).join(" / "),
    data: { kind: "kit-glyph-group", lane: K, ...t }
  };
}
function Tt(t) {
  const { align: n, readonly: e = !1, allowOverlay: i, role: o, span: l, cursor: r, themeOverride: a, action: c, lane: d, actionPlacement: h, ...u } = t, f = h ?? (o === "structural" ? "after-text" : "trailing");
  return {
    kind: w.Custom,
    allowOverlay: i ?? !e,
    readonly: e,
    copyData: u.value,
    contentAlign: n,
    cursor: r,
    themeOverride: a,
    ...l ? { span: l } : {},
    ...o ? { glideRole: o } : {},
    ...c ? { glideActionLabel: c.label } : {},
    data: {
      kind: "kit-action-field",
      value: u.value,
      ...u.displayValue !== void 0 ? { displayValue: u.displayValue } : {},
      ...u.placeholder !== void 0 ? { placeholder: u.placeholder } : {},
      ...c ? { action: c } : {},
      lane: d ?? I,
      actionPlacement: f
    }
  };
}
function X(t) {
  var n;
  return ((n = t == null ? void 0 : t.data) == null ? void 0 : n.kind) === "kit-action-field";
}
function Ct(t, n) {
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
function bt(t) {
  return X(t) ? t.data.value : void 0;
}
function ot(t) {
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
function L(t) {
  var e;
  const n = (e = t == null ? void 0 : t.data) == null ? void 0 : e.kind;
  return n === "kit-picker" || n === "kit-glyph" || n === "kit-glyph-group" ? n : void 0;
}
function it(t) {
  return L(t) === "kit-picker";
}
function rt(t) {
  return L(t) === "kit-glyph";
}
function at(t) {
  return L(t) === "kit-glyph-group";
}
function At(t) {
  return L(t) !== void 0;
}
const y = /* @__PURE__ */ new Map();
function C(t, n) {
  return `${n ?? ""}#${t}`;
}
function St(t, n) {
  y.set(C(t[1], n), performance.now());
}
function G(t, n, e, i) {
  const o = C(t, n), l = y.get(o);
  if (l === void 0) return 0;
  const r = e - l;
  return r >= Y || r < -1e3 ? (y.delete(o), 0) : (i(), 1 - Math.max(0, r) / Y);
}
function _(t, n) {
  const e = n === "full" ? t.width : Math.min(t.width, Math.max(0, n));
  return { x: t.x + t.width - e, y: t.y, width: e, height: t.height };
}
function lt(t, n) {
  return /^#[0-9a-f]{6}$/i.test(t) ? `${t}${Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0")}` : t;
}
function R(t, n, e) {
  return t === "danger" ? e ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : t === "accent" ? lt(n.accentColor, 0.14) : e ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const P = 1;
function S(t, n, e, i = 1) {
  const o = n.width - P * 2, l = n.height - P * 2;
  o <= 0 || l <= 0 || (t.save(), t.globalAlpha = i, t.fillStyle = e, t.fillRect(n.x + P, n.y + P, o, l), t.restore());
}
function E(t, n, e, i) {
  i <= 0 || S(t, n, e ? "#ffffff" : "#000000", (e ? 0.16 : 0.1) * i);
}
function W(t, n, e, i) {
  return t === "danger" ? e ? i ? "#fca5a5" : "#f87171" : i ? "#b91c1c" : "#dc2626" : t === "accent" ? n.accentColor : i ? n.textDark : n.textMedium;
}
function j(t, n, e, i) {
  if (i === void 0 || e <= 0 || n <= 0 || i < t || i > t + n) return -1;
  const o = n / e;
  return o <= 0 ? -1 : Math.min(e - 1, Math.max(0, Math.floor((i - t) / o)));
}
function J(t, n) {
  return n === "full" ? 0 : t - Math.min(t, Math.max(0, n));
}
function dt(t, n, e) {
  const i = t.width / n;
  return { x: t.x + i * e, y: t.y, width: i, height: t.height };
}
const ct = {
  kind: w.Custom,
  isMatch: it,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var g;
    const { ctx: e, rect: i, theme: o, hoverX: l } = t, r = n.data, a = F(o), c = _(i, D), d = Math.max(0, i.width - c.width), h = l !== void 0 && T(l, i.width, D), u = o.glideHoverMode !== "none", f = h && u, m = G(t.row, r.label, t.frameTime, t.requestAnimationFrame);
    if (d > 0) {
      e.save(), e.beginPath(), e.rect(i.x, i.y, d, i.height), e.clip();
      const k = r.value || r.placeholder || "";
      Q(
        {
          ...t,
          rect: { ...i, width: d },
          // A placeholder is the grid's faint text, not the value colour.
          theme: r.value ? o : { ...o, textDark: o.textLight }
        },
        k,
        n.contentAlign
      ), e.restore();
    }
    f && S(e, c, r.hoverBg ?? R("neutral", o, a)), E(e, c, a, m);
    const s = Math.max(10, Math.min(14, i.height - 14)), v = c.x + c.width / 2, p = i.y + i.height / 2;
    e.save(), e.translate(v, p), e.rotate(Math.PI / 2), H(e, "chevron", -s / 2, -s / 2, s, f ? o.textDark : o.textMedium), e.restore(), l !== void 0 && ((g = t.overrideCursor) == null || g.call(t, h ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var l, r;
    T(n, e.width, D) && (y.set(C(o[1], t.data.label), performance.now()), (r = (l = t.data).onOpen) == null || r.call(l), i());
  }
}, ut = {
  kind: w.Custom,
  isMatch: rt,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var v;
    const { ctx: e, rect: i, theme: o, hoverX: l } = t, r = n.data, a = F(o), c = r.lane ?? "full", d = _(i, c), h = l !== void 0 && T(l, i.width, c), u = o.glideHoverMode !== "none", f = h && u || t.highlighted && u, m = G(t.row, r.label, t.frameTime, t.requestAnimationFrame);
    f && S(e, d, r.hoverBg ?? R(r.tone, o, a)), E(e, d, a, m);
    const s = Math.max(12, Math.min(16, i.height - 12));
    H(
      e,
      r.icon,
      d.x + (d.width - s) / 2,
      i.y + (i.height - s) / 2,
      s,
      W(r.tone, o, a, f)
    ), l !== void 0 && ((v = t.overrideCursor) == null || v.call(t, h ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var r, a;
    const l = t.data.lane ?? "full";
    T(n, e.width, l) && (y.set(C(o[1], t.data.label), performance.now()), (a = (r = t.data).onActivate) == null || a.call(r), i());
  }
};
let b;
function ht(t, n) {
  return !n || typeof document > "u" || (b === void 0 && (b = document.createElement("canvas").getContext("2d")), !b) ? 0 : (b.font = t.baseFontFull ?? `${t.baseFontStyle} ${t.fontFamily}`, b.measureText(n).width);
}
function U(t) {
  return (t.displayValue !== void 0 ? t.displayValue : t.value) || t.placeholder || "";
}
function st(t, n, e) {
  if (!n || e <= 0) return "";
  if (t.measureText(n).width <= e) return n;
  const i = "…";
  if (t.measureText(i).width > e) return "";
  let o = 0, l = n.length;
  for (; o < l; ) {
    const r = Math.ceil((o + l) / 2);
    t.measureText(`${n.slice(0, r)}${i}`).width <= e ? o = r : l = r - 1;
  }
  return o > 0 ? `${n.slice(0, o).replace(/\s+$/, "")}${i}` : i;
}
const ft = {
  kind: w.Custom,
  isMatch: X,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var V;
    const { ctx: e, rect: i, theme: o, hoverX: l } = t, r = n.data, a = F(o), c = r.action, d = r.lane ?? I, h = r.actionPlacement ?? "trailing", u = o.cellHorizontalPadding ?? 8, f = r.displayValue !== void 0 ? r.displayValue : r.value, m = U(r), s = o.glideHoverMode !== "none";
    let v = 0;
    m && (e.save(), e.font = o.baseFontFull, v = e.measureText(m).width, e.restore());
    const p = c ? Z(i.width, d, h, h === "after-text" ? v : 0, { padding: u, gap: A }) : { laneStart: i.width, laneWidth: 0, bodyWidth: i.width }, g = p.bodyWidth, k = { x: i.x + p.laneStart, y: i.y, width: p.laneWidth, height: i.height }, M = !!c && l !== void 0 && q(l, i.width, d, h, h === "after-text" ? v : 0, { padding: u, gap: A }), x = c ? G(t.row, c.label, t.frameTime, t.requestAnimationFrame) : 0;
    if (g > 0) {
      const et = Math.max(0, g - u - A);
      e.save(), e.font = o.baseFontFull;
      const nt = st(e, m, et);
      e.restore(), e.save(), e.beginPath(), e.rect(i.x, i.y, g, i.height), e.clip(), Q(
        {
          ...t,
          rect: { ...i, width: g },
          theme: f ? o : { ...o, textDark: o.textLight }
        },
        nt,
        n.contentAlign
      ), e.restore();
    }
    if (!c) return;
    const N = M && s || t.highlighted && s;
    N && S(e, k, c.hoverBg ?? R(c.tone, o, a)), E(e, k, a, x);
    const O = Math.max(10, Math.min(14, i.height - 14)), z = k.x + k.width / 2, tt = i.y + i.height / 2;
    e.save(), e.translate(z, tt), c.icon === "chevron" && e.rotate(Math.PI / 2), H(
      e,
      c.icon,
      -O / 2,
      -O / 2,
      O,
      W(c.tone, o, a, N)
    ), e.restore(), l !== void 0 && ((V = t.overrideCursor) == null || V.call(t, M ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o, theme: l }) => {
    var u;
    const r = t.data, a = r.action;
    if (!a) return;
    const c = r.lane ?? I, d = r.actionPlacement ?? "trailing";
    (d === "after-text" ? q(n, e.width, c, d, ht(l, U(r)), {
      padding: l.cellHorizontalPadding ?? 8,
      gap: A
    }) : T(n, e.width, c)) && (y.set(C(o[1], a.label), performance.now()), (u = a.onActivate) == null || u.call(a), i());
  },
  onDelete: (t) => ot(t)
}, mt = {
  kind: w.Custom,
  isMatch: at,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var m;
    const { ctx: e, rect: i, theme: o, hoverX: l } = t, r = n.data, a = F(o), c = r.lane ?? "full", d = _(i, c), h = Math.max(1, r.buttons.length), u = o.glideHoverMode !== "none", f = j(J(i.width, c), d.width, h, l);
    r.buttons.forEach((s, v) => {
      const p = dt(d, h, v), g = G(t.row, s.label, t.frameTime, t.requestAnimationFrame), k = u && (v === f || t.highlighted && v === 0);
      k && S(e, p, s.hoverBg ?? R(s.tone, o, a)), E(e, p, a, g);
      const M = Math.max(10, Math.min(16, Math.min(p.width - 8, i.height - 12)));
      M <= 0 || H(
        e,
        s.icon,
        p.x + (p.width - M) / 2,
        i.y + (i.height - M) / 2,
        M,
        W(s.tone, o, a, k)
      );
    }), l !== void 0 && ((m = t.overrideCursor) == null || m.call(t, f >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var u;
    const l = t.data, r = l.lane ?? "full";
    if (!T(n, e.width, r)) return;
    const a = J(e.width, r), c = e.width - a, d = j(a, c, Math.max(1, l.buttons.length), n);
    if (d < 0) return;
    const h = l.buttons[d];
    y.set(C(o[1], h.label), performance.now()), (u = h.onActivate) == null || u.call(h), i();
  }
}, Pt = [
  ct,
  ut,
  mt,
  ft
], Ft = [
  "editable",
  "calculated",
  "read-only",
  "structural",
  "action"
], Ht = ["none", "cell", "row"], vt = "cell";
function $(t) {
  return t === "none" || t === "cell" || t === "row" ? t : vt;
}
function Lt(t) {
  return $(t) !== "none";
}
function Gt(t, n, e, i) {
  if (!n) return !1;
  const o = $(t);
  return o === "none" ? !1 : o === "cell" ? n[0] === e && n[1] === i : n[1] === i;
}
function pt(t, n) {
  const e = t == null ? void 0 : t.glideRole;
  return e === "structural" || e === "action" || e === "calculated" || e === "read-only" ? e : !n.gridReadOnly && n.columnEditable && (t == null ? void 0 : t.readonly) !== !0 ? "editable" : "read-only";
}
function Rt(t, n) {
  return pt(t, n) === "editable";
}
function Et(t) {
  return t === "editable";
}
function Ot(t) {
  return t !== "action";
}
function Dt(t) {
  return t === "editable";
}
function It(t) {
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
function _t(t, n) {
  return { ...t, glideRole: n };
}
function Wt(t) {
  const n = t == null ? void 0 : t.glideRole;
  return n === "editable" || n === "calculated" || n === "read-only" || n === "structural" || n === "action" ? n : void 0;
}
function $t(t, n) {
  return { ...t, glideHoverMode: $(n) };
}
function Nt(t, n, e) {
  if (!t) return null;
  const i = t.current;
  if (!i) return null;
  const [o, l] = i.cell;
  if (e.length === 0)
    return { columns: t.columns, rows: B.empty(), current: void 0 };
  const r = l >= 0 && l < n.length ? n[l] : void 0;
  let a = r !== void 0 ? e.indexOf(r) : -1;
  if (a < 0) {
    const m = new Set(e);
    for (let s = Math.min(l - 1, n.length - 1); s >= 0; s--)
      if (m.has(n[s])) {
        a = e.indexOf(n[s]);
        break;
      }
    if (a < 0) {
      for (let s = Math.max(0, l + 1); s < n.length; s++)
        if (m.has(n[s])) {
          a = e.indexOf(n[s]);
          break;
        }
    }
    a < 0 && (a = Math.min(Math.max(0, l), e.length - 1));
  }
  const c = Math.max(0, o), d = i.range;
  if (a === l && d.width === 1 && d.height === 1 && d.x === c && d.y === l && i.rangeStack.length === 0) return null;
  const u = t.rows.length > 0 ? B.empty() : t.rows;
  return {
    columns: t.columns,
    rows: u,
    current: {
      cell: [c, a],
      range: { x: c, y: a, width: 1, height: 1 },
      rangeStack: []
    }
  };
}
export {
  I as ACTION_LANE,
  A as ACTION_LANE_GAP,
  D as CONTROL_LANE,
  vt as DEFAULT_GLIDE_HOVER_MODE,
  Ft as GLIDE_CELL_ROLES,
  Ht as GLIDE_HOVER_MODES,
  K as GLYPH_LANE,
  wt as KIT_GLYPH_ICONS,
  Y as PRESS_MS,
  bt as actionFieldCellText,
  Z as actionFieldLaneGeometry,
  ot as clearActionFieldCell,
  Pt as controlCellRenderers,
  Wt as glideCellRoleOf,
  Lt as glideHoverIsActive,
  Et as glideRoleAcceptsWrites,
  Dt as glideRoleAllowsFill,
  It as glideRoleDescription,
  Ot as glideRoleShowsDataFocus,
  q as isActionFieldLaneHit,
  At as isControlCell,
  T as isControlHit,
  Rt as isGlideCellEditable,
  Gt as isGlideCellHovered,
  X as isKitActionFieldCell,
  rt as isKitGlyphCell,
  at as isKitGlyphGroupCell,
  it as isKitPickerCell,
  Tt as kitActionFieldCell,
  Mt as kitGlyphCell,
  yt as kitGlyphGroupCell,
  kt as kitPickerCell,
  $ as normalizeGlideHoverMode,
  St as pressControlCell,
  Nt as remapGlideSelectionAfterRows,
  pt as resolveGlideCellRole,
  _t as withGlideCellRole,
  $t as withGlideHoverMode,
  Ct as wrapActionFieldActivation
};
