import { GridCellKind as w, drawTextCell as Y, CompactSelection as B } from "@glideapps/glide-data-grid";
function P(t) {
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
const F = 24, I = 24, L = 4;
function Q(t, n, e, o, i = {}) {
  const l = Math.max(0, t);
  if (n === "full") return { laneStart: 0, laneWidth: l, bodyWidth: 0 };
  const r = Math.min(l, Math.max(0, n)), d = i.padding ?? 8, a = i.gap ?? L, c = Math.max(0, l - r);
  if (e === "after-text") {
    const s = Math.min(c, Math.max(0, d + Math.max(0, o) + a));
    return { laneStart: s, laneWidth: r, bodyWidth: s };
  }
  const h = c;
  return { laneStart: h, laneWidth: r, bodyWidth: h };
}
function q(t, n, e, o, i, l = {}) {
  if (!Number.isFinite(t) || n <= 0) return !1;
  const r = Q(n, e, o, i, l);
  return t >= r.laneStart && t <= r.laneStart + r.laneWidth;
}
const Z = 28, x = 90;
function C(t, n, e) {
  if (e === "full") return t >= 0 && t <= n;
  if (!Number.isFinite(t) || n <= 0) return !1;
  const o = n - Math.max(0, e);
  return t >= o && t <= n;
}
function ft(t) {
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
function mt(t) {
  return {
    kind: w.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.label,
    data: { kind: "kit-glyph", lane: Z, ...t }
  };
}
function vt(t) {
  return {
    kind: w.Custom,
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    copyData: t.buttons.map((n) => n.label).join(" / "),
    data: { kind: "kit-glyph-group", lane: Z, ...t }
  };
}
function pt(t) {
  const { align: n, readonly: e = !1, allowOverlay: o, role: i, span: l, cursor: r, themeOverride: d, action: a, lane: c, actionPlacement: h, ...s } = t, f = h ?? (i === "structural" ? "after-text" : "trailing");
  return {
    kind: w.Custom,
    allowOverlay: o ?? !e,
    readonly: e,
    copyData: s.value,
    contentAlign: n,
    cursor: r,
    themeOverride: d,
    ...l ? { span: l } : {},
    ...i ? { glideRole: i } : {},
    ...a ? { glideActionLabel: a.label } : {},
    data: {
      kind: "kit-action-field",
      value: s.value,
      ...s.displayValue !== void 0 ? { displayValue: s.displayValue } : {},
      ...s.placeholder !== void 0 ? { placeholder: s.placeholder } : {},
      ...a ? { action: a } : {},
      lane: c ?? I,
      actionPlacement: f
    }
  };
}
function K(t) {
  var n;
  return ((n = t == null ? void 0 : t.data) == null ? void 0 : n.kind) === "kit-action-field";
}
function gt(t, n) {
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
function kt(t) {
  return K(t) ? t.data.value : void 0;
}
function E(t) {
  var e;
  const n = (e = t == null ? void 0 : t.data) == null ? void 0 : e.kind;
  return n === "kit-picker" || n === "kit-glyph" || n === "kit-glyph-group" ? n : void 0;
}
function et(t) {
  return E(t) === "kit-picker";
}
function nt(t) {
  return E(t) === "kit-glyph";
}
function ot(t) {
  return E(t) === "kit-glyph-group";
}
function wt(t) {
  return E(t) !== void 0;
}
const y = /* @__PURE__ */ new Map();
function b(t, n) {
  return `${n ?? ""}#${t}`;
}
function Mt(t, n) {
  y.set(b(t[1], n), performance.now());
}
function G(t, n, e, o) {
  const i = b(t, n), l = y.get(i);
  if (l === void 0) return 0;
  const r = e - l;
  return r >= x || r < -1e3 ? (y.delete(i), 0) : (o(), 1 - Math.max(0, r) / x);
}
function _(t, n) {
  const e = n === "full" ? t.width : Math.min(t.width, Math.max(0, n));
  return { x: t.x + t.width - e, y: t.y, width: e, height: t.height };
}
function it(t, n) {
  return /^#[0-9a-f]{6}$/i.test(t) ? `${t}${Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0")}` : t;
}
function R(t, n, e) {
  return t === "danger" ? e ? "rgba(248,113,113,0.24)" : "rgba(220,38,38,0.14)" : t === "accent" ? it(n.accentColor, 0.14) : e ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.055)";
}
const S = 1;
function A(t, n, e, o = 1) {
  const i = n.width - S * 2, l = n.height - S * 2;
  i <= 0 || l <= 0 || (t.save(), t.globalAlpha = o, t.fillStyle = e, t.fillRect(n.x + S, n.y + S, i, l), t.restore());
}
function O(t, n, e, o) {
  o <= 0 || A(t, n, e ? "#ffffff" : "#000000", (e ? 0.16 : 0.1) * o);
}
function W(t, n, e, o) {
  return t === "danger" ? e ? o ? "#fca5a5" : "#f87171" : o ? "#b91c1c" : "#dc2626" : t === "accent" ? n.accentColor : o ? n.textDark : n.textMedium;
}
function U(t, n, e, o) {
  if (o === void 0 || e <= 0 || n <= 0 || o < t || o > t + n) return -1;
  const i = n / e;
  return i <= 0 ? -1 : Math.min(e - 1, Math.max(0, Math.floor((o - t) / i)));
}
function j(t, n) {
  return n === "full" ? 0 : t - Math.min(t, Math.max(0, n));
}
function rt(t, n, e) {
  const o = t.width / n;
  return { x: t.x + o * e, y: t.y, width: o, height: t.height };
}
const at = {
  kind: w.Custom,
  isMatch: et,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var k;
    const { ctx: e, rect: o, theme: i, hoverX: l } = t, r = n.data, d = P(i), a = _(o, F), c = Math.max(0, o.width - a.width), h = l !== void 0 && C(l, o.width, F), s = i.glideHoverMode !== "none", f = h && s, m = G(t.row, r.label, t.frameTime, t.requestAnimationFrame);
    if (c > 0) {
      e.save(), e.beginPath(), e.rect(o.x, o.y, c, o.height), e.clip();
      const g = r.value || r.placeholder || "";
      Y(
        {
          ...t,
          rect: { ...o, width: c },
          // A placeholder is the grid's faint text, not the value colour.
          theme: r.value ? i : { ...i, textDark: i.textLight }
        },
        g,
        n.contentAlign
      ), e.restore();
    }
    f && A(e, a, r.hoverBg ?? R("neutral", i, d)), O(e, a, d, m);
    const u = Math.max(10, Math.min(14, o.height - 14)), v = a.x + a.width / 2, p = o.y + o.height / 2;
    e.save(), e.translate(v, p), e.rotate(Math.PI / 2), H(e, "chevron", -u / 2, -u / 2, u, f ? i.textDark : i.textMedium), e.restore(), l !== void 0 && ((k = t.overrideCursor) == null || k.call(t, h ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i }) => {
    var l, r;
    C(n, e.width, F) && (y.set(b(i[1], t.data.label), performance.now()), (r = (l = t.data).onOpen) == null || r.call(l), o());
  }
}, lt = {
  kind: w.Custom,
  isMatch: nt,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var v;
    const { ctx: e, rect: o, theme: i, hoverX: l } = t, r = n.data, d = P(i), a = r.lane ?? "full", c = _(o, a), h = l !== void 0 && C(l, o.width, a), s = i.glideHoverMode !== "none", f = h && s || t.highlighted && s, m = G(t.row, r.label, t.frameTime, t.requestAnimationFrame);
    f && A(e, c, r.hoverBg ?? R(r.tone, i, d)), O(e, c, d, m);
    const u = Math.max(12, Math.min(16, o.height - 12));
    H(
      e,
      r.icon,
      c.x + (c.width - u) / 2,
      o.y + (o.height - u) / 2,
      u,
      W(r.tone, i, d, f)
    ), l !== void 0 && ((v = t.overrideCursor) == null || v.call(t, h ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i }) => {
    var r, d;
    const l = t.data.lane ?? "full";
    C(n, e.width, l) && (y.set(b(i[1], t.data.label), performance.now()), (d = (r = t.data).onActivate) == null || d.call(r), o());
  }
}, T = /* @__PURE__ */ new Map();
function J(t, n) {
  return `${n}#${t}`;
}
const dt = {
  kind: w.Custom,
  isMatch: K,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var $;
    const { ctx: e, rect: o, theme: i, hoverX: l } = t, r = n.data, d = P(i), a = r.action, c = r.lane ?? I, h = r.actionPlacement ?? "trailing", s = i.cellHorizontalPadding ?? 8, f = r.displayValue !== void 0 ? r.displayValue : r.value, m = f || r.placeholder || "", u = i.glideHoverMode !== "none";
    e.save(), e.font = i.baseFontFull;
    const v = m ? e.measureText(m).width : 0;
    e.restore(), a && (T.size > 600 && T.clear(), T.set(J(t.row, a.label), v));
    const p = a ? Q(o.width, c, h, v, { padding: s, gap: L }) : { laneStart: o.width, laneWidth: 0, bodyWidth: o.width }, k = p.bodyWidth, g = { x: o.x + p.laneStart, y: o.y, width: p.laneWidth, height: o.height }, M = !!a && l !== void 0 && q(l, o.width, c, h, v, { padding: s, gap: L }), X = a ? G(t.row, a.label, t.frameTime, t.requestAnimationFrame) : 0;
    if (k > 0 && (e.save(), e.beginPath(), e.rect(o.x, o.y, k, o.height), e.clip(), Y(
      {
        ...t,
        rect: { ...o, width: k },
        theme: f ? i : { ...i, textDark: i.textLight }
      },
      m,
      n.contentAlign
    ), e.restore()), !a) return;
    const V = M && u || t.highlighted && u;
    V && A(e, g, a.hoverBg ?? R(a.tone, i, d)), O(e, g, d, X);
    const D = Math.max(10, Math.min(14, o.height - 14)), z = g.x + g.width / 2, tt = o.y + o.height / 2;
    e.save(), e.translate(z, tt), a.icon === "chevron" && e.rotate(Math.PI / 2), H(
      e,
      a.icon,
      -D / 2,
      -D / 2,
      D,
      W(a.tone, i, d, V)
    ), e.restore(), l !== void 0 && (($ = t.overrideCursor) == null || $.call(t, M ? "pointer" : "default"));
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i, theme: l }) => {
    var f;
    const r = t.data, d = r.action;
    if (!d) return;
    const a = r.lane ?? I, c = r.actionPlacement ?? "trailing", h = T.get(J(i[1], d.label));
    (h === void 0 ? C(n, e.width, a) : q(n, e.width, a, c, h, {
      padding: l.cellHorizontalPadding ?? 8,
      gap: L
    })) && (y.set(b(i[1], d.label), performance.now()), (f = d.onActivate) == null || f.call(d), o());
  }
}, ct = {
  kind: w.Custom,
  isMatch: ot,
  needsHover: !0,
  needsHoverPosition: !0,
  draw: (t, n) => {
    var m;
    const { ctx: e, rect: o, theme: i, hoverX: l } = t, r = n.data, d = P(i), a = r.lane ?? "full", c = _(o, a), h = Math.max(1, r.buttons.length), s = i.glideHoverMode !== "none", f = U(j(o.width, a), c.width, h, l);
    r.buttons.forEach((u, v) => {
      const p = rt(c, h, v), k = G(t.row, u.label, t.frameTime, t.requestAnimationFrame), g = s && (v === f || t.highlighted && v === 0);
      g && A(e, p, u.hoverBg ?? R(u.tone, i, d)), O(e, p, d, k);
      const M = Math.max(10, Math.min(16, Math.min(p.width - 8, o.height - 12)));
      M <= 0 || H(
        e,
        u.icon,
        p.x + (p.width - M) / 2,
        o.y + (o.height - M) / 2,
        M,
        W(u.tone, i, d, g)
      );
    }), l !== void 0 && ((m = t.overrideCursor) == null || m.call(t, f >= 0 ? "pointer" : "default"));
  },
  onSelect: ({ preventDefault: t }) => {
    t();
  },
  onClick: ({ cell: t, posX: n, bounds: e, preventDefault: o, location: i }) => {
    var s;
    const l = t.data, r = l.lane ?? "full";
    if (!C(n, e.width, r)) return;
    const d = j(e.width, r), a = e.width - d, c = U(d, a, Math.max(1, l.buttons.length), n);
    if (c < 0) return;
    const h = l.buttons[c];
    y.set(b(i[1], h.label), performance.now()), (s = h.onActivate) == null || s.call(h), o();
  }
}, yt = [
  at,
  lt,
  ct,
  dt
], Ct = [
  "editable",
  "calculated",
  "read-only",
  "structural",
  "action"
], bt = ["none", "cell", "row"], ut = "cell";
function N(t) {
  return t === "none" || t === "cell" || t === "row" ? t : ut;
}
function At(t) {
  return N(t) !== "none";
}
function St(t, n, e, o) {
  if (!n) return !1;
  const i = N(t);
  return i === "none" ? !1 : i === "cell" ? n[0] === e && n[1] === o : n[1] === o;
}
function ht(t, n) {
  const e = t == null ? void 0 : t.glideRole;
  return e === "structural" || e === "action" || e === "calculated" || e === "read-only" ? e : !n.gridReadOnly && n.columnEditable && (t == null ? void 0 : t.readonly) !== !0 ? "editable" : "read-only";
}
function Tt(t, n) {
  return ht(t, n) === "editable";
}
function Lt(t) {
  return t === "editable";
}
function Pt(t) {
  return t !== "action";
}
function Ht(t) {
  return t === "editable";
}
function Et(t) {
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
function Gt(t, n) {
  return { ...t, glideRole: n };
}
function Rt(t) {
  const n = t == null ? void 0 : t.glideRole;
  return n === "editable" || n === "calculated" || n === "read-only" || n === "structural" || n === "action" ? n : void 0;
}
function Ot(t, n) {
  return { ...t, glideHoverMode: N(n) };
}
function Dt(t, n, e) {
  if (!t) return null;
  const o = t.current;
  if (!o) return null;
  const [i, l] = o.cell;
  if (e.length === 0)
    return { columns: t.columns, rows: B.empty(), current: void 0 };
  const r = l >= 0 && l < n.length ? n[l] : void 0;
  let d = r !== void 0 ? e.indexOf(r) : -1;
  if (d < 0) {
    const m = new Set(e);
    for (let u = Math.min(l - 1, n.length - 1); u >= 0; u--)
      if (m.has(n[u])) {
        d = e.indexOf(n[u]);
        break;
      }
    if (d < 0) {
      for (let u = Math.max(0, l + 1); u < n.length; u++)
        if (m.has(n[u])) {
          d = e.indexOf(n[u]);
          break;
        }
    }
    d < 0 && (d = Math.min(Math.max(0, l), e.length - 1));
  }
  const a = Math.max(0, i), c = o.range;
  if (d === l && c.width === 1 && c.height === 1 && c.x === a && c.y === l && o.rangeStack.length === 0) return null;
  const s = t.rows.length > 0 ? B.empty() : t.rows;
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
  I as ACTION_LANE,
  L as ACTION_LANE_GAP,
  F as CONTROL_LANE,
  ut as DEFAULT_GLIDE_HOVER_MODE,
  Ct as GLIDE_CELL_ROLES,
  bt as GLIDE_HOVER_MODES,
  Z as GLYPH_LANE,
  x as PRESS_MS,
  kt as actionFieldCellText,
  Q as actionFieldLaneGeometry,
  yt as controlCellRenderers,
  Rt as glideCellRoleOf,
  At as glideHoverIsActive,
  Lt as glideRoleAcceptsWrites,
  Ht as glideRoleAllowsFill,
  Et as glideRoleDescription,
  Pt as glideRoleShowsDataFocus,
  q as isActionFieldLaneHit,
  wt as isControlCell,
  C as isControlHit,
  Tt as isGlideCellEditable,
  St as isGlideCellHovered,
  K as isKitActionFieldCell,
  nt as isKitGlyphCell,
  ot as isKitGlyphGroupCell,
  et as isKitPickerCell,
  pt as kitActionFieldCell,
  mt as kitGlyphCell,
  vt as kitGlyphGroupCell,
  ft as kitPickerCell,
  N as normalizeGlideHoverMode,
  Mt as pressControlCell,
  Dt as remapGlideSelectionAfterRows,
  ht as resolveGlideCellRole,
  Gt as withGlideCellRole,
  Ot as withGlideHoverMode,
  gt as wrapActionFieldActivation
};
