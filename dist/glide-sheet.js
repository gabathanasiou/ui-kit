"use client";
import { jsx as k, jsxs as at, Fragment as er } from "react/jsx-runtime";
import { useMemo as ce, useRef as C, useEffect as X, useState as Pe, useCallback as v } from "react";
import { getDefaultTheme as tr, GridCellKind as U, TextCellEntry as nr, CompactSelection as Ft, DataEditorWithDomCells as or } from "@glideapps/glide-data-grid";
import { GridCellKind as pi } from "@glideapps/glide-data-grid";
import { Eye as _n, Copy as rr, ClipboardPaste as ir, Trash2 as lr, Scissors as ar } from "lucide-react";
import { u as Qt, a as Zn, P as cr, M as sr, b as ur, c as dr, I as Kn, s as St, i as fr, g as hr, G as $n, d as gr, e as Wn, f as zn, C as mr, h as ct, j as Un, r as br, k as pr } from "./chunks/RowDisclosure-CX_-Y4aX.js";
import { l as vi, m as wi, n as xi, o as Ci, p as ki, R as Ei, q as Ti, t as Si, v as Mi, w as Fi, x as Ai, y as Ri } from "./chunks/RowDisclosure-CX_-Y4aX.js";
import { B as eo, D as to, E as yr, F as Yn, H as vr, n as wr, l as jn, m as Xn, k as Mt, z as qn, h as xr, v as Qn, I as Cr, J as kr, L as Er, M as Tr, N as Sr, O as Mr, Q as Fr, f as Ar, y as Rr, c as Dr } from "./chunks/pendingDraftCells-CAaR_Fts.js";
import { s as Hi, t as Ii, u as Oi, R as Bi, S as Li, T as Gi, x as Pi } from "./chunks/pendingDraftCells-CAaR_Fts.js";
import { l as Hr, r as Xt, w as Ir, h as Or, p as Vn, j as qt, i as Br, D as Lr, n as Gr } from "./chunks/roles-D7gkMzdR.js";
import { P as _i, m as Ki, o as $i, q as Wi, s as zi, t as Ui, u as Yi, k as ji } from "./chunks/roles-D7gkMzdR.js";
function no(i = "light") {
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
function Pr(i = "zinc") {
  switch (i) {
    case "blue":
      return "#2563eb";
    case "emerald":
      return "#059669";
    default:
      return "#52525b";
  }
}
function Nr(i = {}) {
  const { fontSize: l = 12, mode: s = "light", accent: f = "#2563eb", overrides: w } = i, g = tr(), m = s === "light";
  return {
    ...g,
    accentColor: f,
    accentFg: "#ffffff",
    accentLight: m ? "#dbeafe" : "#3f3f46",
    textDark: m ? "#18181b" : "#ffffff",
    textMedium: m ? "#71717a" : "#a1a1aa",
    textLight: m ? "#a1a1aa" : "#71717a",
    textBubble: m ? "#18181b" : "#ffffff",
    bgIconHeader: m ? "#ffffff" : "#27272a",
    fgIconHeader: m ? "#52525b" : "#a1a1aa",
    textHeader: m ? "#71717a" : "#a1a1aa",
    textHeaderSelected: "#ffffff",
    bgCell: m ? "#ffffff" : "#18181b",
    bgCellMedium: m ? "#fafafa" : "#1c1c1f",
    bgHeader: m ? "#ffffff" : "#27272a",
    bgHeaderHasFocus: m ? "#e4e4e7" : "#3f3f46",
    bgHeaderHovered: m ? "#f4f4f5" : "#3f3f46",
    bgBubble: m ? "#f4f4f5" : "#27272a",
    bgBubbleSelected: m ? "#dbeafe" : "#3f3f46",
    bgSearchResult: m ? "#fef08a" : "#713f12",
    borderColor: m ? "#e4e4e7" : "#3f3f46",
    drilldownBorder: m ? "#e4e4e7" : "#3f3f46",
    linkColor: f,
    cellHorizontalPadding: 8,
    cellVerticalPadding: 4,
    headerFontStyle: `600 ${Math.max(10, l - 1)}px`,
    baseFontStyle: `${l}px`,
    markerFontStyle: `500 ${l}px`,
    fontFamily: "Inter, Roboto, -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Ubuntu, noto, arial, sans-serif",
    editorFontSize: `${l}px`,
    lineHeight: 1.4,
    /* fork: role-aware focus reads this; editable focus stays the accent. */
    glideMutedFocusColor: m ? "#71717a" : "#a1a1aa",
    ...w
  };
}
function _r(i = 12, l) {
  const s = Qt(), f = (s == null ? void 0 : s.mode) ?? "light";
  return ce(() => {
    const w = Pr((s == null ? void 0 : s.accent) ?? "zinc");
    return {
      theme: Nr({ fontSize: i, mode: f, accent: w, overrides: l }),
      cellColors: no(f),
      mode: f
    };
  }, [f, s == null ? void 0 : s.accent, i]);
}
function Kr(i) {
  const l = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let f = 0;
  const w = (g) => {
    let m = l.get(g);
    m || (m = { current: null }, l.set(g, m));
    let D = s.get(g);
    return D || (D = (P) => {
      const { value: y, onChange: O, onFinishedEditing: N, isHighlighted: V, validatedSelection: fe, initialValue: he } = P, ne = m.current, { cfg: M, align: B, activation: A, selectAllOnOpen: se, portal: q } = ne, L = C(y), G = C(!1), Ne = C(null), ge = (y == null ? void 0 : y.kind) === U.Custom ? y.data : void 0, me = (ge == null ? void 0 : ge.kind) === "kit-action-field", Ee = String(me ? (ge == null ? void 0 : ge.value) ?? "" : (y == null ? void 0 : y.data) ?? ""), oe = (F) => {
        var et, ze, Ue;
        const _ = ((et = L.current) == null ? void 0 : et.kind) === U.Custom && ((ze = L.current.data) == null ? void 0 : ze.kind) === "kit-action-field" ? L.current : (y == null ? void 0 : y.kind) === U.Custom && ((Ue = y.data) == null ? void 0 : Ue.kind) === "kit-action-field" ? y : null, Me = _ ? { ..._, copyData: F, data: { ..._.data, value: F, displayValue: F } } : { kind: U.Text, data: F, displayData: F, allowOverlay: !0 };
        L.current = Me, O(Me);
      }, Te = () => N(L.current), Se = () => N(L.current, [1, 0]), Be = () => N(void 0, [0, 0]);
      if (X(() => {
        if (A < 0) return;
        me && he !== void 0 && oe(he);
        const F = Ne.current;
        F && (F.focus(), se ? F.select() : F.setSelectionRange(F.value.length, F.value.length));
      }, [A]), M === null)
        return /* @__PURE__ */ k(
          nr,
          {
            style: B ? { textAlign: B } : void 0,
            highlight: V,
            autoFocus: (y == null ? void 0 : y.readonly) !== !0,
            disabled: (y == null ? void 0 : y.readonly) === !0,
            altNewline: !0,
            value: Ee,
            validatedSelection: fe,
            onChange: (F) => oe(F.target.value)
          }
        );
      if (M.kind === "text") {
        const F = (_) => oe(M.uppercase ? _.toUpperCase() : _);
        return /* @__PURE__ */ k(
          "input",
          {
            ref: Ne,
            className: "ui-input",
            value: Ee,
            style: {
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 0,
              background: "transparent",
              textAlign: M.align ?? B,
              outline: "none"
            },
            placeholder: M.placeholder,
            onChange: (_) => F(_.target.value),
            onKeyDown: (_) => {
              if (_.key === "Enter" && !_.shiftKey) {
                _.preventDefault(), _.stopPropagation();
                const Me = L.current;
                window.setTimeout(() => N(Me), 0);
              }
            }
          }
        );
      }
      const Ze = (y == null ? void 0 : y.kind) === U.Custom ? y.data : void 0, dt = M.seedValue ?? (Ze ? Ze.seedValue ?? Ze.value ?? "" : (y == null ? void 0 : y.data) ?? ""), Rt = (F) => {
        G.current = !0, oe(F[0] ?? "");
      };
      return /* @__PURE__ */ k("div", { style: { width: "100%", height: "100%" }, onKeyDown: (F) => F.stopPropagation(), children: /* @__PURE__ */ k(
        cr,
        {
          appearance: "inline",
          mode: "single",
          values: dt ? [dt] : [],
          items: M.items,
          groups: M.groups,
          resolveBy: M.resolveBy ?? "id",
          onChange: Rt,
          onExit: () => {
            G.current ? Te() : Be();
          },
          onTabExit: () => Se(),
          onEscape: () => {
            G.current = !1, Be();
          },
          placeholder: M.placeholder,
          style: { height: "100%" },
          defaultOpen: !0,
          autoFocus: !0,
          initialQuery: he,
          selectAllOnOpen: se,
          browse: M.browse,
          panelMinWidth: M.panelMinWidth,
          createLabel: M.createLabel,
          onCreateItem: M.onCreateItem,
          portalTarget: q,
          allowFreeText: !1
        }
      ) });
    }, s.set(g, D)), { Editor: D, box: m };
  };
  return (g) => {
    var Se;
    const m = i();
    if (!m) return;
    const { readOnlyRef: D, columns: P, getValue: y, editors: O, getEditor: N, portalRef: V } = m, fe = m.columnOffset ?? 0;
    if (D.current) return;
    const he = g == null ? void 0 : g.location, ne = (g == null ? void 0 : g.kind) === U.Custom ? (Se = g.data) == null ? void 0 : Se.kind : void 0, M = ne === "kit-picker", B = ne === "kit-action-field";
    if (!he || g.kind !== U.Text && !M && !B || g.readonly === !0) return;
    const [A, se] = he, q = P[A - fe];
    if (!q) return;
    const L = q.key;
    let G = N ? N(se, L) : O == null ? void 0 : O[L];
    (G == null ? void 0 : G.kind) === "text" && G.align === void 0 && q.align && (G = { ...G, align: q.align });
    const Ne = !G && (q.align === "center" || q.align === "right");
    if (!G && !Ne && !B) return;
    const ge = String(y(se, L) ?? ""), me = String(M ? g.data.seedValue ?? g.data.value ?? "" : g.data ?? ""), Ee = ge === me, { Editor: oe, box: Te } = w(L);
    return Te.current = {
      cfg: G ?? null,
      align: q.align,
      activation: ++f,
      selectAllOnOpen: Ee,
      portal: V.current
    }, !G || G.kind === "text" ? { editor: oe } : { editor: oe, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function $r() {
  const i = Zn(), l = C(!1);
  return X(() => {
    const s = i ?? (typeof document < "u" ? document : null), f = s == null ? void 0 : s.defaultView;
    if (!f) return;
    const w = (g) => {
      g.key === "Escape" && l.current && g.preventDefault();
    };
    return f.addEventListener("keydown", w, { capture: !0 }), () => f.removeEventListener("keydown", w, { capture: !0 });
  }, [i]), {
    onCellActivated: () => {
      l.current = !0;
    },
    onFinishedEditing: () => {
      l.current = !1;
    }
  };
}
const Wr = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, zr = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function Ur(i, l, s, f) {
  const w = eo(s), g = f.variant ?? "subtle", D = Math.max(14, l.height - 4 * 2), P = l.y + (l.height - D) / 2, y = l.x + 4, O = l.width - 8;
  if (O <= 0) return;
  let N = null, V = null, fe = s.textDark;
  g === "primary" ? (N = s.accentColor, fe = s.accentFg) : g === "outline" ? V = s.borderColor : g === "danger" ? (fe = w ? "#fca5a5" : "#b91c1c", V = w ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : N = s.bgBubble, i.save(), i.globalAlpha = f.disabled ? 0.45 : 1, to(i, y, P, O, D, 6), N && (i.fillStyle = N, i.fill()), f.hoverAmount > 0 && !f.disabled && (i.fillStyle = g === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", i.globalAlpha *= Math.min(1, f.hoverAmount), i.fill()), f.highlighted && !f.disabled && (i.strokeStyle = s.accentColor, i.globalAlpha = 0.55, i.lineWidth = 1.5, i.stroke(), i.globalAlpha = 1), V && (i.strokeStyle = V, i.lineWidth = 1, i.stroke());
  const he = Math.max(10, Math.min(12, D - 8));
  i.font = `600 ${he}px ${s.fontFamily}`, i.textBaseline = "middle";
  const ne = Math.min(14, D - 6), M = 5, A = i.measureText(f.label).width + (f.icon ? ne + M : 0);
  let se = y + Math.max(6, (O - A) / 2);
  const q = P + D / 2;
  f.icon && (yr(i, f.icon, se, q - ne / 2, ne, fe), se += ne + M), i.fillStyle = fe, i.textAlign = "left", i.fillText(f.label, se, q), i.restore();
}
const Yr = ({ value: i, onFinishedEditing: l }) => {
  const s = i == null ? void 0 : i.data, f = Qt(), [w, g] = Pe((s == null ? void 0 : s.value) ?? "");
  if (!s) return null;
  const m = (P) => {
    var y;
    P !== void 0 && ((y = s.onSubmit) == null || y.call(s, P)), l(P === void 0 ? void 0 : i);
  }, D = {
    value: w,
    onChange: g,
    triggerLabel: s.label,
    placeholder: s.placeholder ?? (s.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (f == null ? void 0 : f.mode) ?? "light",
    onCancel: () => m(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ k("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: s.mode === "search" ? /* @__PURE__ */ k(sr, { ...D, onSubmit: (P) => m(P), expandedWidth: 260 }) : /* @__PURE__ */ k(ur, { ...D, variant: s.variant === "danger" ? "outline" : s.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (P) => m(P) }) });
};
function jr(i, l) {
  return {
    kind: U.Custom,
    isMatch: (s) => {
      var f;
      return ((f = s.data) == null ? void 0 : f.kind) === i;
    },
    draw: l,
    needsHover: !0
  };
}
const Xr = {
  kind: U.Custom,
  isMatch: (i) => {
    var l;
    return ((l = i.data) == null ? void 0 : l.kind) === "kit-badge";
  },
  draw: ({ ctx: i, rect: l, theme: s }, f) => {
    const w = f.data.tone ?? "neutral", g = eo(s) ? zr[w] : Wr[w], m = Math.max(10, Math.min(11, l.height - 10));
    i.save(), i.font = `600 ${m}px ${s.fontFamily}`;
    const D = i.measureText(f.data.label).width, y = Math.min(l.width - 8, D + 7 * 2), O = Math.min(l.height - 8, m + 8), N = l.x + (l.width - y) / 2, V = l.y + (l.height - O) / 2;
    to(i, N, V, y, O, O / 2), i.fillStyle = g.bg, i.fill(), i.fillStyle = g.fg, i.textAlign = "center", i.textBaseline = "middle", i.fillText(f.data.label, l.x + l.width / 2, V + O / 2), i.restore();
  }
}, qr = {
  ...jr("kit-field", (i, l) => {
    Ur(i.ctx, i.rect, i.theme, {
      label: l.data.value ? `${l.data.label}: ${l.data.value}` : l.data.label,
      icon: l.data.icon ?? (l.data.mode === "search" ? "search" : "plus"),
      variant: l.data.variant ?? (l.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: i.hoverAmount,
      highlighted: i.highlighted
    });
  }),
  provideEditor: () => ({ editor: Yr, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, Qr = [
  Xr,
  qr
], Vr = Qr, Jr = 28, Zr = 30, ei = /* @__PURE__ */ new Map(), ti = {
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
function ni(i) {
  const l = String(i.bgCell ?? "").trim(), s = /^#([0-9a-f]{6})$/i.exec(l);
  if (s) {
    const f = Number.parseInt(s[1], 16);
    return (0.2126 * (f >> 16 & 255) + 0.7152 * (f >> 8 & 255) + 0.0722 * (f & 255)) / 255 < 0.45;
  }
  return i.textDark === "#ffffff";
}
const st = {
  columns: Ft.empty(),
  rows: Ft.empty()
}, ut = /* @__PURE__ */ new Map();
let oo = "";
async function Jn(i) {
  oo = i;
  try {
    await navigator.clipboard.writeText(i);
  } catch {
    const l = document.createElement("textarea");
    l.value = i, l.style.position = "fixed", l.style.left = "-9999px", document.body.appendChild(l), l.select(), document.execCommand("copy"), document.body.removeChild(l);
  }
}
async function oi() {
  try {
    const i = await navigator.clipboard.readText();
    if (i) return i;
  } catch {
  }
  return oo;
}
const At = /* @__PURE__ */ new Set();
typeof window < "u" && window.addEventListener("paste", (i) => {
  var f, w;
  if (At.size === 0) return;
  const l = i.target;
  if (l && (l.tagName === "INPUT" || l.tagName === "TEXTAREA" || l.isContentEditable) || l && ((f = l.closest) != null && f.call(l, "[data-paste-owner]"))) return;
  const s = (w = i.clipboardData) == null ? void 0 : w.getData("text/plain");
  if (s) {
    i.preventDefault(), i.stopImmediatePropagation();
    for (const g of At) g(s);
  }
}, !0);
function ri(i) {
  X(() => (At.add(i), () => {
    At.delete(i);
  }), [i]);
}
function ii() {
  const i = C(null), [l, s] = Pe(0);
  return X(() => {
    const f = i.current;
    if (!f) return;
    const w = () => s((m) => m === f.offsetWidth ? m : f.offsetWidth);
    w();
    const g = new ResizeObserver(w);
    return g.observe(f), () => g.disconnect();
  }, []), { ref: i, width: l };
}
const gi = ({
  columns: i,
  rows: l,
  getCellContent: s,
  onCommit: f,
  editableKeys: w,
  readOnly: g,
  emptyLabel: m,
  baseRowHeight: D = Jr,
  baseHeaderHeight: P = Zr,
  fontSize: y = 12,
  wrapHeaders: O,
  dataAttr: N,
  className: V = "",
  editors: fe,
  getEditor: he,
  customRenderers: ne,
  onCellClick: M,
  onCellActivated: B,
  selectionKey: A,
  themeOverrides: se,
  tableOutline: q,
  getRowThemeOverride: L,
  pendingDraftRow: G,
  onCellKeyDown: Ne,
  fillHandle: ge = !0,
  disableClipboard: me,
  domCells: Ee,
  headerCells: oe,
  onColumnMoved: Te,
  onColumnProposeMove: Se,
  onColumnResize: Be,
  stickyRowAncestors: Ze,
  stickyRowPush: dt,
  overscrollY: Rt,
  apiRef: F,
  height: _,
  visibleRows: Me,
  scrollable: et,
  freezeColumns: ze = 0,
  rowMarkers: Ue,
  onAddRow: tt,
  addRowHint: ro,
  addRowSticky: Vt = !1,
  smoothScroll: Jt,
  deselectOnBlur: io = !1,
  hoverMode: lo = Lr,
  getRowKey: Dt,
  expandedRowKeys: Ye,
  renderRowDetail: Ht,
  rowDetailEstimate: Zt = 56,
  rowDetailRevision: _e,
  getCellAnnotations: je,
  isRowPriority: en,
  renderPeek: be,
  peekLabel: Ke,
  focusMode: tn = !1,
  focusRow: It,
  onCurrentCellChange: nn
}) => {
  var Rn, Dn, Hn, In, On, Bn;
  const Q = C(l);
  Q.current = l;
  const re = C(!!g);
  re.current = !!g;
  const Ot = Qt(), { theme: Fe } = _r(y, se), pe = ni(Fe) ? "dark" : (Ot == null ? void 0 : Ot.mode) ?? "light", Ae = ce(() => no(pe), [pe]), $e = C(G);
  $e.current = G;
  const ye = Gr(lo), ao = ce(() => Hr(Fe, ye), [Fe, ye]), ft = D, ht = P, co = ht <= 0, { ref: so, width: Y } = ii(), d = ce(() => {
    if (et) return i.map((r) => ({ ...r, width: Math.max(40, Math.round(r.width)) }));
    const e = i.reduce((r, a) => r + a.width, 0);
    if (!Y || Y <= 0 || e <= 0) return i;
    const o = Math.max(120, Math.floor(Y) - 1), n = Math.min(1, i.length - 1), t = i.map((r) => Math.max(40, Math.floor(r.width / e * o)));
    if (n >= 0) {
      const r = t.reduce((a, c) => a + c, 0);
      t[n] = Math.max(40, t[n] + (o - r));
    }
    return i.map((r, a) => ({ ...r, width: t[a] }));
  }, [i, Y, et]), uo = ce(
    () => d.map((e) => ({
      title: e.label.toUpperCase(),
      width: e.width,
      ...e.role ? { glideRole: e.role } : {},
      ...e.trailingRowOptions ? { trailingRowOptions: e.trailingRowOptions } : {}
    })),
    [d]
  ), ve = Ye != null && Ht != null && Ye.size > 0, [Bt, fo] = Pe(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), on = Bt.width === Y && Bt.revision === _e ? Bt.heights : ei, we = v((e) => Dt ? Dt(e) : String(e), [Dt]), Lt = v((e) => !ve || !Ye.has(we(e)) ? 0 : on.get(we(e)) ?? Zt, [ve, Ye, on, we, Zt]), ho = v((e) => {
    if (!ve) return null;
    const o = we(e);
    return Ye.has(o) ? Ht(e, o) ?? null : null;
  }, [ve, Ye, Ht, we]), go = v((e) => {
    !e || e.length === 0 || fo((o) => {
      const n = o.width === Y && o.revision === _e ? o.heights : null;
      let t = n != null ? null : /* @__PURE__ */ new Map();
      for (const r of e) {
        const a = we(r.row), c = n == null ? void 0 : n.get(a);
        c != null && Math.abs(c - r.height) < 0.5 || c !== r.height && (t == null && (t = new Map(n ?? void 0)), t.set(a, r.height));
      }
      return t == null ? o.width === Y && o.revision === _e ? o : { width: Y, revision: _e, heights: n ?? /* @__PURE__ */ new Map() } : { width: Y, revision: _e, heights: t };
    });
  }, [Y, _e, we]), mo = ce(() => {
    if (!ve) return "";
    const e = [];
    for (let o = 0; o < l.length; o++) e.push(we(o));
    return e.join("");
  }, [ve, l, we]), bo = ve ? `${Math.round(Y)}:${String(_e ?? "")}:${mo}` : void 0, rn = ce(() => {
    if (!ve) return 0;
    let e = 0;
    for (let o = 0; o < l.length; o++) e += Lt(o);
    return e;
  }, [ve, l, Lt]), gt = l.length + (tt ? 1 : 0), ln = ht + Math.max(gt, 1) * ft + rn, mt = Me !== void 0 && Number.isFinite(Me) && Me > 0 ? Math.max(1, Math.floor(Me)) : null, Gt = mt !== null ? Math.min(Math.max(gt, 1), mt) : null, po = Gt !== null ? ht + Gt * ft + (Gt === Math.max(gt, 1) ? rn : 0) : null, yo = _ ?? po ?? ln, vo = _ == null && mt !== null && gt > mt;
  X(() => {
    if (!K.current) return;
    const e = [];
    for (let n = 0; n < l.length; n++)
      for (let t = 0; t < d.length; t++) e.push({ cell: [t, n] });
    const o = setTimeout(() => {
      var n;
      return (n = K.current) == null ? void 0 : n.updateCells(e);
    }, 0);
    return () => clearTimeout(o);
  }, [l, d, L]);
  const wo = dr(), Re = Zn(), Xe = C(null), nt = C(null);
  X(() => {
    var a;
    const e = Re ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const o = !!((a = Xe.current) != null && a.closest('[role="dialog"]')), n = e.createElement("div");
    n.setAttribute("data-glide-overlay-layer", ""), n.style.cssText = o ? "position:fixed;left:0;top:0;z-index:10001;pointer-events:auto;width:0;height:0" : "position:fixed;left:0;top:0;z-index:9999;width:0;height:0";
    const t = (c) => c.stopPropagation();
    let r = null;
    return o && (n.addEventListener("focusin", t), n.addEventListener("focusout", t), r = (c) => {
      const h = c.relatedTarget;
      h && n.contains(h) && c.stopPropagation();
    }, e.addEventListener("focusout", r, !0)), e.body.appendChild(n), nt.current = n, () => {
      r && e.removeEventListener("focusout", r, !0), n.remove(), nt.current = null;
    };
  }, [wo, Re]);
  const an = C(null);
  an.current = {
    readOnlyRef: re,
    columns: d,
    getValue: (e, o) => {
      var n;
      return String(((n = Q.current[e]) == null ? void 0 : n[o]) ?? "");
    },
    editors: fe,
    getEditor: he,
    portalRef: nt,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: Ue ? 1 : 0
  };
  const xo = ce(() => Kr(() => an.current), []), Pt = $r(), K = C(null), [We, bt] = Pe(() => (A ? ut.get(A) : void 0) ?? st);
  X(() => {
    bt(A ? ut.get(A) ?? st : st);
  }, [A]);
  const De = C(We);
  De.current = We;
  const [ie, He] = Pe(null), qe = C(null), [p, ot] = Pe(null), J = C(p);
  J.current = p;
  const pt = C(null), [ue, xe] = Pe(null), [Ce, cn] = Pe(null), sn = C(w);
  sn.current = w;
  const Le = C(d);
  Le.current = d;
  const rt = C(je);
  rt.current = je;
  const yt = C(en);
  yt.current = en;
  const Z = C(be);
  Z.current = be;
  const Co = C(Ke);
  Co.current = Ke;
  const Nt = C(tn);
  Nt.current = tn;
  const ko = C(It);
  ko.current = It;
  const vt = C(nn);
  vt.current = nn;
  const wt = C(pe);
  wt.current = pe;
  const un = C(ze);
  un.current = ze;
  const xt = C(s);
  xt.current = s;
  const dn = C(null), fn = v((e, o) => {
    var a;
    const n = dn.current;
    if (!n) return !0;
    const t = e >= n.x && e < n.x + n.width && o >= n.y && o < n.y + n.height, r = e < un.current || (((a = n.freezeRegions) == null ? void 0 : a.some((c) => e >= c.x && e < c.x + c.width && o >= c.y && o < c.y + c.height)) ?? !1);
    return t || r;
  }, []), Ie = v((e, o) => {
    var r;
    const n = Le.current.findIndex((a) => a.key === o);
    if (n < 0 || e < 0 || !fn(n, e)) return null;
    const t = (r = K.current) == null ? void 0 : r.getBounds(n, e);
    return !t || t.width <= 0 || t.height <= 0 ? null : { x: t.x, y: t.y, width: t.width, height: t.height };
  }, [fn]), H = v((e) => {
    var n;
    const o = J.current;
    ot(null), (o == null ? void 0 : o.mode) === "pinned" && (e == null ? void 0 : e.restoreFocus) !== !1 && ((n = K.current) == null || n.focus());
  }, []), it = v((e, o, n) => {
    var r;
    if (e < 0 || e >= Q.current.length || !Le.current.some((a) => a.key === o) || ((r = Z.current) == null ? void 0 : r.call(Z, e, o)) == null) return !1;
    const t = Ie(e, o);
    return t ? (xe(null), ot({ row: e, colKey: o, mode: n, bounds: t }), !0) : !1;
  }, [Ie]), Eo = v((e) => {
    var h;
    const [o, n] = e, t = Le.current[o], r = Q.current[n];
    if (!t || !r) return !1;
    const a = xt.current(t, r, n);
    if (!a || a.selectable === !1 || a.kind === U.Boolean || a.kind === U.Custom) return !1;
    const c = Xt(a, {
      columnEditable: sn.current.has(t.key),
      gridReadOnly: !!re.current
    });
    return c === "editable" || c === "action" ? !1 : ((h = Z.current) == null ? void 0 : h.call(Z, n, t.key)) != null;
  }, []), lt = (Rn = We.current) == null ? void 0 : Rn.cell, j = lt ? lt[1] : null, $ = lt && d[lt[0]] ? d[lt[0]].key : null, hn = C($);
  hn.current = $;
  const gn = C(j);
  gn.current = j;
  const mn = br(It, j), bn = C(mn);
  bn.current = mn, X(() => {
    var e;
    (e = vt.current) == null || e.call(
      vt,
      j != null && $ ? { row: j, colKey: $ } : null
    );
  }, [j, $]);
  const _t = v(() => {
    var t;
    if (!Kn) return;
    const e = gn.current, o = hn.current;
    if (e == null || !o || J.current) {
      cn((r) => r && null);
      return;
    }
    const n = ((t = Z.current) == null ? void 0 : t.call(Z, e, o)) != null ? Ie(e, o) : null;
    cn((r) => n ? r && r.x === n.x && r.y === n.y && r.width === n.width && r.height === n.height ? r : n : r && null);
  }, [Ie]);
  X(() => {
    _t();
  }, [_t, j, $, Y, l, d]), X(() => {
    ot((e) => e && null), xe((e) => e && null);
  }, [l, i, Y]);
  const pn = p != null, To = p == null ? void 0 : p.mode;
  X(() => {
    if (!pn) return;
    const e = Re ?? (typeof document < "u" ? document : null), o = (e == null ? void 0 : e.defaultView) ?? null;
    if (!e) return;
    const n = (h) => {
      const u = J.current;
      if (u) {
        if (h.key === "Escape") {
          h.preventDefault(), h.stopPropagation(), H({ restoreFocus: !0 });
          return;
        }
        h.key === " " && u.mode === "hold" && (h.preventDefault(), h.stopPropagation());
      }
    }, t = (h) => {
      const u = J.current;
      h.key === " " && (u == null ? void 0 : u.mode) === "hold" && (h.preventDefault(), h.stopPropagation(), H({ restoreFocus: !1 }));
    }, r = (h) => {
      var E, x;
      const u = h.target;
      u && ((E = Xe.current) != null && E.contains(u) || (x = pt.current) != null && x.contains(u) || H({ restoreFocus: !1 }));
    }, a = () => H({ restoreFocus: !1 }), c = (h) => {
      var x;
      const u = J.current;
      if (!u || u.mode !== "pinned") return;
      const E = h.target;
      E && ((x = pt.current) != null && x.contains(E)) || H({ restoreFocus: !1 });
    };
    return e.addEventListener("keydown", n, !0), e.addEventListener("keyup", t, !0), e.addEventListener("focusin", r, !0), e.addEventListener("pointerdown", c, !0), o == null || o.addEventListener("blur", a), () => {
      e.removeEventListener("keydown", n, !0), e.removeEventListener("keyup", t, !0), e.removeEventListener("focusin", r, !0), e.removeEventListener("pointerdown", c, !0), o == null || o.removeEventListener("blur", a);
    };
  }, [pn, To, Re, H]), X(() => {
    var o;
    if (!p) return;
    if (((o = Z.current) == null ? void 0 : o.call(Z, p.row, p.colKey)) == null) {
      H({ restoreFocus: !1 });
      return;
    }
    const e = Ie(p.row, p.colKey);
    if (!e) {
      H({ restoreFocus: !1 });
      return;
    }
    (e.x !== p.bounds.x || e.y !== p.bounds.y || e.width !== p.bounds.width || e.height !== p.bounds.height) && ot({ ...p, bounds: e });
  }, [p, Ie, H]);
  const yn = ce(() => {
    const e = /* @__PURE__ */ new Map();
    for (const o of Ee ?? []) {
      const n = d.findIndex((t) => t.key === o.colKey);
      n >= 0 && e.set(`${n}:${o.row}`, { node: o.node, passthrough: o.passthrough, bleed: o.bleed });
    }
    return e;
  }, [Ee, d]), Kt = v(() => {
    De.current = st, bt(st), A && ut.delete(A);
  }, [A]), Qe = v((e, o) => {
    var a, c;
    const n = d.findIndex((h) => h.key === o);
    if (n < 0 || e < 0) return;
    const r = {
      current: { cell: [n, e], range: { x: n, y: e, width: 1, height: 1 }, rangeStack: [] },
      columns: Ft.empty(),
      rows: Ft.empty()
    };
    De.current = r, bt(r), A && ut.set(A, r), (a = K.current) == null || a.focus(), (c = K.current) == null || c.scrollTo(n, e, "vertical");
  }, [d, A]);
  X(() => {
    if (F)
      return F.current = {
        openCellEditor: (e, o) => {
          var t;
          const n = d.findIndex((r) => r.key === o);
          n >= 0 && ((t = K.current) == null || t.openCellEditor(n, e));
        },
        getCellBounds: (e, o) => {
          var t;
          const n = d.findIndex((r) => r.key === o);
          return n >= 0 ? (t = K.current) == null ? void 0 : t.getBounds(n, e) : void 0;
        },
        selectCell: Qe,
        clearSelection: Kt,
        openPeek: (e, o) => {
          it(e, o, "pinned");
        },
        closePeek: () => H({ restoreFocus: !0 })
      }, () => {
        F.current = null;
      };
  }, [F, d, Qe, Kt, it, H]);
  const So = v(
    (e, o) => yn.get(`${e}:${o}`) ?? null,
    [yn]
  ), Ct = ce(() => {
    const e = /* @__PURE__ */ new Map();
    for (const [o, n] of Object.entries(oe ?? {})) {
      const t = d.findIndex((r) => r.key === o);
      t >= 0 && e.set(t, n);
    }
    return e;
  }, [oe, d]), Mo = v(
    (e) => Ct.get(e) ?? null,
    [Ct]
  ), Fo = v((e, o, n) => {
    var r;
    const t = (r = d[n]) == null ? void 0 : r.key;
    t && Number.isFinite(o) && (Be == null || Be(t, Math.max(40, Math.round(o))));
  }, [d, Be]), kt = ce(() => d.map((e) => e.key), [d]), Ao = v((e, o) => {
    const n = Yn(kt, e, o);
    n && (Te == null || Te(n.fromKey, n.toKey));
  }, [kt, Te]), Ro = v((e, o) => {
    const n = Yn(kt, e, o);
    return n ? Se ? Se(n.fromKey, n.toKey) !== !1 : !0 : !1;
  }, [kt, Se]), Do = v((e) => {
    var c, h;
    const o = e == null ? void 0 : e.location, n = (e == null ? void 0 : e.kind) === "cell" && o && o[1] >= 0 && o[1] < Q.current.length ? { col: o[0], row: o[1] } : null, t = qe.current;
    if ((t == null ? void 0 : t.col) === (n == null ? void 0 : n.col) && (t == null ? void 0 : t.row) === (n == null ? void 0 : n.row)) return;
    if (qe.current = n, n && rt.current && !J.current) {
      const u = (c = Le.current[n.col]) == null ? void 0 : c.key, E = u ? rt.current(n.row, u) : null, x = St(E), W = pr();
      if (x.items.length > 0 && W !== "touch" && W !== "pen") {
        const b = Ie(n.row, u);
        b && xe((T) => T && T.row === n.row && T.colKey === u && T.summary.text === x.text && T.bounds.x === b.x && T.bounds.y === b.y && T.bounds.width === b.width && T.bounds.height === b.height ? T : { row: n.row, colKey: u, bounds: b, summary: x });
      } else
        xe((b) => b && null);
    } else
      xe((u) => u && null);
    if (ye === "none") return;
    const r = /* @__PURE__ */ new Map(), a = (u, E) => {
      u >= 0 && u < d.length && E >= 0 && r.set(`${u}:${E}`, { cell: [u, E] });
    };
    if (ye === "cell")
      t && a(t.col, t.row), n && a(n.col, n.row);
    else {
      const u = /* @__PURE__ */ new Set();
      t && u.add(t.row), n && u.add(n.row);
      for (const E of u) for (let x = 0; x < d.length; x++) a(x, E);
    }
    r.size && ((h = K.current) == null || h.updateCells([...r.values()]));
  }, [d.length, ye, Ie]);
  X(() => {
    if (qe.current = null, !K.current) return;
    const e = [];
    for (let o = 0; o < l.length; o++)
      for (let n = 0; n < d.length; n++) e.push({ cell: [n, o] });
    e.length && K.current.updateCells(e);
  }, [ye, l.length, d.length]);
  const vn = v(([e, o]) => {
    var ke, ae;
    const n = d[e], t = Q.current[o];
    if (!n || !t) return vr({ readonly: !0 });
    const r = xt.current(n, t, o), a = !!re.current, c = Xt(r, {
      columnEditable: w.has(n.key),
      gridReadOnly: a
    }), h = a ? { ...r, readonly: !0, allowOverlay: !1 } : c !== "editable" ? { ...r, allowOverlay: !1 } : r, u = Ir(h, c), E = qe.current, x = Or(
      ye,
      E ? [E.col, E.row] : null,
      e,
      o
    ), W = u.themeOverride ?? {}, b = W.bgCell !== void 0 || W.bgCellMedium !== void 0, T = (z, de) => Rr(z, de), I = (z) => T(u, z), ee = x ? Ae.editableHoverBg : Ae.editableBg, S = x ? Ae.calculatedHoverBg : Ae.calculatedBg, le = ((ke = $e.current) == null ? void 0 : ke.call($e, t, o)) ?? !1 ? Vn(pe) : null, te = (L == null ? void 0 : L(o)) ?? (le ? {
      bgCell: le.bgCell,
      bgCellMedium: le.bgCellMedium,
      textDark: le.textDark,
      textMedium: le.textMedium,
      textLight: le.textLight
    } : void 0), R = (z) => {
      if (!te) return z;
      const de = z.themeOverride ?? {}, Zo = te.bgCell !== void 0 || te.bgCellMedium !== void 0, Yt = { ...te, ...de }, Ln = Zo && !b;
      if (Ln) {
        const Pn = te.bgCell ?? te.bgCellMedium, jt = x ? te.bgCellMedium ?? Pn : Pn, Nn = te.bgCellMedium ?? jt;
        jt !== void 0 && (Yt.bgCell = jt), Nn !== void 0 && (Yt.bgCellMedium = Nn);
      }
      const Gn = { ...z, themeOverride: Yt };
      return Ln && delete Gn.glideRoleBg, Gn;
    };
    if (u.kind === U.Custom) {
      if (wr(u))
        return R(c === "editable" && !b ? I(ee) : u);
      if (jn(u) || Xn(u))
        return R(x && c === "action" && !b ? I(Ae.readonlyHoverBg) : u);
      if (Mt(u)) {
        const z = ((ae = d[u.span ? u.span[0] : e]) == null ? void 0 : ae.key) ?? n.key, de = qn(u, () => Qe(o, z));
        return R(c === "editable" ? b ? de : T(de, ee) : c === "calculated" ? b ? de : T(de, S) : c === "read-only" && x ? b ? de : T(de, Ae.readonlyHoverBg) : de);
      }
      return R(u);
    }
    return R(c === "editable" ? b ? u : I(ee) : c === "calculated" ? b ? u : I(S) : c === "read-only" && x ? b ? u : I(Ae.readonlyHoverBg) : u);
  }, [d, s, Ae, w, ye, Qe, L, pe]), Ho = v((e, o) => {
    var te, R, ke, ae, z;
    const { ctx: n, rect: t, theme: r } = e, a = (te = Le.current[e.col]) == null ? void 0 : te.key, c = a && rt.current ? rt.current(e.row, a) : null, h = c && c.length > 0 ? St(c) : null, u = ((R = yt.current) == null ? void 0 : R.call(yt, e.row)) ?? !1;
    fr({
      focusMode: Nt.current,
      focusRow: Nt.current ? bn.current : null,
      row: e.row,
      highlighted: !!e.highlighted,
      priority: u || !!(h != null && h.hasErrors)
    }) && (n.save(), n.fillStyle = hr(wt.current), n.fillRect(t.x, t.y, t.width, t.height), n.restore());
    const x = ((ke = e.cell) == null ? void 0 : ke.kind) === U.Text || ((ae = e.cell) == null ? void 0 : ae.kind) === U.Number, W = h != null && h.primary && x && t.width >= $n + 12 ? $n : 0;
    if (W > 0 ? (n.save(), n.beginPath(), n.rect(t.x, t.y, t.width - W, t.height), n.clip(), o(), n.restore(), gr(
      n,
      { rect: t, theme: r, hoverAmount: e.hoverAmount, highlighted: e.highlighted },
      h,
      wt.current
    )) : o(), e.row < 0 || e.col < 0) return;
    const b = Q.current[e.row];
    if (!b || !((z = $e.current) != null && z.call($e, b, e.row))) return;
    const T = Vn(wt.current), I = e.col === 0, ee = e.col === Le.current.length - 1, S = 2.5, Je = t.x + (I ? S : 0), le = t.x + t.width - (ee ? S : 0);
    n.save(), n.strokeStyle = T.outline, n.lineWidth = 1, n.setLineDash([4, 3]), n.beginPath(), n.moveTo(Je, t.y + S), n.lineTo(le, t.y + S), n.moveTo(Je, t.y + t.height - S), n.lineTo(le, t.y + t.height - S), I && (n.moveTo(t.x + S, t.y + S), n.lineTo(t.x + S, t.y + t.height - S)), ee && (n.moveTo(t.x + t.width - S, t.y + S), n.lineTo(t.x + t.width - S, t.y + t.height - S)), n.stroke(), n.restore();
  }, []), Io = v((e, o) => {
    o();
    const { ctx: n, rect: t, column: r, columnIndex: a, theme: c } = e, h = d[a];
    if (!h) return;
    const u = h.align ?? "left", E = u === "center", x = u === "right", W = Ct.has(a);
    if (!E && !x && !O && !W) return;
    const b = W ? 18 : 0;
    n.save(), n.fillStyle = c.bgHeader, n.fillRect(t.x + 1, t.y, t.width - 2, t.height), (e.isSelected || e.hasSelectedCell) && (n.fillStyle = c.bgHeaderHasFocus, n.fillRect(t.x + 1, t.y, t.width - 2, t.height)), e.hoverAmount > 0 && (n.globalAlpha = e.hoverAmount, n.fillStyle = c.bgHeaderHovered, n.fillRect(t.x + 1, t.y, t.width - 2, t.height), n.globalAlpha = 1), n.fillStyle = e.isSelected || e.hasSelectedCell ? c.textDark : c.textHeader, n.textAlign = E ? "center" : x ? "right" : "left", n.textBaseline = "middle", n.beginPath(), n.rect(t.x, t.y, t.width - b, t.height), n.clip();
    const T = E ? t.x + (t.width - b) / 2 : x ? t.x + t.width - b - 6 : t.x + 6, I = String(r.title);
    if (!O)
      n.fillText(I, T, t.y + t.height / 2);
    else {
      const ee = [];
      let S = "";
      const Je = t.width - 8 - b;
      for (const R of I.split(/\s+/)) {
        const ke = S ? `${S} ${R}` : R;
        if (n.measureText(ke).width <= Je) {
          S = ke;
          continue;
        }
        S && (ee.push(S), S = "");
        let ae = "";
        for (const z of R)
          ae && n.measureText(ae + z).width > Je ? (ee.push(ae), ae = z) : ae += z;
        S = ae;
      }
      S && ee.push(S);
      const le = Math.min(14, t.height / Math.max(1, ee.length)), te = t.y + t.height / 2 - (ee.length - 1) * le / 2;
      ee.forEach((R, ke) => n.fillText(R, T, te + ke * le));
    }
    n.restore();
  }, [d, O, Ct]), Oo = v((e, o) => {
    M == null || M(e, o);
    const [n, t] = e, r = d[n], a = Q.current[t];
    if (!r || !a) return;
    const c = s(r, a, t);
    !xr(c) && !Mt(c) || requestAnimationFrame(() => {
      var h;
      return (h = K.current) == null ? void 0 : h.updateCells([{ cell: e }]);
    });
  }, [d, s, M]), Bo = v((e, o) => {
    var u, E, x, W, b;
    xe(null), J.current && H({ restoreFocus: !1 });
    const [n, t] = e, r = d[n], a = Q.current[t], c = r && a ? s(r, a, t) : null;
    if (!qt(c)) return;
    const h = c && !re.current ? Xn(c) ? c.data.buttons[0] : jn(c) ? c.data : void 0 : void 0;
    if (h) {
      Qn(e, h.label), (u = h.onActivate) == null || u.call(h), (E = K.current) == null || E.updateCells([{ cell: e }]), B == null || B(e, o);
      return;
    }
    if (c && Mt(c) && Xt(c, {
      columnEditable: w.has(r.key),
      gridReadOnly: !!re.current
    }) !== "editable" && c.data.action) {
      const I = qn(c, () => Qe(t, r.key));
      Qn(e, c.data.action.label), (W = (x = I.data.action) == null ? void 0 : x.onActivate) == null || W.call(x), (b = K.current) == null || b.updateCells([{ cell: e }]), B == null || B(e, o);
      return;
    }
    Pt.onCellActivated(), B == null || B(e, o);
  }, [d, s, B, Pt, w, Qe, H]), Oe = v((e) => {
    if (re.current) return;
    const o = [];
    for (const n of e) {
      if (!w.has(n.colKey)) continue;
      const t = Q.current[n.row];
      if (!t) continue;
      const r = d.find((c) => c.key === n.colKey);
      if (!r) continue;
      const a = xt.current(r, t, n.row);
      qt(a) && Br(a, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && o.push({ row: n.row, colKey: n.colKey, value: n.val });
    }
    o.length > 0 && f(o);
  }, [d, w, f]), Ge = v(
    () => Cr(De.current, l.length, d.length),
    [l.length, d.length]
  ), Lo = v((e) => {
    if (re.current) return !1;
    const o = (t) => {
      if (t.kind === U.Text) return t.data;
      if (t.kind === U.Boolean) return String(t.data);
      const r = Dr(t);
      return r !== void 0 ? r : null;
    }, n = e.length === 1 ? o(e[0].value) : null;
    if (n !== null) {
      const t = Ge();
      if (t && t.width * t.height > 1) {
        const r = kr(t, d, n);
        if (r.length > 1)
          return Oe(r), !0;
      }
    }
    return Oe(e.map((t) => {
      var r;
      return {
        row: t.location[1],
        colKey: ((r = d[t.location[0]]) == null ? void 0 : r.key) ?? "",
        val: o(t.value) ?? ""
      };
    })), !0;
  }, [d, Oe, Ge]), $t = v((e, o) => {
    var t, r;
    if (re.current) return !1;
    const n = Er(
      [e[0], e[1]],
      o,
      Q.current.length,
      d,
      (r = (t = De.current) == null ? void 0 : t.current) == null ? void 0 : r.range
    );
    return Oe(n), !1;
  }, [d, Oe]), Et = v((e, o) => {
    const n = d[o], t = Q.current[e];
    return !n || !t ? !0 : qt(s(n, t, e));
  }, [d, s]), wn = v(async () => {
    const e = Ge();
    if (!e) return;
    const o = Tr(l, d, e, Et);
    o.length > 0 && await Jn(o), He(null);
  }, [l, d, Et, Ge]), xn = v(async () => {
    if (re.current) {
      He(null);
      return;
    }
    const e = Ge();
    if (!e) return;
    const { text: o, committers: n } = Sr(l, d, e, Et);
    o.length > 0 && (await Jn(o), Oe(n.map((t) => ({ ...t, val: "" })))), He(null);
  }, [l, d, Oe, Et, Ge]), Go = v(() => {
    if (re.current) {
      He(null);
      return;
    }
    const e = Ge();
    e && (Oe(Mr(e, d, w)), He(null));
  }, [d, w, Oe, Ge]), Cn = v(() => {
    var n;
    const e = De.current;
    let o = (n = e.current) == null ? void 0 : n.cell;
    if (!o && e.rows.length > 0) {
      for (let t = 0; t < Q.current.length; t++)
        if (e.rows.hasIndex(t)) {
          o = [0, t];
          break;
        }
    }
    return o ?? null;
  }, []), Tt = v((e) => {
    if (re.current) return;
    const o = Cn();
    o && $t(o, Fr(e));
  }, [Cn, $t]), kn = v(async () => {
    const e = await oi();
    e && Tt(e), He(null);
  }, [Tt]);
  ri(v((e) => {
    me || Tt(e);
  }, [me, Tt]));
  const En = C({ copy: () => {
  }, cut: () => {
  }, paste: () => {
  } });
  En.current = { copy: wn, cut: xn, paste: kn }, X(() => {
    if (me) return;
    const e = Re ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const o = (t) => t instanceof HTMLElement ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable : !1, n = (t) => {
      if (!(t.metaKey || t.ctrlKey) || t.shiftKey || t.altKey) return;
      const r = t.key.toLowerCase();
      if (r !== "c" && r !== "x" && r !== "v" || o(t.target)) return;
      t.preventDefault(), t.stopPropagation();
      const a = En.current;
      r === "c" ? a.copy() : r === "x" ? a.cut() : a.paste();
    };
    return e.addEventListener("keydown", n, !0), () => e.removeEventListener("keydown", n, !0);
  }, [Re, me]);
  const Po = v((e, o) => {
    var r, a;
    o.preventDefault();
    const [n, t] = e;
    t < 0 || t >= Q.current.length || (xe(null), J.current && H({ restoreFocus: !1 }), He({
      x: (((r = o.bounds) == null ? void 0 : r.x) ?? 0) + (o.localEventX ?? 0),
      y: (((a = o.bounds) == null ? void 0 : a.y) ?? 0) + (o.localEventY ?? 0),
      row: t,
      col: n
    }));
  }, [H]), Wt = ((Dn = We.current) == null ? void 0 : Dn.range) !== void 0 || We.rows.length > 0 || We.columns.length > 0, No = v((e) => {
    bt(e), A && ut.set(A, e);
  }, [A]), _o = ce(
    () => [
      ...Vr,
      ...Ar,
      ...ne ?? []
    ],
    [ne]
  ), zt = p && be ? be(p.row, p.colKey) ?? null : null, Ko = p && je ? je(p.row, p.colKey) : null, Tn = St(Ko), $o = p ? ((Hn = d.find((e) => e.key === p.colKey)) == null ? void 0 : Hn.label) ?? p.colKey : "", Wo = p ? (Ke == null ? void 0 : Ke(p.row, p.colKey)) ?? `${$o || "Cell"} preview` : "", zo = j != null && $ && je ? je(j, $) : null, Sn = St(zo), Mn = $ ? ((In = d.find((e) => e.key === $)) == null ? void 0 : In.label) ?? $ : "", Uo = j != null && $ != null && (be == null ? void 0 : be(j, $)) != null, Yo = Kn && !p && Uo && Ce != null, jo = j != null && $ && Ke ? Ke(j, $) : "Preview selected cell", Xo = ue ? ((On = d.find((e) => e.key === ue.colKey)) == null ? void 0 : On.label) ?? ue.colKey : "", Ut = ie ? ((Bn = d[ie.col]) == null ? void 0 : Bn.key) ?? null : null, Fn = ie && Ut && (be == null ? void 0 : be(ie.row, Ut)) != null ? { row: ie.row, colKey: Ut } : null, Ve = (Re == null ? void 0 : Re.defaultView) ?? (typeof window < "u" ? window : null), qo = (Ve == null ? void 0 : Ve.innerWidth) ?? 1024, Qo = (Ve == null ? void 0 : Ve.innerHeight) ?? 768, Vo = Ce ? Math.min(Math.max(8, Ce.x + Ce.width - 78), Math.max(8, qo - 86)) : 0, An = Ce ? Ce.y + Ce.height + 4 : 0, Jo = Ce ? An + 34 <= Qo - 8 ? An : Math.max(8, Ce.y - 36) : 0;
  return /* @__PURE__ */ at(
    "div",
    {
      ref: Xe,
      className: `relative ${V}`,
      ...N ? { [N]: "" } : {},
      ...co ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": pe,
      ..._ == null && !vo ? { "data-glide-fit": "" } : {},
      style: {
        "--glide-dom-hover-bg": Ae.readonlyHoverBg,
        "--glide-dom-accent": Fe.accentColor,
        // The header face, for real DOM header controls (they cover the canvas).
        "--glide-header-bg": Fe.bgHeader,
        "--glide-header-fg": Fe.textHeader,
        "--glide-header-fg-selected": Fe.textHeaderSelected,
        "--glide-header-hover-bg": Fe.bgHeaderHovered,
        "--glide-header-focus-bg": Fe.bgHeaderHasFocus
      },
      onBlur: (e) => {
        var t, r, a;
        const o = e.relatedTarget, n = !!o && (((t = Xe.current) == null ? void 0 : t.contains(o)) || ((r = nt.current) == null ? void 0 : r.contains(o)) || ((a = pt.current) == null ? void 0 : a.contains(o)));
        J.current && !n && H({ restoreFocus: !1 }), n || xe((c) => c && null), io && (n || Kt());
      },
      onKeyDownCapture: (e) => {
        var t, r, a, c, h, u, E, x, W;
        if (Ne) {
          const b = e.target, T = (t = b == null ? void 0 : b.closest) == null ? void 0 : t.call(b, 'input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="listbox"]'), I = (a = (r = De.current) == null ? void 0 : r.current) == null ? void 0 : a.cell;
          if (!T && I && Ne(I, e.key, e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        if (e.key === " " && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const b = e.target;
          if (!(b != null && b.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"], [data-glide-dom-cell]'))) {
            if (!J.current) {
              const T = (h = (c = De.current) == null ? void 0 : c.current) == null ? void 0 : h.cell;
              if (T && Eo(T)) {
                const I = Le.current[T[0]];
                if (I) {
                  e.preventDefault(), e.stopPropagation(), it(T[1], I.key, "hold");
                  return;
                }
              }
            }
          }
        }
        if (e.key !== "Enter" || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const o = (E = (u = De.current) == null ? void 0 : u.current) == null ? void 0 : E.cell;
        if (!o) return;
        const n = vn(o);
        !Mt(n) || !n.data.action || (e.preventDefault(), e.stopPropagation(), (W = (x = n.data.action).onActivate) == null || W.call(x), requestAnimationFrame(() => {
          var b;
          return (b = K.current) == null ? void 0 : b.updateCells([{ cell: o }]);
        }));
      },
      onKeyUpCapture: (e) => {
        var o;
        e.key === " " && ((o = J.current) == null ? void 0 : o.mode) === "hold" && (e.preventDefault(), e.stopPropagation(), H({ restoreFocus: !1 }));
      },
      onPointerLeave: () => {
        var n;
        const e = qe.current;
        if (qe.current = null, xe((t) => t && null), e == null || ye === "none") return;
        const o = [];
        if (ye === "cell") o.push({ cell: [e.col, e.row] });
        else for (let t = 0; t < d.length; t++) o.push({ cell: [t, e.row] });
        (n = K.current) == null || n.updateCells(o);
      },
      children: [
        /* @__PURE__ */ k("div", { ref: so, style: { touchAction: "none" }, children: l.length === 0 && m && !tt ? /* @__PURE__ */ k("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: m }) : Y > 0 ? /* @__PURE__ */ k(
          or,
          {
            ref: K,
            getDomCell: Ee && Ee.length > 0 ? So : void 0,
            getDomHeaderCell: oe && Object.keys(oe).length > 0 ? Mo : void 0,
            domCellBottomInset: tt && Vt ? ft : 0,
            width: Math.max(120, Math.floor(Y) - 1),
            height: yo,
            columns: uo,
            rows: l.length,
            getCellContent: vn,
            onCellsEdited: Lo,
            onPaste: $t,
            provideEditor: xo,
            ...Pt,
            onCellActivated: Bo,
            getCellsForSelection: !0,
            getStickyRowAncestors: Ze,
            getStickyRowPush: dt,
            gridSelection: We,
            onGridSelectionChange: No,
            theme: ao,
            tableOutline: q,
            onVisibleRegionChanged: (e, o, n, t) => {
              dn.current = {
                x: e.x,
                y: e.y,
                width: e.width,
                height: e.height,
                freezeRegions: t == null ? void 0 : t.freezeRegions
              };
              const r = J.current;
              if (r) {
                const a = Ie(r.row, r.colKey);
                a ? (a.x !== r.bounds.x || a.y !== r.bounds.y || a.width !== r.bounds.width || a.height !== r.bounds.height) && ot({ ...r, bounds: a }) : H({ restoreFocus: !1 });
              }
              _t(), xe((a) => a && null);
            },
            rowHeight: ft,
            ...ve ? {
              getRowDetailHeight: Lt,
              getRowDetailKey: we,
              renderRowDetail: ho,
              onRowDetailHeights: go,
              detailLayoutRevision: bo
            } : {},
            headerHeight: ht,
            drawHeader: Io,
            drawCell: Ho,
            ...Te ? { onColumnMoved: Ao } : {},
            ...Se ? { onColumnProposeMove: Ro } : {},
            ...Be ? { onColumnResize: Fo } : {},
            onCellClicked: Oo,
            onItemHovered: Do,
            onCellContextMenu: Po,
            customRenderers: _o,
            editOnType: !0,
            rangeSelect: "rect",
            cellActivationBehavior: "double-click",
            fillHandle: ge && !g,
            portalElementRef: nt,
            minColumnWidth: 1,
            maxColumnWidth: 1e4,
            overscrollY: Rt,
            freezeColumns: ze,
            smoothScrollX: Jt,
            smoothScrollY: Jt,
            ...Ue ? { rowMarkers: Ue } : {},
            ...tt ? {
              trailingRowOptions: { hint: ro ?? "Add row", sticky: Vt },
              onRowAppended: () => {
                tt();
              }
            } : {}
          }
        ) : /* @__PURE__ */ k("div", { style: { height: ln } }) }),
        /* @__PURE__ */ k("div", { "aria-live": "polite", "data-glide-annotation-live": "", style: ti, children: Sn.items.length > 0 ? `${Mn ? `${Mn}: ` : ""}${Sn.text}` : "" }),
        Yo && Ce && /* @__PURE__ */ at(
          "button",
          {
            type: "button",
            "data-glide-peek-trigger": "",
            "aria-label": jo,
            style: {
              position: "fixed",
              left: Vo,
              top: Jo,
              zIndex: 9998
            },
            className: "inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-[11px] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
            onPointerDown: (e) => e.stopPropagation(),
            onClick: (e) => {
              e.stopPropagation(), j != null && $ && it(j, $, "pinned");
            },
            children: [
              /* @__PURE__ */ k(_n, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              "Preview"
            ]
          }
        ),
        /* @__PURE__ */ at(
          Wn,
          {
            open: !!p && !!zt,
            anchorRect: p ? { left: p.bounds.x, top: p.bounds.y, width: p.bounds.width, height: p.bounds.height } : null,
            anchorRef: Xe,
            label: Wo,
            interactive: (p == null ? void 0 : p.mode) === "pinned",
            onClose: () => H({ restoreFocus: !0 }),
            dataAttr: "data-glide-peek",
            testId: "glide-peek-overlay",
            panelRef: pt,
            mode: pe,
            children: [
              Tn.items.length > 0 && /* @__PURE__ */ k("div", { className: zt ? "mb-2 border-b border-[color:var(--ui-border)] pb-2" : "", children: /* @__PURE__ */ k(zn, { summary: Tn, compact: !0 }) }),
              zt
            ]
          }
        ),
        /* @__PURE__ */ k(
          Wn,
          {
            open: !!ue && !p,
            anchorRect: ue ? {
              left: ue.bounds.x,
              top: ue.bounds.y,
              width: ue.bounds.width,
              height: ue.bounds.height
            } : null,
            anchorRef: Xe,
            label: `Annotations for ${Xo}`,
            interactive: !1,
            dataAttr: "data-glide-annotation-hover",
            role: "tooltip",
            mode: pe,
            children: ue && /* @__PURE__ */ k(zn, { summary: ue.summary, compact: !0 })
          }
        ),
        /* @__PURE__ */ at(
          mr,
          {
            open: !!ie,
            x: (ie == null ? void 0 : ie.x) ?? 0,
            y: (ie == null ? void 0 : ie.y) ?? 0,
            onClose: () => He(null),
            theme: pe,
            children: [
              Fn && /* @__PURE__ */ at(er, { children: [
                /* @__PURE__ */ k(
                  ct,
                  {
                    onClick: () => {
                      const e = Fn;
                      He(null), it(e.row, e.colKey, "pinned");
                    },
                    icon: /* @__PURE__ */ k(_n, { className: "w-3.5 h-3.5" }),
                    children: "Preview"
                  }
                ),
                /* @__PURE__ */ k(Un, {})
              ] }),
              /* @__PURE__ */ k(ct, { onClick: () => void wn(), icon: /* @__PURE__ */ k(rr, { className: "w-3.5 h-3.5" }), disabled: !Wt, children: "Copy" }),
              /* @__PURE__ */ k(ct, { onClick: () => void kn(), icon: /* @__PURE__ */ k(ir, { className: "w-3.5 h-3.5" }), disabled: g || me, children: "Paste" }),
              /* @__PURE__ */ k(ct, { onClick: Go, icon: /* @__PURE__ */ k(lr, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !Wt || g, children: "Clear" }),
              /* @__PURE__ */ k(Un, {}),
              /* @__PURE__ */ k(ct, { onClick: () => void xn(), icon: /* @__PURE__ */ k(ar, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !Wt || g, children: "Cut" })
            ]
          }
        )
      ]
    }
  );
};
export {
  vi as GLIDE_ANNOTATION_FILL_GUARD,
  wi as GLIDE_ANNOTATION_KINDS,
  $n as GLIDE_ANNOTATION_LANE,
  xi as GLIDE_ANNOTATION_SEVERITIES,
  Ci as GLIDE_FOCUS_QUIET_FILL,
  ki as GlideAnnotationIcon,
  zn as GlideAnnotationSummaryView,
  Wn as GlidePeekOverlay,
  gi as GlideSheet,
  pi as GridCellKind,
  _i as PENDING_DRAFT_ROW_FLAG,
  Ki as PENDING_DRAFT_ROW_KEY,
  Ei as RowDisclosureButton,
  $i as composePendingDraftRows,
  Ti as createPendingDraftRows,
  gr as drawGlideAnnotationLane,
  Si as formatGlideAnnotationCount,
  Mi as glideAnnotationColor,
  Fi as glideAnnotationLaneGeometry,
  Ai as glideAnnotationSeverity,
  hr as glideFocusQuietFill,
  fr as isGlideFocusQuietRow,
  Wi as isPendingDraftRow,
  Ri as normalizeGlideAnnotationCount,
  zi as normalizePendingDraftValidation,
  Hi as pendingDraftActionCell,
  Ui as pendingDraftKeyOf,
  Vn as pendingDraftRowPalette,
  Ii as pendingDraftRowTheme,
  Oi as pendingDraftTextCell,
  br as resolveGlideFocusRow,
  Bi as seededTextCell,
  Li as staticCell,
  St as summarizeGlideAnnotations,
  Yi as summarizePendingDraftIssues,
  Gi as textCell,
  ji as withGlideCellSelectable,
  Pi as withGlideCellTint
};
