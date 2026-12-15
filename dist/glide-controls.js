import { GridCellKind as k, drawTextCell as Y, CompactSelection as x } from "@glideapps/glide-data-grid";
function P(t) {
  const n = t.bgCell.replace("#", "");
  if (n.length !== 6) return t.textDark === "#ffffff";
  const e = parseInt(n, 16);
  return (0.2126 * (e >> 16 & 255) + 0.7152 * (e >> 8 & 255) + 0.0722 * (e & 255)) / 255 < 0.5;
}
function H(t, n, e, o, i, a) {
  t.save(), t.strokeStyle = a, t.lineWidth = Math.max(1.25, i / 10), t.lineCap = "round", t.lineJoin = "round";
  const r = i / 2, l = e + r, d = o + r;
  if (t.beginPath(), n === "plus")
    t.moveTo(e + i * 0.15, d), t.lineTo(e + i * 0.85, d), t.moveTo(l, o + i * 0.15), t.lineTo(l, o + i * 0.85);
  else if (n === "trash") {
    const c = o + i * 0.28;
    t.moveTo(e + i * 0.16, c), t.lineTo(e + i * 0.84, c), t.moveTo(e + i * 0.3, c), t.lineTo(e + i * 0.34, o + i * 0.14), t.lineTo(e + i * 0.66, o + i * 0.14), t.lineTo(e + i * 0.7, c), t.moveTo(e + i * 0.26, c), t.lineTo(e + i * 0.32, o + i * 0.86), t.lineTo(e + i * 0.68, o + i * 0.86), t.lineTo(e + i * 0.74, c);
  } else if (n === "chevron")
    t.moveTo(e + i * 0.35, o + i * 0.24), t.lineTo(e + i * 0.62, d), t.lineTo(e + i * 0.35, o + i * 0.76);
  else if (n === "search") {
    const c = i * 0.28;
    t.arc(l - i * 0.06, d - i * 0.06, c, 0, Math.PI * 2), t.moveTo(l + c * 0.45, d + c * 0.45), t.lineTo(e + i * 0.86, o + i * 0.86);
  } else if (n === "info") {
    const c = i * 0.42;
    t.arc(l, d, c, 0, Math.PI * 2), t.stroke(), t.beginPath(), t.moveTo(l, d - c * 0.12), t.lineTo(l, d + c * 0.55), t.stroke(), t.beginPath(), t.moveTo(l, d - c * 0.52), t.lineTo(l, d - c * 0.46), t.stroke(), t.restore();
    return;
  } else
    t.moveTo(e + i * 0.18, d), t.lineTo(e + i * 0.42, o + i * 0.74), t.lineTo(e + i * 0.84, o + i * 0.28);
  t.stroke(), t.restore();
}
const O = 24, I = 24, A = 4;
function Q(t, n, e, o, i = {}) {
  const a = Math.max(0, t);
  if (n === "full") return { laneStart: 0, laneWidth: a, bodyWidth: 0 };
  const r = Math.min(a, Math.max(0, n)), l = i.padding ?? 8, d = i.gap ?? A, c = Math.max(0, a - r);
  if (e === "after-text") {
    const u = Math.min(c, Math.max(0, l + Math.max(0, o) + d));
    return { laneStart: u, laneWidth: r, bodyWidth: u };
  }
  const s = c;
  return { laneStart: s, laneWidth: r, bodyWidth: s };
}
function B(t, n, e, o, i, a = {}) {
  if (!Number.isFinite(t) || n <= 0) return !1;
  const r = Q(n, e, o, i, a);
  return t >= r.laneStart && t <= r.laneStart + r.laneWidth;
}
const Z = 28, q = 90;
function C(t, n, e) {
  if (e === "full") return t >= 0 && t <= n;
  if (!Number.isFinite(t) || n <= 0) return !1;
  const o = n - Math.max(0, e);
  return t >= o && t <= n;
}
function wt(t) {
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
function kt(t) {
  return {
    kind: k.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.label,
    data: { kind: "kit-glyph", lane: Z, ...t }
  };
}
function Mt(t) {
  return {
    kind: k.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.buttons.map((n) => n.label).join(" / "),
    data: { kind: "kit-glyph-group", lane: Z, ...t }
  };
}
function yt(t) {
  const { align: n, readonly: e = !1, allowOverlay: o, role: i, span: a, cursor: r, themeOverride: l, action: d, lane: c, actionPlacement: s, ...u } = t, f = s ?? (i === "structural" ? "after-text" : "trailing");
  return {
    kind: k.Custom,
    allowOverlay: o ?? !e,
    readonly: e,
    copyData: u.value,
    contentAlign: n,
    cursor: r,
    themeOverride: l,
    ...a ? { span: a } : {},
    ...i ? { glideRole: i } : {},
    ...d ? { glideActionLabel: d.label } : {},
    data: {
      kind: "kit-action-field",
      value: u.value,
      ...u.displayValue !== void 0 ? { displayValue: u.displayValue } : {},
      ...u.placeholder !== void 0 ? { placeholder: u.placeholder } : {},
      ...d ? { action: d } : {},
      lane: c ?? I,
      actionPlacement: f
    }
  };
}
function K(t) {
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
          var o;
          n(), (o = e.onActivate) == null || o.call(e);
        }
      }
    }
  } : t;
}
function bt(t) {
  return K(t) ? t.data.value : void 0;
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
function Tt(t) {
  return L(t) !== void 0;
}
const y = /* @__PURE__ */ new Map();
function b(t, n) {
  return `${n ?? ""}#${t}`;
}
function At(t, n) {
  y.set(b(t[1], n), performance.now());
}
function G(t, n, e, o) {
  const i = b(t, n), a = y.get(i);
  if (a === void 0) return 0;
  const r = e - a;
  return r >= q || r < -1e3 ? (y.delete(i), 0) : (o(), 1 - Math.max(0, r) / q);
}
function _(t, n) {
  const e = n === "full" ? t.width : Math.min(t.width, Math.max(0, n));
  return { x: t.x + t.width - e, y: t.y, width: e, height: t.height };
}
function lt(t, n) {
  return /^#[0-9a-f]{6}$/i.test(t) ? `${t}${Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0")}` : t;
}
function E(t, n, e) {
  return t === "danger" ? e ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : t === "accent" ? lt(n.accentColor, 0.14) : e ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const F = 1;
function S(t, n, e, o = 1) {
  const i = n.width - F * 2, a = n.height - F * 2;
  i <= 0 || a <= 0 || (t.save(), t.globalAlpha = o, t.fillStyle = e, t.fillRect(n.x + F, n.y + F, i, a), t.restore());
}
function R(t, n, e, o) {
  o <= 0 || S(t, n, e ? "#ffffff" : "#000000", (e ? 0.16 : 0.1) * o);
}
function W(t, n, e, o) {
  return t === "danger" ? e ? o ? "#fca5a5" : "#f87171" : o ? "#b91c1c" : "#dc2626" : t === "accent" ? n.accentColor : o ? n.textDark : n.textMedium;
}
function j(t, n, e, o) {
  if (o === void 0 || e <= 0 || n <= 0 || o < t || o > t + n) return -1;
  const i = n / e;
  return i <= 0 ? -1 : Math.min(e - 1, Math.max(0, Math.floor((o - t) / i)));
}
function J(t, n) {
  return n === "full" ? 0 : t - Math.min(t, Math.max(0, n));
}
function dt(t, n, e) {
  const o = t.width / n;
  return { x: t.x + o * e, y: t.y, width: o, height: t.height };
}
const ct = {
  kind: k.Custom,
  isMatch: it,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var g;
    const { ctx: e, rect: o, theme: i, hoverX: a } = t, r = n.data, l = P(i), d = _(o, O), c = Math.max(0, o.width - d.width), s = a !== void 0 && C(a, o.width, O), u = i.glideHoverMode !== "none", f = s && u, m = G(t.row, r.label, t.frameTime, t.requestAnimationFrame);
    if (c > 0) {
      e.save(), e.beginPath(), e.rect(o.x, o.y, c, o.height), e.clip();
      const w = r.value || r.placeholder || "";
      Y(
        {
          ...t,
          rect: { ...o, width: c },
          // A placeholder is the grid's faint text, not the value colour.
          theme: r.value ? i : { ...i, textDark: i.textLight }
        },
        w,
        n.contentAlign
      ), e.restore();
    }
    f && S(e, d, r.hoverBg ?? E("neutral", i, l)), R(e, d, l, m);
    const h = Math.max(10, Math.min(14, o.height - 14)), v = d.x + d.width / 2, p = o.y + o.height / 2;
    e.save(), e.translate(v, p), e.rotate(Math.PI / 2), H(e, "chevron", -h / 2, -h / 2, h, f ? i.textDark : i.textMedium), e.restore(), a !== void 0 && ((g = t.overrideCursor) == null || g.call(t, s ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i }) => {
    var a, r;
    C(n, e.width, O) && (y.set(b(i[1], t.data.label), performance.now()), (r = (a = t.data).onOpen) == null || r.call(a), o());
  }
}, ut = {
  kind: k.Custom,
  isMatch: rt,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var v;
    const { ctx: e, rect: o, theme: i, hoverX: a } = t, r = n.data, l = P(i), d = r.lane ?? "full", c = _(o, d), s = a !== void 0 && C(a, o.width, d), u = i.glideHoverMode !== "none", f = s && u || t.highlighted && u, m = G(t.row, r.label, t.frameTime, t.requestAnimationFrame);
    f && S(e, c, r.hoverBg ?? E(r.tone, i, l)), R(e, c, l, m);
    const h = Math.max(12, Math.min(16, o.height - 12));
    H(
      e,
      r.icon,
      c.x + (c.width - h) / 2,
      o.y + (o.height - h) / 2,
      h,
      W(r.tone, i, l, f)
    ), a !== void 0 && ((v = t.overrideCursor) == null || v.call(t, s ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i }) => {
    var r, l;
    const a = t.data.lane ?? "full";
    C(n, e.width, a) && (y.set(b(i[1], t.data.label), performance.now()), (l = (r = t.data).onActivate) == null || l.call(r), o());
  }
};
let T;
function ht(t, n) {
  return !n || typeof document > "u" || (T === void 0 && (T = document.createElement("canvas").getContext("2d")), !T) ? 0 : (T.font = t.baseFontFull ?? `${t.baseFontStyle} ${t.fontFamily}`, T.measureText(n).width);
}
function U(t) {
  return (t.displayValue !== void 0 ? t.displayValue : t.value) || t.placeholder || "";
}
function st(t, n, e) {
  if (!n || e <= 0) return "";
  if (t.measureText(n).width <= e) return n;
  const o = "…";
  if (t.measureText(o).width > e) return "";
  let i = 0, a = n.length;
  for (; i < a; ) {
    const r = Math.ceil((i + a) / 2);
    t.measureText(`${n.slice(0, r)}${o}`).width <= e ? i = r : a = r - 1;
  }
  return i > 0 ? `${n.slice(0, i).replace(/\s+$/, "")}${o}` : o;
}
const ft = {
  kind: k.Custom,
  isMatch: K,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var V;
    const { ctx: e, rect: o, theme: i, hoverX: a } = t, r = n.data, l = P(i), d = r.action, c = r.lane ?? I, s = r.actionPlacement ?? "trailing", u = i.cellHorizontalPadding ?? 8, f = r.displayValue !== void 0 ? r.displayValue : r.value, m = U(r), h = i.glideHoverMode !== "none";
    let v = 0;
    m && (e.save(), e.font = i.baseFontFull, v = e.measureText(m).width, e.restore());
    const p = d ? Q(o.width, c, s, s === "after-text" ? v : 0, { padding: u, gap: A }) : { laneStart: o.width, laneWidth: 0, bodyWidth: o.width }, g = p.bodyWidth, w = { x: o.x + p.laneStart, y: o.y, width: p.laneWidth, height: o.height }, M = !!d && a !== void 0 && B(a, o.width, c, s, s === "after-text" ? v : 0, { padding: u, gap: A }), X = d ? G(t.row, d.label, t.frameTime, t.requestAnimationFrame) : 0;
    if (g > 0) {
      const et = Math.max(0, g - u - A);
      e.save(), e.font = i.baseFontFull;
      const nt = st(e, m, et);
      e.restore(), e.save(), e.beginPath(), e.rect(o.x, o.y, g, o.height), e.clip(), Y(
        {
          ...t,
          rect: { ...o, width: g },
          theme: f ? i : { ...i, textDark: i.textLight }
        },
        nt,
        n.contentAlign
      ), e.restore();
    }
    if (!d) return;
    const N = M && h || t.highlighted && h;
    N && S(e, w, d.hoverBg ?? E(d.tone, i, l)), R(e, w, l, X);
    const D = Math.max(10, Math.min(14, o.height - 14)), z = w.x + w.width / 2, tt = o.y + o.height / 2;
    e.save(), e.translate(z, tt), d.icon === "chevron" && e.rotate(Math.PI / 2), H(
      e,
      d.icon,
      -D / 2,
      -D / 2,
      D,
      W(d.tone, i, l, N)
    ), e.restore(), a !== void 0 && ((V = t.overrideCursor) == null || V.call(t, M ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i, theme: a }) => {
    var u;
    const r = t.data, l = r.action;
    if (!l) return;
    const d = r.lane ?? I, c = r.actionPlacement ?? "trailing";
    (c === "after-text" ? B(n, e.width, d, c, ht(a, U(r)), {
      padding: a.cellHorizontalPadding ?? 8,
      gap: A
    }) : C(n, e.width, d)) && (y.set(b(i[1], l.label), performance.now()), (u = l.onActivate) == null || u.call(l), o());
  },
  onDelete: (t) => ot(t)
}, mt = {
  kind: k.Custom,
  isMatch: at,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var m;
    const { ctx: e, rect: o, theme: i, hoverX: a } = t, r = n.data, l = P(i), d = r.lane ?? "full", c = _(o, d), s = Math.max(1, r.buttons.length), u = i.glideHoverMode !== "none", f = j(J(o.width, d), c.width, s, a);
    r.buttons.forEach((h, v) => {
      const p = dt(c, s, v), g = G(t.row, h.label, t.frameTime, t.requestAnimationFrame), w = u && (v === f || t.highlighted && v === 0);
      w && S(e, p, h.hoverBg ?? E(h.tone, i, l)), R(e, p, l, g);
      const M = Math.max(10, Math.min(16, Math.min(p.width - 8, o.height - 12)));
      M <= 0 || H(
        e,
        h.icon,
        p.x + (p.width - M) / 2,
        o.y + (o.height - M) / 2,
        M,
        W(h.tone, i, l, w)
      );
    }), a !== void 0 && ((m = t.overrideCursor) == null || m.call(t, f >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i }) => {
    var u;
    const a = t.data, r = a.lane ?? "full";
    if (!C(n, e.width, r)) return;
    const l = J(e.width, r), d = e.width - l, c = j(l, d, Math.max(1, a.buttons.length), n);
    if (c < 0) return;
    const s = a.buttons[c];
    y.set(b(i[1], s.label), performance.now()), (u = s.onActivate) == null || u.call(s), o();
  }
}, St = [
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
], Pt = ["none", "cell", "row"], vt = "cell";
function $(t) {
  return t === "none" || t === "cell" || t === "row" ? t : vt;
}
function Ht(t) {
  return $(t) !== "none";
}
function Lt(t, n, e, o) {
  if (!n) return !1;
  const i = $(t);
  return i === "none" ? !1 : i === "cell" ? n[0] === e && n[1] === o : n[1] === o;
}
function pt(t, n) {
  const e = t == null ? void 0 : t.glideRole;
  return e === "structural" || e === "action" || e === "calculated" || e === "read-only" ? e : !n.gridReadOnly && n.columnEditable && (t == null ? void 0 : t.readonly) !== !0 ? "editable" : "read-only";
}
function Gt(t, n) {
  return pt(t, n) === "editable";
}
function Et(t) {
  return t === "editable";
}
function Rt(t) {
  return t !== "action";
}
function Dt(t) {
  return t === "editable";
}
function Ot(t) {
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
function It(t, n) {
  return { ...t, glideRole: n };
}
function _t(t) {
  const n = t == null ? void 0 : t.glideRole;
  return n === "editable" || n === "calculated" || n === "read-only" || n === "structural" || n === "action" ? n : void 0;
}
function Wt(t, n) {
  return { ...t, glideHoverMode: $(n) };
}
function $t(t, n, e) {
  if (!t) return null;
  const o = t.current;
  if (!o) return null;
  const [i, a] = o.cell;
  if (e.length === 0)
    return { columns: t.columns, rows: x.empty(), current: void 0 };
  const r = a >= 0 && a < n.length ? n[a] : void 0;
  let l = r !== void 0 ? e.indexOf(r) : -1;
  if (l < 0) {
    const m = new Set(e);
    for (let h = Math.min(a - 1, n.length - 1); h >= 0; h--)
      if (m.has(n[h])) {
        l = e.indexOf(n[h]);
        break;
      }
    if (l < 0) {
      for (let h = Math.max(0, a + 1); h < n.length; h++)
        if (m.has(n[h])) {
          l = e.indexOf(n[h]);
          break;
        }
    }
    l < 0 && (l = Math.min(Math.max(0, a), e.length - 1));
  }
  const d = Math.max(0, i), c = o.range;
  if (l === a && c.width === 1 && c.height === 1 && c.x === d && c.y === a && o.rangeStack.length === 0) return null;
  const u = t.rows.length > 0 ? x.empty() : t.rows;
  return {
    columns: t.columns,
    rows: u,
    current: {
      cell: [d, l],
      range: { x: d, y: l, width: 1, height: 1 },
      rangeStack: []
    }
  };
}
export {
  I as ACTION_LANE,
  A as ACTION_LANE_GAP,
  O as CONTROL_LANE,
  vt as DEFAULT_GLIDE_HOVER_MODE,
  Ft as GLIDE_CELL_ROLES,
  Pt as GLIDE_HOVER_MODES,
  Z as GLYPH_LANE,
  q as PRESS_MS,
  bt as actionFieldCellText,
  Q as actionFieldLaneGeometry,
  ot as clearActionFieldCell,
  St as controlCellRenderers,
  _t as glideCellRoleOf,
  Ht as glideHoverIsActive,
  Et as glideRoleAcceptsWrites,
  Dt as glideRoleAllowsFill,
  Ot as glideRoleDescription,
  Rt as glideRoleShowsDataFocus,
  B as isActionFieldLaneHit,
  Tt as isControlCell,
  C as isControlHit,
  Gt as isGlideCellEditable,
  Lt as isGlideCellHovered,
  K as isKitActionFieldCell,
  rt as isKitGlyphCell,
  at as isKitGlyphGroupCell,
  it as isKitPickerCell,
  yt as kitActionFieldCell,
  kt as kitGlyphCell,
  Mt as kitGlyphGroupCell,
  wt as kitPickerCell,
  $ as normalizeGlideHoverMode,
  At as pressControlCell,
  $t as remapGlideSelectionAfterRows,
  pt as resolveGlideCellRole,
  It as withGlideCellRole,
  Wt as withGlideHoverMode,
  Ct as wrapActionFieldActivation
};
