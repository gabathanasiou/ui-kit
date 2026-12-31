"use client";
import { jsx as k, jsxs as Ge, Fragment as dr } from "react/jsx-runtime";
import { useMemo as se, useRef as C, useEffect as Q, useState as Be, useCallback as w, useLayoutEffect as fr } from "react";
import { getDefaultTheme as hr, GridCellKind as Y, TextCellEntry as gr, CompactSelection as Rt, DataEditorWithDomCells as mr } from "@glideapps/glide-data-grid";
import { GridCellKind as Ii } from "@glideapps/glide-data-grid";
import { Eye as Yn, Copy as pr, ClipboardPaste as br, Trash2 as yr, Scissors as vr } from "lucide-react";
import { u as tn, a as co, P as xr, M as wr, b as Cr, c as Er, I as Xn, s as Mt, i as kr, g as Tr, G as qn, d as Sr, e as Vn, f as Qn, C as Mr, h as ht, j as Jn, r as Ar, k as Fr } from "./chunks/RowDisclosure-CX_-Y4aX.js";
import { l as Bi, m as Gi, n as Ni, o as Pi, p as _i, R as Oi, q as Ki, t as $i, v as Wi, w as Ui, x as zi, y as ji } from "./chunks/RowDisclosure-CX_-Y4aX.js";
import { B as ao, D as uo, E as Rr, F as Zn, H as Dr, n as Hr, l as eo, m as to, k as At, z as no, h as Ir, v as oo, I as Lr, J as Br, L as Gr, M as Nr, N as Pr, O as _r, Q as Or, f as Kr, y as $r, c as Wr } from "./chunks/pendingDraftCells-CAaR_Fts.js";
import { s as Xi, t as qi, u as Vi, R as Qi, S as Ji, T as Zi, x as el } from "./chunks/pendingDraftCells-CAaR_Fts.js";
import { l as Ur, r as Zt, w as zr, h as jr, p as ro, j as en, i as Yr, D as Xr, n as qr } from "./chunks/roles-D7gkMzdR.js";
import { P as nl, m as ol, o as rl, q as il, s as ll, t as sl, u as cl, k as al } from "./chunks/roles-D7gkMzdR.js";
function fo(i = "light") {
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
function Vr(i = "zinc") {
  switch (i) {
    case "blue":
      return "#2563eb";
    case "emerald":
      return "#059669";
    default:
      return "#52525b";
  }
}
function Qr(i = {}) {
  const { fontSize: l = 12, mode: s = "light", accent: f = "#2563eb", overrides: b } = i, p = hr(), g = s === "light";
  return {
    ...p,
    accentColor: f,
    accentFg: "#ffffff",
    accentLight: g ? "#dbeafe" : "#3f3f46",
    textDark: g ? "#18181b" : "#ffffff",
    textMedium: g ? "#71717a" : "#a1a1aa",
    textLight: g ? "#a1a1aa" : "#71717a",
    textBubble: g ? "#18181b" : "#ffffff",
    bgIconHeader: g ? "#ffffff" : "#27272a",
    fgIconHeader: g ? "#52525b" : "#a1a1aa",
    textHeader: g ? "#71717a" : "#a1a1aa",
    textHeaderSelected: "#ffffff",
    bgCell: g ? "#ffffff" : "#18181b",
    bgCellMedium: g ? "#fafafa" : "#1c1c1f",
    bgHeader: g ? "#ffffff" : "#27272a",
    bgHeaderHasFocus: g ? "#e4e4e7" : "#3f3f46",
    bgHeaderHovered: g ? "#f4f4f5" : "#3f3f46",
    bgBubble: g ? "#f4f4f5" : "#27272a",
    bgBubbleSelected: g ? "#dbeafe" : "#3f3f46",
    bgSearchResult: g ? "#fef08a" : "#713f12",
    borderColor: g ? "#e4e4e7" : "#3f3f46",
    drilldownBorder: g ? "#e4e4e7" : "#3f3f46",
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
    glideMutedFocusColor: g ? "#71717a" : "#a1a1aa",
    ...b
  };
}
function Jr(i = 12, l) {
  const s = tn(), f = (s == null ? void 0 : s.mode) ?? "light";
  return se(() => {
    const b = Vr((s == null ? void 0 : s.accent) ?? "zinc");
    return {
      theme: Qr({ fontSize: i, mode: f, accent: b, overrides: l }),
      cellColors: fo(f),
      mode: f
    };
  }, [f, s == null ? void 0 : s.accent, i]);
}
function Zr(i) {
  const l = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let f = 0;
  const b = (p) => {
    let g = l.get(p);
    g || (g = { current: null }, l.set(p, g));
    let A = s.get(p);
    return A || (A = (v) => {
      const { value: m, onChange: H, onFinishedEditing: L, isHighlighted: G, validatedSelection: J, initialValue: re } = v, Z = g.current, { cfg: F, align: ee, activation: ce, selectAllOnOpen: N, portal: R } = Z, S = C(m), K = C(!1), qe = C(null), te = (m == null ? void 0 : m.kind) === Y.Custom ? m.data : void 0, Ne = (te == null ? void 0 : te.kind) === "kit-action-field", Pe = String(Ne ? (te == null ? void 0 : te.value) ?? "" : (m == null ? void 0 : m.data) ?? ""), we = (D) => {
        var $e, Qe, We;
        const X = (($e = S.current) == null ? void 0 : $e.kind) === Y.Custom && ((Qe = S.current.data) == null ? void 0 : Qe.kind) === "kit-action-field" ? S.current : (m == null ? void 0 : m.kind) === Y.Custom && ((We = m.data) == null ? void 0 : We.kind) === "kit-action-field" ? m : null, Ve = X ? { ...X, copyData: D, data: { ...X.data, value: D, displayValue: D } } : { kind: Y.Text, data: D, displayData: D, allowOverlay: !0 };
        S.current = Ve, H(Ve);
      }, Ce = () => L(S.current), Ee = () => L(S.current, [1, 0]), _e = () => L(void 0, [0, 0]);
      if (Q(() => {
        if (ce < 0) return;
        Ne && re !== void 0 && we(re);
        const D = qe.current;
        D && (D.focus(), N ? D.select() : D.setSelectionRange(D.value.length, D.value.length));
      }, [ce]), F === null)
        return /* @__PURE__ */ k(
          gr,
          {
            style: ee ? { textAlign: ee } : void 0,
            highlight: G,
            autoFocus: (m == null ? void 0 : m.readonly) !== !0,
            disabled: (m == null ? void 0 : m.readonly) === !0,
            altNewline: !0,
            value: Pe,
            validatedSelection: J,
            onChange: (D) => we(D.target.value)
          }
        );
      if (F.kind === "text") {
        const D = (X) => we(F.uppercase ? X.toUpperCase() : X);
        return /* @__PURE__ */ k(
          "input",
          {
            ref: qe,
            className: "ui-input",
            value: Pe,
            style: {
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 0,
              background: "transparent",
              textAlign: F.align ?? ee,
              outline: "none"
            },
            placeholder: F.placeholder,
            onChange: (X) => D(X.target.value),
            onKeyDown: (X) => {
              if (X.key === "Enter" && !X.shiftKey) {
                X.preventDefault(), X.stopPropagation();
                const Ve = S.current;
                window.setTimeout(() => L(Ve), 0);
              }
            }
          }
        );
      }
      const ke = (m == null ? void 0 : m.kind) === Y.Custom ? m.data : void 0, Oe = F.seedValue ?? (ke ? ke.seedValue ?? ke.value ?? "" : (m == null ? void 0 : m.data) ?? ""), Ke = (D) => {
        K.current = !0, we(D[0] ?? "");
      };
      return /* @__PURE__ */ k("div", { style: { width: "100%", height: "100%" }, onKeyDown: (D) => D.stopPropagation(), children: /* @__PURE__ */ k(
        xr,
        {
          appearance: "inline",
          mode: "single",
          values: Oe ? [Oe] : [],
          items: F.items,
          groups: F.groups,
          resolveBy: F.resolveBy ?? "id",
          onChange: Ke,
          onExit: () => {
            K.current ? Ce() : _e();
          },
          onTabExit: () => Ee(),
          onEscape: () => {
            K.current = !1, _e();
          },
          placeholder: F.placeholder,
          style: { height: "100%" },
          defaultOpen: !0,
          autoFocus: !0,
          initialQuery: re,
          selectAllOnOpen: N,
          browse: F.browse,
          panelMinWidth: F.panelMinWidth,
          createLabel: F.createLabel,
          onCreateItem: F.onCreateItem,
          portalTarget: R,
          allowFreeText: !1
        }
      ) });
    }, s.set(p, A)), { Editor: A, box: g };
  };
  return (p) => {
    var Ee;
    const g = i();
    if (!g) return;
    const { readOnlyRef: A, columns: v, getValue: m, editors: H, getEditor: L, portalRef: G } = g, J = g.columnOffset ?? 0;
    if (A.current) return;
    const re = p == null ? void 0 : p.location, Z = (p == null ? void 0 : p.kind) === Y.Custom ? (Ee = p.data) == null ? void 0 : Ee.kind : void 0, F = Z === "kit-picker", ee = Z === "kit-action-field";
    if (!re || p.kind !== Y.Text && !F && !ee || p.readonly === !0) return;
    const [ce, N] = re, R = v[ce - J];
    if (!R) return;
    const S = R.key;
    let K = L ? L(N, S) : H == null ? void 0 : H[S];
    (K == null ? void 0 : K.kind) === "text" && K.align === void 0 && R.align && (K = { ...K, align: R.align });
    const qe = !K && (R.align === "center" || R.align === "right");
    if (!K && !qe && !ee) return;
    const te = String(m(N, S) ?? ""), Ne = String(F ? p.data.seedValue ?? p.data.value ?? "" : p.data ?? ""), Pe = te === Ne, { Editor: we, box: Ce } = b(S);
    return Ce.current = {
      cfg: K ?? null,
      align: R.align,
      activation: ++f,
      selectAllOnOpen: Pe,
      portal: G.current
    }, !K || K.kind === "text" ? { editor: we } : { editor: we, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function ei() {
  const i = co(), l = C(!1);
  return Q(() => {
    const s = i ?? (typeof document < "u" ? document : null), f = s == null ? void 0 : s.defaultView;
    if (!f) return;
    const b = (p) => {
      p.key === "Escape" && l.current && p.preventDefault();
    };
    return f.addEventListener("keydown", b, { capture: !0 }), () => f.removeEventListener("keydown", b, { capture: !0 });
  }, [i]), {
    onCellActivated: () => {
      l.current = !0;
    },
    onFinishedEditing: () => {
      l.current = !1;
    }
  };
}
const ti = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, ni = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function oi(i, l, s, f) {
  const b = ao(s), p = f.variant ?? "subtle", A = Math.max(14, l.height - 4 * 2), v = l.y + (l.height - A) / 2, m = l.x + 4, H = l.width - 8;
  if (H <= 0) return;
  let L = null, G = null, J = s.textDark;
  p === "primary" ? (L = s.accentColor, J = s.accentFg) : p === "outline" ? G = s.borderColor : p === "danger" ? (J = b ? "#fca5a5" : "#b91c1c", G = b ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : L = s.bgBubble, i.save(), i.globalAlpha = f.disabled ? 0.45 : 1, uo(i, m, v, H, A, 6), L && (i.fillStyle = L, i.fill()), f.hoverAmount > 0 && !f.disabled && (i.fillStyle = p === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", i.globalAlpha *= Math.min(1, f.hoverAmount), i.fill()), f.highlighted && !f.disabled && (i.strokeStyle = s.accentColor, i.globalAlpha = 0.55, i.lineWidth = 1.5, i.stroke(), i.globalAlpha = 1), G && (i.strokeStyle = G, i.lineWidth = 1, i.stroke());
  const re = Math.max(10, Math.min(12, A - 8));
  i.font = `600 ${re}px ${s.fontFamily}`, i.textBaseline = "middle";
  const Z = Math.min(14, A - 6), F = 5, ce = i.measureText(f.label).width + (f.icon ? Z + F : 0);
  let N = m + Math.max(6, (H - ce) / 2);
  const R = v + A / 2;
  f.icon && (Rr(i, f.icon, N, R - Z / 2, Z, J), N += Z + F), i.fillStyle = J, i.textAlign = "left", i.fillText(f.label, N, R), i.restore();
}
const ri = ({ value: i, onFinishedEditing: l }) => {
  const s = i == null ? void 0 : i.data, f = tn(), [b, p] = Be((s == null ? void 0 : s.value) ?? "");
  if (!s) return null;
  const g = (v) => {
    var m;
    v !== void 0 && ((m = s.onSubmit) == null || m.call(s, v)), l(v === void 0 ? void 0 : i);
  }, A = {
    value: b,
    onChange: p,
    triggerLabel: s.label,
    placeholder: s.placeholder ?? (s.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (f == null ? void 0 : f.mode) ?? "light",
    onCancel: () => g(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ k("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: s.mode === "search" ? /* @__PURE__ */ k(wr, { ...A, onSubmit: (v) => g(v), expandedWidth: 260 }) : /* @__PURE__ */ k(Cr, { ...A, variant: s.variant === "danger" ? "outline" : s.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (v) => g(v) }) });
};
function ii(i, l) {
  return {
    kind: Y.Custom,
    isMatch: (s) => {
      var f;
      return ((f = s.data) == null ? void 0 : f.kind) === i;
    },
    draw: l,
    needsHover: !0
  };
}
const li = {
  kind: Y.Custom,
  isMatch: (i) => {
    var l;
    return ((l = i.data) == null ? void 0 : l.kind) === "kit-badge";
  },
  draw: ({ ctx: i, rect: l, theme: s }, f) => {
    const b = f.data.tone ?? "neutral", p = ao(s) ? ni[b] : ti[b], g = Math.max(10, Math.min(11, l.height - 10));
    i.save(), i.font = `600 ${g}px ${s.fontFamily}`;
    const A = i.measureText(f.data.label).width, m = Math.min(l.width - 8, A + 7 * 2), H = Math.min(l.height - 8, g + 8), L = l.x + (l.width - m) / 2, G = l.y + (l.height - H) / 2;
    uo(i, L, G, m, H, H / 2), i.fillStyle = p.bg, i.fill(), i.fillStyle = p.fg, i.textAlign = "center", i.textBaseline = "middle", i.fillText(f.data.label, l.x + l.width / 2, G + H / 2), i.restore();
  }
}, si = {
  ...ii("kit-field", (i, l) => {
    oi(i.ctx, i.rect, i.theme, {
      label: l.data.value ? `${l.data.label}: ${l.data.value}` : l.data.label,
      icon: l.data.icon ?? (l.data.mode === "search" ? "search" : "plus"),
      variant: l.data.variant ?? (l.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: i.hoverAmount,
      highlighted: i.highlighted
    });
  }),
  provideEditor: () => ({ editor: ri, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, ci = [
  li,
  si
], ai = ci, ho = 28, go = 30, mo = 12;
function ui({
  baseRowHeight: i = ho,
  baseHeaderHeight: l = go,
  fontSize: s = mo,
  baseFontSize: f,
  heightScale: b
} = {}) {
  const p = f !== void 0 && f > 0 ? s / f : 1, g = b !== void 0 && Number.isFinite(b) && b > 0 ? b : p;
  return {
    scale: g,
    rowHeight: Math.max(1, Math.round(i * g)),
    headerHeight: Math.max(0, Math.round(l * g))
  };
}
const di = ho, fi = go, hi = /* @__PURE__ */ new Map(), gi = {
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
function mi(i) {
  const l = String(i.bgCell ?? "").trim(), s = /^#([0-9a-f]{6})$/i.exec(l);
  if (s) {
    const f = Number.parseInt(s[1], 16);
    return (0.2126 * (f >> 16 & 255) + 0.7152 * (f >> 8 & 255) + 0.0722 * (f & 255)) / 255 < 0.45;
  }
  return i.textDark === "#ffffff";
}
const gt = {
  columns: Rt.empty(),
  rows: Rt.empty()
}, mt = /* @__PURE__ */ new Map();
let po = "";
async function io(i) {
  po = i;
  try {
    await navigator.clipboard.writeText(i);
  } catch {
    const l = document.createElement("textarea");
    l.value = i, l.style.position = "fixed", l.style.left = "-9999px", document.body.appendChild(l), l.select(), document.execCommand("copy"), document.body.removeChild(l);
  }
}
async function pi() {
  try {
    const i = await navigator.clipboard.readText();
    if (i) return i;
  } catch {
  }
  return po;
}
const Dt = /* @__PURE__ */ new Set();
typeof window < "u" && window.addEventListener("paste", (i) => {
  var f, b;
  if (Dt.size === 0) return;
  const l = i.target;
  if (l && (l.tagName === "INPUT" || l.tagName === "TEXTAREA" || l.isContentEditable) || l && ((f = l.closest) != null && f.call(l, "[data-paste-owner]"))) return;
  const s = (b = i.clipboardData) == null ? void 0 : b.getData("text/plain");
  if (s) {
    i.preventDefault(), i.stopImmediatePropagation();
    for (const p of Dt) p(s);
  }
}, !0);
function bi(i) {
  Q(() => (Dt.add(i), () => {
    Dt.delete(i);
  }), [i]);
}
function yi(i = !1) {
  const l = C(null), [s, f] = Be({ width: 0, height: 0 });
  return Q(() => {
    const b = l.current;
    if (!b) return;
    const p = () => {
      const A = b.offsetWidth, v = i ? b.clientHeight : 0;
      f((m) => m.width === A && m.height === v ? m : { width: A, height: v });
    };
    p();
    const g = new ResizeObserver(p);
    return g.observe(b), () => g.disconnect();
  }, [i]), { ref: l, width: s.width, height: s.height };
}
const Fi = ({
  columns: i,
  rows: l,
  getCellContent: s,
  onCommit: f,
  editableKeys: b,
  readOnly: p,
  emptyLabel: g,
  baseRowHeight: A = di,
  baseHeaderHeight: v = fi,
  fontSize: m = mo,
  baseFontSize: H,
  heightScale: L,
  heightMode: G = "content",
  wrapHeaders: J,
  dataAttr: re,
  className: Z = "",
  editors: F,
  getEditor: ee,
  customRenderers: ce,
  onCellClick: N,
  onCellActivated: R,
  selectionKey: S,
  themeOverrides: K,
  tableOutline: qe,
  getRowThemeOverride: te,
  pendingDraftRow: Ne,
  onCellKeyDown: Pe,
  fillHandle: we = !0,
  disableClipboard: Ce,
  domCells: Ee,
  headerCells: _e,
  onColumnMoved: ke,
  onColumnProposeMove: Oe,
  onColumnResize: Ke,
  stickyRowAncestors: D,
  stickyRowPush: X,
  overscrollY: Ve,
  apiRef: $e,
  height: Qe,
  visibleRows: We,
  scrollable: nn,
  freezeColumns: Ht = 0,
  rowMarkers: It,
  onAddRow: rt,
  addRowHint: bo,
  addRowSticky: on = !1,
  smoothScroll: rn,
  deselectOnBlur: yo = !1,
  hoverMode: vo = Xr,
  getRowKey: Lt,
  expandedRowKeys: Je,
  renderRowDetail: Bt,
  rowDetailEstimate: ln = 56,
  rowDetailRevision: Ue,
  getCellAnnotations: Ze,
  isRowPriority: sn,
  renderPeek: he,
  peekLabel: ze,
  focusMode: cn = !1,
  focusRow: Gt,
  onCurrentCellChange: an
}) => {
  var Nn, Pn, _n, On, Kn, $n;
  const ne = C(l);
  ne.current = l;
  const ae = C(!!p);
  ae.current = !!p;
  const Nt = tn(), { theme: Te } = Jr(m, K), ge = mi(Te) ? "dark" : (Nt == null ? void 0 : Nt.mode) ?? "light", Se = se(() => fo(ge), [ge]), je = C(Ne);
  je.current = Ne;
  const me = qr(vo), xo = se(() => Ur(Te, me), [Te, me]), { rowHeight: it, headerHeight: lt } = se(
    () => ui({ baseRowHeight: A, baseHeaderHeight: v, fontSize: m, baseFontSize: H, heightScale: L }),
    [A, v, m, H, L]
  ), wo = lt <= 0, { ref: Co, width: q, height: Eo } = yi(G === "fill"), d = se(() => {
    if (nn) return i.map((r) => ({ ...r, width: Math.max(40, Math.round(r.width)) }));
    const e = i.reduce((r, c) => r + c.width, 0);
    if (!q || q <= 0 || e <= 0) return i;
    const o = Math.max(120, Math.floor(q) - 1), t = Math.min(1, i.length - 1), n = i.map((r) => Math.max(40, Math.floor(r.width / e * o)));
    if (t >= 0) {
      const r = n.reduce((c, a) => c + a, 0);
      n[t] = Math.max(40, n[t] + (o - r));
    }
    return i.map((r, c) => ({ ...r, width: n[c] }));
  }, [i, q, nn]), ko = se(
    () => d.map((e) => ({
      title: e.label.toUpperCase(),
      width: e.width,
      ...e.role ? { glideRole: e.role } : {},
      ...e.trailingRowOptions ? { trailingRowOptions: e.trailingRowOptions } : {}
    })),
    [d]
  ), pe = Je != null && Bt != null && Je.size > 0, [Pt, To] = Be(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), un = Pt.width === q && Pt.revision === Ue ? Pt.heights : hi, be = w((e) => Lt ? Lt(e) : String(e), [Lt]), _t = w((e) => !pe || !Je.has(be(e)) ? 0 : un.get(be(e)) ?? ln, [pe, Je, un, be, ln]), So = w((e) => {
    if (!pe) return null;
    const o = be(e);
    return Je.has(o) ? Bt(e, o) ?? null : null;
  }, [pe, Je, Bt, be]), Mo = w((e) => {
    !e || e.length === 0 || To((o) => {
      const t = o.width === q && o.revision === Ue ? o.heights : null;
      let n = t != null ? null : /* @__PURE__ */ new Map();
      for (const r of e) {
        const c = be(r.row), a = t == null ? void 0 : t.get(c);
        a != null && Math.abs(a - r.height) < 0.5 || a !== r.height && (n == null && (n = new Map(t ?? void 0)), n.set(c, r.height));
      }
      return n == null ? o.width === q && o.revision === Ue ? o : { width: q, revision: Ue, heights: t ?? /* @__PURE__ */ new Map() } : { width: q, revision: Ue, heights: n };
    });
  }, [q, Ue, be]), Ao = se(() => {
    if (!pe) return "";
    const e = [];
    for (let o = 0; o < l.length; o++) e.push(be(o));
    return e.join("");
  }, [pe, l, be]), Fo = pe ? `${Math.round(q)}:${String(Ue ?? "")}:${Ao}` : void 0, dn = se(() => {
    if (!pe) return 0;
    let e = 0;
    for (let o = 0; o < l.length; o++) e += _t(o);
    return e;
  }, [pe, l, _t]), Ot = l.length + (rt ? 1 : 0), fn = lt + Math.max(Ot, 1) * it + dn, hn = We !== void 0 && Number.isFinite(We) && We > 0 ? Math.max(1, Math.floor(We)) : null, Kt = hn !== null ? Math.min(Math.max(Ot, 1), hn) : null, $t = Kt !== null ? lt + Kt * it + (Kt === Math.max(Ot, 1) ? dn : 0) : null, pt = Qe == null && $t == null && G === "fill", Ro = Qe ?? $t ?? (pt ? Math.max(lt + it, Eo) : fn), Do = Qe != null || $t != null || pt;
  Q(() => {
    if (!$.current) return;
    const e = [];
    for (let t = 0; t < l.length; t++)
      for (let n = 0; n < d.length; n++) e.push({ cell: [n, t] });
    const o = setTimeout(() => {
      var t;
      return (t = $.current) == null ? void 0 : t.updateCells(e);
    }, 0);
    return () => clearTimeout(o);
  }, [l, d, te]);
  const Ho = Er(), Me = co(), et = C(null), st = C(null);
  Q(() => {
    var c;
    const e = Me ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const o = !!((c = et.current) != null && c.closest('[role="dialog"]')), t = e.createElement("div");
    t.setAttribute("data-glide-overlay-layer", ""), t.style.cssText = o ? "position:fixed;left:0;top:0;z-index:10001;pointer-events:auto;width:0;height:0" : "position:fixed;left:0;top:0;z-index:9999;width:0;height:0";
    const n = (a) => a.stopPropagation();
    let r = null;
    return o && (t.addEventListener("focusin", n), t.addEventListener("focusout", n), r = (a) => {
      const h = a.relatedTarget;
      h && t.contains(h) && a.stopPropagation();
    }, e.addEventListener("focusout", r, !0)), e.body.appendChild(t), st.current = t, () => {
      r && e.removeEventListener("focusout", r, !0), t.remove(), st.current = null;
    };
  }, [Ho, Me]);
  const gn = C(null);
  gn.current = {
    readOnlyRef: ae,
    columns: d,
    getValue: (e, o) => {
      var t;
      return String(((t = ne.current[e]) == null ? void 0 : t[o]) ?? "");
    },
    editors: F,
    getEditor: ee,
    portalRef: st,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: It ? 1 : 0
  };
  const Io = se(() => Zr(() => gn.current), []), Wt = ei(), $ = C(null), [Ye, bt] = Be(() => (S ? mt.get(S) : void 0) ?? gt);
  Q(() => {
    bt(S ? mt.get(S) ?? gt : gt);
  }, [S]);
  const Ae = C(Ye);
  Ae.current = Ye;
  const [ue, Fe] = Be(null), tt = C(null), [y, ct] = Be(null), ie = C(y);
  ie.current = y;
  const yt = C(null), [de, ye] = Be(null), [ve, mn] = Be(null), pn = C(b);
  pn.current = b;
  const Ie = C(d);
  Ie.current = d;
  const at = C(Ze);
  at.current = Ze;
  const vt = C(sn);
  vt.current = sn;
  const le = C(he);
  le.current = he;
  const Lo = C(ze);
  Lo.current = ze;
  const Ut = C(cn);
  Ut.current = cn;
  const Bo = C(Gt);
  Bo.current = Gt;
  const xt = C(an);
  xt.current = an;
  const wt = C(ge);
  wt.current = ge;
  const bn = C(Ht);
  bn.current = Ht;
  const Ct = C(s);
  Ct.current = s;
  const yn = C(null), vn = w((e, o) => {
    var c;
    const t = yn.current;
    if (!t) return !0;
    const n = e >= t.x && e < t.x + t.width && o >= t.y && o < t.y + t.height, r = e < bn.current || (((c = t.freezeRegions) == null ? void 0 : c.some((a) => e >= a.x && e < a.x + a.width && o >= a.y && o < a.y + a.height)) ?? !1);
    return n || r;
  }, []), Re = w((e, o) => {
    var r;
    const t = Ie.current.findIndex((c) => c.key === o);
    if (t < 0 || e < 0 || !vn(t, e)) return null;
    const n = (r = $.current) == null ? void 0 : r.getBounds(t, e);
    return !n || n.width <= 0 || n.height <= 0 ? null : { x: n.x, y: n.y, width: n.width, height: n.height };
  }, [vn]), P = w((e) => {
    var t;
    const o = ie.current;
    ct(null), (o == null ? void 0 : o.mode) === "pinned" && (e == null ? void 0 : e.restoreFocus) !== !1 && ((t = $.current) == null || t.focus());
  }, []), ut = w((e, o, t) => {
    var r;
    if (e < 0 || e >= ne.current.length || !Ie.current.some((c) => c.key === o) || ((r = le.current) == null ? void 0 : r.call(le, e, o)) == null) return !1;
    const n = Re(e, o);
    return n ? (ye(null), ct({ row: e, colKey: o, mode: t, bounds: n }), !0) : !1;
  }, [Re]), Go = w((e) => {
    var h;
    const [o, t] = e, n = Ie.current[o], r = ne.current[t];
    if (!n || !r) return !1;
    const c = Ct.current(n, r, t);
    if (!c || c.selectable === !1 || c.kind === Y.Boolean || c.kind === Y.Custom) return !1;
    const a = Zt(c, {
      columnEditable: pn.current.has(n.key),
      gridReadOnly: !!ae.current
    });
    return a === "editable" || a === "action" ? !1 : ((h = le.current) == null ? void 0 : h.call(le, t, n.key)) != null;
  }, []), dt = (Nn = Ye.current) == null ? void 0 : Nn.cell, V = dt ? dt[1] : null, W = dt && d[dt[0]] ? d[dt[0]].key : null, xn = C(W);
  xn.current = W;
  const wn = C(V);
  wn.current = V;
  const Cn = Ar(Gt, V), En = C(Cn);
  En.current = Cn, Q(() => {
    var e;
    (e = xt.current) == null || e.call(
      xt,
      V != null && W ? { row: V, colKey: W } : null
    );
  }, [V, W]);
  const zt = w(() => {
    var n;
    if (!Xn) return;
    const e = wn.current, o = xn.current;
    if (e == null || !o || ie.current) {
      mn((r) => r && null);
      return;
    }
    const t = ((n = le.current) == null ? void 0 : n.call(le, e, o)) != null ? Re(e, o) : null;
    mn((r) => t ? r && r.x === t.x && r.y === t.y && r.width === t.width && r.height === t.height ? r : t : r && null);
  }, [Re]);
  Q(() => {
    zt();
  }, [zt, V, W, q, l, d]), Q(() => {
    ct((e) => e && null), ye((e) => e && null);
  }, [l, i, q]);
  const kn = y != null, No = y == null ? void 0 : y.mode;
  Q(() => {
    if (!kn) return;
    const e = Me ?? (typeof document < "u" ? document : null), o = (e == null ? void 0 : e.defaultView) ?? null;
    if (!e) return;
    const t = (h) => {
      const u = ie.current;
      if (u) {
        if (h.key === "Escape") {
          h.preventDefault(), h.stopPropagation(), P({ restoreFocus: !0 });
          return;
        }
        h.key === " " && u.mode === "hold" && (h.preventDefault(), h.stopPropagation());
      }
    }, n = (h) => {
      const u = ie.current;
      h.key === " " && (u == null ? void 0 : u.mode) === "hold" && (h.preventDefault(), h.stopPropagation(), P({ restoreFocus: !1 }));
    }, r = (h) => {
      var T, E;
      const u = h.target;
      u && ((T = et.current) != null && T.contains(u) || (E = yt.current) != null && E.contains(u) || P({ restoreFocus: !1 }));
    }, c = () => P({ restoreFocus: !1 }), a = (h) => {
      var E;
      const u = ie.current;
      if (!u || u.mode !== "pinned") return;
      const T = h.target;
      T && ((E = yt.current) != null && E.contains(T)) || P({ restoreFocus: !1 });
    };
    return e.addEventListener("keydown", t, !0), e.addEventListener("keyup", n, !0), e.addEventListener("focusin", r, !0), e.addEventListener("pointerdown", a, !0), o == null || o.addEventListener("blur", c), () => {
      e.removeEventListener("keydown", t, !0), e.removeEventListener("keyup", n, !0), e.removeEventListener("focusin", r, !0), e.removeEventListener("pointerdown", a, !0), o == null || o.removeEventListener("blur", c);
    };
  }, [kn, No, Me, P]), Q(() => {
    var o;
    if (!y) return;
    if (((o = le.current) == null ? void 0 : o.call(le, y.row, y.colKey)) == null) {
      P({ restoreFocus: !1 });
      return;
    }
    const e = Re(y.row, y.colKey);
    if (!e) {
      P({ restoreFocus: !1 });
      return;
    }
    (e.x !== y.bounds.x || e.y !== y.bounds.y || e.width !== y.bounds.width || e.height !== y.bounds.height) && ct({ ...y, bounds: e });
  }, [y, Re, P]);
  const Tn = se(() => {
    const e = /* @__PURE__ */ new Map();
    for (const o of Ee ?? []) {
      const t = d.findIndex((n) => n.key === o.colKey);
      t >= 0 && e.set(`${t}:${o.row}`, { node: o.node, passthrough: o.passthrough, bleed: o.bleed });
    }
    return e;
  }, [Ee, d]), jt = w(() => {
    Ae.current = gt, bt(gt), S && mt.delete(S);
  }, [S]), nt = w((e, o) => {
    var c, a;
    const t = d.findIndex((h) => h.key === o);
    if (t < 0 || e < 0) return;
    const r = {
      current: { cell: [t, e], range: { x: t, y: e, width: 1, height: 1 }, rangeStack: [] },
      columns: Rt.empty(),
      rows: Rt.empty()
    };
    Ae.current = r, bt(r), S && mt.set(S, r), (c = $.current) == null || c.focus(), (a = $.current) == null || a.scrollTo(t, e, "vertical");
  }, [d, S]);
  Q(() => {
    if ($e)
      return $e.current = {
        openCellEditor: (e, o) => {
          var n;
          const t = d.findIndex((r) => r.key === o);
          t >= 0 && ((n = $.current) == null || n.openCellEditor(t, e));
        },
        getCellBounds: (e, o) => {
          var n;
          const t = d.findIndex((r) => r.key === o);
          return t >= 0 ? (n = $.current) == null ? void 0 : n.getBounds(t, e) : void 0;
        },
        selectCell: nt,
        clearSelection: jt,
        openPeek: (e, o) => {
          ut(e, o, "pinned");
        },
        closePeek: () => P({ restoreFocus: !0 })
      }, () => {
        $e.current = null;
      };
  }, [$e, d, nt, jt, ut, P]);
  const Po = w(
    (e, o) => Tn.get(`${e}:${o}`) ?? null,
    [Tn]
  ), Et = se(() => {
    const e = /* @__PURE__ */ new Map();
    for (const [o, t] of Object.entries(_e ?? {})) {
      const n = d.findIndex((r) => r.key === o);
      n >= 0 && e.set(n, t);
    }
    return e;
  }, [_e, d]), _o = w(
    (e) => Et.get(e) ?? null,
    [Et]
  ), Oo = w((e, o, t) => {
    var r;
    const n = (r = d[t]) == null ? void 0 : r.key;
    n && Number.isFinite(o) && (Ke == null || Ke(n, Math.max(40, Math.round(o))));
  }, [d, Ke]), kt = se(() => d.map((e) => e.key), [d]), Ko = w((e, o) => {
    const t = Zn(kt, e, o);
    t && (ke == null || ke(t.fromKey, t.toKey));
  }, [kt, ke]), $o = w((e, o) => {
    const t = Zn(kt, e, o);
    return t ? Oe ? Oe(t.fromKey, t.toKey) !== !1 : !0 : !1;
  }, [kt, Oe]), Wo = w((e) => {
    var a, h;
    const o = e == null ? void 0 : e.location, t = (e == null ? void 0 : e.kind) === "cell" && o && o[1] >= 0 && o[1] < ne.current.length ? { col: o[0], row: o[1] } : null, n = tt.current;
    if ((n == null ? void 0 : n.col) === (t == null ? void 0 : t.col) && (n == null ? void 0 : n.row) === (t == null ? void 0 : t.row)) return;
    if (tt.current = t, t && at.current && !ie.current) {
      const u = (a = Ie.current[t.col]) == null ? void 0 : a.key, T = u ? at.current(t.row, u) : null, E = Mt(T), U = Fr();
      if (E.items.length > 0 && U !== "touch" && U !== "pen") {
        const x = Re(t.row, u);
        x && ye((M) => M && M.row === t.row && M.colKey === u && M.summary.text === E.text && M.bounds.x === x.x && M.bounds.y === x.y && M.bounds.width === x.width && M.bounds.height === x.height ? M : { row: t.row, colKey: u, bounds: x, summary: E });
      } else
        ye((x) => x && null);
    } else
      ye((u) => u && null);
    if (me === "none") return;
    const r = /* @__PURE__ */ new Map(), c = (u, T) => {
      u >= 0 && u < d.length && T >= 0 && r.set(`${u}:${T}`, { cell: [u, T] });
    };
    if (me === "cell")
      n && c(n.col, n.row), t && c(t.col, t.row);
    else {
      const u = /* @__PURE__ */ new Set();
      n && u.add(n.row), t && u.add(t.row);
      for (const T of u) for (let E = 0; E < d.length; E++) c(E, T);
    }
    r.size && ((h = $.current) == null || h.updateCells([...r.values()]));
  }, [d.length, me, Re]);
  Q(() => {
    if (tt.current = null, !$.current) return;
    const e = [];
    for (let o = 0; o < l.length; o++)
      for (let t = 0; t < d.length; t++) e.push({ cell: [t, o] });
    e.length && $.current.updateCells(e);
  }, [me, l.length, d.length]);
  const Sn = w(([e, o]) => {
    var Xe, fe;
    const t = d[e], n = ne.current[o];
    if (!t || !n) return Dr({ readonly: !0 });
    const r = Ct.current(t, n, o), c = !!ae.current, a = Zt(r, {
      columnEditable: b.has(t.key),
      gridReadOnly: c
    }), h = c ? { ...r, readonly: !0, allowOverlay: !1 } : a !== "editable" ? { ...r, allowOverlay: !1 } : r, u = zr(h, a), T = tt.current, E = jr(
      me,
      T ? [T.col, T.row] : null,
      e,
      o
    ), U = u.themeOverride ?? {}, x = U.bgCell !== void 0 || U.bgCellMedium !== void 0, M = (j, O) => $r(j, O), I = (j) => M(u, j), He = E ? Se.editableHoverBg : Se.editableBg, B = E ? Se.calculatedHoverBg : Se.calculatedBg, _ = ((Xe = je.current) == null ? void 0 : Xe.call(je, n, o)) ?? !1 ? ro(ge) : null, oe = (te == null ? void 0 : te(o)) ?? (_ ? {
      bgCell: _.bgCell,
      bgCellMedium: _.bgCellMedium,
      textDark: _.textDark,
      textMedium: _.textMedium,
      textLight: _.textLight
    } : void 0), z = (j) => {
      if (!oe) return j;
      const O = j.themeOverride ?? {}, ft = oe.bgCell !== void 0 || oe.bgCellMedium !== void 0, Qt = { ...oe, ...O }, Wn = ft && !x;
      if (Wn) {
        const zn = oe.bgCell ?? oe.bgCellMedium, Jt = E ? oe.bgCellMedium ?? zn : zn, jn = oe.bgCellMedium ?? Jt;
        Jt !== void 0 && (Qt.bgCell = Jt), jn !== void 0 && (Qt.bgCellMedium = jn);
      }
      const Un = { ...j, themeOverride: Qt };
      return Wn && delete Un.glideRoleBg, Un;
    };
    if (u.kind === Y.Custom) {
      if (Hr(u))
        return z(a === "editable" && !x ? I(He) : u);
      if (eo(u) || to(u))
        return z(E && a === "action" && !x ? I(Se.readonlyHoverBg) : u);
      if (At(u)) {
        const j = ((fe = d[u.span ? u.span[0] : e]) == null ? void 0 : fe.key) ?? t.key, O = no(u, () => nt(o, j));
        return z(a === "editable" ? x ? O : M(O, He) : a === "calculated" ? x ? O : M(O, B) : a === "read-only" && E ? x ? O : M(O, Se.readonlyHoverBg) : O);
      }
      return z(u);
    }
    return z(a === "editable" ? x ? u : I(He) : a === "calculated" ? x ? u : I(B) : a === "read-only" && E ? x ? u : I(Se.readonlyHoverBg) : u);
  }, [d, s, Se, b, me, nt, te, ge]), Uo = w((e, o) => {
    var oe, z, Xe, fe, j;
    const { ctx: t, rect: n, theme: r } = e, c = (oe = Ie.current[e.col]) == null ? void 0 : oe.key, a = c && at.current ? at.current(e.row, c) : null, h = a && a.length > 0 ? Mt(a) : null, u = ((z = vt.current) == null ? void 0 : z.call(vt, e.row)) ?? !1;
    kr({
      focusMode: Ut.current,
      focusRow: Ut.current ? En.current : null,
      row: e.row,
      highlighted: !!e.highlighted,
      priority: u || !!(h != null && h.hasErrors)
    }) && (t.save(), t.fillStyle = Tr(wt.current), t.fillRect(n.x, n.y, n.width, n.height), t.restore());
    const E = ((Xe = e.cell) == null ? void 0 : Xe.kind) === Y.Text || ((fe = e.cell) == null ? void 0 : fe.kind) === Y.Number, U = h != null && h.primary && E && n.width >= qn + 12 ? qn : 0;
    if (U > 0 ? (t.save(), t.beginPath(), t.rect(n.x, n.y, n.width - U, n.height), t.clip(), o(), t.restore(), Sr(
      t,
      { rect: n, theme: r, hoverAmount: e.hoverAmount, highlighted: e.highlighted },
      h,
      wt.current
    )) : o(), e.row < 0 || e.col < 0) return;
    const x = ne.current[e.row];
    if (!x || !((j = je.current) != null && j.call(je, x, e.row))) return;
    const M = ro(wt.current), I = e.col === 0, He = e.col === Ie.current.length - 1, B = 2.5, xe = n.x + (I ? B : 0), _ = n.x + n.width - (He ? B : 0);
    t.save(), t.strokeStyle = M.outline, t.lineWidth = 1, t.setLineDash([4, 3]), t.beginPath(), t.moveTo(xe, n.y + B), t.lineTo(_, n.y + B), t.moveTo(xe, n.y + n.height - B), t.lineTo(_, n.y + n.height - B), I && (t.moveTo(n.x + B, n.y + B), t.lineTo(n.x + B, n.y + n.height - B)), He && (t.moveTo(n.x + n.width - B, n.y + B), t.lineTo(n.x + n.width - B, n.y + n.height - B)), t.stroke(), t.restore();
  }, []), zo = w((e, o) => {
    const { ctx: t, rect: n, column: r, columnIndex: c, theme: a } = e, h = d[c];
    if (!h) return o();
    const u = h.align ?? "left", T = u === "center", E = u === "right", U = Et.has(c);
    if (!(T || E || J || U)) return o();
    const M = t.globalAlpha;
    t.fillStyle = e.isSelected || e.hasSelectedCell ? a.bgHeaderHasFocus : a.bgHeader, t.fillRect(n.x, n.y, n.width, n.height), e.hoverAmount > 0 && (t.globalAlpha = e.hoverAmount, t.fillStyle = a.bgHeaderHovered, t.fillRect(n.x, n.y, n.width, n.height)), t.globalAlpha = M;
    const I = U ? 18 : 0;
    t.save(), t.fillStyle = e.isSelected || e.hasSelectedCell ? a.textDark : a.textHeader, t.textAlign = T ? "center" : E ? "right" : "left", t.textBaseline = "middle", t.beginPath(), t.rect(n.x, n.y, n.width - I, n.height), t.clip();
    const He = T ? n.x + (n.width - I) / 2 : E ? n.x + n.width - I - 6 : n.x + 6, B = String(r.title);
    if (!J)
      t.fillText(B, He, n.y + n.height / 2);
    else {
      const xe = [];
      let _ = "";
      const oe = n.width - 8 - I;
      for (const fe of B.split(/\s+/)) {
        const j = _ ? `${_} ${fe}` : fe;
        if (t.measureText(j).width <= oe) {
          _ = j;
          continue;
        }
        _ && (xe.push(_), _ = "");
        let O = "";
        for (const ft of fe)
          O && t.measureText(O + ft).width > oe ? (xe.push(O), O = ft) : O += ft;
        _ = O;
      }
      _ && xe.push(_);
      const z = Math.min(14, n.height / Math.max(1, xe.length)), Xe = n.y + n.height / 2 - (xe.length - 1) * z / 2;
      xe.forEach((fe, j) => t.fillText(fe, He, Xe + j * z));
    }
    t.restore();
  }, [d, J, Et]), jo = w((e, o) => {
    N == null || N(e, o);
    const [t, n] = e, r = d[t], c = ne.current[n];
    if (!r || !c) return;
    const a = s(r, c, n);
    !Ir(a) && !At(a) || requestAnimationFrame(() => {
      var h;
      return (h = $.current) == null ? void 0 : h.updateCells([{ cell: e }]);
    });
  }, [d, s, N]), Yo = w((e, o) => {
    var u, T, E, U, x;
    ye(null), ie.current && P({ restoreFocus: !1 });
    const [t, n] = e, r = d[t], c = ne.current[n], a = r && c ? s(r, c, n) : null;
    if (!en(a)) return;
    const h = a && !ae.current ? to(a) ? a.data.buttons[0] : eo(a) ? a.data : void 0 : void 0;
    if (h) {
      oo(e, h.label), (u = h.onActivate) == null || u.call(h), (T = $.current) == null || T.updateCells([{ cell: e }]), R == null || R(e, o);
      return;
    }
    if (a && At(a) && Zt(a, {
      columnEditable: b.has(r.key),
      gridReadOnly: !!ae.current
    }) !== "editable" && a.data.action) {
      const I = no(a, () => nt(n, r.key));
      oo(e, a.data.action.label), (U = (E = I.data.action) == null ? void 0 : E.onActivate) == null || U.call(E), (x = $.current) == null || x.updateCells([{ cell: e }]), R == null || R(e, o);
      return;
    }
    Wt.onCellActivated(), R == null || R(e, o);
  }, [d, s, R, Wt, b, nt, P]), De = w((e) => {
    if (ae.current) return;
    const o = [];
    for (const t of e) {
      if (!b.has(t.colKey)) continue;
      const n = ne.current[t.row];
      if (!n) continue;
      const r = d.find((a) => a.key === t.colKey);
      if (!r) continue;
      const c = Ct.current(r, n, t.row);
      en(c) && Yr(c, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && o.push({ row: t.row, colKey: t.colKey, value: t.val });
    }
    o.length > 0 && f(o);
  }, [d, b, f]), Le = w(
    () => Lr(Ae.current, l.length, d.length),
    [l.length, d.length]
  ), Xo = w((e) => {
    if (ae.current) return !1;
    const o = (n) => {
      if (n.kind === Y.Text) return n.data;
      if (n.kind === Y.Boolean) return String(n.data);
      const r = Wr(n);
      return r !== void 0 ? r : null;
    }, t = e.length === 1 ? o(e[0].value) : null;
    if (t !== null) {
      const n = Le();
      if (n && n.width * n.height > 1) {
        const r = Br(n, d, t);
        if (r.length > 1)
          return De(r), !0;
      }
    }
    return De(e.map((n) => {
      var r;
      return {
        row: n.location[1],
        colKey: ((r = d[n.location[0]]) == null ? void 0 : r.key) ?? "",
        val: o(n.value) ?? ""
      };
    })), !0;
  }, [d, De, Le]), Yt = w((e, o) => {
    var n, r;
    if (ae.current) return !1;
    const t = Gr(
      [e[0], e[1]],
      o,
      ne.current.length,
      d,
      (r = (n = Ae.current) == null ? void 0 : n.current) == null ? void 0 : r.range
    );
    return De(t), !1;
  }, [d, De]), Tt = w((e, o) => {
    const t = d[o], n = ne.current[e];
    return !t || !n ? !0 : en(s(t, n, e));
  }, [d, s]), Mn = w(async () => {
    const e = Le();
    if (!e) return;
    const o = Nr(l, d, e, Tt);
    o.length > 0 && await io(o), Fe(null);
  }, [l, d, Tt, Le]), An = w(async () => {
    if (ae.current) {
      Fe(null);
      return;
    }
    const e = Le();
    if (!e) return;
    const { text: o, committers: t } = Pr(l, d, e, Tt);
    o.length > 0 && (await io(o), De(t.map((n) => ({ ...n, val: "" })))), Fe(null);
  }, [l, d, De, Tt, Le]), qo = w(() => {
    if (ae.current) {
      Fe(null);
      return;
    }
    const e = Le();
    e && (De(_r(e, d, b)), Fe(null));
  }, [d, b, De, Le]), Fn = w(() => {
    var t;
    const e = Ae.current;
    let o = (t = e.current) == null ? void 0 : t.cell;
    if (!o && e.rows.length > 0) {
      for (let n = 0; n < ne.current.length; n++)
        if (e.rows.hasIndex(n)) {
          o = [0, n];
          break;
        }
    }
    return o ?? null;
  }, []), St = w((e) => {
    if (ae.current) return;
    const o = Fn();
    o && Yt(o, Or(e));
  }, [Fn, Yt]), Rn = w(async () => {
    const e = await pi();
    e && St(e), Fe(null);
  }, [St]);
  bi(w((e) => {
    Ce || St(e);
  }, [Ce, St]));
  const Dn = C({ copy: () => {
  }, cut: () => {
  }, paste: () => {
  } });
  Dn.current = { copy: Mn, cut: An, paste: Rn }, Q(() => {
    if (Ce) return;
    const e = Me ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const o = (n) => n instanceof HTMLElement ? n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.isContentEditable : !1, t = (n) => {
      if (!(n.metaKey || n.ctrlKey) || n.shiftKey || n.altKey) return;
      const r = n.key.toLowerCase();
      if (r !== "c" && r !== "x" && r !== "v" || o(n.target)) return;
      n.preventDefault(), n.stopPropagation();
      const c = Dn.current;
      r === "c" ? c.copy() : r === "x" ? c.cut() : c.paste();
    };
    return e.addEventListener("keydown", t, !0), () => e.removeEventListener("keydown", t, !0);
  }, [Me, Ce]);
  const Vo = w((e, o) => {
    var r, c;
    o.preventDefault();
    const [t, n] = e;
    n < 0 || n >= ne.current.length || (ye(null), ie.current && P({ restoreFocus: !1 }), Fe({
      x: (((r = o.bounds) == null ? void 0 : r.x) ?? 0) + (o.localEventX ?? 0),
      y: (((c = o.bounds) == null ? void 0 : c.y) ?? 0) + (o.localEventY ?? 0),
      row: n,
      col: t
    }));
  }, [P]), Xt = ((Pn = Ye.current) == null ? void 0 : Pn.range) !== void 0 || Ye.rows.length > 0 || Ye.columns.length > 0, Qo = w((e) => {
    bt(e), S && mt.set(S, e);
  }, [S]), Jo = se(
    () => [
      ...ai,
      ...Kr,
      ...ce ?? []
    ],
    [ce]
  ), qt = y && he ? he(y.row, y.colKey) ?? null : null, Zo = y && Ze ? Ze(y.row, y.colKey) : null, Hn = Mt(Zo), er = y ? ((_n = d.find((e) => e.key === y.colKey)) == null ? void 0 : _n.label) ?? y.colKey : "", tr = y ? (ze == null ? void 0 : ze(y.row, y.colKey)) ?? `${er || "Cell"} preview` : "", nr = V != null && W && Ze ? Ze(V, W) : null, In = Mt(nr), Ln = W ? ((On = d.find((e) => e.key === W)) == null ? void 0 : On.label) ?? W : "", or = V != null && W != null && (he == null ? void 0 : he(V, W)) != null, rr = Xn && !y && or && ve != null, ir = V != null && W && ze ? ze(V, W) : "Preview selected cell", lr = de ? ((Kn = d.find((e) => e.key === de.colKey)) == null ? void 0 : Kn.label) ?? de.colKey : "", Vt = ue ? (($n = d[ue.col]) == null ? void 0 : $n.key) ?? null : null, Bn = ue && Vt && (he == null ? void 0 : he(ue.row, Vt)) != null ? { row: ue.row, colKey: Vt } : null, ot = (Me == null ? void 0 : Me.defaultView) ?? (typeof window < "u" ? window : null), sr = (ot == null ? void 0 : ot.innerWidth) ?? 1024, cr = (ot == null ? void 0 : ot.innerHeight) ?? 768, ar = ve ? Math.min(Math.max(8, ve.x + ve.width - 78), Math.max(8, sr - 86)) : 0, Gn = ve ? ve.y + ve.height + 4 : 0, ur = ve ? Gn + 34 <= cr - 8 ? Gn : Math.max(8, ve.y - 36) : 0;
  return /* @__PURE__ */ Ge(
    "div",
    {
      ref: et,
      className: `relative ${Z}`,
      ...re ? { [re]: "" } : {},
      ...wo ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": ge,
      "data-glide-height-mode": G,
      ...G !== "fill" && !Do ? { "data-glide-fit": "" } : {},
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
        var n, r, c;
        const o = e.relatedTarget, t = !!o && (((n = et.current) == null ? void 0 : n.contains(o)) || ((r = st.current) == null ? void 0 : r.contains(o)) || ((c = yt.current) == null ? void 0 : c.contains(o)));
        ie.current && !t && P({ restoreFocus: !1 }), t || ye((a) => a && null), yo && (t || jt());
      },
      onKeyDownCapture: (e) => {
        var n, r, c, a, h, u, T, E, U;
        if (Pe) {
          const x = e.target, M = (n = x == null ? void 0 : x.closest) == null ? void 0 : n.call(x, 'input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="listbox"]'), I = (c = (r = Ae.current) == null ? void 0 : r.current) == null ? void 0 : c.cell;
          if (!M && I && Pe(I, e.key, e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        if (e.key === " " && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const x = e.target;
          if (!(x != null && x.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"], [data-glide-dom-cell]'))) {
            if (!ie.current) {
              const M = (h = (a = Ae.current) == null ? void 0 : a.current) == null ? void 0 : h.cell;
              if (M && Go(M)) {
                const I = Ie.current[M[0]];
                if (I) {
                  e.preventDefault(), e.stopPropagation(), ut(M[1], I.key, "hold");
                  return;
                }
              }
            }
          }
        }
        if (e.key !== "Enter" || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const o = (T = (u = Ae.current) == null ? void 0 : u.current) == null ? void 0 : T.cell;
        if (!o) return;
        const t = Sn(o);
        !At(t) || !t.data.action || (e.preventDefault(), e.stopPropagation(), (U = (E = t.data.action).onActivate) == null || U.call(E), requestAnimationFrame(() => {
          var x;
          return (x = $.current) == null ? void 0 : x.updateCells([{ cell: o }]);
        }));
      },
      onKeyUpCapture: (e) => {
        var o;
        e.key === " " && ((o = ie.current) == null ? void 0 : o.mode) === "hold" && (e.preventDefault(), e.stopPropagation(), P({ restoreFocus: !1 }));
      },
      onPointerLeave: () => {
        var t;
        const e = tt.current;
        if (tt.current = null, ye((n) => n && null), e == null || me === "none") return;
        const o = [];
        if (me === "cell") o.push({ cell: [e.col, e.row] });
        else for (let n = 0; n < d.length; n++) o.push({ cell: [n, e.row] });
        (t = $.current) == null || t.updateCells(o);
      },
      children: [
        /* @__PURE__ */ k(
          "div",
          {
            ref: Co,
            style: {
              touchAction: "none",
              ...pt ? { flex: "1 1 0%", minHeight: 0 } : null
            },
            children: l.length === 0 && g && !rt ? /* @__PURE__ */ k("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: g }) : q > 0 ? /* @__PURE__ */ k(
              mr,
              {
                ref: $,
                getDomCell: Ee && Ee.length > 0 ? Po : void 0,
                getDomHeaderCell: _e && Object.keys(_e).length > 0 ? _o : void 0,
                domCellBottomInset: rt && on ? it : 0,
                width: Math.max(120, Math.floor(q) - 1),
                height: Ro,
                columns: ko,
                rows: l.length,
                getCellContent: Sn,
                onCellsEdited: Xo,
                onPaste: Yt,
                provideEditor: Io,
                ...Wt,
                onCellActivated: Yo,
                getCellsForSelection: !0,
                getStickyRowAncestors: D,
                getStickyRowPush: X,
                gridSelection: Ye,
                onGridSelectionChange: Qo,
                theme: xo,
                tableOutline: qe,
                onVisibleRegionChanged: (e, o, t, n) => {
                  yn.current = {
                    x: e.x,
                    y: e.y,
                    width: e.width,
                    height: e.height,
                    freezeRegions: n == null ? void 0 : n.freezeRegions
                  };
                  const r = ie.current;
                  if (r) {
                    const c = Re(r.row, r.colKey);
                    c ? (c.x !== r.bounds.x || c.y !== r.bounds.y || c.width !== r.bounds.width || c.height !== r.bounds.height) && ct({ ...r, bounds: c }) : P({ restoreFocus: !1 });
                  }
                  zt(), ye((c) => c && null);
                },
                rowHeight: it,
                ...pe ? {
                  getRowDetailHeight: _t,
                  getRowDetailKey: be,
                  renderRowDetail: So,
                  onRowDetailHeights: Mo,
                  detailLayoutRevision: Fo
                } : {},
                headerHeight: lt,
                drawHeader: zo,
                drawCell: Uo,
                ...ke ? { onColumnMoved: Ko } : {},
                ...Oe ? { onColumnProposeMove: $o } : {},
                ...Ke ? { onColumnResize: Oo } : {},
                onCellClicked: jo,
                onItemHovered: Wo,
                onCellContextMenu: Vo,
                customRenderers: Jo,
                editOnType: !0,
                rangeSelect: "rect",
                cellActivationBehavior: "double-click",
                fillHandle: we && !p,
                portalElementRef: st,
                minColumnWidth: 1,
                maxColumnWidth: 1e4,
                overscrollY: Ve,
                freezeColumns: Ht,
                smoothScrollX: rn,
                smoothScrollY: rn,
                ...It ? { rowMarkers: It } : {},
                ...rt ? {
                  trailingRowOptions: { hint: bo ?? "Add row", sticky: on },
                  onRowAppended: () => {
                    rt();
                  }
                } : {}
              }
            ) : /* @__PURE__ */ k("div", { style: { height: fn } })
          }
        ),
        /* @__PURE__ */ k("div", { "aria-live": "polite", "data-glide-annotation-live": "", style: gi, children: In.items.length > 0 ? `${Ln ? `${Ln}: ` : ""}${In.text}` : "" }),
        rr && ve && /* @__PURE__ */ Ge(
          "button",
          {
            type: "button",
            "data-glide-peek-trigger": "",
            "aria-label": ir,
            style: {
              position: "fixed",
              left: ar,
              top: ur,
              zIndex: 9998
            },
            className: "inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-[11px] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
            onPointerDown: (e) => e.stopPropagation(),
            onClick: (e) => {
              e.stopPropagation(), V != null && W && ut(V, W, "pinned");
            },
            children: [
              /* @__PURE__ */ k(Yn, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              "Preview"
            ]
          }
        ),
        /* @__PURE__ */ Ge(
          Vn,
          {
            open: !!y && !!qt,
            anchorRect: y ? { left: y.bounds.x, top: y.bounds.y, width: y.bounds.width, height: y.bounds.height } : null,
            anchorRef: et,
            label: tr,
            interactive: (y == null ? void 0 : y.mode) === "pinned",
            onClose: () => P({ restoreFocus: !0 }),
            dataAttr: "data-glide-peek",
            testId: "glide-peek-overlay",
            panelRef: yt,
            mode: ge,
            children: [
              Hn.items.length > 0 && /* @__PURE__ */ k("div", { className: qt ? "mb-2 border-b border-[color:var(--ui-border)] pb-2" : "", children: /* @__PURE__ */ k(Qn, { summary: Hn, compact: !0 }) }),
              qt
            ]
          }
        ),
        /* @__PURE__ */ k(
          Vn,
          {
            open: !!de && !y,
            anchorRect: de ? {
              left: de.bounds.x,
              top: de.bounds.y,
              width: de.bounds.width,
              height: de.bounds.height
            } : null,
            anchorRef: et,
            label: `Annotations for ${lr}`,
            interactive: !1,
            dataAttr: "data-glide-annotation-hover",
            role: "tooltip",
            mode: ge,
            children: de && /* @__PURE__ */ k(Qn, { summary: de.summary, compact: !0 })
          }
        ),
        /* @__PURE__ */ Ge(
          Mr,
          {
            open: !!ue,
            x: (ue == null ? void 0 : ue.x) ?? 0,
            y: (ue == null ? void 0 : ue.y) ?? 0,
            onClose: () => Fe(null),
            theme: ge,
            children: [
              Bn && /* @__PURE__ */ Ge(dr, { children: [
                /* @__PURE__ */ k(
                  ht,
                  {
                    onClick: () => {
                      const e = Bn;
                      Fe(null), ut(e.row, e.colKey, "pinned");
                    },
                    icon: /* @__PURE__ */ k(Yn, { className: "w-3.5 h-3.5" }),
                    children: "Preview"
                  }
                ),
                /* @__PURE__ */ k(Jn, {})
              ] }),
              /* @__PURE__ */ k(ht, { onClick: () => void Mn(), icon: /* @__PURE__ */ k(pr, { className: "w-3.5 h-3.5" }), disabled: !Xt, children: "Copy" }),
              /* @__PURE__ */ k(ht, { onClick: () => void Rn(), icon: /* @__PURE__ */ k(br, { className: "w-3.5 h-3.5" }), disabled: p || Ce, children: "Paste" }),
              /* @__PURE__ */ k(ht, { onClick: qo, icon: /* @__PURE__ */ k(yr, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !Xt || p, children: "Clear" }),
              /* @__PURE__ */ k(Jn, {}),
              /* @__PURE__ */ k(ht, { onClick: () => void An(), icon: /* @__PURE__ */ k(vr, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !Xt || p, children: "Cut" })
            ]
          }
        )
      ]
    }
  );
}, vi = 8, xi = 6, Ft = "flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5", lo = 'button, a[href], input:not([type="hidden"]), select, textarea, [role="button"], [data-picker-field]';
function so(i) {
  return i ? Array.from(i.querySelectorAll(lo)).filter((l) => {
    var f;
    const s = (f = l.parentElement) == null ? void 0 : f.closest(lo);
    return !s || !i.contains(s);
  }) : [];
}
const Ri = ({
  header: i,
  footer: l,
  tableOutline: s,
  className: f = "",
  testId: b,
  children: p
}) => {
  const g = (i == null ? void 0 : i.start) != null || (i == null ? void 0 : i.end) != null, A = (l == null ? void 0 : l.start) != null || (l == null ? void 0 : l.end) != null, v = s === null ? null : {
    color: (s == null ? void 0 : s.color) ?? "var(--ui-border)",
    width: (s == null ? void 0 : s.width) ?? 1,
    radius: (s == null ? void 0 : s.radius) ?? vi,
    style: (s == null ? void 0 : s.style) ?? "solid"
  }, m = (v == null ? void 0 : v.radius) ?? 0, H = (v == null ? void 0 : v.width) ?? 0, L = m, G = v ? H + xi : 0, J = Math.max(0, L - G), re = {
    "--glide-table-radius": `${m}px`,
    "--glide-table-stroke": `${H}px`,
    "--glide-table-outer-radius": `${L}px`,
    "--glide-table-slot-inset": `${G}px`,
    "--glide-table-control-radius": `${J}px`,
    boxSizing: "border-box",
    borderStyle: (v == null ? void 0 : v.style) ?? "solid",
    borderWidth: v ? H : 0,
    borderColor: (v == null ? void 0 : v.color) ?? "transparent",
    borderRadius: m,
    /* Solid frames back the border-box (including rounded AA corners) with
       the stroke tone, so no page/panel seam appears between border + child. */
    backgroundColor: v && v.style === "solid" ? v.color : "var(--ui-panel-bg)"
  }, Z = C(null), F = C(null);
  return fr(() => {
    const ee = so(Z.current)[0] ?? null, ce = so(F.current), N = ce[ce.length - 1] ?? null;
    return ee && (ee.style.borderBottomLeftRadius = "var(--glide-table-control-radius)"), N && (N.style.borderBottomRightRadius = "var(--glide-table-control-radius)"), () => {
      ee && (ee.style.borderBottomLeftRadius = ""), N && (N.style.borderBottomRightRadius = "");
    };
  }, [l]), /* @__PURE__ */ Ge(
    "div",
    {
      className: `relative overflow-hidden bg-[var(--ui-panel-bg)] ${f}`,
      style: re,
      ...b ? { "data-testid": b } : {},
      children: [
        g && /* @__PURE__ */ Ge("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-[color:var(--ui-border)] bg-[var(--ui-card-bg)] px-1.5 py-1.5", children: [
          (i == null ? void 0 : i.start) != null && /* @__PURE__ */ k("div", { className: Ft, children: i.start }),
          (i == null ? void 0 : i.end) != null && /* @__PURE__ */ k("div", { className: `ml-auto justify-end ${Ft}`, children: i.end })
        ] }),
        p,
        A && /* @__PURE__ */ Ge("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[color:var(--ui-border)] bg-[var(--ui-panel-bg)] px-1.5 py-1.5", children: [
          (l == null ? void 0 : l.start) != null && /* @__PURE__ */ k("div", { ref: Z, className: Ft, children: l.start }),
          (l == null ? void 0 : l.end) != null && /* @__PURE__ */ k("div", { ref: F, className: `ml-auto justify-end ${Ft}`, children: l.end })
        ] })
      ]
    }
  );
};
export {
  Bi as GLIDE_ANNOTATION_FILL_GUARD,
  Gi as GLIDE_ANNOTATION_KINDS,
  qn as GLIDE_ANNOTATION_LANE,
  Ni as GLIDE_ANNOTATION_SEVERITIES,
  mo as GLIDE_DEFAULT_FONT_SIZE,
  go as GLIDE_DEFAULT_HEADER_HEIGHT,
  ho as GLIDE_DEFAULT_ROW_HEIGHT,
  Pi as GLIDE_FOCUS_QUIET_FILL,
  _i as GlideAnnotationIcon,
  Qn as GlideAnnotationSummaryView,
  Vn as GlidePeekOverlay,
  Fi as GlideSheet,
  Ri as GlideTableSection,
  Ii as GridCellKind,
  nl as PENDING_DRAFT_ROW_FLAG,
  ol as PENDING_DRAFT_ROW_KEY,
  Oi as RowDisclosureButton,
  rl as composePendingDraftRows,
  Ki as createPendingDraftRows,
  Sr as drawGlideAnnotationLane,
  $i as formatGlideAnnotationCount,
  Wi as glideAnnotationColor,
  Ui as glideAnnotationLaneGeometry,
  zi as glideAnnotationSeverity,
  Tr as glideFocusQuietFill,
  ui as glideVerticalMetrics,
  kr as isGlideFocusQuietRow,
  il as isPendingDraftRow,
  ji as normalizeGlideAnnotationCount,
  ll as normalizePendingDraftValidation,
  Xi as pendingDraftActionCell,
  sl as pendingDraftKeyOf,
  ro as pendingDraftRowPalette,
  qi as pendingDraftRowTheme,
  Vi as pendingDraftTextCell,
  Ar as resolveGlideFocusRow,
  Qi as seededTextCell,
  Ji as staticCell,
  Mt as summarizeGlideAnnotations,
  cl as summarizePendingDraftIssues,
  Zi as textCell,
  al as withGlideCellSelectable,
  el as withGlideCellTint
};
