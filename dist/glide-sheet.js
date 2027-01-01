"use client";
import { jsx as E, jsxs as yt, Fragment as Fr } from "react/jsx-runtime";
import Mr, { useMemo as Q, useEffect as ie, useRef as w, useLayoutEffect as co, useState as Se, useCallback as x } from "react";
import { getDefaultTheme as Ar, GridCellKind as Y, TextCellEntry as Dr, CompactSelection as _t, DataEditorWithRowDetails as Rr } from "@glideapps/glide-data-grid";
import { GridCellKind as sl } from "@glideapps/glide-data-grid";
import { Eye as so, Copy as Gr, ClipboardPaste as Ir, Trash2 as Or, Scissors as Lr } from "lucide-react";
import { u as fn, a as Br, b as Eo, P as Hr, M as To, c as Pr, d as _r, g as Nr, G as Kr, e as Wr, f as $r, m as Ur, I as ao, s as Lt, i as zr, h as Yr, j as uo, k as jr, l as Xr, n as qr, o as fo, p as ho, C as Vr, q as vt, r as go, t as Qr, v as Jr, w as Zr } from "./chunks/RowDisclosure-Di8bqHGw.js";
import { x as ul, y as dl, z as fl, A as hl, B as gl, D as ml, R as pl, E as bl, F as yl, H as vl, J as xl, K as wl, L as Cl } from "./chunks/RowDisclosure-Di8bqHGw.js";
import { t as ei, c as ti, s as ni, m as dn, l as Bt, g as oi, u as ri, o as ii, k as li, w as mo, p as po, j as ci, v as si, D as ai, x as ui, n as di } from "./chunks/roles-CVhqGQUB.js";
import { P as El, y as Tl, z as Sl, A as Fl, B as Ml, C as Al, r as Dl, E as Rl, q as Gl } from "./chunks/roles-CVhqGQUB.js";
import { c as fi } from "./chunks/glide-overlay-BAM2NPqx.js";
import { G as Ol, g as Ll, a as Bl, s as Hl } from "./chunks/glide-overlay-BAM2NPqx.js";
import { D as So, E as Fo, F as hi, v as gi, H as bo, I as mi, n as pi, l as yo, m as Ht, B as bi, k as Pt, z as vo, h as yi, J as vi, L as xi, M as wi, N as Ci, O as ki, Q as Ei, R as Ti, f as Si, y as Fi, c as Mi } from "./chunks/pendingDraftCells-qrD5cF69.js";
import { s as _l, t as Nl, u as Kl, S as Wl, T as $l, U as Ul, x as zl } from "./chunks/pendingDraftCells-qrD5cF69.js";
function Mo(i = "light") {
  return i === "dark" ? {
    muted: "#a1a1aa",
    faint: "#71717a",
    override: "#fbbf24",
    editableBg: "#27272a",
    editableHoverBg: "#3f3f46",
    readonlyHoverBg: "#27272a",
    calculatedBg: "#1f2a36",
    calculatedHoverBg: "#283646"
  } : {
    muted: "#52525b",
    faint: "#71717a",
    override: "#b45309",
    editableBg: "#eff6ff",
    editableHoverBg: "#dbeafe",
    readonlyHoverBg: "#f4f4f5",
    calculatedBg: "#eef3f8",
    calculatedHoverBg: "#e3ebf3"
  };
}
function Ai(i = {}) {
  const { fontSize: l = 12, mode: a = "light", accent: p = "#2563eb", controlLane: y, overrides: g } = i, M = Ar(), v = a === "light";
  return {
    ...M,
    accentColor: p,
    accentFg: "#ffffff",
    accentLight: v ? "#dbeafe" : "#3f3f46",
    textDark: v ? "#18181b" : "#ffffff",
    textMedium: v ? "#71717a" : "#a1a1aa",
    textLight: v ? "#a1a1aa" : "#71717a",
    textBubble: v ? "#18181b" : "#ffffff",
    ...ti(a),
    bgCell: v ? "#ffffff" : "#18181b",
    bgCellMedium: v ? "#fafafa" : "#1c1c1f",
    bgBubble: v ? "#f4f4f5" : "#27272a",
    bgBubbleSelected: v ? "#dbeafe" : "#3f3f46",
    bgSearchResult: v ? "#fef08a" : "#713f12",
    borderColor: v ? "#e4e4e7" : "#3f3f46",
    drilldownBorder: v ? "#e4e4e7" : "#3f3f46",
    linkColor: p,
    cellHorizontalPadding: 8,
    cellVerticalPadding: 4,
    headerFontStyle: `600 ${Math.max(10, l - 1)}px`,
    baseFontStyle: `${l}px`,
    markerFontStyle: `500 ${l}px`,
    fontFamily: "Inter, Roboto, -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Ubuntu, noto, arial, sans-serif",
    editorFontSize: `${l}px`,
    lineHeight: 1.4,
    /* fork: role-aware focus reads this; editable focus stays the accent. */
    glideMutedFocusColor: v ? "#71717a" : "#a1a1aa",
    ...y !== void 0 ? { glideControlLane: y } : null,
    ...g
  };
}
function Di(i = 12, l) {
  const a = fn(), p = (a == null ? void 0 : a.mode) ?? "light", { menu: y } = Br(), g = y.touchTarget;
  return Q(() => {
    const M = ei((a == null ? void 0 : a.accent) ?? "zinc");
    return {
      theme: Ai({ fontSize: i, mode: p, accent: M, controlLane: g, overrides: l }),
      cellColors: Mo(p),
      mode: p
    };
  }, [p, a == null ? void 0 : a.accent, i, g, l]);
}
function Ri(i) {
  const l = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let p = 0;
  const y = (g) => {
    let M = l.get(g);
    M || (M = { current: null }, l.set(g, M));
    let v = a.get(g);
    if (!v) {
      v = (I) => {
        const { value: m, onChange: J, onFinishedEditing: _, isHighlighted: Fe, validatedSelection: le, initialValue: fe, pickerInputMode: Ne } = I, ee = Ne === "select-only", be = M.current, { cfg: S, align: R, activation: O, selectAllOnOpen: j, originalValue: Ke, portal: ye } = be, ce = w(m), Ie = w(!1), We = w(null), Oe = w(null), X = (m == null ? void 0 : m.kind) === Y.Custom ? m.data : void 0, Le = (X == null ? void 0 : X.kind) === "kit-action-field", Be = String(Le ? (X == null ? void 0 : X.value) ?? "" : (m == null ? void 0 : m.data) ?? ""), $e = (H) => {
          var Et, lt, ct;
          const G = ((Et = ce.current) == null ? void 0 : Et.kind) === Y.Custom && ((lt = ce.current.data) == null ? void 0 : lt.kind) === "kit-action-field" ? ce.current : (m == null ? void 0 : m.kind) === Y.Custom && ((ct = m.data) == null ? void 0 : ct.kind) === "kit-action-field" ? m : null, $ = G ? { ...G, copyData: H, data: { ...G.data, value: H, displayValue: H } } : { kind: Y.Text, data: H, displayData: H, allowOverlay: !0 };
          ce.current = $, J($);
        }, Nt = () => _(ce.current), Kt = () => _(ce.current, [1, 0]), Ue = () => _(void 0, [0, 0]);
        if (co(() => {
          if (O < 0) return;
          const H = (S == null ? void 0 : S.kind) === "select", G = ee && H;
          fe !== void 0 && (Le && !G ? $e(fe) : G && !Le && (m == null ? void 0 : m.kind) === Y.Text && m.data !== Ke && $e(Ke));
          const $ = We.current;
          $ && ($.focus({ preventScroll: !0 }), j ? $.select() : $.setSelectionRange($.value.length, $.value.length));
        }, [O]), co(() => {
          if (O < 0 || (S == null ? void 0 : S.kind) !== "select") return;
          const H = Oe.current;
          if (!H) return;
          const G = H.querySelector("input, textarea, [data-search-trigger]");
          !G || G.ownerDocument.activeElement === G || G.focus({ preventScroll: !0 });
        }, [O]), S === null)
          return /* @__PURE__ */ E(
            Dr,
            {
              style: R ? { textAlign: R } : void 0,
              highlight: Fe,
              autoFocus: (m == null ? void 0 : m.readonly) !== !0,
              disabled: (m == null ? void 0 : m.readonly) === !0,
              altNewline: !0,
              value: Be,
              validatedSelection: le,
              onChange: (H) => $e(H.target.value)
            }
          );
        if (S.kind === "text") {
          const H = (G) => $e(S.uppercase ? G.toUpperCase() : G);
          return /* @__PURE__ */ E(
            "input",
            {
              ref: We,
              className: "ui-input ui-touch-editable",
              value: Be,
              style: {
                width: "100%",
                height: "100%",
                border: "none",
                borderRadius: 0,
                background: "transparent",
                textAlign: S.align ?? R,
                outline: "none"
              },
              placeholder: S.placeholder,
              onChange: (G) => H(G.target.value),
              onKeyDown: (G) => {
                if (G.key === "Enter" && !G.shiftKey) {
                  G.preventDefault(), G.stopPropagation();
                  const $ = ce.current;
                  window.setTimeout(() => _($), 0);
                }
              }
            }
          );
        }
        const ze = (m == null ? void 0 : m.kind) === Y.Custom ? m.data : void 0, Ct = S.seedValue ?? (ze ? ze.seedValue ?? ze.value ?? "" : ee ? Ke : (m == null ? void 0 : m.data) ?? ""), kt = (H) => {
          Ie.current = !0, $e(H[0] ?? "");
        };
        return /* @__PURE__ */ E("div", { ref: Oe, style: { width: "100%", height: "100%" }, onKeyDown: (H) => H.stopPropagation(), children: /* @__PURE__ */ E(
          Hr,
          {
            appearance: "inline",
            mode: "single",
            values: Ct ? [Ct] : [],
            items: S.items,
            groups: S.groups,
            resolveBy: S.resolveBy ?? "id",
            onChange: kt,
            onExit: () => {
              Ie.current ? Nt() : Ue();
            },
            onTabExit: () => Kt(),
            onEscape: () => {
              Ie.current = !1, Ue();
            },
            placeholder: S.placeholder,
            style: { height: "100%" },
            defaultOpen: !0,
            autoFocus: !0,
            inputReadOnly: ee,
            initialQuery: ee ? void 0 : fe,
            selectAllOnOpen: j,
            browse: S.browse,
            panelMinWidth: S.panelMinWidth,
            createLabel: ee ? void 0 : S.createLabel,
            onCreateItem: ee ? void 0 : S.onCreateItem,
            portalTarget: ye,
            allowFreeText: !1
          }
        ) });
      };
      const B = v;
      v = (I) => /* @__PURE__ */ E(To, { density: "compact", children: /* @__PURE__ */ E(B, { ...I }) }), a.set(g, v);
    }
    return { Editor: v, box: M };
  };
  return (g) => {
    var X;
    const M = i();
    if (!M) return;
    const { readOnlyRef: v, columns: B, getValue: I, editors: m, getEditor: J, portalRef: _ } = M, Fe = M.columnOffset ?? 0;
    if (v.current) return;
    const le = g == null ? void 0 : g.location, fe = (g == null ? void 0 : g.kind) === Y.Custom ? (X = g.data) == null ? void 0 : X.kind : void 0, Ne = fe === "kit-picker", ee = fe === "kit-action-field";
    if (!le || g.kind !== Y.Text && !Ne && !ee || g.readonly === !0) return;
    const [be, S] = le, R = B[be - Fe];
    if (!R) return;
    const O = R.key;
    let j = J ? J(S, O) : m == null ? void 0 : m[O];
    (j == null ? void 0 : j.kind) === "text" && j.align === void 0 && R.align && (j = { ...j, align: R.align });
    const Ke = !j && (R.align === "center" || R.align === "right");
    if (!j && !Ke && !ee) return;
    const ye = String(I(S, O) ?? ""), ce = String(Ne ? g.data.seedValue ?? g.data.value ?? "" : g.data ?? ""), Ie = ye === ce, { Editor: We, box: Oe } = y(O);
    return Oe.current = {
      cfg: j ?? null,
      align: R.align,
      activation: ++p,
      selectAllOnOpen: Ie,
      originalValue: ye,
      portal: _.current
    }, !j || j.kind === "text" ? { editor: We } : { editor: We, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function Gi() {
  const i = Eo(), l = Mr.useMemo(() => {
    var y;
    const a = (y = i ?? (typeof document < "u" ? document : null)) == null ? void 0 : y.defaultView, p = (g) => {
      g.key === "Escape" && g.preventDefault();
    };
    return {
      onCellActivated: () => a == null ? void 0 : a.addEventListener("keydown", p, !0),
      onFinishedEditing: () => a == null ? void 0 : a.removeEventListener("keydown", p, !0)
    };
  }, [i]);
  return ie(() => l.onFinishedEditing, [l]), l;
}
const Ii = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, Oi = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function Ao(i) {
  const l = Math.max(14, i.height - 8);
  return {
    boxX: i.x + 4,
    boxY: i.y + (i.height - l) / 2,
    boxW: i.width - 8,
    boxH: l
  };
}
function Li(i, l, a, p) {
  const y = So(a), g = p.variant ?? "subtle", { boxX: M, boxY: v, boxW: B, boxH: I } = Ao(l);
  if (B <= 0) return;
  let m = null, J = null, _ = a.textDark;
  g === "primary" ? (m = a.accentColor, _ = a.accentFg) : g === "outline" ? J = a.borderColor : g === "danger" ? (_ = y ? "#fca5a5" : "#b91c1c", J = y ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : m = a.bgBubble, i.save(), i.globalAlpha = p.disabled ? 0.45 : 1, Fo(i, M, v, B, I, 6), m && (i.fillStyle = m, i.fill()), p.hoverAmount > 0 && !p.disabled && (i.fillStyle = g === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", i.globalAlpha *= Math.min(1, p.hoverAmount), i.fill()), p.highlighted && !p.disabled && (i.strokeStyle = a.accentColor, i.globalAlpha = 0.55, i.lineWidth = 1.5, i.stroke(), i.globalAlpha = 1), J && (i.strokeStyle = J, i.lineWidth = 1, i.stroke());
  const Fe = Math.max(10, Math.min(12, I - 8));
  i.font = `600 ${Fe}px ${a.fontFamily}`, i.textBaseline = "middle";
  const le = Math.min(14, I - 6), fe = 5, ee = i.measureText(p.label).width + (p.icon ? le + fe : 0);
  let be = M + Math.max(6, (B - ee) / 2);
  const S = v + I / 2;
  p.icon && (hi(i, p.icon, be, S - le / 2, le, _), be += le + fe), i.fillStyle = _, i.textAlign = "left", i.fillText(p.label, be, S), i.restore();
}
const Bi = ({ value: i, onFinishedEditing: l }) => {
  const a = i == null ? void 0 : i.data, p = fn(), [y, g] = Se((a == null ? void 0 : a.value) ?? "");
  if (!a) return null;
  const M = (B) => {
    var I;
    B !== void 0 && ((I = a.onSubmit) == null || I.call(a, B)), l(B === void 0 ? void 0 : i);
  }, v = {
    value: y,
    onChange: g,
    triggerLabel: a.label,
    placeholder: a.placeholder ?? (a.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (p == null ? void 0 : p.mode) ?? "light",
    onCancel: () => M(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ E("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: a.mode === "search" ? /* @__PURE__ */ E(Pr, { ...v, onSubmit: (B) => M(B), expandedWidth: 260 }) : /* @__PURE__ */ E(_r, { ...v, variant: a.variant === "danger" ? "outline" : a.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (B) => M(B) }) });
};
function Hi(i, l) {
  return {
    kind: Y.Custom,
    isMatch: (a) => {
      var p;
      return ((p = a.data) == null ? void 0 : p.kind) === i;
    },
    draw: l,
    needsHover: !0
  };
}
const Pi = {
  kind: Y.Custom,
  isMatch: (i) => {
    var l;
    return ((l = i.data) == null ? void 0 : l.kind) === "kit-badge";
  },
  draw: ({ ctx: i, rect: l, theme: a }, p) => {
    const y = p.data.tone ?? "neutral", g = So(a) ? Oi[y] : Ii[y], M = Math.max(10, Math.min(11, l.height - 10));
    i.save(), i.font = `600 ${M}px ${a.fontFamily}`;
    const v = i.measureText(p.data.label).width, I = Math.min(l.width - 8, v + 7 * 2), m = Math.min(l.height - 8, M + 8), J = l.x + (l.width - I) / 2, _ = l.y + (l.height - m) / 2;
    Fo(i, J, _, I, m, m / 2), i.fillStyle = g.bg, i.fill(), i.fillStyle = g.fg, i.textAlign = "center", i.textBaseline = "middle", i.fillText(p.data.label, l.x + l.width / 2, _ + m / 2), i.restore();
  }
}, _i = {
  ...Hi("kit-field", (i, l) => {
    Li(i.ctx, i.rect, i.theme, {
      label: l.data.value ? `${l.data.label}: ${l.data.value}` : l.data.label,
      icon: l.data.icon ?? (l.data.mode === "search" ? "search" : "plus"),
      variant: l.data.variant ?? (l.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: i.hoverAmount,
      highlighted: i.highlighted
    });
  }),
  getControlRects: (i, l) => {
    if (!(l.width > 0) || !(l.height > 0)) return [];
    const { boxX: a, boxY: p, boxW: y, boxH: g } = Ao(l);
    return y > 0 && g > 0 ? [{ x: a, y: p, width: y, height: g }] : [];
  },
  provideEditor: () => ({ editor: Bi, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, Ni = [
  Pi,
  _i
], Ki = Ni, Wi = Kr, $i = Wr, Ui = /* @__PURE__ */ new Map(), xo = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0
};
function zi(i) {
  return ui(i.bgCell) ?? i.textDark === "#ffffff";
}
const xt = {
  columns: _t.empty(),
  rows: _t.empty()
}, Yi = Object.freeze([]);
function wo(i) {
  return i instanceof Element ? i.matches("canvas") || !!i.closest("canvas") : !1;
}
const wt = /* @__PURE__ */ new Map();
let Do = "";
async function Co(i) {
  Do = i;
  try {
    await navigator.clipboard.writeText(i);
  } catch {
    const l = document.createElement("textarea");
    l.value = i, l.style.position = "fixed", l.style.left = "-9999px", document.body.appendChild(l), l.select(), document.execCommand("copy"), document.body.removeChild(l);
  }
}
async function ji() {
  try {
    const i = await navigator.clipboard.readText();
    if (i) return i;
  } catch {
  }
  return Do;
}
const Xi = { paste: !1 };
function ko(i) {
  const l = i.target;
  return l.closest("[data-glide-sheet]") === i.currentTarget && !l.closest("input, textarea, select, [data-paste-owner]") && !l.isContentEditable;
}
function qi(i = !1) {
  const l = w(null), [a, p] = Se({ width: 0, height: 0 });
  return ie(() => {
    const y = l.current;
    if (!y) return;
    const g = () => {
      const v = y.offsetWidth, B = i ? y.clientHeight : 0;
      p((I) => I.width === v && I.height === B ? I : { width: v, height: B });
    };
    g();
    const M = new ResizeObserver(g);
    return M.observe(y), () => M.disconnect();
  }, [i]), { ref: l, width: a.width, height: a.height };
}
const il = ({
  columns: i,
  rows: l,
  getCellContent: a,
  onCommit: p,
  editableKeys: y,
  readOnly: g,
  emptyLabel: M,
  baseRowHeight: v = Wi,
  baseHeaderHeight: B = $i,
  fontSize: I = $r,
  baseFontSize: m,
  heightScale: J,
  heightMode: _ = "content",
  wrapHeaders: Fe,
  dataAttr: le,
  className: fe = "",
  editors: Ne,
  getEditor: ee,
  customRenderers: be,
  onCellClick: S,
  onCellActivated: R,
  selectionKey: O,
  themeOverrides: j,
  tableOutline: Ke,
  getRowThemeOverride: ye,
  pendingDraftRow: ce,
  onCellKeyDown: Ie,
  fillHandle: We = !0,
  disableClipboard: Oe,
  onColumnMoved: X,
  onColumnProposeMove: Le,
  onColumnResize: Be,
  stickyRowAncestors: $e,
  stickyRowPush: Nt,
  overscrollY: Kt,
  apiRef: Ue,
  height: ze,
  visibleRows: Ct,
  scrollable: kt,
  freezeColumns: H = 0,
  rowMarkers: G,
  onAddRow: $,
  addRowHint: Et,
  addRowSticky: lt = !1,
  smoothScroll: ct,
  deselectOnBlur: Ro = !1,
  clearSelectionOnOutsideClick: Go = !0,
  onSelectionCleared: hn,
  hoverMode: Io = ai,
  pickerInputMode: Oo = "search",
  flashOnChange: Lo = !0,
  getRowKey: Wt,
  expandedRowKeys: et,
  renderRowDetail: $t,
  rowDetailEstimate: gn = 56,
  rowDetailRevision: Ye,
  getCellAnnotations: tt,
  isRowPriority: mn,
  renderPeek: ve,
  peekLabel: je,
  focusMode: pn = !1,
  focusRow: Ut,
  onCurrentCellChange: bn
}) => {
  var Vn, Qn, Jn, Zn, eo, to;
  const q = w(l);
  q.current = l;
  const se = w(!!g);
  se.current = !!g;
  const Tt = w(hn);
  Tt.current = hn;
  const zt = x(() => {
    var e;
    (e = Tt.current) == null || e.call(Tt);
  }, []), Yt = fn(), { theme: st } = Di(I, j), xe = zi(st) ? "dark" : (Yt == null ? void 0 : Yt.mode) ?? "light", Xe = Q(() => Mo(xe), [xe]), qe = w(ce);
  qe.current = ce;
  const we = di(Io), Bo = Q(() => ni(st, we), [st, we]), { rowHeight: at, headerHeight: ut } = Q(
    () => Nr({ baseRowHeight: v, baseHeaderHeight: B, fontSize: I, baseFontSize: m, heightScale: J }),
    [v, B, I, m, J]
  ), Ho = ut <= 0, { ref: Po, width: U, height: _o } = qi(_ === "fill"), d = Q(() => {
    if (kt) return i.map((r) => ({ ...r, width: Math.max(40, Math.round(r.width)) }));
    const e = i.reduce((r, s) => r + s.width, 0);
    if (!U || U <= 0 || e <= 0) return i;
    const o = Math.max(120, Math.floor(U) - 1), t = Math.min(1, i.length - 1), n = i.map((r) => Math.max(40, Math.floor(r.width / e * o)));
    if (t >= 0) {
      const r = n.reduce((s, c) => s + c, 0);
      n[t] = Math.max(40, n[t] + (o - r));
    }
    return i.map((r, s) => ({ ...r, width: n[s] }));
  }, [i, U, kt]), No = Q(
    () => d.map((e) => ({
      id: e.key,
      title: e.label.toUpperCase(),
      width: e.width,
      ...e.role ? { glideRole: e.role } : {},
      ...e.trailingRowOptions ? { trailingRowOptions: e.trailingRowOptions } : {}
    })),
    [d]
  ), Ce = et != null && $t != null && et.size > 0, [jt, Ko] = Se(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), yn = jt.width === U && jt.revision === Ye ? jt.heights : Ui, he = x((e) => Wt ? Wt(e) : String(e), [Wt]), Xt = x((e) => !Ce || !et.has(he(e)) ? 0 : yn.get(he(e)) ?? gn, [Ce, et, yn, he, gn]), Wo = x((e) => {
    if (!Ce) return null;
    const o = he(e);
    return et.has(o) ? $t(e, o) ?? null : null;
  }, [Ce, et, $t, he]), $o = x((e) => {
    !e || e.length === 0 || Ko((o) => {
      const t = o.width === U && o.revision === Ye ? o.heights : null;
      let n = t != null ? null : /* @__PURE__ */ new Map();
      for (const r of e) {
        const s = he(r.row), c = t == null ? void 0 : t.get(s);
        c != null && Math.abs(c - r.height) < 0.5 || c !== r.height && (n == null && (n = new Map(t ?? void 0)), n.set(s, r.height));
      }
      return n == null ? o.width === U && o.revision === Ye ? o : { width: U, revision: Ye, heights: t ?? /* @__PURE__ */ new Map() } : { width: U, revision: Ye, heights: n };
    });
  }, [U, Ye, he]), Uo = Q(() => {
    if (!Ce) return "";
    const e = [];
    for (let o = 0; o < l.length; o++) e.push(he(o));
    return e.join("");
  }, [Ce, l, he]), zo = Ce ? `${Math.round(U)}:${String(Ye ?? "")}:${Uo}` : void 0, vn = Q(() => {
    if (!Ce) return 0;
    let e = 0;
    for (let o = 0; o < l.length; o++) e += Xt(o);
    return e;
  }, [Ce, l, Xt]), qt = l.length + ($ ? 1 : 0), Yo = ut + Math.max(qt, 1) * at + vn, xn = Zr(Ct), Vt = xn !== void 0 ? Math.min(Math.max(qt, 1), xn) : null, Qt = Vt !== null ? ut + Vt * at + (Vt === Math.max(qt, 1) ? vn : 0) : null, St = ze == null && Qt == null && _ === "fill", wn = ze ?? Qt ?? (St ? Math.max(ut + at, _o) : Yo), jo = ze != null || Qt != null || St;
  ie(() => {
    if (!K.current) return;
    const e = [];
    for (let t = 0; t < l.length; t++)
      for (let n = 0; n < d.length; n++) e.push({ cell: [n, t] });
    const o = setTimeout(() => {
      var t;
      return (t = K.current) == null ? void 0 : t.updateCells(e);
    }, 0);
    return () => clearTimeout(o);
  }, [l, d, ye]);
  const He = Eo(), Pe = w(null), Ve = w(null), [Jt, Zt] = Se(null);
  ie(() => {
    const e = He ?? (typeof document < "u" ? document : null), o = Ur({ host: Pe.current, doc: e });
    if (!o) {
      Ve.current = null, Zt(null);
      return;
    }
    return Ve.current = o.layer, Zt(o.layer), () => {
      Ve.current === o.layer && (Ve.current = null), Zt((t) => t === o.layer ? null : t), o.dispose();
    };
  }, [He]);
  const Xo = Q(
    () => Jt ? fi(Jt, Pe) : null,
    [Jt]
  ), Cn = w(null);
  Cn.current = {
    readOnlyRef: se,
    columns: d,
    getValue: (e, o) => {
      var t;
      return String(((t = q.current[e]) == null ? void 0 : t[o]) ?? "");
    },
    editors: Ne,
    getEditor: ee,
    portalRef: Ve,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: G ? 1 : 0
  };
  const qo = Q(() => Ri(() => Cn.current), []), en = Gi(), K = w(null), [Qe, Ft] = Se(() => (O ? wt.get(O) : void 0) ?? xt);
  ie(() => {
    Ft(O ? wt.get(O) ?? xt : xt);
  }, [O]);
  const ae = w(Qe);
  ae.current = Qe;
  const [ue, Me] = Se(null), nt = w(null), [b, dt] = Se(null), te = w(b);
  te.current = b;
  const Mt = w(null), [ge, ke] = Se(null), [Ee, kn] = Se(null), En = w(y);
  En.current = y;
  const Ae = w(d);
  Ae.current = d;
  const ft = w(tt);
  ft.current = tt;
  const At = w(mn);
  At.current = mn;
  const ne = w(ve);
  ne.current = ve;
  const Vo = w(je);
  Vo.current = je;
  const tn = w(pn);
  tn.current = pn;
  const Qo = w(Ut);
  Qo.current = Ut;
  const Dt = w(bn);
  Dt.current = bn;
  const Rt = w(xe);
  Rt.current = xe;
  const Tn = w(H);
  Tn.current = H;
  const ht = w(a);
  ht.current = a;
  const Sn = w(null), Fn = x((e, o) => {
    var s;
    const t = Sn.current;
    if (!t) return !0;
    const n = e >= t.x && e < t.x + t.width && o >= t.y && o < t.y + t.height, r = e < Tn.current || (((s = t.freezeRegions) == null ? void 0 : s.some((c) => e >= c.x && e < c.x + c.width && o >= c.y && o < c.y + c.height)) ?? !1);
    return n || r;
  }, []), De = x((e, o) => {
    var r;
    const t = Ae.current.findIndex((s) => s.key === o);
    if (t < 0 || e < 0 || !Fn(t, e)) return null;
    const n = (r = K.current) == null ? void 0 : r.getBounds(t, e);
    return !n || n.width <= 0 || n.height <= 0 ? null : { x: n.x, y: n.y, width: n.width, height: n.height };
  }, [Fn]), N = x((e) => {
    var t;
    const o = te.current;
    dt(null), (o == null ? void 0 : o.mode) === "pinned" && (e == null ? void 0 : e.restoreFocus) !== !1 && ((t = K.current) == null || t.focus());
  }, []), gt = x((e, o, t) => {
    var r;
    if (e < 0 || e >= q.current.length || !Ae.current.some((s) => s.key === o) || ((r = ne.current) == null ? void 0 : r.call(ne, e, o)) == null) return !1;
    const n = De(e, o);
    return n ? (ke(null), dt({ row: e, colKey: o, mode: t, bounds: n }), !0) : !1;
  }, [De]), Jo = x((e) => {
    var f;
    const [o, t] = e, n = Ae.current[o], r = q.current[t];
    if (!n || !r) return !1;
    const s = ht.current(n, r, t);
    if (!s || s.selectable === !1 || s.kind === Y.Boolean || s.kind === Y.Custom) return !1;
    const c = dn(s, {
      columnEditable: En.current.has(n.key),
      gridReadOnly: !!se.current
    });
    return c === "editable" || c === "action" ? !1 : ((f = ne.current) == null ? void 0 : f.call(ne, t, n.key)) != null;
  }, []), D = (Vn = Qe.current) == null ? void 0 : Vn.cell, V = D ? D[1] : null, z = D && d[D[0]] ? d[D[0]].key : null, Mn = w(z);
  Mn.current = z;
  const An = w(V);
  An.current = V;
  const Je = Q(() => {
    if (!D) return null;
    const e = d[D[0]], o = l[D[1]];
    return !e || !o ? null : a(e, o, D[1]);
  }, [D, d, l, a]), Dn = Q(() => !Je || g || !Bt(Je) ? Yi : oi(Je), [Je, g]), Zo = Q(
    () => ({ rows: l, columns: i, gridWidth: U }),
    [l, i, U]
  ), [nn, Rn] = Se(!1), Gt = x((e, o) => {
    var t, n;
    return o ? (gi(e, o.label), (t = o.onActivate) == null || t.call(o), (n = K.current) == null || n.updateCells([{ cell: e }]), !0) : !1;
  }, []), mt = ri({
    cell: D ?? null,
    actions: Dn,
    resetKey: Zo,
    onActivate: (e, o, t) => {
      if (!D || !Je || !Ht(Je)) return;
      const n = Je.data.buttons[e];
      n && (Gt(D, n), R == null || R(D, { inputType: "keyboard", key: t }));
    }
  }), pt = mt.activeIndex, Gn = w(pt);
  Gn.current = pt;
  const In = mt.syncFromPointer, On = Qr(Ut, V), Ln = w(On);
  Ln.current = On, ie(() => {
    var e;
    (e = Dt.current) == null || e.call(
      Dt,
      V != null && z ? { row: V, colKey: z } : null
    );
  }, [V, z]);
  const on = x(() => {
    var n;
    if (!ao) return;
    const e = An.current, o = Mn.current;
    if (e == null || !o || te.current) {
      kn((r) => r && null);
      return;
    }
    const t = ((n = ne.current) == null ? void 0 : n.call(ne, e, o)) != null ? De(e, o) : null;
    kn((r) => t ? r && r.x === t.x && r.y === t.y && r.width === t.width && r.height === t.height ? r : t : r && null);
  }, [De]);
  ie(() => {
    on();
  }, [on, V, z, U, l, d]), ie(() => {
    dt((e) => e && null), ke((e) => e && null);
  }, [l, i, U]);
  const Bn = b != null, er = b == null ? void 0 : b.mode;
  ie(() => {
    if (!Bn) return;
    const e = He ?? (typeof document < "u" ? document : null), o = (e == null ? void 0 : e.defaultView) ?? null;
    if (!e) return;
    const t = (f) => {
      const u = te.current;
      if (u) {
        if (f.key === "Escape") {
          f.preventDefault(), f.stopPropagation(), N({ restoreFocus: !0 });
          return;
        }
        f.key === " " && u.mode === "hold" && (f.preventDefault(), f.stopPropagation());
      }
    }, n = (f) => {
      const u = te.current;
      f.key === " " && (u == null ? void 0 : u.mode) === "hold" && (f.preventDefault(), f.stopPropagation(), N({ restoreFocus: !1 }));
    }, r = (f) => {
      var T, C;
      const u = f.target;
      u && ((T = Pe.current) != null && T.contains(u) || (C = Mt.current) != null && C.contains(u) || N({ restoreFocus: !1 }));
    }, s = () => N({ restoreFocus: !1 }), c = (f) => {
      var C;
      const u = te.current;
      if (!u || u.mode !== "pinned") return;
      const T = f.target;
      T && ((C = Mt.current) != null && C.contains(T)) || N({ restoreFocus: !1 });
    };
    return e.addEventListener("keydown", t, !0), e.addEventListener("keyup", n, !0), e.addEventListener("focusin", r, !0), e.addEventListener("pointerdown", c, !0), o == null || o.addEventListener("blur", s), () => {
      e.removeEventListener("keydown", t, !0), e.removeEventListener("keyup", n, !0), e.removeEventListener("focusin", r, !0), e.removeEventListener("pointerdown", c, !0), o == null || o.removeEventListener("blur", s);
    };
  }, [Bn, er, He, N]), ie(() => {
    var o;
    if (!b) return;
    if (((o = ne.current) == null ? void 0 : o.call(ne, b.row, b.colKey)) == null) {
      N({ restoreFocus: !1 });
      return;
    }
    const e = De(b.row, b.colKey);
    if (!e) {
      N({ restoreFocus: !1 });
      return;
    }
    (e.x !== b.bounds.x || e.y !== b.bounds.y || e.width !== b.bounds.width || e.height !== b.bounds.height) && dt({ ...b, bounds: e });
  }, [b, De, N]);
  const rn = x(() => {
    const e = ae.current, o = e.current !== void 0 || e.rows.length > 0 || e.columns.length > 0;
    ae.current = xt, Ft(xt), O && wt.delete(O), o && zt();
  }, [O, zt]), Ze = x((e, o) => {
    var s, c;
    const t = d.findIndex((f) => f.key === o);
    if (t < 0 || e < 0) return;
    const r = {
      current: { cell: [t, e], range: { x: t, y: e, width: 1, height: 1 }, rangeStack: [] },
      columns: _t.empty(),
      rows: _t.empty()
    };
    (s = K.current) == null || s.focus(), ae.current = r, Ft(r), O && wt.set(O, r), (c = K.current) == null || c.scrollTo(t, e, "vertical");
  }, [d, O]);
  ie(() => {
    if (Ue)
      return Ue.current = {
        openCellEditor: (e, o) => {
          var n;
          const t = d.findIndex((r) => r.key === o);
          t >= 0 && ((n = K.current) == null || n.openCellEditor(t, e));
        },
        getCellBounds: (e, o) => {
          var n;
          const t = d.findIndex((r) => r.key === o);
          return t >= 0 ? (n = K.current) == null ? void 0 : n.getBounds(t, e) : void 0;
        },
        selectCell: Ze,
        clearSelection: rn,
        openPeek: (e, o) => {
          gt(e, o, "pinned");
        },
        closePeek: () => N({ restoreFocus: !0 })
      }, () => {
        Ue.current = null;
      };
  }, [Ue, d, Ze, rn, gt, N]);
  const tr = x((e, o, t) => {
    var r;
    const n = (r = d[t]) == null ? void 0 : r.key;
    n && Number.isFinite(o) && (Be == null || Be(n, Math.max(40, Math.round(o))));
  }, [d, Be]), It = Q(() => d.map((e) => e.key), [d]), nr = x((e, o) => {
    const t = bo(It, e, o);
    t && (X == null || X(t.fromKey, t.toKey));
  }, [It, X]), or = x((e, o) => {
    const t = bo(It, e, o);
    return t ? Le ? Le(t.fromKey, t.toKey) !== !1 : !0 : !1;
  }, [It, Le]), rr = x((e) => {
    var c, f;
    const o = e == null ? void 0 : e.location, t = (e == null ? void 0 : e.kind) === "cell" && o && o[1] >= 0 && o[1] < q.current.length ? { col: o[0], row: o[1] } : null, n = nt.current;
    if ((n == null ? void 0 : n.col) === (t == null ? void 0 : t.col) && (n == null ? void 0 : n.row) === (t == null ? void 0 : t.row)) return;
    if (nt.current = t, t && ft.current && !te.current) {
      const u = (c = Ae.current[t.col]) == null ? void 0 : c.key, T = u ? ft.current(t.row, u) : null, C = Lt(T), W = Jr();
      if (C.items.length > 0 && W !== "touch" && W !== "pen") {
        const k = De(t.row, u);
        k && ke((h) => h && h.row === t.row && h.colKey === u && h.summary.text === C.text && h.bounds.x === k.x && h.bounds.y === k.y && h.bounds.width === k.width && h.bounds.height === k.height ? h : { row: t.row, colKey: u, bounds: k, summary: C });
      } else
        ke((k) => k && null);
    } else
      ke((u) => u && null);
    if (we === "none") return;
    const r = /* @__PURE__ */ new Map(), s = (u, T) => {
      u >= 0 && u < d.length && T >= 0 && r.set(`${u}:${T}`, { cell: [u, T] });
    };
    if (we === "cell")
      n && s(n.col, n.row), t && s(t.col, t.row);
    else {
      const u = /* @__PURE__ */ new Set();
      n && u.add(n.row), t && u.add(t.row);
      for (const T of u) for (let C = 0; C < d.length; C++) s(C, T);
    }
    r.size && ((f = K.current) == null || f.updateCells([...r.values()]));
  }, [d.length, we, De]);
  ie(() => {
    if (nt.current = null, !K.current) return;
    const e = [];
    for (let o = 0; o < l.length; o++)
      for (let t = 0; t < d.length; t++) e.push({ cell: [t, o] });
    e.length && K.current.updateCells(e);
  }, [we, l.length, d.length]);
  const Hn = x(([e, o]) => {
    var no, oo;
    const t = d[e], n = q.current[o];
    if (!t || !n) return mi({ readonly: !0 });
    const r = ht.current(t, n, o), s = !!se.current, c = dn(r, {
      columnEditable: y.has(t.key),
      gridReadOnly: s
    }), f = s ? { ...r, readonly: !0, allowOverlay: !1 } : c !== "editable" ? { ...r, allowOverlay: !1 } : r, u = ii(f, c), T = nt.current, C = li(
      we,
      T ? [T.col, T.row] : null,
      e,
      o
    ), W = u.themeOverride ?? {}, k = W.bgCell !== void 0 || W.bgCellMedium !== void 0, h = (Z, re) => Fi(Z, re), A = (Z) => h(u, Z), L = C ? Xe.editableHoverBg : Xe.editableBg, F = C ? Xe.calculatedHoverBg : Xe.calculatedBg, de = ((no = qe.current) == null ? void 0 : no.call(qe, n, o)) ?? !1 ? po(xe) : null, oe = (ye == null ? void 0 : ye(o)) ?? (de ? {
      bgCell: de.bgCell,
      bgCellMedium: de.bgCellMedium,
      textDark: de.textDark,
      textMedium: de.textMedium,
      textLight: de.textLight
    } : void 0), P = (Z) => {
      if (!oe) return Z;
      const re = Z.themeOverride ?? {}, pe = oe.bgCell !== void 0 || oe.bgCellMedium !== void 0, it = { ...oe, ...re }, bt = pe && !k;
      if (bt) {
        const io = oe.bgCell ?? oe.bgCellMedium, un = C ? oe.bgCellMedium ?? io : io, lo = oe.bgCellMedium ?? un;
        un !== void 0 && (it.bgCell = un), lo !== void 0 && (it.bgCellMedium = lo);
      }
      const ro = { ...Z, themeOverride: it };
      return bt && delete ro.glideRoleBg, ro;
    }, me = u.span, Ge = !!D && D[1] === o && (D[0] === e || me !== void 0 && D[0] >= me[0] && D[0] <= me[1]) ? { activeIndex: pt, focused: nn } : null;
    if (u.kind === Y.Custom) {
      if (pi(u))
        return P(c === "editable" && !k ? A(L) : u);
      if (yo(u) || Ht(u)) {
        let Z = u;
        return Ht(Z) && (Z = bi(Z, (re) => {
          var it, bt;
          In(re, [e, o]);
          const pe = (bt = (it = ae.current) == null ? void 0 : it.current) == null ? void 0 : bt.cell;
          (!pe || pe[0] !== e || pe[1] !== o) && Ze(o, t.key);
        })), mo(P(Z), Ge);
      }
      if (Pt(u)) {
        const Z = ((oo = d[u.span ? u.span[0] : e]) == null ? void 0 : oo.key) ?? t.key, re = vo(u, () => Ze(o, Z));
        let pe;
        return c === "editable" ? pe = P(k ? re : h(re, L)) : c === "calculated" ? pe = P(k ? re : h(re, F)) : c === "read-only" && C ? pe = P(k ? re : h(re, Xe.readonlyHoverBg)) : pe = P(re), mo(pe, Ge);
      }
      return P(u);
    }
    return P(c === "editable" ? k ? u : A(L) : c === "calculated" ? k ? u : A(F) : c === "read-only" && C ? k ? u : A(Xe.readonlyHoverBg) : u);
  }, [d, a, Xe, y, we, Ze, ye, xe, D, pt, nn, In]), Pn = w([]);
  ie(() => {
    const e = K.current;
    if (!e) return;
    const t = D ? ((c, f) => {
      const u = [], T = (A, L) => {
        A < 0 || L < 0 || u.some((F) => F[0] === A && F[1] === L) || u.push([A, L]);
      };
      T(c, f);
      const C = Ae.current[c], W = q.current[f], k = C && W ? ht.current(C, W, f) : null, h = k == null ? void 0 : k.span;
      if (h && h[1] > h[0]) for (let A = h[0]; A <= h[1]; A++) T(A, f);
      return u;
    })(D[0], D[1]) : [], n = [], r = /* @__PURE__ */ new Set(), s = (c) => {
      const f = `${c[0]}:${c[1]}`;
      r.has(f) || (r.add(f), n.push(c));
    };
    for (const c of Pn.current) s(c);
    for (const c of t) s(c);
    Pn.current = t, n.length > 0 && e.updateCells(n.map((c) => ({ cell: c })));
  }, [D ? D[0] : -1, D ? D[1] : -1, pt, nn]);
  const ir = x((e, o) => {
    var oe, P, me, Te, Ge;
    const { ctx: t, rect: n, theme: r } = e, s = (oe = Ae.current[e.col]) == null ? void 0 : oe.key, c = s && ft.current ? ft.current(e.row, s) : null, f = c && c.length > 0 ? Lt(c) : null, u = ((P = At.current) == null ? void 0 : P.call(At, e.row)) ?? !1;
    zr({
      focusMode: tn.current,
      focusRow: tn.current ? Ln.current : null,
      row: e.row,
      highlighted: !!e.highlighted,
      priority: u || !!(f != null && f.hasErrors)
    }) && (t.save(), t.fillStyle = Yr(Rt.current), t.fillRect(n.x, n.y, n.width, n.height), t.restore());
    const C = ((me = e.cell) == null ? void 0 : me.kind) === Y.Text || ((Te = e.cell) == null ? void 0 : Te.kind) === Y.Number, W = f != null && f.primary && C && n.width >= uo + 12 ? uo : 0;
    if (W > 0 ? (t.save(), t.beginPath(), t.rect(n.x, n.y, n.width - W, n.height), t.clip(), o(), t.restore(), jr(
      t,
      { rect: n, theme: r, hoverAmount: e.hoverAmount, highlighted: e.highlighted },
      f,
      Rt.current
    )) : o(), e.row < 0 || e.col < 0) return;
    const k = q.current[e.row];
    if (!k || !((Ge = qe.current) != null && Ge.call(qe, k, e.row))) return;
    const h = po(Rt.current), A = e.col === 0, L = e.col === Ae.current.length - 1, F = 2.5, rt = n.x + (A ? F : 0), de = n.x + n.width - (L ? F : 0);
    t.save(), t.strokeStyle = h.outline, t.lineWidth = 1, t.setLineDash([4, 3]), t.beginPath(), t.moveTo(rt, n.y + F), t.lineTo(de, n.y + F), t.moveTo(rt, n.y + n.height - F), t.lineTo(de, n.y + n.height - F), A && (t.moveTo(n.x + F, n.y + F), t.lineTo(n.x + F, n.y + n.height - F)), L && (t.moveTo(n.x + n.width - F, n.y + F), t.lineTo(n.x + n.width - F, n.y + n.height - F)), t.stroke(), t.restore();
  }, []), lr = x((e, o) => {
    const { ctx: t, rect: n, column: r, columnIndex: s, theme: c } = e, f = d[s];
    if (!f) return o();
    const u = f.align ?? "left", T = u === "center", C = u === "right";
    if (!(T || C || Fe)) return o();
    const k = t.globalAlpha;
    t.fillStyle = e.isSelected || e.hasSelectedCell ? c.bgHeaderHasFocus : c.bgHeader, t.fillRect(n.x, n.y, n.width, n.height), e.hoverAmount > 0 && (t.globalAlpha = e.hoverAmount, t.fillStyle = c.bgHeaderHovered, t.fillRect(n.x, n.y, n.width, n.height)), t.globalAlpha = k, t.save(), t.fillStyle = e.isSelected || e.hasSelectedCell ? c.textDark : c.textHeader, t.textAlign = T ? "center" : C ? "right" : "left", t.textBaseline = "middle", t.beginPath(), t.rect(n.x, n.y, n.width, n.height), t.clip();
    const h = T ? n.x + n.width / 2 : C ? n.x + n.width - 6 : n.x + 6, A = String(r.title);
    if (!Fe)
      t.fillText(A, h, n.y + n.height / 2);
    else {
      const L = [];
      let F = "";
      const rt = n.width - 8;
      for (const P of A.split(/\s+/)) {
        const me = F ? `${F} ${P}` : P;
        if (t.measureText(me).width <= rt) {
          F = me;
          continue;
        }
        F && (L.push(F), F = "");
        let Te = "";
        for (const Ge of P)
          Te && t.measureText(Te + Ge).width > rt ? (L.push(Te), Te = Ge) : Te += Ge;
        F = Te;
      }
      F && L.push(F);
      const de = Math.min(14, n.height / Math.max(1, L.length)), oe = n.y + n.height / 2 - (L.length - 1) * de / 2;
      L.forEach((P, me) => t.fillText(P, h, oe + me * de));
    }
    t.restore();
  }, [d, Fe]), cr = x((e, o) => {
    S == null || S(e, o);
    const [t, n] = e, r = d[t], s = q.current[n];
    if (!r || !s) return;
    const c = a(r, s, n);
    !yi(c) && !Pt(c) || requestAnimationFrame(() => {
      var f;
      return (f = K.current) == null ? void 0 : f.updateCells([{ cell: e }]);
    });
  }, [d, a, S]), sr = x((e, o) => {
    var W, k;
    ke(null), te.current && N({ restoreFocus: !1 });
    const [t, n] = e, r = d[t], s = q.current[n], c = r && s ? a(r, s, n) : null;
    if (!Bt(c)) return;
    const f = (k = (W = ae.current) == null ? void 0 : W.current) == null ? void 0 : k.cell, u = !!f && f[0] === t && f[1] === n, T = c && Ht(c) ? c.data.buttons : null, C = c && !se.current ? T ? T[Math.min(
      Math.max(u ? Gn.current : 0, 0),
      Math.max(0, T.length - 1)
    )] : yo(c) ? c.data : void 0 : void 0;
    if (C) {
      Gt(e, C), R == null || R(e, o);
      return;
    }
    if (c && Pt(c) && dn(c, {
      columnEditable: y.has(r.key),
      gridReadOnly: !!se.current
    }) !== "editable" && c.data.action) {
      const A = vo(c, () => Ze(n, r.key));
      Gt(e, A.data.action), R == null || R(e, o);
      return;
    }
    en.onCellActivated(), R == null || R(e, o);
  }, [d, a, R, en, y, Ze, N, Gt]), Re = x((e) => {
    if (se.current) return;
    const o = [];
    for (const t of e) {
      if (!y.has(t.colKey)) continue;
      const n = q.current[t.row];
      if (!n) continue;
      const r = d.find((c) => c.key === t.colKey);
      if (!r) continue;
      const s = ht.current(r, n, t.row);
      Bt(s) && ci(s, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && o.push({ row: t.row, colKey: t.colKey, value: t.val });
    }
    o.length > 0 && p(o);
  }, [d, y, p]), _e = x(
    () => vi(ae.current, l.length, d.length),
    [l.length, d.length]
  ), ar = x((e) => {
    if (se.current) return !1;
    const o = (n) => {
      if (n.kind === Y.Text) return n.data;
      if (n.kind === Y.Boolean) return String(n.data);
      const r = Mi(n);
      return r !== void 0 ? r : null;
    }, t = e.length === 1 ? o(e[0].value) : null;
    if (t !== null) {
      const n = _e();
      if (n && n.width * n.height > 1) {
        const r = xi(n, d, t);
        if (r.length > 1)
          return Re(r), !0;
      }
    }
    return Re(e.map((n) => {
      var r;
      return {
        row: n.location[1],
        colKey: ((r = d[n.location[0]]) == null ? void 0 : r.key) ?? "",
        val: o(n.value) ?? ""
      };
    })), !0;
  }, [d, Re, _e]), _n = x((e, o) => {
    var n, r;
    if (se.current) return !1;
    const t = wi(
      [e[0], e[1]],
      o,
      q.current.length,
      d,
      (r = (n = ae.current) == null ? void 0 : n.current) == null ? void 0 : r.range
    );
    return Re(t), !1;
  }, [d, Re]), Ot = x((e, o) => {
    const t = d[o], n = q.current[e];
    return !t || !n ? !0 : Bt(a(t, n, e));
  }, [d, a]), Nn = x(async () => {
    const e = _e();
    if (!e) return;
    const o = Ci(l, d, e, Ot);
    o.length > 0 && await Co(o), Me(null);
  }, [l, d, Ot, _e]), Kn = x(async () => {
    if (se.current) {
      Me(null);
      return;
    }
    const e = _e();
    if (!e) return;
    const { text: o, committers: t } = ki(l, d, e, Ot);
    o.length > 0 && (await Co(o), Re(t.map((n) => ({ ...n, val: "" })))), Me(null);
  }, [l, d, Re, Ot, _e]), ur = x(() => {
    if (se.current) {
      Me(null);
      return;
    }
    const e = _e();
    e && (Re(Ei(e, d, y)), Me(null));
  }, [d, y, Re, _e]), Wn = x(() => {
    var t;
    const e = ae.current;
    let o = (t = e.current) == null ? void 0 : t.cell;
    if (!o && e.rows.length > 0) {
      for (let n = 0; n < q.current.length; n++)
        if (e.rows.hasIndex(n)) {
          o = [0, n];
          break;
        }
    }
    return o ?? null;
  }, []), ln = x((e) => {
    if (se.current) return;
    const o = Wn();
    o && _n(o, Ti(e));
  }, [Wn, _n]), $n = x(async () => {
    const e = await ji();
    e && ln(e), Me(null);
  }, [ln]), dr = x((e, o) => {
    var r, s;
    o.preventDefault();
    const [t, n] = e;
    n < 0 || n >= q.current.length || (ke(null), te.current && N({ restoreFocus: !1 }), Me({
      x: (((r = o.bounds) == null ? void 0 : r.x) ?? 0) + (o.localEventX ?? 0),
      y: (((s = o.bounds) == null ? void 0 : s.y) ?? 0) + (o.localEventY ?? 0),
      row: n,
      col: t
    }));
  }, [N]), cn = ((Qn = Qe.current) == null ? void 0 : Qn.range) !== void 0 || Qe.rows.length > 0 || Qe.columns.length > 0, fr = x((e) => {
    Ft(e), O && wt.set(O, e);
  }, [O]), hr = Q(
    () => [
      ...Ki,
      ...Si,
      ...be ?? []
    ],
    [be]
  ), sn = b && ve ? ve(b.row, b.colKey) ?? null : null, gr = b && tt ? tt(b.row, b.colKey) : null, Un = Lt(gr), mr = b ? ((Jn = d.find((e) => e.key === b.colKey)) == null ? void 0 : Jn.label) ?? b.colKey : "", pr = b ? (je == null ? void 0 : je(b.row, b.colKey)) ?? `${mr || "Cell"} preview` : "", br = V != null && z && tt ? tt(V, z) : null, zn = Lt(br), Yn = z ? ((Zn = d.find((e) => e.key === z)) == null ? void 0 : Zn.label) ?? z : "", yr = V != null && z != null && (ve == null ? void 0 : ve(V, z)) != null, vr = ao && !b && yr && Ee != null, xr = V != null && z && je ? je(V, z) : "Preview selected cell", wr = ge ? ((eo = d.find((e) => e.key === ge.colKey)) == null ? void 0 : eo.label) ?? ge.colKey : "", an = ue ? ((to = d[ue.col]) == null ? void 0 : to.key) ?? null : null, jn = ue && an && (ve == null ? void 0 : ve(ue.row, an)) != null ? { row: ue.row, colKey: an } : null, ot = (He == null ? void 0 : He.defaultView) ?? (typeof window < "u" ? window : null), Cr = (ot == null ? void 0 : ot.innerWidth) ?? 1024, kr = (ot == null ? void 0 : ot.innerHeight) ?? 768, Er = Xr(null, He), Tr = Ee ? Math.min(Math.max(8, Ee.x + Ee.width - 78), Math.max(8, Cr - 86)) : 0, Xn = Ee ? Ee.y + Ee.height + 4 : 0, Sr = Ee ? Xn + 34 <= kr - 8 ? Xn : Math.max(8, Ee.y - 36) : 0, qn = qr(
    { x: Tr, y: Sr },
    Er
  );
  return /* @__PURE__ */ E(To, { density: "compact", children: /* @__PURE__ */ yt(
    "div",
    {
      ref: Pe,
      className: `relative ${fe}`,
      ...le ? { [le]: "" } : {},
      ...Ho ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": xe,
      "data-glide-height-mode": _,
      ..._ !== "fill" && !jo ? { "data-glide-fit": "" } : {},
      style: {
        ...St ? { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 } : null,
        // Shared canvas chrome tokens: the header face + accent for DOM chrome
        // (header bands and section frames around the canvas).
        ...si(st, st.accentColor)
      },
      onClickCapture: (e) => {
        var n;
        const o = e.target;
        if (!o || typeof o.closest != "function" || !o.closest('[data-testid="data-grid-canvas"], .dvn-scroller') || o.closest('input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="button"]')) return;
        const t = o.ownerDocument.activeElement;
        t && typeof t.matches == "function" && t.matches('input, textarea, select, [contenteditable="true"], [contenteditable=""]') || (n = K.current) == null || n.focus();
      },
      onFocus: (e) => {
        wo(e.target) && Rn(!0);
      },
      onBlur: (e) => {
        var r, s, c, f;
        const o = e.relatedTarget, t = !!o && (((r = Pe.current) == null ? void 0 : r.contains(o)) || ((s = Ve.current) == null ? void 0 : s.contains(o)) || ((c = Mt.current) == null ? void 0 : c.contains(o)));
        wo(o) && ((f = Pe.current) != null && f.contains(o)) || (Rn(!1), mt.reset()), te.current && !t && N({ restoreFocus: !1 }), t || ke((u) => u && null), Ro && (t || rn());
      },
      onPasteCapture: (e) => {
        if (Oe || !ko(e)) return;
        const o = e.clipboardData.getData("text/plain");
        o && (e.preventDefault(), e.stopPropagation(), ln(o));
      },
      onKeyDownCapture: (e) => {
        var n, r, s, c, f, u, T, C, W, k;
        if (!Oe && (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey) {
          const h = e.key.toLowerCase();
          if ((h === "c" || h === "x" || h === "v") && ko(e)) {
            e.preventDefault(), e.stopPropagation(), h === "c" ? Nn() : h === "x" ? Kn() : $n();
            return;
          }
        }
        if (Ie) {
          const h = e.target, A = (n = h == null ? void 0 : h.closest) == null ? void 0 : n.call(h, 'input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="listbox"]'), L = (s = (r = ae.current) == null ? void 0 : r.current) == null ? void 0 : s.cell;
          if (!A && L && Ie(L, e.key, e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        {
          const h = e.target;
          if (!((c = h == null ? void 0 : h.closest) == null ? void 0 : c.call(h, 'input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="dialog"], [role="listbox"], [role="option"]')) && Dn.length > 1 && mt.handleKeyDown(e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        if (e.key === " " && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const h = e.target;
          if (!(h != null && h.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"]'))) {
            if (!te.current) {
              const A = (u = (f = ae.current) == null ? void 0 : f.current) == null ? void 0 : u.cell;
              if (A && Jo(A)) {
                const L = Ae.current[A[0]];
                if (L) {
                  e.preventDefault(), e.stopPropagation(), gt(A[1], L.key, "hold");
                  return;
                }
              }
            }
          }
        }
        if (e.key !== "Enter" || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const o = (C = (T = ae.current) == null ? void 0 : T.current) == null ? void 0 : C.cell;
        if (!o) return;
        const t = Hn(o);
        !Pt(t) || !t.data.action || (e.preventDefault(), e.stopPropagation(), (k = (W = t.data.action).onActivate) == null || k.call(W), requestAnimationFrame(() => {
          var h;
          return (h = K.current) == null ? void 0 : h.updateCells([{ cell: o }]);
        }));
      },
      onKeyUpCapture: (e) => {
        var o;
        e.key === " " && ((o = te.current) == null ? void 0 : o.mode) === "hold" && (e.preventDefault(), e.stopPropagation(), N({ restoreFocus: !1 }));
      },
      onPointerLeave: () => {
        var t;
        const e = nt.current;
        if (nt.current = null, ke((n) => n && null), e == null || we === "none") return;
        const o = [];
        if (we === "cell") o.push({ cell: [e.col, e.row] });
        else for (let n = 0; n < d.length; n++) o.push({ cell: [n, e.row] });
        (t = K.current) == null || t.updateCells(o);
      },
      children: [
        /* @__PURE__ */ E(
          "div",
          {
            ref: Po,
            style: {
              touchAction: "manipulation",
              ...St ? { flex: "1 1 0%", minHeight: 0 } : null
            },
            children: l.length === 0 && M && !$ ? /* @__PURE__ */ E("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: M }) : U > 0 ? /* @__PURE__ */ E(
              Rr,
              {
                ref: K,
                rowDetailBottomInset: $ && lt ? at : 0,
                clearSelectionOnOutsideClick: Go,
                onSelectionCleared: zt,
                pickerInputMode: Oo,
                flashOnChange: Lo,
                getRowKey: he,
                width: Math.max(120, Math.floor(U) - 1),
                height: wn,
                columns: No,
                rows: l.length,
                getCellContent: Hn,
                onCellsEdited: ar,
                keybindings: Xi,
                provideEditor: qo,
                ...en,
                onCellActivated: sr,
                getCellsForSelection: !0,
                getStickyRowAncestors: $e,
                getStickyRowPush: Nt,
                gridSelection: Qe,
                onGridSelectionChange: fr,
                theme: Bo,
                tableOutline: Ke,
                onVisibleRegionChanged: (e, o, t, n) => {
                  Sn.current = {
                    x: e.x,
                    y: e.y,
                    width: e.width,
                    height: e.height,
                    freezeRegions: n == null ? void 0 : n.freezeRegions
                  };
                  const r = te.current;
                  if (r) {
                    const s = De(r.row, r.colKey);
                    s ? (s.x !== r.bounds.x || s.y !== r.bounds.y || s.width !== r.bounds.width || s.height !== r.bounds.height) && dt({ ...r, bounds: s }) : N({ restoreFocus: !1 });
                  }
                  on(), ke((s) => s && null);
                },
                rowHeight: at,
                ...Ce ? {
                  getRowDetailHeight: Xt,
                  getRowDetailKey: he,
                  renderRowDetail: Wo,
                  onRowDetailHeights: $o,
                  detailLayoutRevision: zo
                } : {},
                headerHeight: ut,
                drawHeader: lr,
                drawCell: ir,
                ...X ? { onColumnMoved: nr } : {},
                ...Le ? { onColumnProposeMove: or } : {},
                ...Be ? { onColumnResize: tr } : {},
                onCellClicked: cr,
                onItemHovered: rr,
                onCellContextMenu: dr,
                customRenderers: hr,
                editOnType: !0,
                rangeSelect: "rect",
                cellActivationBehavior: "double-click",
                fillHandle: We && !g,
                portalElementRef: Ve,
                overlayBridge: Xo ?? void 0,
                minColumnWidth: 1,
                maxColumnWidth: 1e4,
                overscrollY: Kt,
                freezeColumns: H,
                smoothScrollX: ct,
                smoothScrollY: ct,
                ...G ? { rowMarkers: G } : {},
                ...$ ? {
                  trailingRowOptions: { hint: Et ?? "Add row", sticky: lt },
                  onRowAppended: () => {
                    $();
                  }
                } : {}
              }
            ) : /* @__PURE__ */ E("div", { style: { height: wn } })
          }
        ),
        /* @__PURE__ */ E("div", { "aria-live": "polite", "data-glide-annotation-live": "", style: xo, children: zn.items.length > 0 ? `${Yn ? `${Yn}: ` : ""}${zn.text}` : "" }),
        /* @__PURE__ */ E("div", { "aria-live": "polite", "aria-atomic": "true", "data-glide-action-live": "", style: xo, children: mt.announcement }),
        vr && Ee && /* @__PURE__ */ yt(
          "button",
          {
            type: "button",
            "data-glide-peek-trigger": "",
            "aria-label": xr,
            style: {
              position: "fixed",
              left: qn.x,
              top: qn.y,
              zIndex: 9998
            },
            className: "inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-[11px] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
            onPointerDown: (e) => e.stopPropagation(),
            onClick: (e) => {
              e.stopPropagation(), V != null && z && gt(V, z, "pinned");
            },
            children: [
              /* @__PURE__ */ E(so, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              "Preview"
            ]
          }
        ),
        /* @__PURE__ */ yt(
          fo,
          {
            open: !!b && !!sn,
            anchorRect: b ? { left: b.bounds.x, top: b.bounds.y, width: b.bounds.width, height: b.bounds.height } : null,
            anchorRef: Pe,
            label: pr,
            interactive: (b == null ? void 0 : b.mode) === "pinned",
            onClose: () => N({ restoreFocus: !0 }),
            dataAttr: "data-glide-peek",
            testId: "glide-peek-overlay",
            panelRef: Mt,
            mode: xe,
            children: [
              Un.items.length > 0 && /* @__PURE__ */ E("div", { className: sn ? "mb-2 border-b border-[color:var(--ui-border)] pb-2" : "", children: /* @__PURE__ */ E(ho, { summary: Un, compact: !0 }) }),
              sn
            ]
          }
        ),
        /* @__PURE__ */ E(
          fo,
          {
            open: !!ge && !b,
            anchorRect: ge ? {
              left: ge.bounds.x,
              top: ge.bounds.y,
              width: ge.bounds.width,
              height: ge.bounds.height
            } : null,
            anchorRef: Pe,
            label: `Annotations for ${wr}`,
            interactive: !1,
            dataAttr: "data-glide-annotation-hover",
            role: "tooltip",
            mode: xe,
            children: ge && /* @__PURE__ */ E(ho, { summary: ge.summary, compact: !0 })
          }
        ),
        /* @__PURE__ */ yt(
          Vr,
          {
            open: !!ue,
            x: (ue == null ? void 0 : ue.x) ?? 0,
            y: (ue == null ? void 0 : ue.y) ?? 0,
            onClose: () => Me(null),
            theme: xe,
            children: [
              jn && /* @__PURE__ */ yt(Fr, { children: [
                /* @__PURE__ */ E(
                  vt,
                  {
                    onClick: () => {
                      const e = jn;
                      Me(null), gt(e.row, e.colKey, "pinned");
                    },
                    icon: /* @__PURE__ */ E(so, { className: "w-3.5 h-3.5" }),
                    children: "Preview"
                  }
                ),
                /* @__PURE__ */ E(go, {})
              ] }),
              /* @__PURE__ */ E(vt, { onClick: () => void Nn(), icon: /* @__PURE__ */ E(Gr, { className: "w-3.5 h-3.5" }), disabled: !cn, children: "Copy" }),
              /* @__PURE__ */ E(vt, { onClick: () => void $n(), icon: /* @__PURE__ */ E(Ir, { className: "w-3.5 h-3.5" }), disabled: g || Oe, children: "Paste" }),
              /* @__PURE__ */ E(vt, { onClick: ur, icon: /* @__PURE__ */ E(Or, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !cn || g, children: "Clear" }),
              /* @__PURE__ */ E(go, {}),
              /* @__PURE__ */ E(vt, { onClick: () => void Kn(), icon: /* @__PURE__ */ E(Lr, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !cn || g, children: "Cut" })
            ]
          }
        )
      ]
    }
  ) });
};
export {
  ul as GLIDE_ANNOTATION_FILL_GUARD,
  dl as GLIDE_ANNOTATION_KINDS,
  uo as GLIDE_ANNOTATION_LANE,
  fl as GLIDE_ANNOTATION_SEVERITIES,
  $r as GLIDE_DEFAULT_FONT_SIZE,
  Wr as GLIDE_DEFAULT_HEADER_HEIGHT,
  Kr as GLIDE_DEFAULT_ROW_HEIGHT,
  hl as GLIDE_FOCUS_QUIET_FILL,
  Ol as GLIDE_KEYBOARD_MARGIN_PX,
  gl as GlideAnnotationIcon,
  ho as GlideAnnotationSummaryView,
  fo as GlidePeekOverlay,
  il as GlideSheet,
  ml as GlideTableSection,
  sl as GridCellKind,
  El as PENDING_DRAFT_ROW_FLAG,
  Tl as PENDING_DRAFT_ROW_KEY,
  pl as RowDisclosureButton,
  Sl as composePendingDraftRows,
  fi as createGlideOverlayBridge,
  bl as createPendingDraftRows,
  jr as drawGlideAnnotationLane,
  yl as formatGlideAnnotationCount,
  vl as glideAnnotationColor,
  xl as glideAnnotationLaneGeometry,
  wl as glideAnnotationSeverity,
  oi as glideCellActionLabels,
  Yr as glideFocusQuietFill,
  ti as glideHeaderChrome,
  Ll as glideKeyboardBand,
  Bl as glideKeyboardRevealDelta,
  Zr as glideRowCap,
  Nr as glideVerticalMetrics,
  zr as isGlideFocusQuietRow,
  Fl as isPendingDraftRow,
  Ur as mountGlideEditorLayer,
  Cl as normalizeGlideAnnotationCount,
  Ml as normalizePendingDraftValidation,
  _l as pendingDraftActionCell,
  Al as pendingDraftKeyOf,
  po as pendingDraftRowPalette,
  Nl as pendingDraftRowTheme,
  Kl as pendingDraftTextCell,
  Dl as resolveGlideActionKey,
  Qr as resolveGlideFocusRow,
  Hl as scrollPageToReveal,
  Wl as seededTextCell,
  $l as staticCell,
  Lt as summarizeGlideAnnotations,
  Rl as summarizePendingDraftIssues,
  Ul as textCell,
  ri as useGlideCellActionFocus,
  mo as withGlideActionFocus,
  Gl as withGlideCellSelectable,
  zl as withGlideCellTint,
  bi as wrapGlyphGroupActivation
};
