import { GridCellKind as k, drawTextCell as q, CompactSelection as I } from "@glideapps/glide-data-grid";
function H(t) {
  const n = t.bgCell.replace("#", "");
  if (n.length !== 6) return t.textDark === "#ffffff";
  const e = parseInt(n, 16);
  return (0.2126 * (e >> 16 & 255) + 0.7152 * (e >> 8 & 255) + 0.0722 * (e & 255)) / 255 < 0.5;
}
function R(t, n, e, i, o, r) {
  t.save(), t.strokeStyle = r, t.lineWidth = Math.max(1.25, o / 10), t.lineCap = "round", t.lineJoin = "round";
  const l = o / 2, a = e + l, c = i + l;
  if (t.beginPath(), n === "plus")
    t.moveTo(e + o * 0.15, c), t.lineTo(e + o * 0.85, c), t.moveTo(a, i + o * 0.15), t.lineTo(a, i + o * 0.85);
  else if (n === "trash") {
    const u = i + o * 0.28;
    t.moveTo(e + o * 0.16, u), t.lineTo(e + o * 0.84, u), t.moveTo(e + o * 0.3, u), t.lineTo(e + o * 0.34, i + o * 0.14), t.lineTo(e + o * 0.66, i + o * 0.14), t.lineTo(e + o * 0.7, u), t.moveTo(e + o * 0.26, u), t.lineTo(e + o * 0.32, i + o * 0.86), t.lineTo(e + o * 0.68, i + o * 0.86), t.lineTo(e + o * 0.74, u);
  } else if (n === "chevron")
    t.moveTo(e + o * 0.35, i + o * 0.24), t.lineTo(e + o * 0.62, c), t.lineTo(e + o * 0.35, i + o * 0.76);
  else if (n === "search") {
    const u = o * 0.28;
    t.arc(a - o * 0.06, c - o * 0.06, u, 0, Math.PI * 2), t.moveTo(a + u * 0.45, c + u * 0.45), t.lineTo(e + o * 0.86, i + o * 0.86);
  } else
    t.moveTo(e + o * 0.18, c), t.lineTo(e + o * 0.42, i + o * 0.74), t.lineTo(e + o * 0.84, i + o * 0.28);
  t.stroke(), t.restore();
}
const G = 24, $ = 28, _ = 90;
function w(t, n, e) {
  if (e === "full") return t >= 0 && t <= n;
  if (!Number.isFinite(t) || n <= 0) return !1;
  const i = n - Math.max(0, e);
  return t >= i && t <= n;
}
function z(t) {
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
function tt(t) {
  return {
    kind: k.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.label,
    data: { kind: "kit-glyph", lane: $, ...t }
  };
}
function nt(t) {
  return {
    kind: k.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.buttons.map((n) => n.label).join(" / "),
    data: { kind: "kit-glyph-group", lane: $, ...t }
  };
}
function y(t) {
  var e;
  const n = (e = t == null ? void 0 : t.data) == null ? void 0 : e.kind;
  return n === "kit-picker" || n === "kit-glyph" || n === "kit-glyph-group" ? n : void 0;
}
function V(t) {
  return y(t) === "kit-picker";
}
function W(t) {
  return y(t) === "kit-glyph";
}
function j(t) {
  return y(t) === "kit-glyph-group";
}
function et(t) {
  return y(t) !== void 0;
}
const p = /* @__PURE__ */ new Map();
function M(t, n) {
  return `${n ?? ""}#${t}`;
}
function ot(t, n) {
  p.set(M(t[1], n), performance.now());
}
function E(t, n, e, i) {
  const o = M(t, n), r = p.get(o);
  if (r === void 0) return 0;
  const l = e - r;
  return l >= _ || l < -1e3 ? (p.delete(o), 0) : (i(), 1 - Math.max(0, l) / _);
}
function D(t, n) {
  const e = n === "full" ? t.width : Math.min(t.width, Math.max(0, n));
  return { x: t.x + t.width - e, y: t.y, width: e, height: t.height };
}
function J(t, n) {
  return /^#[0-9a-f]{6}$/i.test(t) ? `${t}${Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0")}` : t;
}
function L(t, n, e) {
  return t === "danger" ? e ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : t === "accent" ? J(n.accentColor, 0.14) : e ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const T = 1;
function A(t, n, e, i = 1) {
  const o = n.width - T * 2, r = n.height - T * 2;
  o <= 0 || r <= 0 || (t.save(), t.globalAlpha = i, t.fillStyle = e, t.fillRect(n.x + T, n.y + T, o, r), t.restore());
}
function O(t, n, e, i) {
  i <= 0 || A(t, n, e ? "#ffffff" : "#000000", (e ? 0.16 : 0.1) * i);
}
function B(t, n, e, i) {
  return t === "danger" ? e ? i ? "#fca5a5" : "#f87171" : i ? "#b91c1c" : "#dc2626" : t === "accent" ? n.accentColor : i ? n.textDark : n.textMedium;
}
function F(t, n, e, i) {
  if (i === void 0 || e <= 0 || n <= 0 || i < t || i > t + n) return -1;
  const o = n / e;
  return o <= 0 ? -1 : Math.min(e - 1, Math.max(0, Math.floor((i - t) / o)));
}
function N(t, n) {
  return n === "full" ? 0 : t - Math.min(t, Math.max(0, n));
}
function U(t, n, e) {
  const i = t.width / n;
  return { x: t.x + i * e, y: t.y, width: i, height: t.height };
}
const Y = {
  kind: k.Custom,
  isMatch: V,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var C;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, l = n.data, a = H(o), c = D(i, G), u = Math.max(0, i.width - c.width), h = r !== void 0 && w(r, i.width, G), f = o.glideHoverMode !== "none", s = h && f, m = E(t.row, l.label, t.frameTime, t.requestAnimationFrame);
    if (u > 0) {
      e.save(), e.beginPath(), e.rect(i.x, i.y, u, i.height), e.clip();
      const b = l.value || l.placeholder || "";
      q(
        {
          ...t,
          rect: { ...i, width: u },
          // A placeholder is the grid's faint text, not the value colour.
          theme: l.value ? o : { ...o, textDark: o.textLight }
        },
        b,
        n.contentAlign
      ), e.restore();
    }
    s && A(e, c, l.hoverBg ?? L("neutral", o, a)), O(e, c, a, m);
    const d = Math.max(10, Math.min(14, i.height - 14)), v = c.x + c.width / 2, g = i.y + i.height / 2;
    e.save(), e.translate(v, g), e.rotate(Math.PI / 2), R(e, "chevron", -d / 2, -d / 2, d, s ? o.textDark : o.textMedium), e.restore(), r !== void 0 && ((C = t.overrideCursor) == null || C.call(t, h ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var r, l;
    w(n, e.width, G) && (p.set(M(o[1], t.data.label), performance.now()), (l = (r = t.data).onOpen) == null || l.call(r), i());
  }
}, Q = {
  kind: k.Custom,
  isMatch: W,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var v;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, l = n.data, a = H(o), c = l.lane ?? "full", u = D(i, c), h = r !== void 0 && w(r, i.width, c), f = o.glideHoverMode !== "none", s = h && f || t.highlighted && f, m = E(t.row, l.label, t.frameTime, t.requestAnimationFrame);
    s && A(e, u, l.hoverBg ?? L(l.tone, o, a)), O(e, u, a, m);
    const d = Math.max(12, Math.min(16, i.height - 12));
    R(
      e,
      l.icon,
      u.x + (u.width - d) / 2,
      i.y + (i.height - d) / 2,
      d,
      B(l.tone, o, a, s)
    ), r !== void 0 && ((v = t.overrideCursor) == null || v.call(t, h ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var l, a;
    const r = t.data.lane ?? "full";
    w(n, e.width, r) && (p.set(M(o[1], t.data.label), performance.now()), (a = (l = t.data).onActivate) == null || a.call(l), i());
  }
}, Z = {
  kind: k.Custom,
  isMatch: j,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var m;
    const { ctx: e, rect: i, theme: o, hoverX: r } = t, l = n.data, a = H(o), c = l.lane ?? "full", u = D(i, c), h = Math.max(1, l.buttons.length), f = o.glideHoverMode !== "none", s = F(N(i.width, c), u.width, h, r);
    l.buttons.forEach((d, v) => {
      const g = U(u, h, v), C = E(t.row, d.label, t.frameTime, t.requestAnimationFrame), b = f && (v === s || t.highlighted && v === 0);
      b && A(e, g, d.hoverBg ?? L(d.tone, o, a)), O(e, g, a, C);
      const S = Math.max(10, Math.min(16, Math.min(g.width - 8, i.height - 12)));
      S <= 0 || R(
        e,
        d.icon,
        g.x + (g.width - S) / 2,
        i.y + (i.height - S) / 2,
        S,
        B(d.tone, o, a, b)
      );
    }), r !== void 0 && ((m = t.overrideCursor) == null || m.call(t, s >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: i, location: o }) => {
    var f;
    const r = t.data, l = r.lane ?? "full";
    if (!w(n, e.width, l)) return;
    const a = N(e.width, l), c = e.width - a, u = F(a, c, Math.max(1, r.buttons.length), n);
    if (u < 0) return;
    const h = r.buttons[u];
    p.set(M(o[1], h.label), performance.now()), (f = h.onActivate) == null || f.call(h), i();
  }
}, it = [
  Y,
  Q,
  Z
], rt = [
  "editable",
  "calculated",
  "read-only",
  "structural",
  "action"
], lt = ["none", "cell", "row"], K = "row";
function P(t) {
  return t === "none" || t === "cell" || t === "row" ? t : K;
}
function at(t) {
  return P(t) !== "none";
}
function ut(t, n, e, i) {
  if (!n) return !1;
  const o = P(t);
  return o === "none" ? !1 : o === "cell" ? n[0] === e && n[1] === i : n[1] === i;
}
function X(t, n) {
  const e = t == null ? void 0 : t.glideRole;
  return e === "structural" || e === "action" ? e : !n.gridReadOnly && n.columnEditable && (t == null ? void 0 : t.readonly) !== !0 ? "editable" : e === "calculated" ? "calculated" : "read-only";
}
function ct(t, n) {
  return X(t, n) === "editable";
}
function dt(t) {
  return t === "editable";
}
function ht(t) {
  return t !== "action";
}
function ft(t) {
  return t === "editable";
}
function st(t) {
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
function mt(t, n) {
  return { ...t, glideRole: n };
}
function vt(t) {
  const n = t == null ? void 0 : t.glideRole;
  return n === "editable" || n === "calculated" || n === "read-only" || n === "structural" || n === "action" ? n : void 0;
}
function gt(t, n) {
  return { ...t, glideHoverMode: P(n) };
}
function pt(t, n, e) {
  if (!t) return null;
  const i = t.current;
  if (!i) return null;
  const [o, r] = i.cell;
  if (e.length === 0)
    return { columns: t.columns, rows: I.empty(), current: void 0 };
  const l = r >= 0 && r < n.length ? n[r] : void 0;
  let a = l !== void 0 ? e.indexOf(l) : -1;
  if (a < 0) {
    const m = new Set(e);
    for (let d = Math.min(r - 1, n.length - 1); d >= 0; d--)
      if (m.has(n[d])) {
        a = e.indexOf(n[d]);
        break;
      }
    if (a < 0) {
      for (let d = Math.max(0, r + 1); d < n.length; d++)
        if (m.has(n[d])) {
          a = e.indexOf(n[d]);
          break;
        }
    }
    a < 0 && (a = Math.min(Math.max(0, r), e.length - 1));
  }
  const c = Math.max(0, o), u = i.range;
  if (a === r && u.width === 1 && u.height === 1 && u.x === c && u.y === r && i.rangeStack.length === 0) return null;
  const f = t.rows.length > 0 ? I.empty() : t.rows;
  return {
    columns: t.columns,
    rows: f,
    current: {
      cell: [c, a],
      range: { x: c, y: a, width: 1, height: 1 },
      rangeStack: []
    }
  };
}
export {
  G as CONTROL_LANE,
  K as DEFAULT_GLIDE_HOVER_MODE,
  rt as GLIDE_CELL_ROLES,
  lt as GLIDE_HOVER_MODES,
  $ as GLYPH_LANE,
  _ as PRESS_MS,
  it as controlCellRenderers,
  vt as glideCellRoleOf,
  at as glideHoverIsActive,
  dt as glideRoleAcceptsWrites,
  ft as glideRoleAllowsFill,
  st as glideRoleDescription,
  ht as glideRoleShowsDataFocus,
  et as isControlCell,
  w as isControlHit,
  ct as isGlideCellEditable,
  ut as isGlideCellHovered,
  W as isKitGlyphCell,
  j as isKitGlyphGroupCell,
  V as isKitPickerCell,
  tt as kitGlyphCell,
  nt as kitGlyphGroupCell,
  z as kitPickerCell,
  P as normalizeGlideHoverMode,
  ot as pressControlCell,
  pt as remapGlideSelectionAfterRows,
  X as resolveGlideCellRole,
  mt as withGlideCellRole,
  gt as withGlideHoverMode
};
