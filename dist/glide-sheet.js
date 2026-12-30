"use client";
import { jsx as k, jsxs as it, Fragment as jo } from "react/jsx-runtime";
import { useMemo as ce, useRef as C, useEffect as q, useState as Pe, useCallback as v } from "react";
import { getDefaultTheme as Xo, GridCellKind as U, TextCellEntry as qo, CompactSelection as Et, DataEditorWithDomCells as Qo } from "@glideapps/glide-data-grid";
import { GridCellKind as ui } from "@glideapps/glide-data-grid";
import { Eye as Ln, Copy as Vo, ClipboardPaste as Jo, Trash2 as Zo, Scissors as er } from "lucide-react";
import { u as Yt, a as Xn, P as tr, M as nr, b as or, c as rr, I as Bn, s as Ct, i as ir, g as lr, G as Gn, d as ar, e as Pn, f as Nn, C as sr, h as lt, j as _n, r as cr, k as ur } from "./chunks/RowDisclosure-BDM0-f5H.js";
import { l as fi, m as hi, n as gi, o as mi, p as bi, R as pi, q as yi, t as vi, v as wi, w as xi, x as Ci, y as ki } from "./chunks/RowDisclosure-BDM0-f5H.js";
import { B as qn, D as Qn, E as dr, F as Kn, H as fr, n as hr, l as $n, m as Wn, k as kt, z as zn, h as gr, v as Un, I as mr, J as br, L as pr, M as yr, N as vr, O as wr, Q as xr, f as Cr, y as kr, c as Er } from "./chunks/pendingDraftCells-CAaR_Fts.js";
import { s as Ti, t as Si, u as Mi, R as Fi, S as Ai, T as Ri, x as Di } from "./chunks/pendingDraftCells-CAaR_Fts.js";
import { l as Tr, r as zt, w as Sr, h as Mr, p as Yn, j as Ut, i as Fr, D as Ar, n as Rr } from "./chunks/roles-D7gkMzdR.js";
import { P as Ii, m as Oi, o as Li, q as Bi, s as Gi, t as Pi, u as Ni, k as _i } from "./chunks/roles-D7gkMzdR.js";
function Vn(i = "light") {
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
function Dr(i = "zinc") {
  switch (i) {
    case "blue":
      return "#2563eb";
    case "emerald":
      return "#059669";
    default:
      return "#52525b";
  }
}
function Hr(i = {}) {
  const { fontSize: l = 12, mode: c = "light", accent: f = "#2563eb", overrides: w } = i, g = Xo(), m = c === "light";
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
function Ir(i = 12, l) {
  const c = Yt(), f = (c == null ? void 0 : c.mode) ?? "light";
  return ce(() => {
    const w = Dr((c == null ? void 0 : c.accent) ?? "zinc");
    return {
      theme: Hr({ fontSize: i, mode: f, accent: w, overrides: l }),
      cellColors: Vn(f),
      mode: f
    };
  }, [f, c == null ? void 0 : c.accent, i]);
}
function Or(i) {
  const l = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  let f = 0;
  const w = (g) => {
    let m = l.get(g);
    m || (m = { current: null }, l.set(g, m));
    let D = c.get(g);
    return D || (D = (P) => {
      const { value: y, onChange: O, onFinishedEditing: N, isHighlighted: J, validatedSelection: he, initialValue: ge } = P, re = m.current, { cfg: M, align: L, activation: A, selectAllOnOpen: ue, portal: B } = re, Y = C(y), G = C(!1), We = C(null), Q = (y == null ? void 0 : y.kind) === U.Custom ? y.data : void 0, Ee = (Q == null ? void 0 : Q.kind) === "kit-action-field", Te = String(Ee ? (Q == null ? void 0 : Q.value) ?? "" : (y == null ? void 0 : y.data) ?? ""), Z = (F) => {
        var Ue, Le, dt;
        const W = ((Ue = Y.current) == null ? void 0 : Ue.kind) === U.Custom && ((Le = Y.current.data) == null ? void 0 : Le.kind) === "kit-action-field" ? Y.current : (y == null ? void 0 : y.kind) === U.Custom && ((dt = y.data) == null ? void 0 : dt.kind) === "kit-action-field" ? y : null, Oe = W ? { ...W, copyData: F, data: { ...W.data, value: F, displayValue: F } } : { kind: U.Text, data: F, displayData: F, allowOverlay: !0 };
        Y.current = Oe, O(Oe);
      }, Ie = () => N(Y.current), me = () => N(Y.current, [1, 0]), ct = () => N(void 0, [0, 0]);
      if (q(() => {
        if (A < 0) return;
        Ee && ge !== void 0 && Z(ge);
        const F = We.current;
        F && (F.focus(), ue ? F.select() : F.setSelectionRange(F.value.length, F.value.length));
      }, [A]), M === null)
        return /* @__PURE__ */ k(
          qo,
          {
            style: L ? { textAlign: L } : void 0,
            highlight: J,
            autoFocus: (y == null ? void 0 : y.readonly) !== !0,
            disabled: (y == null ? void 0 : y.readonly) === !0,
            altNewline: !0,
            value: Te,
            validatedSelection: he,
            onChange: (F) => Z(F.target.value)
          }
        );
      if (M.kind === "text") {
        const F = (W) => Z(M.uppercase ? W.toUpperCase() : W);
        return /* @__PURE__ */ k(
          "input",
          {
            ref: We,
            className: "ui-input",
            value: Te,
            style: {
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 0,
              background: "transparent",
              textAlign: M.align ?? L,
              outline: "none"
            },
            placeholder: M.placeholder,
            onChange: (W) => F(W.target.value),
            onKeyDown: (W) => {
              if (W.key === "Enter" && !W.shiftKey) {
                W.preventDefault(), W.stopPropagation();
                const Oe = Y.current;
                window.setTimeout(() => N(Oe), 0);
              }
            }
          }
        );
      }
      const Ze = (y == null ? void 0 : y.kind) === U.Custom ? y.data : void 0, ut = M.seedValue ?? (Ze ? Ze.seedValue ?? Ze.value ?? "" : (y == null ? void 0 : y.data) ?? ""), ze = (F) => {
        G.current = !0, Z(F[0] ?? "");
      };
      return /* @__PURE__ */ k("div", { style: { width: "100%", height: "100%" }, onKeyDown: (F) => F.stopPropagation(), children: /* @__PURE__ */ k(
        tr,
        {
          appearance: "inline",
          mode: "single",
          values: ut ? [ut] : [],
          items: M.items,
          groups: M.groups,
          resolveBy: M.resolveBy ?? "id",
          onChange: ze,
          onExit: () => {
            G.current ? Ie() : ct();
          },
          onTabExit: () => me(),
          onEscape: () => {
            G.current = !1, ct();
          },
          placeholder: M.placeholder,
          style: { height: "100%" },
          defaultOpen: !0,
          autoFocus: !0,
          initialQuery: ge,
          selectAllOnOpen: ue,
          browse: M.browse,
          panelMinWidth: M.panelMinWidth,
          createLabel: M.createLabel,
          onCreateItem: M.onCreateItem,
          portalTarget: B,
          allowFreeText: !1
        }
      ) });
    }, c.set(g, D)), { Editor: D, box: m };
  };
  return (g) => {
    var me;
    const m = i();
    if (!m) return;
    const { readOnlyRef: D, columns: P, getValue: y, editors: O, getEditor: N, portalRef: J } = m, he = m.columnOffset ?? 0;
    if (D.current) return;
    const ge = g == null ? void 0 : g.location, re = (g == null ? void 0 : g.kind) === U.Custom ? (me = g.data) == null ? void 0 : me.kind : void 0, M = re === "kit-picker", L = re === "kit-action-field";
    if (!ge || g.kind !== U.Text && !M && !L || g.readonly === !0) return;
    const [A, ue] = ge, B = P[A - he];
    if (!B) return;
    const Y = B.key;
    let G = N ? N(ue, Y) : O == null ? void 0 : O[Y];
    (G == null ? void 0 : G.kind) === "text" && G.align === void 0 && B.align && (G = { ...G, align: B.align });
    const We = !G && (B.align === "center" || B.align === "right");
    if (!G && !We && !L) return;
    const Q = String(y(ue, Y) ?? ""), Ee = String(M ? g.data.seedValue ?? g.data.value ?? "" : g.data ?? ""), Te = Q === Ee, { Editor: Z, box: Ie } = w(Y);
    return Ie.current = {
      cfg: G ?? null,
      align: B.align,
      activation: ++f,
      selectAllOnOpen: Te,
      portal: J.current
    }, !G || G.kind === "text" ? { editor: Z } : { editor: Z, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function Lr() {
  const i = Xn(), l = C(!1);
  return q(() => {
    const c = i ?? (typeof document < "u" ? document : null), f = c == null ? void 0 : c.defaultView;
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
const Br = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, Gr = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function Pr(i, l, c, f) {
  const w = qn(c), g = f.variant ?? "subtle", D = Math.max(14, l.height - 4 * 2), P = l.y + (l.height - D) / 2, y = l.x + 4, O = l.width - 8;
  if (O <= 0) return;
  let N = null, J = null, he = c.textDark;
  g === "primary" ? (N = c.accentColor, he = c.accentFg) : g === "outline" ? J = c.borderColor : g === "danger" ? (he = w ? "#fca5a5" : "#b91c1c", J = w ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : N = c.bgBubble, i.save(), i.globalAlpha = f.disabled ? 0.45 : 1, Qn(i, y, P, O, D, 6), N && (i.fillStyle = N, i.fill()), f.hoverAmount > 0 && !f.disabled && (i.fillStyle = g === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", i.globalAlpha *= Math.min(1, f.hoverAmount), i.fill()), f.highlighted && !f.disabled && (i.strokeStyle = c.accentColor, i.globalAlpha = 0.55, i.lineWidth = 1.5, i.stroke(), i.globalAlpha = 1), J && (i.strokeStyle = J, i.lineWidth = 1, i.stroke());
  const ge = Math.max(10, Math.min(12, D - 8));
  i.font = `600 ${ge}px ${c.fontFamily}`, i.textBaseline = "middle";
  const re = Math.min(14, D - 6), M = 5, A = i.measureText(f.label).width + (f.icon ? re + M : 0);
  let ue = y + Math.max(6, (O - A) / 2);
  const B = P + D / 2;
  f.icon && (dr(i, f.icon, ue, B - re / 2, re, he), ue += re + M), i.fillStyle = he, i.textAlign = "left", i.fillText(f.label, ue, B), i.restore();
}
const Nr = ({ value: i, onFinishedEditing: l }) => {
  const c = i == null ? void 0 : i.data, f = Yt(), [w, g] = Pe((c == null ? void 0 : c.value) ?? "");
  if (!c) return null;
  const m = (P) => {
    var y;
    P !== void 0 && ((y = c.onSubmit) == null || y.call(c, P)), l(P === void 0 ? void 0 : i);
  }, D = {
    value: w,
    onChange: g,
    triggerLabel: c.label,
    placeholder: c.placeholder ?? (c.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (f == null ? void 0 : f.mode) ?? "light",
    onCancel: () => m(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ k("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: c.mode === "search" ? /* @__PURE__ */ k(nr, { ...D, onSubmit: (P) => m(P), expandedWidth: 260 }) : /* @__PURE__ */ k(or, { ...D, variant: c.variant === "danger" ? "outline" : c.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (P) => m(P) }) });
};
function _r(i, l) {
  return {
    kind: U.Custom,
    isMatch: (c) => {
      var f;
      return ((f = c.data) == null ? void 0 : f.kind) === i;
    },
    draw: l,
    needsHover: !0
  };
}
const Kr = {
  kind: U.Custom,
  isMatch: (i) => {
    var l;
    return ((l = i.data) == null ? void 0 : l.kind) === "kit-badge";
  },
  draw: ({ ctx: i, rect: l, theme: c }, f) => {
    const w = f.data.tone ?? "neutral", g = qn(c) ? Gr[w] : Br[w], m = Math.max(10, Math.min(11, l.height - 10));
    i.save(), i.font = `600 ${m}px ${c.fontFamily}`;
    const D = i.measureText(f.data.label).width, y = Math.min(l.width - 8, D + 7 * 2), O = Math.min(l.height - 8, m + 8), N = l.x + (l.width - y) / 2, J = l.y + (l.height - O) / 2;
    Qn(i, N, J, y, O, O / 2), i.fillStyle = g.bg, i.fill(), i.fillStyle = g.fg, i.textAlign = "center", i.textBaseline = "middle", i.fillText(f.data.label, l.x + l.width / 2, J + O / 2), i.restore();
  }
}, $r = {
  ..._r("kit-field", (i, l) => {
    Pr(i.ctx, i.rect, i.theme, {
      label: l.data.value ? `${l.data.label}: ${l.data.value}` : l.data.label,
      icon: l.data.icon ?? (l.data.mode === "search" ? "search" : "plus"),
      variant: l.data.variant ?? (l.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: i.hoverAmount,
      highlighted: i.highlighted
    });
  }),
  provideEditor: () => ({ editor: Nr, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, Wr = [
  Kr,
  $r
], zr = Wr, Ur = 28, Yr = 30, jr = /* @__PURE__ */ new Map(), Xr = {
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
function qr(i) {
  const l = String(i.bgCell ?? "").trim(), c = /^#([0-9a-f]{6})$/i.exec(l);
  if (c) {
    const f = Number.parseInt(c[1], 16);
    return (0.2126 * (f >> 16 & 255) + 0.7152 * (f >> 8 & 255) + 0.0722 * (f & 255)) / 255 < 0.45;
  }
  return i.textDark === "#ffffff";
}
const at = {
  columns: Et.empty(),
  rows: Et.empty()
}, st = /* @__PURE__ */ new Map();
let Jn = "";
async function jn(i) {
  Jn = i;
  try {
    await navigator.clipboard.writeText(i);
  } catch {
    const l = document.createElement("textarea");
    l.value = i, l.style.position = "fixed", l.style.left = "-9999px", document.body.appendChild(l), l.select(), document.execCommand("copy"), document.body.removeChild(l);
  }
}
async function Qr() {
  try {
    const i = await navigator.clipboard.readText();
    if (i) return i;
  } catch {
  }
  return Jn;
}
const Tt = /* @__PURE__ */ new Set();
typeof window < "u" && window.addEventListener("paste", (i) => {
  var f, w;
  if (Tt.size === 0) return;
  const l = i.target;
  if (l && (l.tagName === "INPUT" || l.tagName === "TEXTAREA" || l.isContentEditable) || l && ((f = l.closest) != null && f.call(l, "[data-paste-owner]"))) return;
  const c = (w = i.clipboardData) == null ? void 0 : w.getData("text/plain");
  if (c) {
    i.preventDefault(), i.stopImmediatePropagation();
    for (const g of Tt) g(c);
  }
}, !0);
function Vr(i) {
  q(() => (Tt.add(i), () => {
    Tt.delete(i);
  }), [i]);
}
function Jr() {
  const i = C(null), [l, c] = Pe(0);
  return q(() => {
    const f = i.current;
    if (!f) return;
    const w = () => c((m) => m === f.offsetWidth ? m : f.offsetWidth);
    w();
    const g = new ResizeObserver(w);
    return g.observe(f), () => g.disconnect();
  }, []), { ref: i, width: l };
}
const ai = ({
  columns: i,
  rows: l,
  getCellContent: c,
  onCommit: f,
  editableKeys: w,
  readOnly: g,
  emptyLabel: m,
  baseRowHeight: D = Ur,
  baseHeaderHeight: P = Yr,
  fontSize: y = 12,
  wrapHeaders: O,
  dataAttr: N,
  className: J = "",
  editors: he,
  getEditor: ge,
  customRenderers: re,
  onCellClick: M,
  onCellActivated: L,
  selectionKey: A,
  themeOverrides: ue,
  getRowThemeOverride: B,
  pendingDraftRow: Y,
  onCellKeyDown: G,
  fillHandle: We = !0,
  disableClipboard: Q,
  domCells: Ee,
  headerCells: Te,
  onColumnMoved: Z,
  onColumnProposeMove: Ie,
  onColumnResize: me,
  stickyRowAncestors: ct,
  stickyRowPush: Ze,
  overscrollY: ut,
  apiRef: ze,
  height: F,
  scrollable: W,
  freezeColumns: Oe = 0,
  rowMarkers: Ue,
  onAddRow: Le,
  addRowHint: dt,
  addRowSticky: jt = !1,
  smoothScroll: Xt,
  deselectOnBlur: Zn = !1,
  hoverMode: eo = Ar,
  getRowKey: St,
  expandedRowKeys: Ye,
  renderRowDetail: Mt,
  rowDetailEstimate: qt = 56,
  rowDetailRevision: Ne,
  getCellAnnotations: je,
  isRowPriority: Qt,
  renderPeek: be,
  peekLabel: _e,
  focusMode: Vt = !1,
  focusRow: Ft,
  onCurrentCellChange: Jt
}) => {
  var Tn, Sn, Mn, Fn, An, Rn;
  const V = C(l);
  V.current = l;
  const ie = C(!!g);
  ie.current = !!g;
  const At = Yt(), { theme: Se } = Ir(y, ue), pe = qr(Se) ? "dark" : (At == null ? void 0 : At.mode) ?? "light", Me = ce(() => Vn(pe), [pe]), Ke = C(Y);
  Ke.current = Y;
  const ye = Rr(eo), to = ce(() => Tr(Se, ye), [Se, ye]), Rt = D, Dt = P, no = Dt <= 0, { ref: oo, width: j } = Jr(), d = ce(() => {
    if (W) return i.map((r) => ({ ...r, width: Math.max(40, Math.round(r.width)) }));
    const e = i.reduce((r, a) => r + a.width, 0);
    if (!j || j <= 0 || e <= 0) return i;
    const o = Math.max(120, Math.floor(j) - 1), n = Math.min(1, i.length - 1), t = i.map((r) => Math.max(40, Math.floor(r.width / e * o)));
    if (n >= 0) {
      const r = t.reduce((a, s) => a + s, 0);
      t[n] = Math.max(40, t[n] + (o - r));
    }
    return i.map((r, a) => ({ ...r, width: t[a] }));
  }, [i, j, W]), ro = ce(
    () => d.map((e) => ({
      title: e.label.toUpperCase(),
      width: e.width,
      ...e.role ? { glideRole: e.role } : {},
      ...e.trailingRowOptions ? { trailingRowOptions: e.trailingRowOptions } : {}
    })),
    [d]
  ), ve = Ye != null && Mt != null && Ye.size > 0, [Ht, io] = Pe(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), Zt = Ht.width === j && Ht.revision === Ne ? Ht.heights : jr, we = v((e) => St ? St(e) : String(e), [St]), It = v((e) => !ve || !Ye.has(we(e)) ? 0 : Zt.get(we(e)) ?? qt, [ve, Ye, Zt, we, qt]), lo = v((e) => {
    if (!ve) return null;
    const o = we(e);
    return Ye.has(o) ? Mt(e, o) ?? null : null;
  }, [ve, Ye, Mt, we]), ao = v((e) => {
    !e || e.length === 0 || io((o) => {
      const n = o.width === j && o.revision === Ne ? o.heights : null;
      let t = n != null ? null : /* @__PURE__ */ new Map();
      for (const r of e) {
        const a = we(r.row), s = n == null ? void 0 : n.get(a);
        s != null && Math.abs(s - r.height) < 0.5 || s !== r.height && (t == null && (t = new Map(n ?? void 0)), t.set(a, r.height));
      }
      return t == null ? o.width === j && o.revision === Ne ? o : { width: j, revision: Ne, heights: n ?? /* @__PURE__ */ new Map() } : { width: j, revision: Ne, heights: t };
    });
  }, [j, Ne, we]), so = ce(() => {
    if (!ve) return "";
    const e = [];
    for (let o = 0; o < l.length; o++) e.push(we(o));
    return e.join("");
  }, [ve, l, we]), co = ve ? `${Math.round(j)}:${String(Ne ?? "")}:${so}` : void 0, uo = ce(() => {
    if (!ve) return 0;
    let e = 0;
    for (let o = 0; o < l.length; o++) e += It(o);
    return e;
  }, [ve, l, It]), en = Dt + Math.max(l.length + (Le ? 1 : 0), 1) * Rt + uo, fo = F ?? en;
  q(() => {
    if (!_.current) return;
    const e = [];
    for (let n = 0; n < l.length; n++)
      for (let t = 0; t < d.length; t++) e.push({ cell: [t, n] });
    const o = setTimeout(() => {
      var n;
      return (n = _.current) == null ? void 0 : n.updateCells(e);
    }, 0);
    return () => clearTimeout(o);
  }, [l, d, B]);
  const ho = rr(), Fe = Xn(), Xe = C(null), et = C(null);
  q(() => {
    var a;
    const e = Fe ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const o = !!((a = Xe.current) != null && a.closest('[role="dialog"]')), n = e.createElement("div");
    n.setAttribute("data-glide-overlay-layer", ""), n.style.cssText = o ? "position:fixed;left:0;top:0;z-index:10001;pointer-events:auto;width:0;height:0" : "position:fixed;left:0;top:0;z-index:9999;width:0;height:0";
    const t = (s) => s.stopPropagation();
    let r = null;
    return o && (n.addEventListener("focusin", t), n.addEventListener("focusout", t), r = (s) => {
      const h = s.relatedTarget;
      h && n.contains(h) && s.stopPropagation();
    }, e.addEventListener("focusout", r, !0)), e.body.appendChild(n), et.current = n, () => {
      r && e.removeEventListener("focusout", r, !0), n.remove(), et.current = null;
    };
  }, [ho, Fe]);
  const tn = C(null);
  tn.current = {
    readOnlyRef: ie,
    columns: d,
    getValue: (e, o) => {
      var n;
      return String(((n = V.current[e]) == null ? void 0 : n[o]) ?? "");
    },
    editors: he,
    getEditor: ge,
    portalRef: et,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: Ue ? 1 : 0
  };
  const go = ce(() => Or(() => tn.current), []), Ot = Lr(), _ = C(null), [$e, ft] = Pe(() => (A ? st.get(A) : void 0) ?? at);
  q(() => {
    ft(A ? st.get(A) ?? at : at);
  }, [A]);
  const Ae = C($e);
  Ae.current = $e;
  const [le, Re] = Pe(null), qe = C(null), [p, tt] = Pe(null), ee = C(p);
  ee.current = p;
  const ht = C(null), [de, xe] = Pe(null), [Ce, nn] = Pe(null), on = C(w);
  on.current = w;
  const Be = C(d);
  Be.current = d;
  const nt = C(je);
  nt.current = je;
  const gt = C(Qt);
  gt.current = Qt;
  const te = C(be);
  te.current = be;
  const mo = C(_e);
  mo.current = _e;
  const Lt = C(Vt);
  Lt.current = Vt;
  const bo = C(Ft);
  bo.current = Ft;
  const mt = C(Jt);
  mt.current = Jt;
  const bt = C(pe);
  bt.current = pe;
  const rn = C(Oe);
  rn.current = Oe;
  const pt = C(c);
  pt.current = c;
  const ln = C(null), an = v((e, o) => {
    var a;
    const n = ln.current;
    if (!n) return !0;
    const t = e >= n.x && e < n.x + n.width && o >= n.y && o < n.y + n.height, r = e < rn.current || (((a = n.freezeRegions) == null ? void 0 : a.some((s) => e >= s.x && e < s.x + s.width && o >= s.y && o < s.y + s.height)) ?? !1);
    return t || r;
  }, []), De = v((e, o) => {
    var r;
    const n = Be.current.findIndex((a) => a.key === o);
    if (n < 0 || e < 0 || !an(n, e)) return null;
    const t = (r = _.current) == null ? void 0 : r.getBounds(n, e);
    return !t || t.width <= 0 || t.height <= 0 ? null : { x: t.x, y: t.y, width: t.width, height: t.height };
  }, [an]), H = v((e) => {
    var n;
    const o = ee.current;
    tt(null), (o == null ? void 0 : o.mode) === "pinned" && (e == null ? void 0 : e.restoreFocus) !== !1 && ((n = _.current) == null || n.focus());
  }, []), ot = v((e, o, n) => {
    var r;
    if (e < 0 || e >= V.current.length || !Be.current.some((a) => a.key === o) || ((r = te.current) == null ? void 0 : r.call(te, e, o)) == null) return !1;
    const t = De(e, o);
    return t ? (xe(null), tt({ row: e, colKey: o, mode: n, bounds: t }), !0) : !1;
  }, [De]), po = v((e) => {
    var h;
    const [o, n] = e, t = Be.current[o], r = V.current[n];
    if (!t || !r) return !1;
    const a = pt.current(t, r, n);
    if (!a || a.selectable === !1 || a.kind === U.Boolean || a.kind === U.Custom) return !1;
    const s = zt(a, {
      columnEditable: on.current.has(t.key),
      gridReadOnly: !!ie.current
    });
    return s === "editable" || s === "action" ? !1 : ((h = te.current) == null ? void 0 : h.call(te, n, t.key)) != null;
  }, []), rt = (Tn = $e.current) == null ? void 0 : Tn.cell, X = rt ? rt[1] : null, K = rt && d[rt[0]] ? d[rt[0]].key : null, sn = C(K);
  sn.current = K;
  const cn = C(X);
  cn.current = X;
  const un = cr(Ft, X), dn = C(un);
  dn.current = un, q(() => {
    var e;
    (e = mt.current) == null || e.call(
      mt,
      X != null && K ? { row: X, colKey: K } : null
    );
  }, [X, K]);
  const Bt = v(() => {
    var t;
    if (!Bn) return;
    const e = cn.current, o = sn.current;
    if (e == null || !o || ee.current) {
      nn((r) => r && null);
      return;
    }
    const n = ((t = te.current) == null ? void 0 : t.call(te, e, o)) != null ? De(e, o) : null;
    nn((r) => n ? r && r.x === n.x && r.y === n.y && r.width === n.width && r.height === n.height ? r : n : r && null);
  }, [De]);
  q(() => {
    Bt();
  }, [Bt, X, K, j, l, d]), q(() => {
    tt((e) => e && null), xe((e) => e && null);
  }, [l, i, j]);
  const fn = p != null, yo = p == null ? void 0 : p.mode;
  q(() => {
    if (!fn) return;
    const e = Fe ?? (typeof document < "u" ? document : null), o = (e == null ? void 0 : e.defaultView) ?? null;
    if (!e) return;
    const n = (h) => {
      const u = ee.current;
      if (u) {
        if (h.key === "Escape") {
          h.preventDefault(), h.stopPropagation(), H({ restoreFocus: !0 });
          return;
        }
        h.key === " " && u.mode === "hold" && (h.preventDefault(), h.stopPropagation());
      }
    }, t = (h) => {
      const u = ee.current;
      h.key === " " && (u == null ? void 0 : u.mode) === "hold" && (h.preventDefault(), h.stopPropagation(), H({ restoreFocus: !1 }));
    }, r = (h) => {
      var E, x;
      const u = h.target;
      u && ((E = Xe.current) != null && E.contains(u) || (x = ht.current) != null && x.contains(u) || H({ restoreFocus: !1 }));
    }, a = () => H({ restoreFocus: !1 }), s = (h) => {
      var x;
      const u = ee.current;
      if (!u || u.mode !== "pinned") return;
      const E = h.target;
      E && ((x = ht.current) != null && x.contains(E)) || H({ restoreFocus: !1 });
    };
    return e.addEventListener("keydown", n, !0), e.addEventListener("keyup", t, !0), e.addEventListener("focusin", r, !0), e.addEventListener("pointerdown", s, !0), o == null || o.addEventListener("blur", a), () => {
      e.removeEventListener("keydown", n, !0), e.removeEventListener("keyup", t, !0), e.removeEventListener("focusin", r, !0), e.removeEventListener("pointerdown", s, !0), o == null || o.removeEventListener("blur", a);
    };
  }, [fn, yo, Fe, H]), q(() => {
    var o;
    if (!p) return;
    if (((o = te.current) == null ? void 0 : o.call(te, p.row, p.colKey)) == null) {
      H({ restoreFocus: !1 });
      return;
    }
    const e = De(p.row, p.colKey);
    if (!e) {
      H({ restoreFocus: !1 });
      return;
    }
    (e.x !== p.bounds.x || e.y !== p.bounds.y || e.width !== p.bounds.width || e.height !== p.bounds.height) && tt({ ...p, bounds: e });
  }, [p, De, H]);
  const hn = ce(() => {
    const e = /* @__PURE__ */ new Map();
    for (const o of Ee ?? []) {
      const n = d.findIndex((t) => t.key === o.colKey);
      n >= 0 && e.set(`${n}:${o.row}`, { node: o.node, passthrough: o.passthrough, bleed: o.bleed });
    }
    return e;
  }, [Ee, d]), Gt = v(() => {
    Ae.current = at, ft(at), A && st.delete(A);
  }, [A]), Qe = v((e, o) => {
    var a, s;
    const n = d.findIndex((h) => h.key === o);
    if (n < 0 || e < 0) return;
    const r = {
      current: { cell: [n, e], range: { x: n, y: e, width: 1, height: 1 }, rangeStack: [] },
      columns: Et.empty(),
      rows: Et.empty()
    };
    Ae.current = r, ft(r), A && st.set(A, r), (a = _.current) == null || a.focus(), (s = _.current) == null || s.scrollTo(n, e, "vertical");
  }, [d, A]);
  q(() => {
    if (ze)
      return ze.current = {
        openCellEditor: (e, o) => {
          var t;
          const n = d.findIndex((r) => r.key === o);
          n >= 0 && ((t = _.current) == null || t.openCellEditor(n, e));
        },
        getCellBounds: (e, o) => {
          var t;
          const n = d.findIndex((r) => r.key === o);
          return n >= 0 ? (t = _.current) == null ? void 0 : t.getBounds(n, e) : void 0;
        },
        selectCell: Qe,
        clearSelection: Gt,
        openPeek: (e, o) => {
          ot(e, o, "pinned");
        },
        closePeek: () => H({ restoreFocus: !0 })
      }, () => {
        ze.current = null;
      };
  }, [ze, d, Qe, Gt, ot, H]);
  const vo = v(
    (e, o) => hn.get(`${e}:${o}`) ?? null,
    [hn]
  ), yt = ce(() => {
    const e = /* @__PURE__ */ new Map();
    for (const [o, n] of Object.entries(Te ?? {})) {
      const t = d.findIndex((r) => r.key === o);
      t >= 0 && e.set(t, n);
    }
    return e;
  }, [Te, d]), wo = v(
    (e) => yt.get(e) ?? null,
    [yt]
  ), xo = v((e, o, n) => {
    var r;
    const t = (r = d[n]) == null ? void 0 : r.key;
    t && Number.isFinite(o) && (me == null || me(t, Math.max(40, Math.round(o))));
  }, [d, me]), vt = ce(() => d.map((e) => e.key), [d]), Co = v((e, o) => {
    const n = Kn(vt, e, o);
    n && (Z == null || Z(n.fromKey, n.toKey));
  }, [vt, Z]), ko = v((e, o) => {
    const n = Kn(vt, e, o);
    return n ? Ie ? Ie(n.fromKey, n.toKey) !== !1 : !0 : !1;
  }, [vt, Ie]), Eo = v((e) => {
    var s, h;
    const o = e == null ? void 0 : e.location, n = (e == null ? void 0 : e.kind) === "cell" && o && o[1] >= 0 && o[1] < V.current.length ? { col: o[0], row: o[1] } : null, t = qe.current;
    if ((t == null ? void 0 : t.col) === (n == null ? void 0 : n.col) && (t == null ? void 0 : t.row) === (n == null ? void 0 : n.row)) return;
    if (qe.current = n, n && nt.current && !ee.current) {
      const u = (s = Be.current[n.col]) == null ? void 0 : s.key, E = u ? nt.current(n.row, u) : null, x = Ct(E), $ = ur();
      if (x.items.length > 0 && $ !== "touch" && $ !== "pen") {
        const b = De(n.row, u);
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
    r.size && ((h = _.current) == null || h.updateCells([...r.values()]));
  }, [d.length, ye, De]);
  q(() => {
    if (qe.current = null, !_.current) return;
    const e = [];
    for (let o = 0; o < l.length; o++)
      for (let n = 0; n < d.length; n++) e.push({ cell: [n, o] });
    e.length && _.current.updateCells(e);
  }, [ye, l.length, d.length]);
  const gn = v(([e, o]) => {
    var ke, se;
    const n = d[e], t = V.current[o];
    if (!n || !t) return fr({ readonly: !0 });
    const r = pt.current(n, t, o), a = !!ie.current, s = zt(r, {
      columnEditable: w.has(n.key),
      gridReadOnly: a
    }), h = a ? { ...r, readonly: !0, allowOverlay: !1 } : s !== "editable" ? { ...r, allowOverlay: !1 } : r, u = Sr(h, s), E = qe.current, x = Mr(
      ye,
      E ? [E.col, E.row] : null,
      e,
      o
    ), $ = u.themeOverride ?? {}, b = $.bgCell !== void 0 || $.bgCellMedium !== void 0, T = (z, fe) => kr(z, fe), I = (z) => T(u, z), ne = x ? Me.editableHoverBg : Me.editableBg, S = x ? Me.calculatedHoverBg : Me.calculatedBg, ae = ((ke = Ke.current) == null ? void 0 : ke.call(Ke, t, o)) ?? !1 ? Yn(pe) : null, oe = (B == null ? void 0 : B(o)) ?? (ae ? {
      bgCell: ae.bgCell,
      bgCellMedium: ae.bgCellMedium,
      textDark: ae.textDark,
      textMedium: ae.textMedium,
      textLight: ae.textLight
    } : void 0), R = (z) => {
      if (!oe) return z;
      const fe = z.themeOverride ?? {}, Yo = oe.bgCell !== void 0 || oe.bgCellMedium !== void 0, $t = { ...oe, ...fe }, Dn = Yo && !b;
      if (Dn) {
        const In = oe.bgCell ?? oe.bgCellMedium, Wt = x ? oe.bgCellMedium ?? In : In, On = oe.bgCellMedium ?? Wt;
        Wt !== void 0 && ($t.bgCell = Wt), On !== void 0 && ($t.bgCellMedium = On);
      }
      const Hn = { ...z, themeOverride: $t };
      return Dn && delete Hn.glideRoleBg, Hn;
    };
    if (u.kind === U.Custom) {
      if (hr(u))
        return R(s === "editable" && !b ? I(ne) : u);
      if ($n(u) || Wn(u))
        return R(x && s === "action" && !b ? I(Me.readonlyHoverBg) : u);
      if (kt(u)) {
        const z = ((se = d[u.span ? u.span[0] : e]) == null ? void 0 : se.key) ?? n.key, fe = zn(u, () => Qe(o, z));
        return R(s === "editable" ? b ? fe : T(fe, ne) : s === "calculated" ? b ? fe : T(fe, S) : s === "read-only" && x ? b ? fe : T(fe, Me.readonlyHoverBg) : fe);
      }
      return R(u);
    }
    return R(s === "editable" ? b ? u : I(ne) : s === "calculated" ? b ? u : I(S) : s === "read-only" && x ? b ? u : I(Me.readonlyHoverBg) : u);
  }, [d, c, Me, w, ye, Qe, B, pe]), To = v((e, o) => {
    var oe, R, ke, se, z;
    const { ctx: n, rect: t, theme: r } = e, a = (oe = Be.current[e.col]) == null ? void 0 : oe.key, s = a && nt.current ? nt.current(e.row, a) : null, h = s && s.length > 0 ? Ct(s) : null, u = ((R = gt.current) == null ? void 0 : R.call(gt, e.row)) ?? !1;
    ir({
      focusMode: Lt.current,
      focusRow: Lt.current ? dn.current : null,
      row: e.row,
      highlighted: !!e.highlighted,
      priority: u || !!(h != null && h.hasErrors)
    }) && (n.save(), n.fillStyle = lr(bt.current), n.fillRect(t.x, t.y, t.width, t.height), n.restore());
    const x = ((ke = e.cell) == null ? void 0 : ke.kind) === U.Text || ((se = e.cell) == null ? void 0 : se.kind) === U.Number, $ = h != null && h.primary && x && t.width >= Gn + 12 ? Gn : 0;
    if ($ > 0 ? (n.save(), n.beginPath(), n.rect(t.x, t.y, t.width - $, t.height), n.clip(), o(), n.restore(), ar(
      n,
      { rect: t, theme: r, hoverAmount: e.hoverAmount, highlighted: e.highlighted },
      h,
      bt.current
    )) : o(), e.row < 0 || e.col < 0) return;
    const b = V.current[e.row];
    if (!b || !((z = Ke.current) != null && z.call(Ke, b, e.row))) return;
    const T = Yn(bt.current), I = e.col === 0, ne = e.col === Be.current.length - 1, S = 2.5, Je = t.x + (I ? S : 0), ae = t.x + t.width - (ne ? S : 0);
    n.save(), n.strokeStyle = T.outline, n.lineWidth = 1, n.setLineDash([4, 3]), n.beginPath(), n.moveTo(Je, t.y + S), n.lineTo(ae, t.y + S), n.moveTo(Je, t.y + t.height - S), n.lineTo(ae, t.y + t.height - S), I && (n.moveTo(t.x + S, t.y + S), n.lineTo(t.x + S, t.y + t.height - S)), ne && (n.moveTo(t.x + t.width - S, t.y + S), n.lineTo(t.x + t.width - S, t.y + t.height - S)), n.stroke(), n.restore();
  }, []), So = v((e, o) => {
    o();
    const { ctx: n, rect: t, column: r, columnIndex: a, theme: s } = e, h = d[a];
    if (!h) return;
    const u = h.align ?? "left", E = u === "center", x = u === "right", $ = yt.has(a);
    if (!E && !x && !O && !$) return;
    const b = $ ? 18 : 0;
    n.save(), n.fillStyle = s.bgHeader, n.fillRect(t.x + 1, t.y, t.width - 2, t.height), (e.isSelected || e.hasSelectedCell) && (n.fillStyle = s.bgHeaderHasFocus, n.fillRect(t.x + 1, t.y, t.width - 2, t.height)), e.hoverAmount > 0 && (n.globalAlpha = e.hoverAmount, n.fillStyle = s.bgHeaderHovered, n.fillRect(t.x + 1, t.y, t.width - 2, t.height), n.globalAlpha = 1), n.fillStyle = e.isSelected || e.hasSelectedCell ? s.textDark : s.textHeader, n.textAlign = E ? "center" : x ? "right" : "left", n.textBaseline = "middle", n.beginPath(), n.rect(t.x, t.y, t.width - b, t.height), n.clip();
    const T = E ? t.x + (t.width - b) / 2 : x ? t.x + t.width - b - 6 : t.x + 6, I = String(r.title);
    if (!O)
      n.fillText(I, T, t.y + t.height / 2);
    else {
      const ne = [];
      let S = "";
      const Je = t.width - 8 - b;
      for (const R of I.split(/\s+/)) {
        const ke = S ? `${S} ${R}` : R;
        if (n.measureText(ke).width <= Je) {
          S = ke;
          continue;
        }
        S && (ne.push(S), S = "");
        let se = "";
        for (const z of R)
          se && n.measureText(se + z).width > Je ? (ne.push(se), se = z) : se += z;
        S = se;
      }
      S && ne.push(S);
      const ae = Math.min(14, t.height / Math.max(1, ne.length)), oe = t.y + t.height / 2 - (ne.length - 1) * ae / 2;
      ne.forEach((R, ke) => n.fillText(R, T, oe + ke * ae));
    }
    n.restore();
  }, [d, O, yt]), Mo = v((e, o) => {
    M == null || M(e, o);
    const [n, t] = e, r = d[n], a = V.current[t];
    if (!r || !a) return;
    const s = c(r, a, t);
    !gr(s) && !kt(s) || requestAnimationFrame(() => {
      var h;
      return (h = _.current) == null ? void 0 : h.updateCells([{ cell: e }]);
    });
  }, [d, c, M]), Fo = v((e, o) => {
    var u, E, x, $, b;
    xe(null), ee.current && H({ restoreFocus: !1 });
    const [n, t] = e, r = d[n], a = V.current[t], s = r && a ? c(r, a, t) : null;
    if (!Ut(s)) return;
    const h = s && !ie.current ? Wn(s) ? s.data.buttons[0] : $n(s) ? s.data : void 0 : void 0;
    if (h) {
      Un(e, h.label), (u = h.onActivate) == null || u.call(h), (E = _.current) == null || E.updateCells([{ cell: e }]), L == null || L(e, o);
      return;
    }
    if (s && kt(s) && zt(s, {
      columnEditable: w.has(r.key),
      gridReadOnly: !!ie.current
    }) !== "editable" && s.data.action) {
      const I = zn(s, () => Qe(t, r.key));
      Un(e, s.data.action.label), ($ = (x = I.data.action) == null ? void 0 : x.onActivate) == null || $.call(x), (b = _.current) == null || b.updateCells([{ cell: e }]), L == null || L(e, o);
      return;
    }
    Ot.onCellActivated(), L == null || L(e, o);
  }, [d, c, L, Ot, w, Qe, H]), He = v((e) => {
    if (ie.current) return;
    const o = [];
    for (const n of e) {
      if (!w.has(n.colKey)) continue;
      const t = V.current[n.row];
      if (!t) continue;
      const r = d.find((s) => s.key === n.colKey);
      if (!r) continue;
      const a = pt.current(r, t, n.row);
      Ut(a) && Fr(a, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && o.push({ row: n.row, colKey: n.colKey, value: n.val });
    }
    o.length > 0 && f(o);
  }, [d, w, f]), Ge = v(
    () => mr(Ae.current, l.length, d.length),
    [l.length, d.length]
  ), Ao = v((e) => {
    if (ie.current) return !1;
    const o = (t) => {
      if (t.kind === U.Text) return t.data;
      if (t.kind === U.Boolean) return String(t.data);
      const r = Er(t);
      return r !== void 0 ? r : null;
    }, n = e.length === 1 ? o(e[0].value) : null;
    if (n !== null) {
      const t = Ge();
      if (t && t.width * t.height > 1) {
        const r = br(t, d, n);
        if (r.length > 1)
          return He(r), !0;
      }
    }
    return He(e.map((t) => {
      var r;
      return {
        row: t.location[1],
        colKey: ((r = d[t.location[0]]) == null ? void 0 : r.key) ?? "",
        val: o(t.value) ?? ""
      };
    })), !0;
  }, [d, He, Ge]), Pt = v((e, o) => {
    var t, r;
    if (ie.current) return !1;
    const n = pr(
      [e[0], e[1]],
      o,
      V.current.length,
      d,
      (r = (t = Ae.current) == null ? void 0 : t.current) == null ? void 0 : r.range
    );
    return He(n), !1;
  }, [d, He]), wt = v((e, o) => {
    const n = d[o], t = V.current[e];
    return !n || !t ? !0 : Ut(c(n, t, e));
  }, [d, c]), mn = v(async () => {
    const e = Ge();
    if (!e) return;
    const o = yr(l, d, e, wt);
    o.length > 0 && await jn(o), Re(null);
  }, [l, d, wt, Ge]), bn = v(async () => {
    if (ie.current) {
      Re(null);
      return;
    }
    const e = Ge();
    if (!e) return;
    const { text: o, committers: n } = vr(l, d, e, wt);
    o.length > 0 && (await jn(o), He(n.map((t) => ({ ...t, val: "" })))), Re(null);
  }, [l, d, He, wt, Ge]), Ro = v(() => {
    if (ie.current) {
      Re(null);
      return;
    }
    const e = Ge();
    e && (He(wr(e, d, w)), Re(null));
  }, [d, w, He, Ge]), pn = v(() => {
    var n;
    const e = Ae.current;
    let o = (n = e.current) == null ? void 0 : n.cell;
    if (!o && e.rows.length > 0) {
      for (let t = 0; t < V.current.length; t++)
        if (e.rows.hasIndex(t)) {
          o = [0, t];
          break;
        }
    }
    return o ?? null;
  }, []), xt = v((e) => {
    if (ie.current) return;
    const o = pn();
    o && Pt(o, xr(e));
  }, [pn, Pt]), yn = v(async () => {
    const e = await Qr();
    e && xt(e), Re(null);
  }, [xt]);
  Vr(v((e) => {
    Q || xt(e);
  }, [Q, xt]));
  const vn = C({ copy: () => {
  }, cut: () => {
  }, paste: () => {
  } });
  vn.current = { copy: mn, cut: bn, paste: yn }, q(() => {
    if (Q) return;
    const e = Fe ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const o = (t) => t instanceof HTMLElement ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable : !1, n = (t) => {
      if (!(t.metaKey || t.ctrlKey) || t.shiftKey || t.altKey) return;
      const r = t.key.toLowerCase();
      if (r !== "c" && r !== "x" && r !== "v" || o(t.target)) return;
      t.preventDefault(), t.stopPropagation();
      const a = vn.current;
      r === "c" ? a.copy() : r === "x" ? a.cut() : a.paste();
    };
    return e.addEventListener("keydown", n, !0), () => e.removeEventListener("keydown", n, !0);
  }, [Fe, Q]);
  const Do = v((e, o) => {
    var r, a;
    o.preventDefault();
    const [n, t] = e;
    t < 0 || t >= V.current.length || (xe(null), ee.current && H({ restoreFocus: !1 }), Re({
      x: (((r = o.bounds) == null ? void 0 : r.x) ?? 0) + (o.localEventX ?? 0),
      y: (((a = o.bounds) == null ? void 0 : a.y) ?? 0) + (o.localEventY ?? 0),
      row: t,
      col: n
    }));
  }, [H]), Nt = ((Sn = $e.current) == null ? void 0 : Sn.range) !== void 0 || $e.rows.length > 0 || $e.columns.length > 0, Ho = v((e) => {
    ft(e), A && st.set(A, e);
  }, [A]), Io = ce(
    () => [
      ...zr,
      ...Cr,
      ...re ?? []
    ],
    [re]
  ), _t = p && be ? be(p.row, p.colKey) ?? null : null, Oo = p && je ? je(p.row, p.colKey) : null, wn = Ct(Oo), Lo = p ? ((Mn = d.find((e) => e.key === p.colKey)) == null ? void 0 : Mn.label) ?? p.colKey : "", Bo = p ? (_e == null ? void 0 : _e(p.row, p.colKey)) ?? `${Lo || "Cell"} preview` : "", Go = X != null && K && je ? je(X, K) : null, xn = Ct(Go), Cn = K ? ((Fn = d.find((e) => e.key === K)) == null ? void 0 : Fn.label) ?? K : "", Po = X != null && K != null && (be == null ? void 0 : be(X, K)) != null, No = Bn && !p && Po && Ce != null, _o = X != null && K && _e ? _e(X, K) : "Preview selected cell", Ko = de ? ((An = d.find((e) => e.key === de.colKey)) == null ? void 0 : An.label) ?? de.colKey : "", Kt = le ? ((Rn = d[le.col]) == null ? void 0 : Rn.key) ?? null : null, kn = le && Kt && (be == null ? void 0 : be(le.row, Kt)) != null ? { row: le.row, colKey: Kt } : null, Ve = (Fe == null ? void 0 : Fe.defaultView) ?? (typeof window < "u" ? window : null), $o = (Ve == null ? void 0 : Ve.innerWidth) ?? 1024, Wo = (Ve == null ? void 0 : Ve.innerHeight) ?? 768, zo = Ce ? Math.min(Math.max(8, Ce.x + Ce.width - 78), Math.max(8, $o - 86)) : 0, En = Ce ? Ce.y + Ce.height + 4 : 0, Uo = Ce ? En + 34 <= Wo - 8 ? En : Math.max(8, Ce.y - 36) : 0;
  return /* @__PURE__ */ it(
    "div",
    {
      ref: Xe,
      className: `relative ${J}`,
      ...N ? { [N]: "" } : {},
      ...no ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": pe,
      ...F == null ? { "data-glide-fit": "" } : {},
      style: {
        "--glide-dom-hover-bg": Me.readonlyHoverBg,
        "--glide-dom-accent": Se.accentColor,
        // The header face, for real DOM header controls (they cover the canvas).
        "--glide-header-bg": Se.bgHeader,
        "--glide-header-fg": Se.textHeader,
        "--glide-header-fg-selected": Se.textHeaderSelected,
        "--glide-header-hover-bg": Se.bgHeaderHovered,
        "--glide-header-focus-bg": Se.bgHeaderHasFocus
      },
      onBlur: (e) => {
        var t, r, a;
        const o = e.relatedTarget, n = !!o && (((t = Xe.current) == null ? void 0 : t.contains(o)) || ((r = et.current) == null ? void 0 : r.contains(o)) || ((a = ht.current) == null ? void 0 : a.contains(o)));
        ee.current && !n && H({ restoreFocus: !1 }), n || xe((s) => s && null), Zn && (n || Gt());
      },
      onKeyDownCapture: (e) => {
        var t, r, a, s, h, u, E, x, $;
        if (G) {
          const b = e.target, T = (t = b == null ? void 0 : b.closest) == null ? void 0 : t.call(b, 'input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="listbox"]'), I = (a = (r = Ae.current) == null ? void 0 : r.current) == null ? void 0 : a.cell;
          if (!T && I && G(I, e.key, e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        if (e.key === " " && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const b = e.target;
          if (!(b != null && b.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"], [data-glide-dom-cell]'))) {
            if (!ee.current) {
              const T = (h = (s = Ae.current) == null ? void 0 : s.current) == null ? void 0 : h.cell;
              if (T && po(T)) {
                const I = Be.current[T[0]];
                if (I) {
                  e.preventDefault(), e.stopPropagation(), ot(T[1], I.key, "hold");
                  return;
                }
              }
            }
          }
        }
        if (e.key !== "Enter" || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const o = (E = (u = Ae.current) == null ? void 0 : u.current) == null ? void 0 : E.cell;
        if (!o) return;
        const n = gn(o);
        !kt(n) || !n.data.action || (e.preventDefault(), e.stopPropagation(), ($ = (x = n.data.action).onActivate) == null || $.call(x), requestAnimationFrame(() => {
          var b;
          return (b = _.current) == null ? void 0 : b.updateCells([{ cell: o }]);
        }));
      },
      onKeyUpCapture: (e) => {
        var o;
        e.key === " " && ((o = ee.current) == null ? void 0 : o.mode) === "hold" && (e.preventDefault(), e.stopPropagation(), H({ restoreFocus: !1 }));
      },
      onPointerLeave: () => {
        var n;
        const e = qe.current;
        if (qe.current = null, xe((t) => t && null), e == null || ye === "none") return;
        const o = [];
        if (ye === "cell") o.push({ cell: [e.col, e.row] });
        else for (let t = 0; t < d.length; t++) o.push({ cell: [t, e.row] });
        (n = _.current) == null || n.updateCells(o);
      },
      children: [
        /* @__PURE__ */ k("div", { ref: oo, style: { touchAction: "none" }, children: l.length === 0 && m && !Le ? /* @__PURE__ */ k("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: m }) : j > 0 ? /* @__PURE__ */ k(
          Qo,
          {
            ref: _,
            getDomCell: Ee && Ee.length > 0 ? vo : void 0,
            getDomHeaderCell: Te && Object.keys(Te).length > 0 ? wo : void 0,
            domCellBottomInset: Le && jt ? Rt : 0,
            width: Math.max(120, Math.floor(j) - 1),
            height: fo,
            columns: ro,
            rows: l.length,
            getCellContent: gn,
            onCellsEdited: Ao,
            onPaste: Pt,
            provideEditor: go,
            ...Ot,
            onCellActivated: Fo,
            getCellsForSelection: !0,
            getStickyRowAncestors: ct,
            getStickyRowPush: Ze,
            gridSelection: $e,
            onGridSelectionChange: Ho,
            theme: to,
            onVisibleRegionChanged: (e, o, n, t) => {
              ln.current = {
                x: e.x,
                y: e.y,
                width: e.width,
                height: e.height,
                freezeRegions: t == null ? void 0 : t.freezeRegions
              };
              const r = ee.current;
              if (r) {
                const a = De(r.row, r.colKey);
                a ? (a.x !== r.bounds.x || a.y !== r.bounds.y || a.width !== r.bounds.width || a.height !== r.bounds.height) && tt({ ...r, bounds: a }) : H({ restoreFocus: !1 });
              }
              Bt(), xe((a) => a && null);
            },
            rowHeight: Rt,
            ...ve ? {
              getRowDetailHeight: It,
              getRowDetailKey: we,
              renderRowDetail: lo,
              onRowDetailHeights: ao,
              detailLayoutRevision: co
            } : {},
            headerHeight: Dt,
            drawHeader: So,
            drawCell: To,
            ...Z ? { onColumnMoved: Co } : {},
            ...Ie ? { onColumnProposeMove: ko } : {},
            ...me ? { onColumnResize: xo } : {},
            onCellClicked: Mo,
            onItemHovered: Eo,
            onCellContextMenu: Do,
            customRenderers: Io,
            editOnType: !0,
            rangeSelect: "rect",
            cellActivationBehavior: "double-click",
            fillHandle: We && !g,
            portalElementRef: et,
            minColumnWidth: 1,
            maxColumnWidth: 1e4,
            overscrollY: ut,
            freezeColumns: Oe,
            smoothScrollX: Xt,
            smoothScrollY: Xt,
            ...Ue ? { rowMarkers: Ue } : {},
            ...Le ? {
              trailingRowOptions: { hint: dt ?? "Add row", sticky: jt },
              onRowAppended: () => {
                Le();
              }
            } : {}
          }
        ) : /* @__PURE__ */ k("div", { style: { height: en } }) }),
        /* @__PURE__ */ k("div", { "aria-live": "polite", "data-glide-annotation-live": "", style: Xr, children: xn.items.length > 0 ? `${Cn ? `${Cn}: ` : ""}${xn.text}` : "" }),
        No && Ce && /* @__PURE__ */ it(
          "button",
          {
            type: "button",
            "data-glide-peek-trigger": "",
            "aria-label": _o,
            style: {
              position: "fixed",
              left: zo,
              top: Uo,
              zIndex: 9998
            },
            className: "inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-[11px] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
            onPointerDown: (e) => e.stopPropagation(),
            onClick: (e) => {
              e.stopPropagation(), X != null && K && ot(X, K, "pinned");
            },
            children: [
              /* @__PURE__ */ k(Ln, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              "Preview"
            ]
          }
        ),
        /* @__PURE__ */ it(
          Pn,
          {
            open: !!p && !!_t,
            anchorRect: p ? { left: p.bounds.x, top: p.bounds.y, width: p.bounds.width, height: p.bounds.height } : null,
            anchorRef: Xe,
            label: Bo,
            interactive: (p == null ? void 0 : p.mode) === "pinned",
            onClose: () => H({ restoreFocus: !0 }),
            dataAttr: "data-glide-peek",
            testId: "glide-peek-overlay",
            panelRef: ht,
            mode: pe,
            children: [
              wn.items.length > 0 && /* @__PURE__ */ k("div", { className: _t ? "mb-2 border-b border-[color:var(--ui-border)] pb-2" : "", children: /* @__PURE__ */ k(Nn, { summary: wn, compact: !0 }) }),
              _t
            ]
          }
        ),
        /* @__PURE__ */ k(
          Pn,
          {
            open: !!de && !p,
            anchorRect: de ? {
              left: de.bounds.x,
              top: de.bounds.y,
              width: de.bounds.width,
              height: de.bounds.height
            } : null,
            anchorRef: Xe,
            label: `Annotations for ${Ko}`,
            interactive: !1,
            dataAttr: "data-glide-annotation-hover",
            role: "tooltip",
            mode: pe,
            children: de && /* @__PURE__ */ k(Nn, { summary: de.summary, compact: !0 })
          }
        ),
        /* @__PURE__ */ it(
          sr,
          {
            open: !!le,
            x: (le == null ? void 0 : le.x) ?? 0,
            y: (le == null ? void 0 : le.y) ?? 0,
            onClose: () => Re(null),
            theme: pe,
            children: [
              kn && /* @__PURE__ */ it(jo, { children: [
                /* @__PURE__ */ k(
                  lt,
                  {
                    onClick: () => {
                      const e = kn;
                      Re(null), ot(e.row, e.colKey, "pinned");
                    },
                    icon: /* @__PURE__ */ k(Ln, { className: "w-3.5 h-3.5" }),
                    children: "Preview"
                  }
                ),
                /* @__PURE__ */ k(_n, {})
              ] }),
              /* @__PURE__ */ k(lt, { onClick: () => void mn(), icon: /* @__PURE__ */ k(Vo, { className: "w-3.5 h-3.5" }), disabled: !Nt, children: "Copy" }),
              /* @__PURE__ */ k(lt, { onClick: () => void yn(), icon: /* @__PURE__ */ k(Jo, { className: "w-3.5 h-3.5" }), disabled: g || Q, children: "Paste" }),
              /* @__PURE__ */ k(lt, { onClick: Ro, icon: /* @__PURE__ */ k(Zo, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !Nt || g, children: "Clear" }),
              /* @__PURE__ */ k(_n, {}),
              /* @__PURE__ */ k(lt, { onClick: () => void bn(), icon: /* @__PURE__ */ k(er, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !Nt || g, children: "Cut" })
            ]
          }
        )
      ]
    }
  );
};
export {
  fi as GLIDE_ANNOTATION_FILL_GUARD,
  hi as GLIDE_ANNOTATION_KINDS,
  Gn as GLIDE_ANNOTATION_LANE,
  gi as GLIDE_ANNOTATION_SEVERITIES,
  mi as GLIDE_FOCUS_QUIET_FILL,
  bi as GlideAnnotationIcon,
  Nn as GlideAnnotationSummaryView,
  Pn as GlidePeekOverlay,
  ai as GlideSheet,
  ui as GridCellKind,
  Ii as PENDING_DRAFT_ROW_FLAG,
  Oi as PENDING_DRAFT_ROW_KEY,
  pi as RowDisclosureButton,
  Li as composePendingDraftRows,
  yi as createPendingDraftRows,
  ar as drawGlideAnnotationLane,
  vi as formatGlideAnnotationCount,
  wi as glideAnnotationColor,
  xi as glideAnnotationLaneGeometry,
  Ci as glideAnnotationSeverity,
  lr as glideFocusQuietFill,
  ir as isGlideFocusQuietRow,
  Bi as isPendingDraftRow,
  ki as normalizeGlideAnnotationCount,
  Gi as normalizePendingDraftValidation,
  Ti as pendingDraftActionCell,
  Pi as pendingDraftKeyOf,
  Yn as pendingDraftRowPalette,
  Si as pendingDraftRowTheme,
  Mi as pendingDraftTextCell,
  cr as resolveGlideFocusRow,
  Fi as seededTextCell,
  Ai as staticCell,
  Ct as summarizeGlideAnnotations,
  Ni as summarizePendingDraftIssues,
  Ri as textCell,
  _i as withGlideCellSelectable,
  Di as withGlideCellTint
};
