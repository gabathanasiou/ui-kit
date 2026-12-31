"use client";
import { jsx as E, jsxs as ft, Fragment as ir } from "react/jsx-runtime";
import { useMemo as oe, useRef as C, useEffect as V, useState as Ge, useCallback as v } from "react";
import { getDefaultTheme as lr, GridCellKind as Y, TextCellEntry as ar, CompactSelection as At, DataEditorWithDomCells as cr } from "@glideapps/glide-data-grid";
import { GridCellKind as Si } from "@glideapps/glide-data-grid";
import { Eye as Yn, Copy as sr, ClipboardPaste as ur, Trash2 as dr, Scissors as fr } from "lucide-react";
import { u as en, a as io, P as hr, M as gr, b as mr, g as pr, G as br, c as yr, d as vr, e as wr, I as jn, s as Mt, i as xr, f as Cr, h as Xn, j as Er, k as qn, l as Vn, C as kr, m as ht, n as Qn, r as Tr, o as Sr } from "./chunks/RowDisclosure-Cq_6fPGw.js";
import { p as Fi, q as Ai, t as Di, v as Hi, w as Ii, x as Ri, R as Li, y as Gi, z as Oi, A as Bi, B as Pi, D as Ni, E as _i } from "./chunks/RowDisclosure-Cq_6fPGw.js";
import { B as lo, D as ao, E as Mr, F as Jn, H as Fr, n as Ar, l as Zn, m as eo, k as Ft, z as to, h as Dr, v as no, I as Hr, J as Ir, L as Rr, M as Lr, N as Gr, O as Or, Q as Br, f as Pr, y as Nr, c as _r } from "./chunks/pendingDraftCells-CAaR_Fts.js";
import { s as $i, t as Wi, u as Ui, R as zi, S as Yi, T as ji, x as Xi } from "./chunks/pendingDraftCells-CAaR_Fts.js";
import { l as Kr, r as Jt, w as $r, h as Wr, p as oo, j as Zt, i as Ur, D as zr, n as Yr } from "./chunks/roles-D7gkMzdR.js";
import { P as Vi, m as Qi, o as Ji, q as Zi, s as el, t as tl, u as nl, k as ol } from "./chunks/roles-D7gkMzdR.js";
function co(i = "light") {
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
function jr(i = "zinc") {
  switch (i) {
    case "blue":
      return "#2563eb";
    case "emerald":
      return "#059669";
    default:
      return "#52525b";
  }
}
function Xr(i = {}) {
  const { fontSize: l = 12, mode: s = "light", accent: h = "#2563eb", overrides: w } = i, m = lr(), p = s === "light";
  return {
    ...m,
    accentColor: h,
    accentFg: "#ffffff",
    accentLight: p ? "#dbeafe" : "#3f3f46",
    textDark: p ? "#18181b" : "#ffffff",
    textMedium: p ? "#71717a" : "#a1a1aa",
    textLight: p ? "#a1a1aa" : "#71717a",
    textBubble: p ? "#18181b" : "#ffffff",
    bgIconHeader: p ? "#ffffff" : "#27272a",
    fgIconHeader: p ? "#52525b" : "#a1a1aa",
    textHeader: p ? "#71717a" : "#a1a1aa",
    textHeaderSelected: "#ffffff",
    bgCell: p ? "#ffffff" : "#18181b",
    bgCellMedium: p ? "#fafafa" : "#1c1c1f",
    bgHeader: p ? "#ffffff" : "#27272a",
    bgHeaderHasFocus: p ? "#e4e4e7" : "#3f3f46",
    bgHeaderHovered: p ? "#f4f4f5" : "#3f3f46",
    bgBubble: p ? "#f4f4f5" : "#27272a",
    bgBubbleSelected: p ? "#dbeafe" : "#3f3f46",
    bgSearchResult: p ? "#fef08a" : "#713f12",
    borderColor: p ? "#e4e4e7" : "#3f3f46",
    drilldownBorder: p ? "#e4e4e7" : "#3f3f46",
    linkColor: h,
    cellHorizontalPadding: 8,
    cellVerticalPadding: 4,
    headerFontStyle: `600 ${Math.max(10, l - 1)}px`,
    baseFontStyle: `${l}px`,
    markerFontStyle: `500 ${l}px`,
    fontFamily: "Inter, Roboto, -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Ubuntu, noto, arial, sans-serif",
    editorFontSize: `${l}px`,
    lineHeight: 1.4,
    /* fork: role-aware focus reads this; editable focus stays the accent. */
    glideMutedFocusColor: p ? "#71717a" : "#a1a1aa",
    ...w
  };
}
function qr(i = 12, l) {
  const s = en(), h = (s == null ? void 0 : s.mode) ?? "light";
  return oe(() => {
    const w = jr((s == null ? void 0 : s.accent) ?? "zinc");
    return {
      theme: Xr({ fontSize: i, mode: h, accent: w, overrides: l }),
      cellColors: co(h),
      mode: h
    };
  }, [h, s == null ? void 0 : s.accent, i]);
}
function Vr(i) {
  const l = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let h = 0;
  const w = (m) => {
    let p = l.get(m);
    p || (p = { current: null }, l.set(m, p));
    let M = s.get(m);
    return M || (M = (H) => {
      const { value: g, onChange: B, onFinishedEditing: P, isHighlighted: z, validatedSelection: re, initialValue: ae } = H, ce = p.current, { cfg: A, align: ve, activation: we, selectAllOnOpen: Q, portal: F } = ce, T = C(g), N = C(!1), Xe = C(null), J = (g == null ? void 0 : g.kind) === Y.Custom ? g.data : void 0, Oe = (J == null ? void 0 : J.kind) === "kit-action-field", Be = String(Oe ? (J == null ? void 0 : J.value) ?? "" : (g == null ? void 0 : g.data) ?? ""), xe = (D) => {
        var Ke, Ve, $e;
        const j = ((Ke = T.current) == null ? void 0 : Ke.kind) === Y.Custom && ((Ve = T.current.data) == null ? void 0 : Ve.kind) === "kit-action-field" ? T.current : (g == null ? void 0 : g.kind) === Y.Custom && (($e = g.data) == null ? void 0 : $e.kind) === "kit-action-field" ? g : null, qe = j ? { ...j, copyData: D, data: { ...j.data, value: D, displayValue: D } } : { kind: Y.Text, data: D, displayData: D, allowOverlay: !0 };
        T.current = qe, B(qe);
      }, Ce = () => P(T.current), Ee = () => P(T.current, [1, 0]), Pe = () => P(void 0, [0, 0]);
      if (V(() => {
        if (we < 0) return;
        Oe && ae !== void 0 && xe(ae);
        const D = Xe.current;
        D && (D.focus(), Q ? D.select() : D.setSelectionRange(D.value.length, D.value.length));
      }, [we]), A === null)
        return /* @__PURE__ */ E(
          ar,
          {
            style: ve ? { textAlign: ve } : void 0,
            highlight: z,
            autoFocus: (g == null ? void 0 : g.readonly) !== !0,
            disabled: (g == null ? void 0 : g.readonly) === !0,
            altNewline: !0,
            value: Be,
            validatedSelection: re,
            onChange: (D) => xe(D.target.value)
          }
        );
      if (A.kind === "text") {
        const D = (j) => xe(A.uppercase ? j.toUpperCase() : j);
        return /* @__PURE__ */ E(
          "input",
          {
            ref: Xe,
            className: "ui-input",
            value: Be,
            style: {
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 0,
              background: "transparent",
              textAlign: A.align ?? ve,
              outline: "none"
            },
            placeholder: A.placeholder,
            onChange: (j) => D(j.target.value),
            onKeyDown: (j) => {
              if (j.key === "Enter" && !j.shiftKey) {
                j.preventDefault(), j.stopPropagation();
                const qe = T.current;
                window.setTimeout(() => P(qe), 0);
              }
            }
          }
        );
      }
      const ke = (g == null ? void 0 : g.kind) === Y.Custom ? g.data : void 0, Ne = A.seedValue ?? (ke ? ke.seedValue ?? ke.value ?? "" : (g == null ? void 0 : g.data) ?? ""), _e = (D) => {
        N.current = !0, xe(D[0] ?? "");
      };
      return /* @__PURE__ */ E("div", { style: { width: "100%", height: "100%" }, onKeyDown: (D) => D.stopPropagation(), children: /* @__PURE__ */ E(
        hr,
        {
          appearance: "inline",
          mode: "single",
          values: Ne ? [Ne] : [],
          items: A.items,
          groups: A.groups,
          resolveBy: A.resolveBy ?? "id",
          onChange: _e,
          onExit: () => {
            N.current ? Ce() : Pe();
          },
          onTabExit: () => Ee(),
          onEscape: () => {
            N.current = !1, Pe();
          },
          placeholder: A.placeholder,
          style: { height: "100%" },
          defaultOpen: !0,
          autoFocus: !0,
          initialQuery: ae,
          selectAllOnOpen: Q,
          browse: A.browse,
          panelMinWidth: A.panelMinWidth,
          createLabel: A.createLabel,
          onCreateItem: A.onCreateItem,
          portalTarget: F,
          allowFreeText: !1
        }
      ) });
    }, s.set(m, M)), { Editor: M, box: p };
  };
  return (m) => {
    var Ee;
    const p = i();
    if (!p) return;
    const { readOnlyRef: M, columns: H, getValue: g, editors: B, getEditor: P, portalRef: z } = p, re = p.columnOffset ?? 0;
    if (M.current) return;
    const ae = m == null ? void 0 : m.location, ce = (m == null ? void 0 : m.kind) === Y.Custom ? (Ee = m.data) == null ? void 0 : Ee.kind : void 0, A = ce === "kit-picker", ve = ce === "kit-action-field";
    if (!ae || m.kind !== Y.Text && !A && !ve || m.readonly === !0) return;
    const [we, Q] = ae, F = H[we - re];
    if (!F) return;
    const T = F.key;
    let N = P ? P(Q, T) : B == null ? void 0 : B[T];
    (N == null ? void 0 : N.kind) === "text" && N.align === void 0 && F.align && (N = { ...N, align: F.align });
    const Xe = !N && (F.align === "center" || F.align === "right");
    if (!N && !Xe && !ve) return;
    const J = String(g(Q, T) ?? ""), Oe = String(A ? m.data.seedValue ?? m.data.value ?? "" : m.data ?? ""), Be = J === Oe, { Editor: xe, box: Ce } = w(T);
    return Ce.current = {
      cfg: N ?? null,
      align: F.align,
      activation: ++h,
      selectAllOnOpen: Be,
      portal: z.current
    }, !N || N.kind === "text" ? { editor: xe } : { editor: xe, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function Qr() {
  const i = io(), l = C(!1);
  return V(() => {
    const s = i ?? (typeof document < "u" ? document : null), h = s == null ? void 0 : s.defaultView;
    if (!h) return;
    const w = (m) => {
      m.key === "Escape" && l.current && m.preventDefault();
    };
    return h.addEventListener("keydown", w, { capture: !0 }), () => h.removeEventListener("keydown", w, { capture: !0 });
  }, [i]), {
    onCellActivated: () => {
      l.current = !0;
    },
    onFinishedEditing: () => {
      l.current = !1;
    }
  };
}
const Jr = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, Zr = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function ei(i, l, s, h) {
  const w = lo(s), m = h.variant ?? "subtle", M = Math.max(14, l.height - 4 * 2), H = l.y + (l.height - M) / 2, g = l.x + 4, B = l.width - 8;
  if (B <= 0) return;
  let P = null, z = null, re = s.textDark;
  m === "primary" ? (P = s.accentColor, re = s.accentFg) : m === "outline" ? z = s.borderColor : m === "danger" ? (re = w ? "#fca5a5" : "#b91c1c", z = w ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : P = s.bgBubble, i.save(), i.globalAlpha = h.disabled ? 0.45 : 1, ao(i, g, H, B, M, 6), P && (i.fillStyle = P, i.fill()), h.hoverAmount > 0 && !h.disabled && (i.fillStyle = m === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", i.globalAlpha *= Math.min(1, h.hoverAmount), i.fill()), h.highlighted && !h.disabled && (i.strokeStyle = s.accentColor, i.globalAlpha = 0.55, i.lineWidth = 1.5, i.stroke(), i.globalAlpha = 1), z && (i.strokeStyle = z, i.lineWidth = 1, i.stroke());
  const ae = Math.max(10, Math.min(12, M - 8));
  i.font = `600 ${ae}px ${s.fontFamily}`, i.textBaseline = "middle";
  const ce = Math.min(14, M - 6), A = 5, we = i.measureText(h.label).width + (h.icon ? ce + A : 0);
  let Q = g + Math.max(6, (B - we) / 2);
  const F = H + M / 2;
  h.icon && (Mr(i, h.icon, Q, F - ce / 2, ce, re), Q += ce + A), i.fillStyle = re, i.textAlign = "left", i.fillText(h.label, Q, F), i.restore();
}
const ti = ({ value: i, onFinishedEditing: l }) => {
  const s = i == null ? void 0 : i.data, h = en(), [w, m] = Ge((s == null ? void 0 : s.value) ?? "");
  if (!s) return null;
  const p = (H) => {
    var g;
    H !== void 0 && ((g = s.onSubmit) == null || g.call(s, H)), l(H === void 0 ? void 0 : i);
  }, M = {
    value: w,
    onChange: m,
    triggerLabel: s.label,
    placeholder: s.placeholder ?? (s.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (h == null ? void 0 : h.mode) ?? "light",
    onCancel: () => p(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ E("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: s.mode === "search" ? /* @__PURE__ */ E(gr, { ...M, onSubmit: (H) => p(H), expandedWidth: 260 }) : /* @__PURE__ */ E(mr, { ...M, variant: s.variant === "danger" ? "outline" : s.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (H) => p(H) }) });
};
function ni(i, l) {
  return {
    kind: Y.Custom,
    isMatch: (s) => {
      var h;
      return ((h = s.data) == null ? void 0 : h.kind) === i;
    },
    draw: l,
    needsHover: !0
  };
}
const oi = {
  kind: Y.Custom,
  isMatch: (i) => {
    var l;
    return ((l = i.data) == null ? void 0 : l.kind) === "kit-badge";
  },
  draw: ({ ctx: i, rect: l, theme: s }, h) => {
    const w = h.data.tone ?? "neutral", m = lo(s) ? Zr[w] : Jr[w], p = Math.max(10, Math.min(11, l.height - 10));
    i.save(), i.font = `600 ${p}px ${s.fontFamily}`;
    const M = i.measureText(h.data.label).width, g = Math.min(l.width - 8, M + 7 * 2), B = Math.min(l.height - 8, p + 8), P = l.x + (l.width - g) / 2, z = l.y + (l.height - B) / 2;
    ao(i, P, z, g, B, B / 2), i.fillStyle = m.bg, i.fill(), i.fillStyle = m.fg, i.textAlign = "center", i.textBaseline = "middle", i.fillText(h.data.label, l.x + l.width / 2, z + B / 2), i.restore();
  }
}, ri = {
  ...ni("kit-field", (i, l) => {
    ei(i.ctx, i.rect, i.theme, {
      label: l.data.value ? `${l.data.label}: ${l.data.value}` : l.data.label,
      icon: l.data.icon ?? (l.data.mode === "search" ? "search" : "plus"),
      variant: l.data.variant ?? (l.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: i.hoverAmount,
      highlighted: i.highlighted
    });
  }),
  provideEditor: () => ({ editor: ti, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, ii = [
  oi,
  ri
], li = ii, ai = br, ci = yr, si = /* @__PURE__ */ new Map(), ui = {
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
function di(i) {
  const l = String(i.bgCell ?? "").trim(), s = /^#([0-9a-f]{6})$/i.exec(l);
  if (s) {
    const h = Number.parseInt(s[1], 16);
    return (0.2126 * (h >> 16 & 255) + 0.7152 * (h >> 8 & 255) + 0.0722 * (h & 255)) / 255 < 0.45;
  }
  return i.textDark === "#ffffff";
}
const gt = {
  columns: At.empty(),
  rows: At.empty()
}, mt = /* @__PURE__ */ new Map();
let so = "";
async function ro(i) {
  so = i;
  try {
    await navigator.clipboard.writeText(i);
  } catch {
    const l = document.createElement("textarea");
    l.value = i, l.style.position = "fixed", l.style.left = "-9999px", document.body.appendChild(l), l.select(), document.execCommand("copy"), document.body.removeChild(l);
  }
}
async function fi() {
  try {
    const i = await navigator.clipboard.readText();
    if (i) return i;
  } catch {
  }
  return so;
}
const Dt = /* @__PURE__ */ new Set();
typeof window < "u" && window.addEventListener("paste", (i) => {
  var h, w;
  if (Dt.size === 0) return;
  const l = i.target;
  if (l && (l.tagName === "INPUT" || l.tagName === "TEXTAREA" || l.isContentEditable) || l && ((h = l.closest) != null && h.call(l, "[data-paste-owner]"))) return;
  const s = (w = i.clipboardData) == null ? void 0 : w.getData("text/plain");
  if (s) {
    i.preventDefault(), i.stopImmediatePropagation();
    for (const m of Dt) m(s);
  }
}, !0);
function hi(i) {
  V(() => (Dt.add(i), () => {
    Dt.delete(i);
  }), [i]);
}
function gi(i = !1) {
  const l = C(null), [s, h] = Ge({ width: 0, height: 0 });
  return V(() => {
    const w = l.current;
    if (!w) return;
    const m = () => {
      const M = w.offsetWidth, H = i ? w.clientHeight : 0;
      h((g) => g.width === M && g.height === H ? g : { width: M, height: H });
    };
    m();
    const p = new ResizeObserver(m);
    return p.observe(w), () => p.disconnect();
  }, [i]), { ref: l, width: s.width, height: s.height };
}
const Ei = ({
  columns: i,
  rows: l,
  getCellContent: s,
  onCommit: h,
  editableKeys: w,
  readOnly: m,
  emptyLabel: p,
  baseRowHeight: M = ai,
  baseHeaderHeight: H = ci,
  fontSize: g = vr,
  baseFontSize: B,
  heightScale: P,
  heightMode: z = "content",
  wrapHeaders: re,
  dataAttr: ae,
  className: ce = "",
  editors: A,
  getEditor: ve,
  customRenderers: we,
  onCellClick: Q,
  onCellActivated: F,
  selectionKey: T,
  themeOverrides: N,
  tableOutline: Xe,
  getRowThemeOverride: J,
  pendingDraftRow: Oe,
  onCellKeyDown: Be,
  fillHandle: xe = !0,
  disableClipboard: Ce,
  domCells: Ee,
  headerCells: Pe,
  onColumnMoved: ke,
  onColumnProposeMove: Ne,
  onColumnResize: _e,
  stickyRowAncestors: D,
  stickyRowPush: j,
  overscrollY: qe,
  apiRef: Ke,
  height: Ve,
  visibleRows: $e,
  scrollable: tn,
  freezeColumns: Ht = 0,
  rowMarkers: It,
  onAddRow: ot,
  addRowHint: uo,
  addRowSticky: nn = !1,
  smoothScroll: on,
  deselectOnBlur: fo = !1,
  hoverMode: ho = zr,
  getRowKey: Rt,
  expandedRowKeys: Qe,
  renderRowDetail: Lt,
  rowDetailEstimate: rn = 56,
  rowDetailRevision: We,
  getCellAnnotations: Je,
  isRowPriority: ln,
  renderPeek: de,
  peekLabel: Ue,
  focusMode: an = !1,
  focusRow: Gt,
  onCurrentCellChange: cn
}) => {
  var On, Bn, Pn, Nn, _n, Kn;
  const Z = C(l);
  Z.current = l;
  const ie = C(!!m);
  ie.current = !!m;
  const Ot = en(), { theme: Te } = qr(g, N), fe = di(Te) ? "dark" : (Ot == null ? void 0 : Ot.mode) ?? "light", Se = oe(() => co(fe), [fe]), ze = C(Oe);
  ze.current = Oe;
  const he = Yr(ho), go = oe(() => Kr(Te, he), [Te, he]), { rowHeight: rt, headerHeight: it } = oe(
    () => pr({ baseRowHeight: M, baseHeaderHeight: H, fontSize: g, baseFontSize: B, heightScale: P }),
    [M, H, g, B, P]
  ), mo = it <= 0, { ref: po, width: X, height: bo } = gi(z === "fill"), d = oe(() => {
    if (tn) return i.map((r) => ({ ...r, width: Math.max(40, Math.round(r.width)) }));
    const e = i.reduce((r, a) => r + a.width, 0);
    if (!X || X <= 0 || e <= 0) return i;
    const o = Math.max(120, Math.floor(X) - 1), t = Math.min(1, i.length - 1), n = i.map((r) => Math.max(40, Math.floor(r.width / e * o)));
    if (t >= 0) {
      const r = n.reduce((a, c) => a + c, 0);
      n[t] = Math.max(40, n[t] + (o - r));
    }
    return i.map((r, a) => ({ ...r, width: n[a] }));
  }, [i, X, tn]), yo = oe(
    () => d.map((e) => ({
      title: e.label.toUpperCase(),
      width: e.width,
      ...e.role ? { glideRole: e.role } : {},
      ...e.trailingRowOptions ? { trailingRowOptions: e.trailingRowOptions } : {}
    })),
    [d]
  ), ge = Qe != null && Lt != null && Qe.size > 0, [Bt, vo] = Ge(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), sn = Bt.width === X && Bt.revision === We ? Bt.heights : si, me = v((e) => Rt ? Rt(e) : String(e), [Rt]), Pt = v((e) => !ge || !Qe.has(me(e)) ? 0 : sn.get(me(e)) ?? rn, [ge, Qe, sn, me, rn]), wo = v((e) => {
    if (!ge) return null;
    const o = me(e);
    return Qe.has(o) ? Lt(e, o) ?? null : null;
  }, [ge, Qe, Lt, me]), xo = v((e) => {
    !e || e.length === 0 || vo((o) => {
      const t = o.width === X && o.revision === We ? o.heights : null;
      let n = t != null ? null : /* @__PURE__ */ new Map();
      for (const r of e) {
        const a = me(r.row), c = t == null ? void 0 : t.get(a);
        c != null && Math.abs(c - r.height) < 0.5 || c !== r.height && (n == null && (n = new Map(t ?? void 0)), n.set(a, r.height));
      }
      return n == null ? o.width === X && o.revision === We ? o : { width: X, revision: We, heights: t ?? /* @__PURE__ */ new Map() } : { width: X, revision: We, heights: n };
    });
  }, [X, We, me]), Co = oe(() => {
    if (!ge) return "";
    const e = [];
    for (let o = 0; o < l.length; o++) e.push(me(o));
    return e.join("");
  }, [ge, l, me]), Eo = ge ? `${Math.round(X)}:${String(We ?? "")}:${Co}` : void 0, un = oe(() => {
    if (!ge) return 0;
    let e = 0;
    for (let o = 0; o < l.length; o++) e += Pt(o);
    return e;
  }, [ge, l, Pt]), Nt = l.length + (ot ? 1 : 0), dn = it + Math.max(Nt, 1) * rt + un, fn = $e !== void 0 && Number.isFinite($e) && $e > 0 ? Math.max(1, Math.floor($e)) : null, _t = fn !== null ? Math.min(Math.max(Nt, 1), fn) : null, Kt = _t !== null ? it + _t * rt + (_t === Math.max(Nt, 1) ? un : 0) : null, pt = Ve == null && Kt == null && z === "fill", ko = Ve ?? Kt ?? (pt ? Math.max(it + rt, bo) : dn), To = Ve != null || Kt != null || pt;
  V(() => {
    if (!_.current) return;
    const e = [];
    for (let t = 0; t < l.length; t++)
      for (let n = 0; n < d.length; n++) e.push({ cell: [n, t] });
    const o = setTimeout(() => {
      var t;
      return (t = _.current) == null ? void 0 : t.updateCells(e);
    }, 0);
    return () => clearTimeout(o);
  }, [l, d, J]);
  const So = wr(), Me = io(), Ze = C(null), lt = C(null);
  V(() => {
    var a;
    const e = Me ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const o = !!((a = Ze.current) != null && a.closest('[role="dialog"]')), t = e.createElement("div");
    t.setAttribute("data-glide-overlay-layer", ""), t.style.cssText = o ? "position:fixed;left:0;top:0;z-index:10001;pointer-events:auto;width:0;height:0" : "position:fixed;left:0;top:0;z-index:9999;width:0;height:0";
    const n = (c) => c.stopPropagation();
    let r = null;
    return o && (t.addEventListener("focusin", n), t.addEventListener("focusout", n), r = (c) => {
      const f = c.relatedTarget;
      f && t.contains(f) && c.stopPropagation();
    }, e.addEventListener("focusout", r, !0)), e.body.appendChild(t), lt.current = t, () => {
      r && e.removeEventListener("focusout", r, !0), t.remove(), lt.current = null;
    };
  }, [So, Me]);
  const hn = C(null);
  hn.current = {
    readOnlyRef: ie,
    columns: d,
    getValue: (e, o) => {
      var t;
      return String(((t = Z.current[e]) == null ? void 0 : t[o]) ?? "");
    },
    editors: A,
    getEditor: ve,
    portalRef: lt,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: It ? 1 : 0
  };
  const Mo = oe(() => Vr(() => hn.current), []), $t = Qr(), _ = C(null), [Ye, bt] = Ge(() => (T ? mt.get(T) : void 0) ?? gt);
  V(() => {
    bt(T ? mt.get(T) ?? gt : gt);
  }, [T]);
  const Fe = C(Ye);
  Fe.current = Ye;
  const [le, Ae] = Ge(null), et = C(null), [b, at] = Ge(null), te = C(b);
  te.current = b;
  const yt = C(null), [se, pe] = Ge(null), [be, gn] = Ge(null), mn = C(w);
  mn.current = w;
  const Re = C(d);
  Re.current = d;
  const ct = C(Je);
  ct.current = Je;
  const vt = C(ln);
  vt.current = ln;
  const ne = C(de);
  ne.current = de;
  const Fo = C(Ue);
  Fo.current = Ue;
  const Wt = C(an);
  Wt.current = an;
  const Ao = C(Gt);
  Ao.current = Gt;
  const wt = C(cn);
  wt.current = cn;
  const xt = C(fe);
  xt.current = fe;
  const pn = C(Ht);
  pn.current = Ht;
  const Ct = C(s);
  Ct.current = s;
  const bn = C(null), yn = v((e, o) => {
    var a;
    const t = bn.current;
    if (!t) return !0;
    const n = e >= t.x && e < t.x + t.width && o >= t.y && o < t.y + t.height, r = e < pn.current || (((a = t.freezeRegions) == null ? void 0 : a.some((c) => e >= c.x && e < c.x + c.width && o >= c.y && o < c.y + c.height)) ?? !1);
    return n || r;
  }, []), De = v((e, o) => {
    var r;
    const t = Re.current.findIndex((a) => a.key === o);
    if (t < 0 || e < 0 || !yn(t, e)) return null;
    const n = (r = _.current) == null ? void 0 : r.getBounds(t, e);
    return !n || n.width <= 0 || n.height <= 0 ? null : { x: n.x, y: n.y, width: n.width, height: n.height };
  }, [yn]), L = v((e) => {
    var t;
    const o = te.current;
    at(null), (o == null ? void 0 : o.mode) === "pinned" && (e == null ? void 0 : e.restoreFocus) !== !1 && ((t = _.current) == null || t.focus());
  }, []), st = v((e, o, t) => {
    var r;
    if (e < 0 || e >= Z.current.length || !Re.current.some((a) => a.key === o) || ((r = ne.current) == null ? void 0 : r.call(ne, e, o)) == null) return !1;
    const n = De(e, o);
    return n ? (pe(null), at({ row: e, colKey: o, mode: t, bounds: n }), !0) : !1;
  }, [De]), Do = v((e) => {
    var f;
    const [o, t] = e, n = Re.current[o], r = Z.current[t];
    if (!n || !r) return !1;
    const a = Ct.current(n, r, t);
    if (!a || a.selectable === !1 || a.kind === Y.Boolean || a.kind === Y.Custom) return !1;
    const c = Jt(a, {
      columnEditable: mn.current.has(n.key),
      gridReadOnly: !!ie.current
    });
    return c === "editable" || c === "action" ? !1 : ((f = ne.current) == null ? void 0 : f.call(ne, t, n.key)) != null;
  }, []), ut = (On = Ye.current) == null ? void 0 : On.cell, q = ut ? ut[1] : null, K = ut && d[ut[0]] ? d[ut[0]].key : null, vn = C(K);
  vn.current = K;
  const wn = C(q);
  wn.current = q;
  const xn = Tr(Gt, q), Cn = C(xn);
  Cn.current = xn, V(() => {
    var e;
    (e = wt.current) == null || e.call(
      wt,
      q != null && K ? { row: q, colKey: K } : null
    );
  }, [q, K]);
  const Ut = v(() => {
    var n;
    if (!jn) return;
    const e = wn.current, o = vn.current;
    if (e == null || !o || te.current) {
      gn((r) => r && null);
      return;
    }
    const t = ((n = ne.current) == null ? void 0 : n.call(ne, e, o)) != null ? De(e, o) : null;
    gn((r) => t ? r && r.x === t.x && r.y === t.y && r.width === t.width && r.height === t.height ? r : t : r && null);
  }, [De]);
  V(() => {
    Ut();
  }, [Ut, q, K, X, l, d]), V(() => {
    at((e) => e && null), pe((e) => e && null);
  }, [l, i, X]);
  const En = b != null, Ho = b == null ? void 0 : b.mode;
  V(() => {
    if (!En) return;
    const e = Me ?? (typeof document < "u" ? document : null), o = (e == null ? void 0 : e.defaultView) ?? null;
    if (!e) return;
    const t = (f) => {
      const u = te.current;
      if (u) {
        if (f.key === "Escape") {
          f.preventDefault(), f.stopPropagation(), L({ restoreFocus: !0 });
          return;
        }
        f.key === " " && u.mode === "hold" && (f.preventDefault(), f.stopPropagation());
      }
    }, n = (f) => {
      const u = te.current;
      f.key === " " && (u == null ? void 0 : u.mode) === "hold" && (f.preventDefault(), f.stopPropagation(), L({ restoreFocus: !1 }));
    }, r = (f) => {
      var k, x;
      const u = f.target;
      u && ((k = Ze.current) != null && k.contains(u) || (x = yt.current) != null && x.contains(u) || L({ restoreFocus: !1 }));
    }, a = () => L({ restoreFocus: !1 }), c = (f) => {
      var x;
      const u = te.current;
      if (!u || u.mode !== "pinned") return;
      const k = f.target;
      k && ((x = yt.current) != null && x.contains(k)) || L({ restoreFocus: !1 });
    };
    return e.addEventListener("keydown", t, !0), e.addEventListener("keyup", n, !0), e.addEventListener("focusin", r, !0), e.addEventListener("pointerdown", c, !0), o == null || o.addEventListener("blur", a), () => {
      e.removeEventListener("keydown", t, !0), e.removeEventListener("keyup", n, !0), e.removeEventListener("focusin", r, !0), e.removeEventListener("pointerdown", c, !0), o == null || o.removeEventListener("blur", a);
    };
  }, [En, Ho, Me, L]), V(() => {
    var o;
    if (!b) return;
    if (((o = ne.current) == null ? void 0 : o.call(ne, b.row, b.colKey)) == null) {
      L({ restoreFocus: !1 });
      return;
    }
    const e = De(b.row, b.colKey);
    if (!e) {
      L({ restoreFocus: !1 });
      return;
    }
    (e.x !== b.bounds.x || e.y !== b.bounds.y || e.width !== b.bounds.width || e.height !== b.bounds.height) && at({ ...b, bounds: e });
  }, [b, De, L]);
  const kn = oe(() => {
    const e = /* @__PURE__ */ new Map();
    for (const o of Ee ?? []) {
      const t = d.findIndex((n) => n.key === o.colKey);
      t >= 0 && e.set(`${t}:${o.row}`, { node: o.node, passthrough: o.passthrough, bleed: o.bleed });
    }
    return e;
  }, [Ee, d]), zt = v(() => {
    Fe.current = gt, bt(gt), T && mt.delete(T);
  }, [T]), tt = v((e, o) => {
    var a, c;
    const t = d.findIndex((f) => f.key === o);
    if (t < 0 || e < 0) return;
    const r = {
      current: { cell: [t, e], range: { x: t, y: e, width: 1, height: 1 }, rangeStack: [] },
      columns: At.empty(),
      rows: At.empty()
    };
    Fe.current = r, bt(r), T && mt.set(T, r), (a = _.current) == null || a.focus(), (c = _.current) == null || c.scrollTo(t, e, "vertical");
  }, [d, T]);
  V(() => {
    if (Ke)
      return Ke.current = {
        openCellEditor: (e, o) => {
          var n;
          const t = d.findIndex((r) => r.key === o);
          t >= 0 && ((n = _.current) == null || n.openCellEditor(t, e));
        },
        getCellBounds: (e, o) => {
          var n;
          const t = d.findIndex((r) => r.key === o);
          return t >= 0 ? (n = _.current) == null ? void 0 : n.getBounds(t, e) : void 0;
        },
        selectCell: tt,
        clearSelection: zt,
        openPeek: (e, o) => {
          st(e, o, "pinned");
        },
        closePeek: () => L({ restoreFocus: !0 })
      }, () => {
        Ke.current = null;
      };
  }, [Ke, d, tt, zt, st, L]);
  const Io = v(
    (e, o) => kn.get(`${e}:${o}`) ?? null,
    [kn]
  ), Et = oe(() => {
    const e = /* @__PURE__ */ new Map();
    for (const [o, t] of Object.entries(Pe ?? {})) {
      const n = d.findIndex((r) => r.key === o);
      n >= 0 && e.set(n, t);
    }
    return e;
  }, [Pe, d]), Ro = v(
    (e) => Et.get(e) ?? null,
    [Et]
  ), Lo = v((e, o, t) => {
    var r;
    const n = (r = d[t]) == null ? void 0 : r.key;
    n && Number.isFinite(o) && (_e == null || _e(n, Math.max(40, Math.round(o))));
  }, [d, _e]), kt = oe(() => d.map((e) => e.key), [d]), Go = v((e, o) => {
    const t = Jn(kt, e, o);
    t && (ke == null || ke(t.fromKey, t.toKey));
  }, [kt, ke]), Oo = v((e, o) => {
    const t = Jn(kt, e, o);
    return t ? Ne ? Ne(t.fromKey, t.toKey) !== !1 : !0 : !1;
  }, [kt, Ne]), Bo = v((e) => {
    var c, f;
    const o = e == null ? void 0 : e.location, t = (e == null ? void 0 : e.kind) === "cell" && o && o[1] >= 0 && o[1] < Z.current.length ? { col: o[0], row: o[1] } : null, n = et.current;
    if ((n == null ? void 0 : n.col) === (t == null ? void 0 : t.col) && (n == null ? void 0 : n.row) === (t == null ? void 0 : t.row)) return;
    if (et.current = t, t && ct.current && !te.current) {
      const u = (c = Re.current[t.col]) == null ? void 0 : c.key, k = u ? ct.current(t.row, u) : null, x = Mt(k), $ = Sr();
      if (x.items.length > 0 && $ !== "touch" && $ !== "pen") {
        const y = De(t.row, u);
        y && pe((S) => S && S.row === t.row && S.colKey === u && S.summary.text === x.text && S.bounds.x === y.x && S.bounds.y === y.y && S.bounds.width === y.width && S.bounds.height === y.height ? S : { row: t.row, colKey: u, bounds: y, summary: x });
      } else
        pe((y) => y && null);
    } else
      pe((u) => u && null);
    if (he === "none") return;
    const r = /* @__PURE__ */ new Map(), a = (u, k) => {
      u >= 0 && u < d.length && k >= 0 && r.set(`${u}:${k}`, { cell: [u, k] });
    };
    if (he === "cell")
      n && a(n.col, n.row), t && a(t.col, t.row);
    else {
      const u = /* @__PURE__ */ new Set();
      n && u.add(n.row), t && u.add(t.row);
      for (const k of u) for (let x = 0; x < d.length; x++) a(x, k);
    }
    r.size && ((f = _.current) == null || f.updateCells([...r.values()]));
  }, [d.length, he, De]);
  V(() => {
    if (et.current = null, !_.current) return;
    const e = [];
    for (let o = 0; o < l.length; o++)
      for (let t = 0; t < d.length; t++) e.push({ cell: [t, o] });
    e.length && _.current.updateCells(e);
  }, [he, l.length, d.length]);
  const Tn = v(([e, o]) => {
    var je, ue;
    const t = d[e], n = Z.current[o];
    if (!t || !n) return Fr({ readonly: !0 });
    const r = Ct.current(t, n, o), a = !!ie.current, c = Jt(r, {
      columnEditable: w.has(t.key),
      gridReadOnly: a
    }), f = a ? { ...r, readonly: !0, allowOverlay: !1 } : c !== "editable" ? { ...r, allowOverlay: !1 } : r, u = $r(f, c), k = et.current, x = Wr(
      he,
      k ? [k.col, k.row] : null,
      e,
      o
    ), $ = u.themeOverride ?? {}, y = $.bgCell !== void 0 || $.bgCellMedium !== void 0, S = (U, O) => Nr(U, O), I = (U) => S(u, U), Ie = x ? Se.editableHoverBg : Se.editableBg, R = x ? Se.calculatedHoverBg : Se.calculatedBg, G = ((je = ze.current) == null ? void 0 : je.call(ze, n, o)) ?? !1 ? oo(fe) : null, ee = (J == null ? void 0 : J(o)) ?? (G ? {
      bgCell: G.bgCell,
      bgCellMedium: G.bgCellMedium,
      textDark: G.textDark,
      textMedium: G.textMedium,
      textLight: G.textLight
    } : void 0), W = (U) => {
      if (!ee) return U;
      const O = U.themeOverride ?? {}, dt = ee.bgCell !== void 0 || ee.bgCellMedium !== void 0, Vt = { ...ee, ...O }, $n = dt && !y;
      if ($n) {
        const Un = ee.bgCell ?? ee.bgCellMedium, Qt = x ? ee.bgCellMedium ?? Un : Un, zn = ee.bgCellMedium ?? Qt;
        Qt !== void 0 && (Vt.bgCell = Qt), zn !== void 0 && (Vt.bgCellMedium = zn);
      }
      const Wn = { ...U, themeOverride: Vt };
      return $n && delete Wn.glideRoleBg, Wn;
    };
    if (u.kind === Y.Custom) {
      if (Ar(u))
        return W(c === "editable" && !y ? I(Ie) : u);
      if (Zn(u) || eo(u))
        return W(x && c === "action" && !y ? I(Se.readonlyHoverBg) : u);
      if (Ft(u)) {
        const U = ((ue = d[u.span ? u.span[0] : e]) == null ? void 0 : ue.key) ?? t.key, O = to(u, () => tt(o, U));
        return W(c === "editable" ? y ? O : S(O, Ie) : c === "calculated" ? y ? O : S(O, R) : c === "read-only" && x ? y ? O : S(O, Se.readonlyHoverBg) : O);
      }
      return W(u);
    }
    return W(c === "editable" ? y ? u : I(Ie) : c === "calculated" ? y ? u : I(R) : c === "read-only" && x ? y ? u : I(Se.readonlyHoverBg) : u);
  }, [d, s, Se, w, he, tt, J, fe]), Po = v((e, o) => {
    var ee, W, je, ue, U;
    const { ctx: t, rect: n, theme: r } = e, a = (ee = Re.current[e.col]) == null ? void 0 : ee.key, c = a && ct.current ? ct.current(e.row, a) : null, f = c && c.length > 0 ? Mt(c) : null, u = ((W = vt.current) == null ? void 0 : W.call(vt, e.row)) ?? !1;
    xr({
      focusMode: Wt.current,
      focusRow: Wt.current ? Cn.current : null,
      row: e.row,
      highlighted: !!e.highlighted,
      priority: u || !!(f != null && f.hasErrors)
    }) && (t.save(), t.fillStyle = Cr(xt.current), t.fillRect(n.x, n.y, n.width, n.height), t.restore());
    const x = ((je = e.cell) == null ? void 0 : je.kind) === Y.Text || ((ue = e.cell) == null ? void 0 : ue.kind) === Y.Number, $ = f != null && f.primary && x && n.width >= Xn + 12 ? Xn : 0;
    if ($ > 0 ? (t.save(), t.beginPath(), t.rect(n.x, n.y, n.width - $, n.height), t.clip(), o(), t.restore(), Er(
      t,
      { rect: n, theme: r, hoverAmount: e.hoverAmount, highlighted: e.highlighted },
      f,
      xt.current
    )) : o(), e.row < 0 || e.col < 0) return;
    const y = Z.current[e.row];
    if (!y || !((U = ze.current) != null && U.call(ze, y, e.row))) return;
    const S = oo(xt.current), I = e.col === 0, Ie = e.col === Re.current.length - 1, R = 2.5, ye = n.x + (I ? R : 0), G = n.x + n.width - (Ie ? R : 0);
    t.save(), t.strokeStyle = S.outline, t.lineWidth = 1, t.setLineDash([4, 3]), t.beginPath(), t.moveTo(ye, n.y + R), t.lineTo(G, n.y + R), t.moveTo(ye, n.y + n.height - R), t.lineTo(G, n.y + n.height - R), I && (t.moveTo(n.x + R, n.y + R), t.lineTo(n.x + R, n.y + n.height - R)), Ie && (t.moveTo(n.x + n.width - R, n.y + R), t.lineTo(n.x + n.width - R, n.y + n.height - R)), t.stroke(), t.restore();
  }, []), No = v((e, o) => {
    const { ctx: t, rect: n, column: r, columnIndex: a, theme: c } = e, f = d[a];
    if (!f) return o();
    const u = f.align ?? "left", k = u === "center", x = u === "right", $ = Et.has(a);
    if (!(k || x || re || $)) return o();
    const S = t.globalAlpha;
    t.fillStyle = e.isSelected || e.hasSelectedCell ? c.bgHeaderHasFocus : c.bgHeader, t.fillRect(n.x, n.y, n.width, n.height), e.hoverAmount > 0 && (t.globalAlpha = e.hoverAmount, t.fillStyle = c.bgHeaderHovered, t.fillRect(n.x, n.y, n.width, n.height)), t.globalAlpha = S;
    const I = $ ? 18 : 0;
    t.save(), t.fillStyle = e.isSelected || e.hasSelectedCell ? c.textDark : c.textHeader, t.textAlign = k ? "center" : x ? "right" : "left", t.textBaseline = "middle", t.beginPath(), t.rect(n.x, n.y, n.width - I, n.height), t.clip();
    const Ie = k ? n.x + (n.width - I) / 2 : x ? n.x + n.width - I - 6 : n.x + 6, R = String(r.title);
    if (!re)
      t.fillText(R, Ie, n.y + n.height / 2);
    else {
      const ye = [];
      let G = "";
      const ee = n.width - 8 - I;
      for (const ue of R.split(/\s+/)) {
        const U = G ? `${G} ${ue}` : ue;
        if (t.measureText(U).width <= ee) {
          G = U;
          continue;
        }
        G && (ye.push(G), G = "");
        let O = "";
        for (const dt of ue)
          O && t.measureText(O + dt).width > ee ? (ye.push(O), O = dt) : O += dt;
        G = O;
      }
      G && ye.push(G);
      const W = Math.min(14, n.height / Math.max(1, ye.length)), je = n.y + n.height / 2 - (ye.length - 1) * W / 2;
      ye.forEach((ue, U) => t.fillText(ue, Ie, je + U * W));
    }
    t.restore();
  }, [d, re, Et]), _o = v((e, o) => {
    Q == null || Q(e, o);
    const [t, n] = e, r = d[t], a = Z.current[n];
    if (!r || !a) return;
    const c = s(r, a, n);
    !Dr(c) && !Ft(c) || requestAnimationFrame(() => {
      var f;
      return (f = _.current) == null ? void 0 : f.updateCells([{ cell: e }]);
    });
  }, [d, s, Q]), Ko = v((e, o) => {
    var u, k, x, $, y;
    pe(null), te.current && L({ restoreFocus: !1 });
    const [t, n] = e, r = d[t], a = Z.current[n], c = r && a ? s(r, a, n) : null;
    if (!Zt(c)) return;
    const f = c && !ie.current ? eo(c) ? c.data.buttons[0] : Zn(c) ? c.data : void 0 : void 0;
    if (f) {
      no(e, f.label), (u = f.onActivate) == null || u.call(f), (k = _.current) == null || k.updateCells([{ cell: e }]), F == null || F(e, o);
      return;
    }
    if (c && Ft(c) && Jt(c, {
      columnEditable: w.has(r.key),
      gridReadOnly: !!ie.current
    }) !== "editable" && c.data.action) {
      const I = to(c, () => tt(n, r.key));
      no(e, c.data.action.label), ($ = (x = I.data.action) == null ? void 0 : x.onActivate) == null || $.call(x), (y = _.current) == null || y.updateCells([{ cell: e }]), F == null || F(e, o);
      return;
    }
    $t.onCellActivated(), F == null || F(e, o);
  }, [d, s, F, $t, w, tt, L]), He = v((e) => {
    if (ie.current) return;
    const o = [];
    for (const t of e) {
      if (!w.has(t.colKey)) continue;
      const n = Z.current[t.row];
      if (!n) continue;
      const r = d.find((c) => c.key === t.colKey);
      if (!r) continue;
      const a = Ct.current(r, n, t.row);
      Zt(a) && Ur(a, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && o.push({ row: t.row, colKey: t.colKey, value: t.val });
    }
    o.length > 0 && h(o);
  }, [d, w, h]), Le = v(
    () => Hr(Fe.current, l.length, d.length),
    [l.length, d.length]
  ), $o = v((e) => {
    if (ie.current) return !1;
    const o = (n) => {
      if (n.kind === Y.Text) return n.data;
      if (n.kind === Y.Boolean) return String(n.data);
      const r = _r(n);
      return r !== void 0 ? r : null;
    }, t = e.length === 1 ? o(e[0].value) : null;
    if (t !== null) {
      const n = Le();
      if (n && n.width * n.height > 1) {
        const r = Ir(n, d, t);
        if (r.length > 1)
          return He(r), !0;
      }
    }
    return He(e.map((n) => {
      var r;
      return {
        row: n.location[1],
        colKey: ((r = d[n.location[0]]) == null ? void 0 : r.key) ?? "",
        val: o(n.value) ?? ""
      };
    })), !0;
  }, [d, He, Le]), Yt = v((e, o) => {
    var n, r;
    if (ie.current) return !1;
    const t = Rr(
      [e[0], e[1]],
      o,
      Z.current.length,
      d,
      (r = (n = Fe.current) == null ? void 0 : n.current) == null ? void 0 : r.range
    );
    return He(t), !1;
  }, [d, He]), Tt = v((e, o) => {
    const t = d[o], n = Z.current[e];
    return !t || !n ? !0 : Zt(s(t, n, e));
  }, [d, s]), Sn = v(async () => {
    const e = Le();
    if (!e) return;
    const o = Lr(l, d, e, Tt);
    o.length > 0 && await ro(o), Ae(null);
  }, [l, d, Tt, Le]), Mn = v(async () => {
    if (ie.current) {
      Ae(null);
      return;
    }
    const e = Le();
    if (!e) return;
    const { text: o, committers: t } = Gr(l, d, e, Tt);
    o.length > 0 && (await ro(o), He(t.map((n) => ({ ...n, val: "" })))), Ae(null);
  }, [l, d, He, Tt, Le]), Wo = v(() => {
    if (ie.current) {
      Ae(null);
      return;
    }
    const e = Le();
    e && (He(Or(e, d, w)), Ae(null));
  }, [d, w, He, Le]), Fn = v(() => {
    var t;
    const e = Fe.current;
    let o = (t = e.current) == null ? void 0 : t.cell;
    if (!o && e.rows.length > 0) {
      for (let n = 0; n < Z.current.length; n++)
        if (e.rows.hasIndex(n)) {
          o = [0, n];
          break;
        }
    }
    return o ?? null;
  }, []), St = v((e) => {
    if (ie.current) return;
    const o = Fn();
    o && Yt(o, Br(e));
  }, [Fn, Yt]), An = v(async () => {
    const e = await fi();
    e && St(e), Ae(null);
  }, [St]);
  hi(v((e) => {
    Ce || St(e);
  }, [Ce, St]));
  const Dn = C({ copy: () => {
  }, cut: () => {
  }, paste: () => {
  } });
  Dn.current = { copy: Sn, cut: Mn, paste: An }, V(() => {
    if (Ce) return;
    const e = Me ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const o = (n) => n instanceof HTMLElement ? n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.isContentEditable : !1, t = (n) => {
      if (!(n.metaKey || n.ctrlKey) || n.shiftKey || n.altKey) return;
      const r = n.key.toLowerCase();
      if (r !== "c" && r !== "x" && r !== "v" || o(n.target)) return;
      n.preventDefault(), n.stopPropagation();
      const a = Dn.current;
      r === "c" ? a.copy() : r === "x" ? a.cut() : a.paste();
    };
    return e.addEventListener("keydown", t, !0), () => e.removeEventListener("keydown", t, !0);
  }, [Me, Ce]);
  const Uo = v((e, o) => {
    var r, a;
    o.preventDefault();
    const [t, n] = e;
    n < 0 || n >= Z.current.length || (pe(null), te.current && L({ restoreFocus: !1 }), Ae({
      x: (((r = o.bounds) == null ? void 0 : r.x) ?? 0) + (o.localEventX ?? 0),
      y: (((a = o.bounds) == null ? void 0 : a.y) ?? 0) + (o.localEventY ?? 0),
      row: n,
      col: t
    }));
  }, [L]), jt = ((Bn = Ye.current) == null ? void 0 : Bn.range) !== void 0 || Ye.rows.length > 0 || Ye.columns.length > 0, zo = v((e) => {
    bt(e), T && mt.set(T, e);
  }, [T]), Yo = oe(
    () => [
      ...li,
      ...Pr,
      ...we ?? []
    ],
    [we]
  ), Xt = b && de ? de(b.row, b.colKey) ?? null : null, jo = b && Je ? Je(b.row, b.colKey) : null, Hn = Mt(jo), Xo = b ? ((Pn = d.find((e) => e.key === b.colKey)) == null ? void 0 : Pn.label) ?? b.colKey : "", qo = b ? (Ue == null ? void 0 : Ue(b.row, b.colKey)) ?? `${Xo || "Cell"} preview` : "", Vo = q != null && K && Je ? Je(q, K) : null, In = Mt(Vo), Rn = K ? ((Nn = d.find((e) => e.key === K)) == null ? void 0 : Nn.label) ?? K : "", Qo = q != null && K != null && (de == null ? void 0 : de(q, K)) != null, Jo = jn && !b && Qo && be != null, Zo = q != null && K && Ue ? Ue(q, K) : "Preview selected cell", er = se ? ((_n = d.find((e) => e.key === se.colKey)) == null ? void 0 : _n.label) ?? se.colKey : "", qt = le ? ((Kn = d[le.col]) == null ? void 0 : Kn.key) ?? null : null, Ln = le && qt && (de == null ? void 0 : de(le.row, qt)) != null ? { row: le.row, colKey: qt } : null, nt = (Me == null ? void 0 : Me.defaultView) ?? (typeof window < "u" ? window : null), tr = (nt == null ? void 0 : nt.innerWidth) ?? 1024, nr = (nt == null ? void 0 : nt.innerHeight) ?? 768, or = be ? Math.min(Math.max(8, be.x + be.width - 78), Math.max(8, tr - 86)) : 0, Gn = be ? be.y + be.height + 4 : 0, rr = be ? Gn + 34 <= nr - 8 ? Gn : Math.max(8, be.y - 36) : 0;
  return /* @__PURE__ */ ft(
    "div",
    {
      ref: Ze,
      className: `relative ${ce}`,
      ...ae ? { [ae]: "" } : {},
      ...mo ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": fe,
      "data-glide-height-mode": z,
      ...z !== "fill" && !To ? { "data-glide-fit": "" } : {},
      style: {
        ...pt ? { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 } : null,
        "--glide-dom-hover-bg": Se.readonlyHoverBg,
        "--glide-dom-accent": Te.accentColor,
        // The header face, for real DOM header controls (they cover the canvas).
        "--glide-header-bg": Te.bgHeader,
        "--glide-header-fg": Te.textHeader,
        "--glide-header-fg-selected": Te.textHeaderSelected,
        "--glide-header-hover-bg": Te.bgHeaderHovered,
        "--glide-header-focus-bg": Te.bgHeaderHasFocus
      },
      onBlur: (e) => {
        var n, r, a;
        const o = e.relatedTarget, t = !!o && (((n = Ze.current) == null ? void 0 : n.contains(o)) || ((r = lt.current) == null ? void 0 : r.contains(o)) || ((a = yt.current) == null ? void 0 : a.contains(o)));
        te.current && !t && L({ restoreFocus: !1 }), t || pe((c) => c && null), fo && (t || zt());
      },
      onKeyDownCapture: (e) => {
        var n, r, a, c, f, u, k, x, $;
        if (Be) {
          const y = e.target, S = (n = y == null ? void 0 : y.closest) == null ? void 0 : n.call(y, 'input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="listbox"]'), I = (a = (r = Fe.current) == null ? void 0 : r.current) == null ? void 0 : a.cell;
          if (!S && I && Be(I, e.key, e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        if (e.key === " " && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const y = e.target;
          if (!(y != null && y.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"], [data-glide-dom-cell]'))) {
            if (!te.current) {
              const S = (f = (c = Fe.current) == null ? void 0 : c.current) == null ? void 0 : f.cell;
              if (S && Do(S)) {
                const I = Re.current[S[0]];
                if (I) {
                  e.preventDefault(), e.stopPropagation(), st(S[1], I.key, "hold");
                  return;
                }
              }
            }
          }
        }
        if (e.key !== "Enter" || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const o = (k = (u = Fe.current) == null ? void 0 : u.current) == null ? void 0 : k.cell;
        if (!o) return;
        const t = Tn(o);
        !Ft(t) || !t.data.action || (e.preventDefault(), e.stopPropagation(), ($ = (x = t.data.action).onActivate) == null || $.call(x), requestAnimationFrame(() => {
          var y;
          return (y = _.current) == null ? void 0 : y.updateCells([{ cell: o }]);
        }));
      },
      onKeyUpCapture: (e) => {
        var o;
        e.key === " " && ((o = te.current) == null ? void 0 : o.mode) === "hold" && (e.preventDefault(), e.stopPropagation(), L({ restoreFocus: !1 }));
      },
      onPointerLeave: () => {
        var t;
        const e = et.current;
        if (et.current = null, pe((n) => n && null), e == null || he === "none") return;
        const o = [];
        if (he === "cell") o.push({ cell: [e.col, e.row] });
        else for (let n = 0; n < d.length; n++) o.push({ cell: [n, e.row] });
        (t = _.current) == null || t.updateCells(o);
      },
      children: [
        /* @__PURE__ */ E(
          "div",
          {
            ref: po,
            style: {
              touchAction: "none",
              ...pt ? { flex: "1 1 0%", minHeight: 0 } : null
            },
            children: l.length === 0 && p && !ot ? /* @__PURE__ */ E("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: p }) : X > 0 ? /* @__PURE__ */ E(
              cr,
              {
                ref: _,
                getDomCell: Ee && Ee.length > 0 ? Io : void 0,
                getDomHeaderCell: Pe && Object.keys(Pe).length > 0 ? Ro : void 0,
                domCellBottomInset: ot && nn ? rt : 0,
                width: Math.max(120, Math.floor(X) - 1),
                height: ko,
                columns: yo,
                rows: l.length,
                getCellContent: Tn,
                onCellsEdited: $o,
                onPaste: Yt,
                provideEditor: Mo,
                ...$t,
                onCellActivated: Ko,
                getCellsForSelection: !0,
                getStickyRowAncestors: D,
                getStickyRowPush: j,
                gridSelection: Ye,
                onGridSelectionChange: zo,
                theme: go,
                tableOutline: Xe,
                onVisibleRegionChanged: (e, o, t, n) => {
                  bn.current = {
                    x: e.x,
                    y: e.y,
                    width: e.width,
                    height: e.height,
                    freezeRegions: n == null ? void 0 : n.freezeRegions
                  };
                  const r = te.current;
                  if (r) {
                    const a = De(r.row, r.colKey);
                    a ? (a.x !== r.bounds.x || a.y !== r.bounds.y || a.width !== r.bounds.width || a.height !== r.bounds.height) && at({ ...r, bounds: a }) : L({ restoreFocus: !1 });
                  }
                  Ut(), pe((a) => a && null);
                },
                rowHeight: rt,
                ...ge ? {
                  getRowDetailHeight: Pt,
                  getRowDetailKey: me,
                  renderRowDetail: wo,
                  onRowDetailHeights: xo,
                  detailLayoutRevision: Eo
                } : {},
                headerHeight: it,
                drawHeader: No,
                drawCell: Po,
                ...ke ? { onColumnMoved: Go } : {},
                ...Ne ? { onColumnProposeMove: Oo } : {},
                ..._e ? { onColumnResize: Lo } : {},
                onCellClicked: _o,
                onItemHovered: Bo,
                onCellContextMenu: Uo,
                customRenderers: Yo,
                editOnType: !0,
                rangeSelect: "rect",
                cellActivationBehavior: "double-click",
                fillHandle: xe && !m,
                portalElementRef: lt,
                minColumnWidth: 1,
                maxColumnWidth: 1e4,
                overscrollY: qe,
                freezeColumns: Ht,
                smoothScrollX: on,
                smoothScrollY: on,
                ...It ? { rowMarkers: It } : {},
                ...ot ? {
                  trailingRowOptions: { hint: uo ?? "Add row", sticky: nn },
                  onRowAppended: () => {
                    ot();
                  }
                } : {}
              }
            ) : /* @__PURE__ */ E("div", { style: { height: dn } })
          }
        ),
        /* @__PURE__ */ E("div", { "aria-live": "polite", "data-glide-annotation-live": "", style: ui, children: In.items.length > 0 ? `${Rn ? `${Rn}: ` : ""}${In.text}` : "" }),
        Jo && be && /* @__PURE__ */ ft(
          "button",
          {
            type: "button",
            "data-glide-peek-trigger": "",
            "aria-label": Zo,
            style: {
              position: "fixed",
              left: or,
              top: rr,
              zIndex: 9998
            },
            className: "inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-[11px] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
            onPointerDown: (e) => e.stopPropagation(),
            onClick: (e) => {
              e.stopPropagation(), q != null && K && st(q, K, "pinned");
            },
            children: [
              /* @__PURE__ */ E(Yn, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              "Preview"
            ]
          }
        ),
        /* @__PURE__ */ ft(
          qn,
          {
            open: !!b && !!Xt,
            anchorRect: b ? { left: b.bounds.x, top: b.bounds.y, width: b.bounds.width, height: b.bounds.height } : null,
            anchorRef: Ze,
            label: qo,
            interactive: (b == null ? void 0 : b.mode) === "pinned",
            onClose: () => L({ restoreFocus: !0 }),
            dataAttr: "data-glide-peek",
            testId: "glide-peek-overlay",
            panelRef: yt,
            mode: fe,
            children: [
              Hn.items.length > 0 && /* @__PURE__ */ E("div", { className: Xt ? "mb-2 border-b border-[color:var(--ui-border)] pb-2" : "", children: /* @__PURE__ */ E(Vn, { summary: Hn, compact: !0 }) }),
              Xt
            ]
          }
        ),
        /* @__PURE__ */ E(
          qn,
          {
            open: !!se && !b,
            anchorRect: se ? {
              left: se.bounds.x,
              top: se.bounds.y,
              width: se.bounds.width,
              height: se.bounds.height
            } : null,
            anchorRef: Ze,
            label: `Annotations for ${er}`,
            interactive: !1,
            dataAttr: "data-glide-annotation-hover",
            role: "tooltip",
            mode: fe,
            children: se && /* @__PURE__ */ E(Vn, { summary: se.summary, compact: !0 })
          }
        ),
        /* @__PURE__ */ ft(
          kr,
          {
            open: !!le,
            x: (le == null ? void 0 : le.x) ?? 0,
            y: (le == null ? void 0 : le.y) ?? 0,
            onClose: () => Ae(null),
            theme: fe,
            children: [
              Ln && /* @__PURE__ */ ft(ir, { children: [
                /* @__PURE__ */ E(
                  ht,
                  {
                    onClick: () => {
                      const e = Ln;
                      Ae(null), st(e.row, e.colKey, "pinned");
                    },
                    icon: /* @__PURE__ */ E(Yn, { className: "w-3.5 h-3.5" }),
                    children: "Preview"
                  }
                ),
                /* @__PURE__ */ E(Qn, {})
              ] }),
              /* @__PURE__ */ E(ht, { onClick: () => void Sn(), icon: /* @__PURE__ */ E(sr, { className: "w-3.5 h-3.5" }), disabled: !jt, children: "Copy" }),
              /* @__PURE__ */ E(ht, { onClick: () => void An(), icon: /* @__PURE__ */ E(ur, { className: "w-3.5 h-3.5" }), disabled: m || Ce, children: "Paste" }),
              /* @__PURE__ */ E(ht, { onClick: Wo, icon: /* @__PURE__ */ E(dr, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !jt || m, children: "Clear" }),
              /* @__PURE__ */ E(Qn, {}),
              /* @__PURE__ */ E(ht, { onClick: () => void Mn(), icon: /* @__PURE__ */ E(fr, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !jt || m, children: "Cut" })
            ]
          }
        )
      ]
    }
  );
};
export {
  Fi as GLIDE_ANNOTATION_FILL_GUARD,
  Ai as GLIDE_ANNOTATION_KINDS,
  Xn as GLIDE_ANNOTATION_LANE,
  Di as GLIDE_ANNOTATION_SEVERITIES,
  vr as GLIDE_DEFAULT_FONT_SIZE,
  yr as GLIDE_DEFAULT_HEADER_HEIGHT,
  br as GLIDE_DEFAULT_ROW_HEIGHT,
  Hi as GLIDE_FOCUS_QUIET_FILL,
  Ii as GlideAnnotationIcon,
  Vn as GlideAnnotationSummaryView,
  qn as GlidePeekOverlay,
  Ei as GlideSheet,
  Ri as GlideTableSection,
  Si as GridCellKind,
  Vi as PENDING_DRAFT_ROW_FLAG,
  Qi as PENDING_DRAFT_ROW_KEY,
  Li as RowDisclosureButton,
  Ji as composePendingDraftRows,
  Gi as createPendingDraftRows,
  Er as drawGlideAnnotationLane,
  Oi as formatGlideAnnotationCount,
  Bi as glideAnnotationColor,
  Pi as glideAnnotationLaneGeometry,
  Ni as glideAnnotationSeverity,
  Cr as glideFocusQuietFill,
  pr as glideVerticalMetrics,
  xr as isGlideFocusQuietRow,
  Zi as isPendingDraftRow,
  _i as normalizeGlideAnnotationCount,
  el as normalizePendingDraftValidation,
  $i as pendingDraftActionCell,
  tl as pendingDraftKeyOf,
  oo as pendingDraftRowPalette,
  Wi as pendingDraftRowTheme,
  Ui as pendingDraftTextCell,
  Tr as resolveGlideFocusRow,
  zi as seededTextCell,
  Yi as staticCell,
  Mt as summarizeGlideAnnotations,
  nl as summarizePendingDraftIssues,
  ji as textCell,
  ol as withGlideCellSelectable,
  Xi as withGlideCellTint
};
