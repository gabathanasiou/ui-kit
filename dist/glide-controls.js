import { GridCellKind as g, drawTextCell as q, CompactSelection as N } from "@glideapps/glide-data-grid";
function S(t) {
  const n = t.bgCell.replace("#", "");
  if (n.length !== 6) return t.textDark === "#ffffff";
  const e = parseInt(n, 16);
  return (0.2126 * (e >> 16 & 255) + 0.7152 * (e >> 8 & 255) + 0.0722 * (e & 255)) / 255 < 0.5;
}
function H(t, n, e, o, i, l) {
  t.save(), t.strokeStyle = l, t.lineWidth = Math.max(1.25, i / 10), t.lineCap = "round", t.lineJoin = "round";
  const r = i / 2, d = e + r, a = o + r;
  if (t.beginPath(), n === "plus")
    t.moveTo(e + i * 0.15, a), t.lineTo(e + i * 0.85, a), t.moveTo(d, o + i * 0.15), t.lineTo(d, o + i * 0.85);
  else if (n === "trash") {
    const c = o + i * 0.28;
    t.moveTo(e + i * 0.16, c), t.lineTo(e + i * 0.84, c), t.moveTo(e + i * 0.3, c), t.lineTo(e + i * 0.34, o + i * 0.14), t.lineTo(e + i * 0.66, o + i * 0.14), t.lineTo(e + i * 0.7, c), t.moveTo(e + i * 0.26, c), t.lineTo(e + i * 0.32, o + i * 0.86), t.lineTo(e + i * 0.68, o + i * 0.86), t.lineTo(e + i * 0.74, c);
  } else if (n === "chevron")
    t.moveTo(e + i * 0.35, o + i * 0.24), t.lineTo(e + i * 0.62, a), t.lineTo(e + i * 0.35, o + i * 0.76);
  else if (n === "search") {
    const c = i * 0.28;
    t.arc(d - i * 0.06, a - i * 0.06, c, 0, Math.PI * 2), t.moveTo(d + c * 0.45, a + c * 0.45), t.lineTo(e + i * 0.86, o + i * 0.86);
  } else if (n === "info") {
    const c = i * 0.42;
    t.arc(d, a, c, 0, Math.PI * 2), t.stroke(), t.beginPath(), t.moveTo(d, a - c * 0.12), t.lineTo(d, a + c * 0.55), t.stroke(), t.beginPath(), t.moveTo(d, a - c * 0.52), t.lineTo(d, a - c * 0.46), t.stroke(), t.restore();
    return;
  } else
    t.moveTo(e + i * 0.18, a), t.lineTo(e + i * 0.42, o + i * 0.74), t.lineTo(e + i * 0.84, o + i * 0.28);
  t.stroke(), t.restore();
}
const P = 24, D = 24, W = 28, V = 90;
function w(t, n, e) {
  if (e === "full") return t >= 0 && t <= n;
  if (!Number.isFinite(t) || n <= 0) return !1;
  const o = n - Math.max(0, e);
  return t >= o && t <= n;
}
function it(t) {
  const { align: n, ...e } = t;
  return {
    kind: g.Custom,
    allowOverlay: !0,
    readonly: !1,
    glideRole: "editable",
    copyData: e.label ?? e.value,
    contentAlign: n,
    data: { kind: "kit-picker", ...e }
  };
}
function rt(t) {
  return {
    kind: g.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.label,
    data: { kind: "kit-glyph", lane: W, ...t }
  };
}
function at(t) {
  return {
    kind: g.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.buttons.map((n) => n.label).join(" / "),
    data: { kind: "kit-glyph-group", lane: W, ...t }
  };
}
function lt(t) {
  const { align: n, readonly: e = !1, allowOverlay: o, role: i, span: l, cursor: r, themeOverride: d, action: a, lane: c, ...u } = t;
  return {
    kind: g.Custom,
    allowOverlay: o ?? !e,
    readonly: e,
    copyData: u.value,
    contentAlign: n,
    cursor: r,
    themeOverride: d,
    ...l ? { span: l } : {},
    ...i ? { glideRole: i } : {},
    ...a ? { glideActionLabel: a.label } : {},
    data: { kind: "kit-action-field", value: u.value, ...u.displayValue !== void 0 ? { displayValue: u.displayValue } : {}, ...u.placeholder !== void 0 ? { placeholder: u.placeholder } : {}, ...a ? { action: a } : {}, lane: c ?? D }
  };
}
function j(t) {
  var n;
  return ((n = t == null ? void 0 : t.data) == null ? void 0 : n.kind) === "kit-action-field";
}
function dt(t, n) {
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
function ct(t) {
  return j(t) ? t.data.value : void 0;
}
function R(t) {
  var e;
  const n = (e = t == null ? void 0 : t.data) == null ? void 0 : e.kind;
  return n === "kit-picker" || n === "kit-glyph" || n === "kit-glyph-group" ? n : void 0;
}
function U(t) {
  return R(t) === "kit-picker";
}
function Y(t) {
  return R(t) === "kit-glyph";
}
function Q(t) {
  return R(t) === "kit-glyph-group";
}
function ut(t) {
  return R(t) !== void 0;
}
const M = /* @__PURE__ */ new Map();
function b(t, n) {
  return `${n ?? ""}#${t}`;
}
function ht(t, n) {
  M.set(b(t[1], n), performance.now());
}
function G(t, n, e, o) {
  const i = b(t, n), l = M.get(i);
  if (l === void 0) return 0;
  const r = e - l;
  return r >= V || r < -1e3 ? (M.delete(i), 0) : (o(), 1 - Math.max(0, r) / V);
}
function L(t, n) {
  const e = n === "full" ? t.width : Math.min(t.width, Math.max(0, n));
  return { x: t.x + t.width - e, y: t.y, width: e, height: t.height };
}
function Z(t, n) {
  return /^#[0-9a-f]{6}$/i.test(t) ? `${t}${Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0")}` : t;
}
function E(t, n, e) {
  return t === "danger" ? e ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : t === "accent" ? Z(n.accentColor, 0.14) : e ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const T = 1;
function A(t, n, e, o = 1) {
  const i = n.width - T * 2, l = n.height - T * 2;
  i <= 0 || l <= 0 || (t.save(), t.globalAlpha = o, t.fillStyle = e, t.fillRect(n.x + T, n.y + T, i, l), t.restore());
}
function O(t, n, e, o) {
  o <= 0 || A(t, n, e ? "#ffffff" : "#000000", (e ? 0.16 : 0.1) * o);
}
function F(t, n, e, o) {
  return t === "danger" ? e ? o ? "#fca5a5" : "#f87171" : o ? "#b91c1c" : "#dc2626" : t === "accent" ? n.accentColor : o ? n.textDark : n.textMedium;
}
function B(t, n, e, o) {
  if (o === void 0 || e <= 0 || n <= 0 || o < t || o > t + n) return -1;
  const i = n / e;
  return i <= 0 ? -1 : Math.min(e - 1, Math.max(0, Math.floor((o - t) / i)));
}
function $(t, n) {
  return n === "full" ? 0 : t - Math.min(t, Math.max(0, n));
}
function K(t, n, e) {
  const o = t.width / n;
  return { x: t.x + o * e, y: t.y, width: o, height: t.height };
}
const X = {
  kind: g.Custom,
  isMatch: U,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var C;
    const { ctx: e, rect: o, theme: i, hoverX: l } = t, r = n.data, d = S(i), a = L(o, P), c = Math.max(0, o.width - a.width), u = l !== void 0 && w(l, o.width, P), s = i.glideHoverMode !== "none", f = u && s, v = G(t.row, r.label, t.frameTime, t.requestAnimationFrame);
    if (c > 0) {
      e.save(), e.beginPath(), e.rect(o.x, o.y, c, o.height), e.clip();
      const y = r.value || r.placeholder || "";
      q(
        {
          ...t,
          rect: { ...o, width: c },
          // A placeholder is the grid's faint text, not the value colour.
          theme: r.value ? i : { ...i, textDark: i.textLight }
        },
        y,
        n.contentAlign
      ), e.restore();
    }
    f && A(e, a, r.hoverBg ?? E("neutral", i, d)), O(e, a, d, v);
    const h = Math.max(10, Math.min(14, o.height - 14)), m = a.x + a.width / 2, p = o.y + o.height / 2;
    e.save(), e.translate(m, p), e.rotate(Math.PI / 2), H(e, "chevron", -h / 2, -h / 2, h, f ? i.textDark : i.textMedium), e.restore(), l !== void 0 && ((C = t.overrideCursor) == null || C.call(t, u ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i }) => {
    var l, r;
    w(n, e.width, P) && (M.set(b(i[1], t.data.label), performance.now()), (r = (l = t.data).onOpen) == null || r.call(l), o());
  }
}, x = {
  kind: g.Custom,
  isMatch: Y,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var m;
    const { ctx: e, rect: o, theme: i, hoverX: l } = t, r = n.data, d = S(i), a = r.lane ?? "full", c = L(o, a), u = l !== void 0 && w(l, o.width, a), s = i.glideHoverMode !== "none", f = u && s || t.highlighted && s, v = G(t.row, r.label, t.frameTime, t.requestAnimationFrame);
    f && A(e, c, r.hoverBg ?? E(r.tone, i, d)), O(e, c, d, v);
    const h = Math.max(12, Math.min(16, o.height - 12));
    H(
      e,
      r.icon,
      c.x + (c.width - h) / 2,
      o.y + (o.height - h) / 2,
      h,
      F(r.tone, i, d, f)
    ), l !== void 0 && ((m = t.overrideCursor) == null || m.call(t, u ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i }) => {
    var r, d;
    const l = t.data.lane ?? "full";
    w(n, e.width, l) && (M.set(b(i[1], t.data.label), performance.now()), (d = (r = t.data).onActivate) == null || d.call(r), o());
  }
}, z = {
  kind: g.Custom,
  isMatch: j,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var k;
    const { ctx: e, rect: o, theme: i, hoverX: l } = t, r = n.data, d = S(i), a = r.action, c = r.lane ?? D, u = a ? L(o, c) : { x: o.x + o.width, y: o.y, width: 0, height: o.height }, s = a ? Math.max(0, o.width - u.width) : o.width, f = !!a && l !== void 0 && w(l, o.width, c), v = i.glideHoverMode !== "none", h = a ? G(t.row, a.label, t.frameTime, t.requestAnimationFrame) : 0;
    if (s > 0) {
      const _ = r.displayValue !== void 0 ? r.displayValue : r.value, J = _ || r.placeholder || "";
      e.save(), e.beginPath(), e.rect(o.x, o.y, s, o.height), e.clip(), q(
        {
          ...t,
          rect: { ...o, width: s },
          theme: _ ? i : { ...i, textDark: i.textLight }
        },
        J,
        n.contentAlign
      ), e.restore();
    }
    if (!a) return;
    const m = f && v || t.highlighted && v;
    m && A(e, u, a.hoverBg ?? E(a.tone, i, d)), O(e, u, d, h);
    const p = Math.max(10, Math.min(14, o.height - 14)), C = u.x + u.width / 2, y = o.y + o.height / 2;
    e.save(), e.translate(C, y), a.icon === "chevron" && e.rotate(Math.PI / 2), H(
      e,
      a.icon,
      -p / 2,
      -p / 2,
      p,
      F(a.tone, i, d, m)
    ), e.restore(), l !== void 0 && ((k = t.overrideCursor) == null || k.call(t, f ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i }) => {
    var a;
    const l = t.data, r = l.action;
    if (!r) return;
    const d = l.lane ?? D;
    w(n, e.width, d) && (M.set(b(i[1], r.label), performance.now()), (a = r.onActivate) == null || a.call(r), o());
  }
}, tt = {
  kind: g.Custom,
  isMatch: Q,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var v;
    const { ctx: e, rect: o, theme: i, hoverX: l } = t, r = n.data, d = S(i), a = r.lane ?? "full", c = L(o, a), u = Math.max(1, r.buttons.length), s = i.glideHoverMode !== "none", f = B($(o.width, a), c.width, u, l);
    r.buttons.forEach((h, m) => {
      const p = K(c, u, m), C = G(t.row, h.label, t.frameTime, t.requestAnimationFrame), y = s && (m === f || t.highlighted && m === 0);
      y && A(e, p, h.hoverBg ?? E(h.tone, i, d)), O(e, p, d, C);
      const k = Math.max(10, Math.min(16, Math.min(p.width - 8, o.height - 12)));
      k <= 0 || H(
        e,
        h.icon,
        p.x + (p.width - k) / 2,
        o.y + (o.height - k) / 2,
        k,
        F(h.tone, i, d, y)
      );
    }), l !== void 0 && ((v = t.overrideCursor) == null || v.call(t, f >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i }) => {
    var s;
    const l = t.data, r = l.lane ?? "full";
    if (!w(n, e.width, r)) return;
    const d = $(e.width, r), a = e.width - d, c = B(d, a, Math.max(1, l.buttons.length), n);
    if (c < 0) return;
    const u = l.buttons[c];
    M.set(b(i[1], u.label), performance.now()), (s = u.onActivate) == null || s.call(u), o();
  }
}, st = [
  X,
  x,
  tt,
  z
], ft = [
  "editable",
  "calculated",
  "read-only",
  "structural",
  "action"
], vt = ["none", "cell", "row"], et = "cell";
function I(t) {
  return t === "none" || t === "cell" || t === "row" ? t : et;
}
function mt(t) {
  return I(t) !== "none";
}
function pt(t, n, e, o) {
  if (!n) return !1;
  const i = I(t);
  return i === "none" ? !1 : i === "cell" ? n[0] === e && n[1] === o : n[1] === o;
}
function nt(t, n) {
  const e = t == null ? void 0 : t.glideRole;
  return e === "structural" || e === "action" || e === "calculated" || e === "read-only" ? e : !n.gridReadOnly && n.columnEditable && (t == null ? void 0 : t.readonly) !== !0 ? "editable" : "read-only";
}
function gt(t, n) {
  return nt(t, n) === "editable";
}
function kt(t) {
  return t === "editable";
}
function wt(t) {
  return t !== "action";
}
function Mt(t) {
  return t === "editable";
}
function Ct(t) {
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
function yt(t, n) {
  return { ...t, glideRole: n };
}
function bt(t) {
  const n = t == null ? void 0 : t.glideRole;
  return n === "editable" || n === "calculated" || n === "read-only" || n === "structural" || n === "action" ? n : void 0;
}
function At(t, n) {
  return { ...t, glideHoverMode: I(n) };
}
function Tt(t, n, e) {
  if (!t) return null;
  const o = t.current;
  if (!o) return null;
  const [i, l] = o.cell;
  if (e.length === 0)
    return { columns: t.columns, rows: N.empty(), current: void 0 };
  const r = l >= 0 && l < n.length ? n[l] : void 0;
  let d = r !== void 0 ? e.indexOf(r) : -1;
  if (d < 0) {
    const v = new Set(e);
    for (let h = Math.min(l - 1, n.length - 1); h >= 0; h--)
      if (v.has(n[h])) {
        d = e.indexOf(n[h]);
        break;
      }
    if (d < 0) {
      for (let h = Math.max(0, l + 1); h < n.length; h++)
        if (v.has(n[h])) {
          d = e.indexOf(n[h]);
          break;
        }
    }
    d < 0 && (d = Math.min(Math.max(0, l), e.length - 1));
  }
  const a = Math.max(0, i), c = o.range;
  if (d === l && c.width === 1 && c.height === 1 && c.x === a && c.y === l && o.rangeStack.length === 0) return null;
  const s = t.rows.length > 0 ? N.empty() : t.rows;
  return {
    columns: t.columns,
    rows: s,
    current: {
      cell: [a, d],
      range: { x: a, y: d, width: 1, height: 1 },
      rangeStack: []
    }
  };
}
export {
  D as ACTION_LANE,
  P as CONTROL_LANE,
  et as DEFAULT_GLIDE_HOVER_MODE,
  ft as GLIDE_CELL_ROLES,
  vt as GLIDE_HOVER_MODES,
  W as GLYPH_LANE,
  V as PRESS_MS,
  ct as actionFieldCellText,
  st as controlCellRenderers,
  bt as glideCellRoleOf,
  mt as glideHoverIsActive,
  kt as glideRoleAcceptsWrites,
  Mt as glideRoleAllowsFill,
  Ct as glideRoleDescription,
  wt as glideRoleShowsDataFocus,
  ut as isControlCell,
  w as isControlHit,
  gt as isGlideCellEditable,
  pt as isGlideCellHovered,
  j as isKitActionFieldCell,
  Y as isKitGlyphCell,
  Q as isKitGlyphGroupCell,
  U as isKitPickerCell,
  lt as kitActionFieldCell,
  rt as kitGlyphCell,
  at as kitGlyphGroupCell,
  it as kitPickerCell,
  I as normalizeGlideHoverMode,
  ht as pressControlCell,
  Tt as remapGlideSelectionAfterRows,
  nt as resolveGlideCellRole,
  yt as withGlideCellRole,
  At as withGlideHoverMode,
  dt as wrapActionFieldActivation
};
