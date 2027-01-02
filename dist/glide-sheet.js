"use client";
import { jsx as S, jsxs as kt, Fragment as Gr } from "react/jsx-runtime";
import Lr, { useMemo as Q, useEffect as re, useRef as C, useLayoutEffect as go, useState as Ae, useCallback as w } from "react";
import { getDefaultTheme as Ir, GridCellKind as j, TextCellEntry as Or, CompactSelection as $t, DataEditorWithRowDetails as Hr } from "@glideapps/glide-data-grid";
import { GridCellKind as gl } from "@glideapps/glide-data-grid";
import { Eye as mo, Copy as Br, ClipboardPaste as Pr, Trash2 as _r, Scissors as Kr } from "lucide-react";
import { u as yn, a as Ro, b as Do, P as Nr, M as Go, c as zr, d as Wr, g as $r, G as Ur, e as Yr, f as jr, m as Xr, I as po, s as Kt, i as Vr, h as qr, j as Qr, k as Jr, l as Zr, n as ei, T as ti, o as yo, p as bo, C as ni, q as Et, r as vo, t as oi, v as ri, w as ii } from "./chunks/RowDisclosure-wonjaBc_.js";
import { x as pl, y as yl, z as bl, A as vl, B as xl, D as wl, R as Cl, E as kl, F as El, H as Sl, J as Tl, K as Fl, L as Ml } from "./chunks/RowDisclosure-wonjaBc_.js";
import { t as li, c as ai, s as ci, m as pn, l as Nt, g as si, u as ui, o as di, k as fi, w as xo, p as wo, j as hi, v as gi, D as mi, x as pi, n as yi } from "./chunks/roles-CVhqGQUB.js";
import { P as Rl, y as Dl, z as Gl, A as Ll, B as Il, C as Ol, r as Hl, E as Bl, q as Pl } from "./chunks/roles-CVhqGQUB.js";
import { n as Co, c as bi } from "./chunks/glide-overlay-Dzv5-G4w.js";
import { G as Kl, g as Nl, a as zl, s as Wl } from "./chunks/glide-overlay-Dzv5-G4w.js";
import { D as Lo, E as Io, F as vi, v as xi, H as ko, I as wi, n as Ci, l as Eo, m as zt, B as ki, k as Wt, z as So, h as Ei, J as Si, L as Ti, M as Fi, N as Mi, O as Ai, Q as Ri, R as Di, f as Gi, y as Li, c as Ii } from "./chunks/pendingDraftCells-Bt7tMArg.js";
import { s as Ul, t as Yl, u as jl, S as Xl, T as Vl, U as ql, x as Ql } from "./chunks/pendingDraftCells-Bt7tMArg.js";
function Oo(i = "light") {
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
function Oi(i = {}) {
  const {
    fontSize: a = 12,
    mode: s = "light",
    accent: y = "#2563eb",
    controlLane: x,
    annotationLane: g,
    glyphSize: b,
    metaFontSize: A,
    smallFontSize: R,
    cellHorizontalPadding: M = 8,
    cellVerticalPadding: m = 4,
    overrides: X
  } = i, B = Ir(), L = s === "light";
  return {
    ...B,
    accentColor: y,
    accentFg: "#ffffff",
    accentLight: L ? "#dbeafe" : "#3f3f46",
    textDark: L ? "#18181b" : "#ffffff",
    textMedium: L ? "#71717a" : "#a1a1aa",
    textLight: L ? "#a1a1aa" : "#71717a",
    textBubble: L ? "#18181b" : "#ffffff",
    ...ai(s),
    bgCell: L ? "#ffffff" : "#18181b",
    bgCellMedium: L ? "#fafafa" : "#1c1c1f",
    bgBubble: L ? "#f4f4f5" : "#27272a",
    bgBubbleSelected: L ? "#dbeafe" : "#3f3f46",
    bgSearchResult: L ? "#fef08a" : "#713f12",
    borderColor: L ? "#e4e4e7" : "#3f3f46",
    drilldownBorder: L ? "#e4e4e7" : "#3f3f46",
    linkColor: y,
    cellHorizontalPadding: M,
    cellVerticalPadding: m,
    headerFontStyle: `600 ${Math.max(10, a - 1)}px`,
    baseFontStyle: `${a}px`,
    markerFontStyle: `500 ${a}px`,
    fontFamily: "Inter, Roboto, -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Ubuntu, noto, arial, sans-serif",
    editorFontSize: `${a}px`,
    lineHeight: 1.4,
    /* fork: role-aware focus reads this; editable focus stays the accent. */
    glideMutedFocusColor: L ? "#71717a" : "#a1a1aa",
    ...x !== void 0 ? { glideControlLane: x } : null,
    ...g !== void 0 ? { glideAnnotationLane: g } : null,
    ...b !== void 0 ? { glideGlyphSize: b } : null,
    ...A !== void 0 ? { glideMetaFontSize: A } : null,
    ...R !== void 0 ? { glideSmallFontSize: R } : null,
    ...X
  };
}
function Hi(i = 12, a) {
  const s = yn(), y = (s == null ? void 0 : s.mode) ?? "light", x = Ro(), { menu: g, glide: b } = x, A = x.coarse && x.scale > 0, R = g.touchTarget, M = A ? Math.max(i, b.fontSize) : i;
  return Q(() => {
    const m = li((s == null ? void 0 : s.accent) ?? "zinc");
    return {
      theme: Oi({
        fontSize: M,
        mode: y,
        accent: m,
        controlLane: R,
        annotationLane: b.annotationLane,
        glyphSize: b.glyph,
        metaFontSize: b.metaFs,
        smallFontSize: b.smallFs,
        cellHorizontalPadding: b.cellPadX,
        cellVerticalPadding: b.cellPadY,
        overrides: a
      }),
      cellColors: Oo(y),
      mode: y,
      fontSize: M,
      bumped: A
    };
  }, [y, s == null ? void 0 : s.accent, M, R, b.annotationLane, b.glyph, b.metaFs, b.smallFs, b.cellPadX, b.cellPadY, A, a]);
}
function Bi(i) {
  const a = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let y = 0;
  const x = (g) => {
    let b = a.get(g);
    b || (b = { current: null }, a.set(g, b));
    let A = s.get(g);
    if (!A) {
      A = (M) => {
        const { value: m, onChange: X, onBaselineChange: B, onFinishedEditing: L, isHighlighted: Re, validatedSelection: de, initialValue: fe, pickerInputMode: Ne } = M, he = Ne === "select-only", Z = b.current, { cfg: p, align: I, activation: N, selectAllOnOpen: Je, originalValue: ie, portal: Ze } = Z, le = C(m), xe = C(!1), Be = C(null), ge = C(null), me = (m == null ? void 0 : m.kind) === j.Custom ? m.data : void 0, De = (me == null ? void 0 : me.kind) === "kit-action-field", Ft = String(De ? (me == null ? void 0 : me.value) ?? "" : (m == null ? void 0 : m.data) ?? ""), ze = (O, F = !1) => {
          var dt, Mt, At;
          const We = ((dt = le.current) == null ? void 0 : dt.kind) === j.Custom && ((Mt = le.current.data) == null ? void 0 : Mt.kind) === "kit-action-field" ? le.current : (m == null ? void 0 : m.kind) === j.Custom && ((At = m.data) == null ? void 0 : At.kind) === "kit-action-field" ? m : null, nt = We ? { ...We, copyData: O, data: { ...We.data, value: O, displayValue: O } } : { kind: j.Text, data: O, displayData: O, allowOverlay: !0 };
          le.current = nt, F && B ? B(nt) : X(nt);
        }, Ut = () => L(xe.current ? le.current : void 0), et = () => L(
          xe.current ? le.current : void 0,
          [1, 0]
        ), tt = () => L(void 0, [0, 0]);
        if (go(() => {
          if (N < 0) return;
          const O = (p == null ? void 0 : p.kind) === "select";
          fe !== void 0 && (De && !O ? ze(fe) : O && (!De && (m == null ? void 0 : m.kind) === j.Text && m.data !== ie ? ze(ie, !0) : B == null || B(m)));
          const F = Be.current;
          F && (F.focus({ preventScroll: !Co(F) }), Je ? F.select() : F.setSelectionRange(F.value.length, F.value.length));
        }, [N]), go(() => {
          if (N < 0 || (p == null ? void 0 : p.kind) !== "select") return;
          const O = ge.current;
          if (!O) return;
          const F = O.querySelector("input, textarea, [data-search-trigger]");
          !F || F.ownerDocument.activeElement === F || F.focus({ preventScroll: !Co(F) });
        }, [N]), p === null)
          return /* @__PURE__ */ S(
            Or,
            {
              style: I ? { textAlign: I } : void 0,
              highlight: Re,
              autoFocus: (m == null ? void 0 : m.readonly) !== !0,
              disabled: (m == null ? void 0 : m.readonly) === !0,
              altNewline: !0,
              value: Ft,
              validatedSelection: de,
              onChange: (O) => ze(O.target.value)
            }
          );
        if (p.kind === "text") {
          const O = (F) => ze(p.uppercase ? F.toUpperCase() : F);
          return /* @__PURE__ */ S(
            "input",
            {
              ref: Be,
              className: "ui-input ui-touch-editable",
              value: Ft,
              style: {
                width: "100%",
                height: "100%",
                border: "none",
                borderRadius: 0,
                background: "transparent",
                textAlign: p.align ?? I,
                outline: "none"
              },
              placeholder: p.placeholder,
              onChange: (F) => O(F.target.value),
              onKeyDown: (F) => {
                if (F.key === "Enter" && !F.shiftKey) {
                  F.preventDefault(), F.stopPropagation();
                  const We = le.current;
                  window.setTimeout(() => L(We), 0);
                }
              }
            }
          );
        }
        const ct = (m == null ? void 0 : m.kind) === j.Custom ? m.data : void 0, st = p.seedValue ?? (ct ? ct.seedValue ?? ct.value ?? "" : ie), ut = (O) => {
          xe.current = !0, ze(O[0] ?? "");
        };
        return /* @__PURE__ */ S("div", { ref: ge, style: { width: "100%", height: "100%" }, onKeyDown: (O) => O.stopPropagation(), children: /* @__PURE__ */ S(
          Nr,
          {
            appearance: "inline",
            mode: "single",
            values: st ? [st] : [],
            items: p.items,
            groups: p.groups,
            resolveBy: p.resolveBy ?? "id",
            onChange: ut,
            onExit: () => {
              xe.current ? Ut() : tt();
            },
            onTabExit: () => et(),
            onEscape: () => {
              xe.current = !1, tt();
            },
            placeholder: p.placeholder,
            style: { height: "100%" },
            defaultOpen: !0,
            autoFocus: !0,
            inputReadOnly: he,
            initialQuery: he ? void 0 : fe,
            selectAllOnOpen: Je,
            browse: p.browse,
            panelMinWidth: p.panelMinWidth,
            createLabel: he ? void 0 : p.createLabel,
            onCreateItem: he ? void 0 : p.onCreateItem,
            portalTarget: Ze,
            allowFreeText: !1
          }
        ) });
      };
      const R = A;
      A = (M) => /* @__PURE__ */ S(Go, { density: "compact", children: /* @__PURE__ */ S(R, { ...M }) }), s.set(g, A);
    }
    return { Editor: A, box: b };
  };
  return (g) => {
    var ge;
    const b = i();
    if (!b) return;
    const { readOnlyRef: A, columns: R, getValue: M, editors: m, getEditor: X, portalRef: B } = b, L = b.columnOffset ?? 0;
    if (A.current) return;
    const Re = g == null ? void 0 : g.location, de = (g == null ? void 0 : g.kind) === j.Custom ? (ge = g.data) == null ? void 0 : ge.kind : void 0, fe = de === "kit-picker", Ne = de === "kit-action-field";
    if (!Re || g.kind !== j.Text && !fe && !Ne || g.readonly === !0) return;
    const [he, Z] = Re, p = R[he - L];
    if (!p) return;
    const I = p.key;
    let N = X ? X(Z, I) : m == null ? void 0 : m[I];
    (N == null ? void 0 : N.kind) === "text" && N.align === void 0 && p.align && (N = { ...N, align: p.align });
    const Je = !N && (p.align === "center" || p.align === "right");
    if (!N && !Je && !Ne) return;
    const ie = String(M(Z, I) ?? ""), Ze = String(fe ? g.data.seedValue ?? g.data.value ?? "" : g.data ?? ""), le = ie === Ze, { Editor: xe, box: Be } = x(I);
    return Be.current = {
      cfg: N ?? null,
      align: p.align,
      activation: ++y,
      selectAllOnOpen: le,
      originalValue: ie,
      portal: B.current
    }, !N || N.kind === "text" ? { editor: xe } : { editor: xe, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function Pi() {
  const i = Do(), a = Lr.useMemo(() => {
    var x;
    const s = (x = i ?? (typeof document < "u" ? document : null)) == null ? void 0 : x.defaultView, y = (g) => {
      g.key === "Escape" && g.preventDefault();
    };
    return {
      onCellActivated: () => s == null ? void 0 : s.addEventListener("keydown", y, !0),
      onFinishedEditing: () => s == null ? void 0 : s.removeEventListener("keydown", y, !0)
    };
  }, [i]);
  return re(() => a.onFinishedEditing, [a]), a;
}
const _i = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, Ki = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function Ho(i) {
  const a = Math.max(14, i.height - 8);
  return {
    boxX: i.x + 4,
    boxY: i.y + (i.height - a) / 2,
    boxW: i.width - 8,
    boxH: a
  };
}
function Ni(i, a, s, y) {
  const x = Lo(s), g = y.variant ?? "subtle", { boxX: b, boxY: A, boxW: R, boxH: M } = Ho(a);
  if (R <= 0) return;
  let m = null, X = null, B = s.textDark;
  g === "primary" ? (m = s.accentColor, B = s.accentFg) : g === "outline" ? X = s.borderColor : g === "danger" ? (B = x ? "#fca5a5" : "#b91c1c", X = x ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : m = s.bgBubble, i.save(), i.globalAlpha = y.disabled ? 0.45 : 1, Io(i, b, A, R, M, 6), m && (i.fillStyle = m, i.fill()), y.hoverAmount > 0 && !y.disabled && (i.fillStyle = g === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", i.globalAlpha *= Math.min(1, y.hoverAmount), i.fill()), y.highlighted && !y.disabled && (i.strokeStyle = s.accentColor, i.globalAlpha = 0.55, i.lineWidth = 1.5, i.stroke(), i.globalAlpha = 1), X && (i.strokeStyle = X, i.lineWidth = 1, i.stroke());
  const L = s.glideMetaFontSize, Re = Math.max(10, Math.min(L ?? 12, M - 8));
  i.font = `600 ${Re}px ${s.fontFamily}`, i.textBaseline = "middle";
  const de = Math.min(s.glideGlyphSize ?? 14, M - 6), fe = 5, he = i.measureText(y.label).width + (y.icon ? de + fe : 0);
  let Z = b + Math.max(6, (R - he) / 2);
  const p = A + M / 2;
  y.icon && (vi(i, y.icon, Z, p - de / 2, de, B), Z += de + fe), i.fillStyle = B, i.textAlign = "left", i.fillText(y.label, Z, p), i.restore();
}
const zi = ({ value: i, onFinishedEditing: a }) => {
  const s = i == null ? void 0 : i.data, y = yn(), [x, g] = Ae((s == null ? void 0 : s.value) ?? "");
  if (!s) return null;
  const b = (R) => {
    var M;
    R !== void 0 && ((M = s.onSubmit) == null || M.call(s, R)), a(R === void 0 ? void 0 : i);
  }, A = {
    value: x,
    onChange: g,
    triggerLabel: s.label,
    placeholder: s.placeholder ?? (s.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (y == null ? void 0 : y.mode) ?? "light",
    onCancel: () => b(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ S("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: s.mode === "search" ? /* @__PURE__ */ S(zr, { ...A, onSubmit: (R) => b(R), expandedWidth: 260 }) : /* @__PURE__ */ S(Wr, { ...A, variant: s.variant === "danger" ? "outline" : s.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (R) => b(R) }) });
};
function Wi(i, a) {
  return {
    kind: j.Custom,
    isMatch: (s) => {
      var y;
      return ((y = s.data) == null ? void 0 : y.kind) === i;
    },
    draw: a,
    needsHover: !0
  };
}
const $i = {
  kind: j.Custom,
  isMatch: (i) => {
    var a;
    return ((a = i.data) == null ? void 0 : a.kind) === "kit-badge";
  },
  draw: ({ ctx: i, rect: a, theme: s }, y) => {
    const x = y.data.tone ?? "neutral", g = Lo(s) ? Ki[x] : _i[x], b = Math.max(10, Math.min(s.glideSmallFontSize ?? 11, a.height - 10));
    i.save(), i.font = `600 ${b}px ${s.fontFamily}`;
    const A = i.measureText(y.data.label).width, M = Math.min(a.width - 8, A + 7 * 2), m = Math.min(a.height - 8, b + 8), X = a.x + (a.width - M) / 2, B = a.y + (a.height - m) / 2;
    Io(i, X, B, M, m, m / 2), i.fillStyle = g.bg, i.fill(), i.fillStyle = g.fg, i.textAlign = "center", i.textBaseline = "middle", i.fillText(y.data.label, a.x + a.width / 2, B + m / 2), i.restore();
  }
}, Ui = {
  ...Wi("kit-field", (i, a) => {
    Ni(i.ctx, i.rect, i.theme, {
      label: a.data.value ? `${a.data.label}: ${a.data.value}` : a.data.label,
      icon: a.data.icon ?? (a.data.mode === "search" ? "search" : "plus"),
      variant: a.data.variant ?? (a.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: i.hoverAmount,
      highlighted: i.highlighted
    });
  }),
  getControlRects: (i, a) => {
    if (!(a.width > 0) || !(a.height > 0)) return [];
    const { boxX: s, boxY: y, boxW: x, boxH: g } = Ho(a);
    return x > 0 && g > 0 ? [{ x: s, y, width: x, height: g }] : [];
  },
  provideEditor: () => ({ editor: zi, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, Yi = [
  $i,
  Ui
], ji = Yi, Xi = Ur, Vi = Yr, qi = /* @__PURE__ */ new Map(), To = {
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
function Qi(i) {
  return pi(i.bgCell) ?? i.textDark === "#ffffff";
}
const St = {
  columns: $t.empty(),
  rows: $t.empty()
}, Ji = Object.freeze([]);
function Fo(i) {
  return i instanceof Element ? i.matches("canvas") || !!i.closest("canvas") : !1;
}
const Tt = /* @__PURE__ */ new Map();
let Bo = "";
async function Mo(i) {
  Bo = i;
  try {
    await navigator.clipboard.writeText(i);
  } catch {
    const a = document.createElement("textarea");
    a.value = i, a.style.position = "fixed", a.style.left = "-9999px", document.body.appendChild(a), a.select(), document.execCommand("copy"), document.body.removeChild(a);
  }
}
async function Zi() {
  try {
    const i = await navigator.clipboard.readText();
    if (i) return i;
  } catch {
  }
  return Bo;
}
const el = { paste: !1 };
function Ao(i) {
  const a = i.target;
  return a.closest("[data-glide-sheet]") === i.currentTarget && !a.closest("input, textarea, select, [data-paste-owner]") && !a.isContentEditable;
}
function tl(i = !1) {
  const a = C(null), [s, y] = Ae({ width: 0, height: 0 });
  return re(() => {
    const x = a.current;
    if (!x) return;
    const g = () => {
      const A = x.offsetWidth, R = i ? x.clientHeight : 0;
      y((M) => M.width === A && M.height === R ? M : { width: A, height: R });
    };
    g();
    const b = new ResizeObserver(g);
    return b.observe(x), () => b.disconnect();
  }, [i]), { ref: a, width: s.width, height: s.height };
}
const dl = ({
  columns: i,
  rows: a,
  getCellContent: s,
  onCommit: y,
  editableKeys: x,
  readOnly: g,
  emptyLabel: b,
  baseRowHeight: A = Xi,
  baseHeaderHeight: R = Vi,
  fontSize: M = jr,
  baseFontSize: m,
  heightScale: X,
  heightMode: B = "content",
  wrapHeaders: L,
  dataAttr: Re,
  className: de = "",
  editors: fe,
  getEditor: Ne,
  customRenderers: he,
  onCellClick: Z,
  onCellActivated: p,
  selectionKey: I,
  themeOverrides: N,
  tableOutline: Je,
  getRowThemeOverride: ie,
  pendingDraftRow: Ze,
  onCellKeyDown: le,
  fillHandle: xe = !0,
  disableClipboard: Be,
  onColumnMoved: ge,
  onColumnProposeMove: me,
  onColumnResize: De,
  stickyRowAncestors: Ft,
  stickyRowPush: ze,
  overscrollY: Ut,
  apiRef: et,
  height: tt,
  visibleRows: ct,
  scrollable: st,
  freezeColumns: ut = 0,
  rowMarkers: O,
  onAddRow: F,
  addRowHint: We,
  addRowSticky: nt = !1,
  smoothScroll: dt,
  deselectOnBlur: Mt = !1,
  clearSelectionOnOutsideClick: At = !0,
  onSelectionCleared: bn,
  hoverMode: Po = mi,
  pickerInputMode: _o = "search",
  flashOnChange: Ko = !0,
  getRowKey: Yt,
  expandedRowKeys: ot,
  renderRowDetail: jt,
  rowDetailEstimate: vn = 56,
  rowDetailRevision: $e,
  getCellAnnotations: rt,
  isRowPriority: xn,
  renderPeek: we,
  peekLabel: Ue,
  focusMode: wn = !1,
  focusRow: Xt,
  onCurrentCellChange: Cn
}) => {
  var oo, ro, io, lo, ao, co;
  const V = C(a);
  V.current = a;
  const ae = C(!!g);
  ae.current = !!g;
  const Rt = C(bn);
  Rt.current = bn;
  const Vt = w(() => {
    var e;
    (e = Rt.current) == null || e.call(Rt);
  }, []), qt = yn(), Ce = Ro(), { theme: ft, bumped: kn } = Hi(M, N), ke = Qi(ft) ? "dark" : (qt == null ? void 0 : qt.mode) ?? "light", Ye = Q(() => Oo(ke), [ke]), je = C(Ze);
  je.current = Ze;
  const Ee = yi(Po), No = Q(() => ci(ft, Ee), [ft, Ee]), { rowHeight: ht, headerHeight: gt } = Q(
    () => $r({
      baseRowHeight: A,
      baseHeaderHeight: R,
      fontSize: M,
      baseFontSize: m,
      heightScale: X,
      /* Coarse track floors ONLY (never re-scale the host's base heights by the
         bumped type — no font/padding compounding). */
      ...kn ? { minRowHeight: Ce.glide.rowHeight, minHeaderHeight: Ce.glide.headerHeight } : {}
    }),
    [A, R, M, m, X, kn, Ce.glide.rowHeight, Ce.glide.headerHeight]
  ), zo = gt <= 0, { ref: Wo, width: U, height: $o } = tl(B === "fill"), d = Q(() => {
    if (st) return i.map((r) => ({ ...r, width: Math.max(40, Math.round(r.width)) }));
    const e = i.reduce((r, c) => r + c.width, 0);
    if (!U || U <= 0 || e <= 0) return i;
    const n = Math.max(120, Math.floor(U) - 1), t = Math.min(1, i.length - 1), o = i.map((r) => Math.max(40, Math.floor(r.width / e * n)));
    if (t >= 0) {
      const r = o.reduce((c, l) => c + l, 0);
      o[t] = Math.max(40, o[t] + (n - r));
    }
    return i.map((r, c) => ({ ...r, width: o[c] }));
  }, [i, U, st]), Uo = Q(
    () => d.map((e) => ({
      id: e.key,
      title: e.label.toUpperCase(),
      width: e.width,
      ...e.role ? { glideRole: e.role } : {},
      ...e.trailingRowOptions ? { trailingRowOptions: e.trailingRowOptions } : {}
    })),
    [d]
  ), Se = ot != null && jt != null && ot.size > 0, [Qt, Yo] = Ae(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), En = Qt.width === U && Qt.revision === $e ? Qt.heights : qi, pe = w((e) => Yt ? Yt(e) : String(e), [Yt]), Jt = w((e) => !Se || !ot.has(pe(e)) ? 0 : En.get(pe(e)) ?? vn, [Se, ot, En, pe, vn]), jo = w((e) => {
    if (!Se) return null;
    const n = pe(e);
    return ot.has(n) ? jt(e, n) ?? null : null;
  }, [Se, ot, jt, pe]), Xo = w((e) => {
    !e || e.length === 0 || Yo((n) => {
      const t = n.width === U && n.revision === $e ? n.heights : null;
      let o = t != null ? null : /* @__PURE__ */ new Map();
      for (const r of e) {
        const c = pe(r.row), l = t == null ? void 0 : t.get(c);
        l != null && Math.abs(l - r.height) < 0.5 || l !== r.height && (o == null && (o = new Map(t ?? void 0)), o.set(c, r.height));
      }
      return o == null ? n.width === U && n.revision === $e ? n : { width: U, revision: $e, heights: t ?? /* @__PURE__ */ new Map() } : { width: U, revision: $e, heights: o };
    });
  }, [U, $e, pe]), Vo = Q(() => {
    if (!Se) return "";
    const e = [];
    for (let n = 0; n < a.length; n++) e.push(pe(n));
    return e.join("");
  }, [Se, a, pe]), qo = Se ? `${Math.round(U)}:${String($e ?? "")}:${Vo}` : void 0, Sn = Q(() => {
    if (!Se) return 0;
    let e = 0;
    for (let n = 0; n < a.length; n++) e += Jt(n);
    return e;
  }, [Se, a, Jt]), Zt = a.length + (F ? 1 : 0), Qo = gt + Math.max(Zt, 1) * ht + Sn, Tn = ii(ct), en = Tn !== void 0 ? Math.min(Math.max(Zt, 1), Tn) : null, tn = en !== null ? gt + en * ht + (en === Math.max(Zt, 1) ? Sn : 0) : null, Dt = tt == null && tn == null && B === "fill", Fn = tt ?? tn ?? (Dt ? Math.max(gt + ht, $o) : Qo), Jo = tt != null || tn != null || Dt;
  re(() => {
    if (!z.current) return;
    const e = [];
    for (let t = 0; t < a.length; t++)
      for (let o = 0; o < d.length; o++) e.push({ cell: [o, t] });
    const n = setTimeout(() => {
      var t;
      return (t = z.current) == null ? void 0 : t.updateCells(e);
    }, 0);
    return () => clearTimeout(n);
  }, [a, d, ie]);
  const Pe = Do(), _e = C(null), Xe = C(null), [nn, on] = Ae(null);
  re(() => {
    const e = Pe ?? (typeof document < "u" ? document : null), n = Xr({ host: _e.current, doc: e });
    if (!n) {
      Xe.current = null, on(null);
      return;
    }
    return Xe.current = n.layer, on(n.layer), () => {
      Xe.current === n.layer && (Xe.current = null), on((t) => t === n.layer ? null : t), n.dispose();
    };
  }, [Pe]);
  const Zo = Q(
    () => nn ? bi(nn, _e) : null,
    [nn]
  ), Mn = C(null);
  Mn.current = {
    readOnlyRef: ae,
    columns: d,
    getValue: (e, n) => {
      var t;
      return String(((t = V.current[e]) == null ? void 0 : t[n]) ?? "");
    },
    editors: fe,
    getEditor: Ne,
    portalRef: Xe,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: O ? 1 : 0
  };
  const er = Q(() => Bi(() => Mn.current), []), rn = Pi(), z = C(null), [Ve, Gt] = Ae(() => (I ? Tt.get(I) : void 0) ?? St);
  re(() => {
    Gt(I ? Tt.get(I) ?? St : St);
  }, [I]);
  const ce = C(Ve);
  ce.current = Ve;
  const [se, Ge] = Ae(null), it = C(null), [v, mt] = Ae(null), ee = C(v);
  ee.current = v;
  const Lt = C(null), [ye, Te] = Ae(null), [Fe, An] = Ae(null), Rn = C(x);
  Rn.current = x;
  const Le = C(d);
  Le.current = d;
  const pt = C(rt);
  pt.current = rt;
  const It = C(xn);
  It.current = xn;
  const te = C(we);
  te.current = we;
  const tr = C(Ue);
  tr.current = Ue;
  const ln = C(wn);
  ln.current = wn;
  const nr = C(Xt);
  nr.current = Xt;
  const Ot = C(Cn);
  Ot.current = Cn;
  const Ht = C(ke);
  Ht.current = ke;
  const Dn = C(ut);
  Dn.current = ut;
  const yt = C(s);
  yt.current = s;
  const Gn = C(null), Ln = w((e, n) => {
    var c;
    const t = Gn.current;
    if (!t) return !0;
    const o = e >= t.x && e < t.x + t.width && n >= t.y && n < t.y + t.height, r = e < Dn.current || (((c = t.freezeRegions) == null ? void 0 : c.some((l) => e >= l.x && e < l.x + l.width && n >= l.y && n < l.y + l.height)) ?? !1);
    return o || r;
  }, []), Ie = w((e, n) => {
    var r;
    const t = Le.current.findIndex((c) => c.key === n);
    if (t < 0 || e < 0 || !Ln(t, e)) return null;
    const o = (r = z.current) == null ? void 0 : r.getBounds(t, e);
    return !o || o.width <= 0 || o.height <= 0 ? null : { x: o.x, y: o.y, width: o.width, height: o.height };
  }, [Ln]), _ = w((e) => {
    var t;
    const n = ee.current;
    mt(null), (n == null ? void 0 : n.mode) === "pinned" && (e == null ? void 0 : e.restoreFocus) !== !1 && ((t = z.current) == null || t.focus());
  }, []), bt = w((e, n, t) => {
    var r;
    if (e < 0 || e >= V.current.length || !Le.current.some((c) => c.key === n) || ((r = te.current) == null ? void 0 : r.call(te, e, n)) == null) return !1;
    const o = Ie(e, n);
    return o ? (Te(null), mt({ row: e, colKey: n, mode: t, bounds: o }), !0) : !1;
  }, [Ie]), or = w((e) => {
    var f;
    const [n, t] = e, o = Le.current[n], r = V.current[t];
    if (!o || !r) return !1;
    const c = yt.current(o, r, t);
    if (!c || c.selectable === !1 || c.kind === j.Boolean || c.kind === j.Custom) return !1;
    const l = pn(c, {
      columnEditable: Rn.current.has(o.key),
      gridReadOnly: !!ae.current
    });
    return l === "editable" || l === "action" ? !1 : ((f = te.current) == null ? void 0 : f.call(te, t, o.key)) != null;
  }, []), D = (oo = Ve.current) == null ? void 0 : oo.cell, q = D ? D[1] : null, Y = D && d[D[0]] ? d[D[0]].key : null, In = C(Y);
  In.current = Y;
  const On = C(q);
  On.current = q;
  const qe = Q(() => {
    if (!D) return null;
    const e = d[D[0]], n = a[D[1]];
    return !e || !n ? null : s(e, n, D[1]);
  }, [D, d, a, s]), Hn = Q(() => !qe || g || !Nt(qe) ? Ji : si(qe), [qe, g]), rr = Q(
    () => ({ rows: a, columns: i, gridWidth: U }),
    [a, i, U]
  ), [an, Bn] = Ae(!1), Bt = w((e, n) => {
    var t, o;
    return n ? (xi(e, n.label), (t = n.onActivate) == null || t.call(n), (o = z.current) == null || o.updateCells([{ cell: e }]), !0) : !1;
  }, []), vt = ui({
    cell: D ?? null,
    actions: Hn,
    resetKey: rr,
    onActivate: (e, n, t) => {
      if (!D || !qe || !zt(qe)) return;
      const o = qe.data.buttons[e];
      o && (Bt(D, o), p == null || p(D, { inputType: "keyboard", key: t }));
    }
  }), xt = vt.activeIndex, Pn = C(xt);
  Pn.current = xt;
  const _n = vt.syncFromPointer, Kn = oi(Xt, q), Nn = C(Kn);
  Nn.current = Kn, re(() => {
    var e;
    (e = Ot.current) == null || e.call(
      Ot,
      q != null && Y ? { row: q, colKey: Y } : null
    );
  }, [q, Y]);
  const cn = w(() => {
    var o;
    if (!po) return;
    const e = On.current, n = In.current;
    if (e == null || !n || ee.current) {
      An((r) => r && null);
      return;
    }
    const t = ((o = te.current) == null ? void 0 : o.call(te, e, n)) != null ? Ie(e, n) : null;
    An((r) => t ? r && r.x === t.x && r.y === t.y && r.width === t.width && r.height === t.height ? r : t : r && null);
  }, [Ie]);
  re(() => {
    cn();
  }, [cn, q, Y, U, a, d]), re(() => {
    mt((e) => e && null), Te((e) => e && null);
  }, [a, i, U]);
  const zn = v != null, ir = v == null ? void 0 : v.mode;
  re(() => {
    if (!zn) return;
    const e = Pe ?? (typeof document < "u" ? document : null), n = (e == null ? void 0 : e.defaultView) ?? null;
    if (!e) return;
    const t = (f) => {
      const u = ee.current;
      if (u) {
        if (f.key === "Escape") {
          f.preventDefault(), f.stopPropagation(), _({ restoreFocus: !0 });
          return;
        }
        f.key === " " && u.mode === "hold" && (f.preventDefault(), f.stopPropagation());
      }
    }, o = (f) => {
      const u = ee.current;
      f.key === " " && (u == null ? void 0 : u.mode) === "hold" && (f.preventDefault(), f.stopPropagation(), _({ restoreFocus: !1 }));
    }, r = (f) => {
      var T, k;
      const u = f.target;
      u && ((T = _e.current) != null && T.contains(u) || (k = Lt.current) != null && k.contains(u) || _({ restoreFocus: !1 }));
    }, c = () => _({ restoreFocus: !1 }), l = (f) => {
      var k;
      const u = ee.current;
      if (!u || u.mode !== "pinned") return;
      const T = f.target;
      T && ((k = Lt.current) != null && k.contains(T)) || _({ restoreFocus: !1 });
    };
    return e.addEventListener("keydown", t, !0), e.addEventListener("keyup", o, !0), e.addEventListener("focusin", r, !0), e.addEventListener("pointerdown", l, !0), n == null || n.addEventListener("blur", c), () => {
      e.removeEventListener("keydown", t, !0), e.removeEventListener("keyup", o, !0), e.removeEventListener("focusin", r, !0), e.removeEventListener("pointerdown", l, !0), n == null || n.removeEventListener("blur", c);
    };
  }, [zn, ir, Pe, _]), re(() => {
    var n;
    if (!v) return;
    if (((n = te.current) == null ? void 0 : n.call(te, v.row, v.colKey)) == null) {
      _({ restoreFocus: !1 });
      return;
    }
    const e = Ie(v.row, v.colKey);
    if (!e) {
      _({ restoreFocus: !1 });
      return;
    }
    (e.x !== v.bounds.x || e.y !== v.bounds.y || e.width !== v.bounds.width || e.height !== v.bounds.height) && mt({ ...v, bounds: e });
  }, [v, Ie, _]);
  const sn = w(() => {
    const e = ce.current, n = e.current !== void 0 || e.rows.length > 0 || e.columns.length > 0;
    ce.current = St, Gt(St), I && Tt.delete(I), n && Vt();
  }, [I, Vt]), Qe = w((e, n) => {
    var c, l;
    const t = d.findIndex((f) => f.key === n);
    if (t < 0 || e < 0) return;
    const r = {
      current: { cell: [t, e], range: { x: t, y: e, width: 1, height: 1 }, rangeStack: [] },
      columns: $t.empty(),
      rows: $t.empty()
    };
    (c = z.current) == null || c.focus(), ce.current = r, Gt(r), I && Tt.set(I, r), (l = z.current) == null || l.scrollTo(t, e, "vertical");
  }, [d, I]);
  re(() => {
    if (et)
      return et.current = {
        openCellEditor: (e, n) => {
          var o;
          const t = d.findIndex((r) => r.key === n);
          t >= 0 && ((o = z.current) == null || o.openCellEditor(t, e));
        },
        getCellBounds: (e, n) => {
          var o;
          const t = d.findIndex((r) => r.key === n);
          return t >= 0 ? (o = z.current) == null ? void 0 : o.getBounds(t, e) : void 0;
        },
        selectCell: Qe,
        clearSelection: sn,
        openPeek: (e, n) => {
          bt(e, n, "pinned");
        },
        closePeek: () => _({ restoreFocus: !0 })
      }, () => {
        et.current = null;
      };
  }, [et, d, Qe, sn, bt, _]);
  const lr = w((e, n, t) => {
    var r;
    const o = (r = d[t]) == null ? void 0 : r.key;
    o && Number.isFinite(n) && (De == null || De(o, Math.max(40, Math.round(n))));
  }, [d, De]), Pt = Q(() => d.map((e) => e.key), [d]), ar = w((e, n) => {
    const t = ko(Pt, e, n);
    t && (ge == null || ge(t.fromKey, t.toKey));
  }, [Pt, ge]), cr = w((e, n) => {
    const t = ko(Pt, e, n);
    return t ? me ? me(t.fromKey, t.toKey) !== !1 : !0 : !1;
  }, [Pt, me]), sr = w((e) => {
    var l, f;
    const n = e == null ? void 0 : e.location, t = (e == null ? void 0 : e.kind) === "cell" && n && n[1] >= 0 && n[1] < V.current.length ? { col: n[0], row: n[1] } : null, o = it.current;
    if ((o == null ? void 0 : o.col) === (t == null ? void 0 : t.col) && (o == null ? void 0 : o.row) === (t == null ? void 0 : t.row)) return;
    if (it.current = t, t && pt.current && !ee.current) {
      const u = (l = Le.current[t.col]) == null ? void 0 : l.key, T = u ? pt.current(t.row, u) : null, k = Kt(T), K = ri();
      if (k.items.length > 0 && K !== "touch" && K !== "pen") {
        const E = Ie(t.row, u);
        E && Te((h) => h && h.row === t.row && h.colKey === u && h.summary.text === k.text && h.bounds.x === E.x && h.bounds.y === E.y && h.bounds.width === E.width && h.bounds.height === E.height ? h : { row: t.row, colKey: u, bounds: E, summary: k });
      } else
        Te((E) => E && null);
    } else
      Te((u) => u && null);
    if (Ee === "none") return;
    const r = /* @__PURE__ */ new Map(), c = (u, T) => {
      u >= 0 && u < d.length && T >= 0 && r.set(`${u}:${T}`, { cell: [u, T] });
    };
    if (Ee === "cell")
      o && c(o.col, o.row), t && c(t.col, t.row);
    else {
      const u = /* @__PURE__ */ new Set();
      o && u.add(o.row), t && u.add(t.row);
      for (const T of u) for (let k = 0; k < d.length; k++) c(k, T);
    }
    r.size && ((f = z.current) == null || f.updateCells([...r.values()]));
  }, [d.length, Ee, Ie]);
  re(() => {
    if (it.current = null, !z.current) return;
    const e = [];
    for (let n = 0; n < a.length; n++)
      for (let t = 0; t < d.length; t++) e.push({ cell: [t, n] });
    e.length && z.current.updateCells(e);
  }, [Ee, a.length, d.length]);
  const Wn = w(([e, n]) => {
    var wt, so;
    const t = d[e], o = V.current[n];
    if (!t || !o) return wi({ readonly: !0 });
    const r = yt.current(t, o, n), c = !!ae.current, l = pn(r, {
      columnEditable: x.has(t.key),
      gridReadOnly: c
    }), f = c ? { ...r, readonly: !0, allowOverlay: !1 } : l !== "editable" ? { ...r, allowOverlay: !1 } : r, u = di(f, l), T = it.current, k = fi(
      Ee,
      T ? [T.col, T.row] : null,
      e,
      n
    ), K = u.themeOverride ?? {}, E = K.bgCell !== void 0 || K.bgCellMedium !== void 0, h = (J, oe) => Li(J, oe), G = (J) => h(u, J), H = k ? Ye.editableHoverBg : Ye.editableBg, W = k ? Ye.calculatedHoverBg : Ye.calculatedBg, ue = ((wt = je.current) == null ? void 0 : wt.call(je, o, n)) ?? !1 ? wo(ke) : null, ne = (ie == null ? void 0 : ie(n)) ?? (ue ? {
      bgCell: ue.bgCell,
      bgCellMedium: ue.bgCellMedium,
      textDark: ue.textDark,
      textMedium: ue.textMedium,
      textLight: ue.textLight
    } : void 0), P = (J) => {
      if (!ne) return J;
      const oe = J.themeOverride ?? {}, ve = ne.bgCell !== void 0 || ne.bgCellMedium !== void 0, at = { ...ne, ...oe }, Ct = ve && !E;
      if (Ct) {
        const fo = ne.bgCell ?? ne.bgCellMedium, mn = k ? ne.bgCellMedium ?? fo : fo, ho = ne.bgCellMedium ?? mn;
        mn !== void 0 && (at.bgCell = mn), ho !== void 0 && (at.bgCellMedium = ho);
      }
      const uo = { ...J, themeOverride: at };
      return Ct && delete uo.glideRoleBg, uo;
    }, be = u.span, He = !!D && D[1] === n && (D[0] === e || be !== void 0 && D[0] >= be[0] && D[0] <= be[1]) ? { activeIndex: xt, focused: an } : null;
    if (u.kind === j.Custom) {
      if (Ci(u))
        return P(l === "editable" && !E ? G(H) : u);
      if (Eo(u) || zt(u)) {
        let J = u;
        return zt(J) && (J = ki(J, (oe) => {
          var at, Ct;
          _n(oe, [e, n]);
          const ve = (Ct = (at = ce.current) == null ? void 0 : at.current) == null ? void 0 : Ct.cell;
          (!ve || ve[0] !== e || ve[1] !== n) && Qe(n, t.key);
        })), xo(P(J), He);
      }
      if (Wt(u)) {
        const J = ((so = d[u.span ? u.span[0] : e]) == null ? void 0 : so.key) ?? t.key, oe = So(u, () => Qe(n, J));
        let ve;
        return l === "editable" ? ve = P(E ? oe : h(oe, H)) : l === "calculated" ? ve = P(E ? oe : h(oe, W)) : l === "read-only" && k ? ve = P(E ? oe : h(oe, Ye.readonlyHoverBg)) : ve = P(oe), xo(ve, He);
      }
      return P(u);
    }
    return P(l === "editable" ? E ? u : G(H) : l === "calculated" ? E ? u : G(W) : l === "read-only" && k ? E ? u : G(Ye.readonlyHoverBg) : u);
  }, [d, s, Ye, x, Ee, Qe, ie, ke, D, xt, an, _n]), $n = C([]);
  re(() => {
    const e = z.current;
    if (!e) return;
    const t = D ? ((l, f) => {
      const u = [], T = (G, H) => {
        G < 0 || H < 0 || u.some((W) => W[0] === G && W[1] === H) || u.push([G, H]);
      };
      T(l, f);
      const k = Le.current[l], K = V.current[f], E = k && K ? yt.current(k, K, f) : null, h = E == null ? void 0 : E.span;
      if (h && h[1] > h[0]) for (let G = h[0]; G <= h[1]; G++) T(G, f);
      return u;
    })(D[0], D[1]) : [], o = [], r = /* @__PURE__ */ new Set(), c = (l) => {
      const f = `${l[0]}:${l[1]}`;
      r.has(f) || (r.add(f), o.push(l));
    };
    for (const l of $n.current) c(l);
    for (const l of t) c(l);
    $n.current = t, o.length > 0 && e.updateCells(o.map((l) => ({ cell: l })));
  }, [D ? D[0] : -1, D ? D[1] : -1, xt, an]);
  const ur = w((e, n) => {
    var P, be, Me, He, wt;
    const { ctx: t, rect: o, theme: r } = e, c = (P = Le.current[e.col]) == null ? void 0 : P.key, l = c && pt.current ? pt.current(e.row, c) : null, f = l && l.length > 0 ? Kt(l) : null, u = ((be = It.current) == null ? void 0 : be.call(It, e.row)) ?? !1;
    Vr({
      focusMode: ln.current,
      focusRow: ln.current ? Nn.current : null,
      row: e.row,
      highlighted: !!e.highlighted,
      priority: u || !!(f != null && f.hasErrors)
    }) && (t.save(), t.fillStyle = qr(Ht.current), t.fillRect(o.x, o.y, o.width, o.height), t.restore());
    const k = ((Me = e.cell) == null ? void 0 : Me.kind) === j.Text || ((He = e.cell) == null ? void 0 : He.kind) === j.Number, K = r.glideAnnotationLane ?? Qr, E = f != null && f.primary && k && o.width >= K + 12 ? K : 0;
    if (E > 0 ? (t.save(), t.beginPath(), t.rect(o.x, o.y, o.width - E, o.height), t.clip(), n(), t.restore(), Jr(
      t,
      { rect: o, theme: r, hoverAmount: e.hoverAmount, highlighted: e.highlighted },
      f,
      Ht.current,
      K
    )) : n(), e.row < 0 || e.col < 0) return;
    const h = V.current[e.row];
    if (!h || !((wt = je.current) != null && wt.call(je, h, e.row))) return;
    const G = wo(Ht.current), H = e.col === 0, W = e.col === Le.current.length - 1, $ = 2.5, ue = o.x + (H ? $ : 0), ne = o.x + o.width - (W ? $ : 0);
    t.save(), t.strokeStyle = G.outline, t.lineWidth = 1, t.setLineDash([4, 3]), t.beginPath(), t.moveTo(ue, o.y + $), t.lineTo(ne, o.y + $), t.moveTo(ue, o.y + o.height - $), t.lineTo(ne, o.y + o.height - $), H && (t.moveTo(o.x + $, o.y + $), t.lineTo(o.x + $, o.y + o.height - $)), W && (t.moveTo(o.x + o.width - $, o.y + $), t.lineTo(o.x + o.width - $, o.y + o.height - $)), t.stroke(), t.restore();
  }, []), dr = w((e, n) => {
    const { ctx: t, rect: o, column: r, columnIndex: c, theme: l } = e, f = d[c];
    if (!f) return n();
    const u = f.align ?? "left", T = u === "center", k = u === "right";
    if (!(T || k || L)) return n();
    const E = t.globalAlpha;
    t.fillStyle = e.isSelected || e.hasSelectedCell ? l.bgHeaderHasFocus : l.bgHeader, t.fillRect(o.x, o.y, o.width, o.height), e.hoverAmount > 0 && (t.globalAlpha = e.hoverAmount, t.fillStyle = l.bgHeaderHovered, t.fillRect(o.x, o.y, o.width, o.height)), t.globalAlpha = E, t.save(), t.fillStyle = e.isSelected || e.hasSelectedCell ? l.textDark : l.textHeader, t.textAlign = T ? "center" : k ? "right" : "left", t.textBaseline = "middle", t.beginPath(), t.rect(o.x, o.y, o.width, o.height), t.clip();
    const h = T ? o.x + o.width / 2 : k ? o.x + o.width - 6 : o.x + 6, G = String(r.title);
    if (!L)
      t.fillText(G, h, o.y + o.height / 2);
    else {
      const H = [];
      let W = "";
      const $ = o.width - 8;
      for (const P of G.split(/\s+/)) {
        const be = W ? `${W} ${P}` : P;
        if (t.measureText(be).width <= $) {
          W = be;
          continue;
        }
        W && (H.push(W), W = "");
        let Me = "";
        for (const He of P)
          Me && t.measureText(Me + He).width > $ ? (H.push(Me), Me = He) : Me += He;
        W = Me;
      }
      W && H.push(W);
      const ue = Math.min(14, o.height / Math.max(1, H.length)), ne = o.y + o.height / 2 - (H.length - 1) * ue / 2;
      H.forEach((P, be) => t.fillText(P, h, ne + be * ue));
    }
    t.restore();
  }, [d, L]), fr = w((e, n) => {
    Z == null || Z(e, n);
    const [t, o] = e, r = d[t], c = V.current[o];
    if (!r || !c) return;
    const l = s(r, c, o);
    !Ei(l) && !Wt(l) || requestAnimationFrame(() => {
      var f;
      return (f = z.current) == null ? void 0 : f.updateCells([{ cell: e }]);
    });
  }, [d, s, Z]), hr = w((e, n) => {
    var K, E;
    Te(null), ee.current && _({ restoreFocus: !1 });
    const [t, o] = e, r = d[t], c = V.current[o], l = r && c ? s(r, c, o) : null;
    if (!Nt(l)) return;
    const f = (E = (K = ce.current) == null ? void 0 : K.current) == null ? void 0 : E.cell, u = !!f && f[0] === t && f[1] === o, T = l && zt(l) ? l.data.buttons : null, k = l && !ae.current ? T ? T[Math.min(
      Math.max(u ? Pn.current : 0, 0),
      Math.max(0, T.length - 1)
    )] : Eo(l) ? l.data : void 0 : void 0;
    if (k) {
      Bt(e, k), p == null || p(e, n);
      return;
    }
    if (l && Wt(l) && pn(l, {
      columnEditable: x.has(r.key),
      gridReadOnly: !!ae.current
    }) !== "editable" && l.data.action) {
      const G = So(l, () => Qe(o, r.key));
      Bt(e, G.data.action), p == null || p(e, n);
      return;
    }
    rn.onCellActivated(), p == null || p(e, n);
  }, [d, s, p, rn, x, Qe, _, Bt]), Oe = w((e) => {
    if (ae.current) return;
    const n = [];
    for (const t of e) {
      if (!x.has(t.colKey)) continue;
      const o = V.current[t.row];
      if (!o) continue;
      const r = d.find((l) => l.key === t.colKey);
      if (!r) continue;
      const c = yt.current(r, o, t.row);
      Nt(c) && hi(c, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && n.push({ row: t.row, colKey: t.colKey, value: t.val });
    }
    n.length > 0 && y(n);
  }, [d, x, y]), Ke = w(
    () => Si(ce.current, a.length, d.length),
    [a.length, d.length]
  ), gr = w((e) => {
    var r;
    if (ae.current) return !1;
    const n = (c) => {
      if (c.kind === j.Text) return c.data;
      if (c.kind === j.Boolean) return String(c.data);
      const l = Ii(c);
      return l !== void 0 ? l : null;
    }, t = e.length === 1 ? n(e[0].value) : null;
    if (t !== null) {
      const c = Ke();
      if (c && c.width * c.height > 1) {
        const l = Ti(c, d, t);
        if (l.length > 1)
          return Oe(l), !0;
      }
    }
    const o = [];
    for (const c of e) {
      const l = n(c.value);
      l !== null && o.push({
        row: c.location[1],
        colKey: ((r = d[c.location[0]]) == null ? void 0 : r.key) ?? "",
        val: l
      });
    }
    return Oe(o), !0;
  }, [d, Oe, Ke]), Un = w((e, n) => {
    var o, r;
    if (ae.current) return !1;
    const t = Fi(
      [e[0], e[1]],
      n,
      V.current.length,
      d,
      (r = (o = ce.current) == null ? void 0 : o.current) == null ? void 0 : r.range
    );
    return Oe(t), !1;
  }, [d, Oe]), _t = w((e, n) => {
    const t = d[n], o = V.current[e];
    return !t || !o ? !0 : Nt(s(t, o, e));
  }, [d, s]), Yn = w(async () => {
    const e = Ke();
    if (!e) return;
    const n = Mi(a, d, e, _t);
    n.length > 0 && await Mo(n), Ge(null);
  }, [a, d, _t, Ke]), jn = w(async () => {
    if (ae.current) {
      Ge(null);
      return;
    }
    const e = Ke();
    if (!e) return;
    const { text: n, committers: t } = Ai(a, d, e, _t);
    n.length > 0 && (await Mo(n), Oe(t.map((o) => ({ ...o, val: "" })))), Ge(null);
  }, [a, d, Oe, _t, Ke]), mr = w(() => {
    if (ae.current) {
      Ge(null);
      return;
    }
    const e = Ke();
    e && (Oe(Ri(e, d, x)), Ge(null));
  }, [d, x, Oe, Ke]), Xn = w(() => {
    var t;
    const e = ce.current;
    let n = (t = e.current) == null ? void 0 : t.cell;
    if (!n && e.rows.length > 0) {
      for (let o = 0; o < V.current.length; o++)
        if (e.rows.hasIndex(o)) {
          n = [0, o];
          break;
        }
    }
    return n ?? null;
  }, []), un = w((e) => {
    if (ae.current) return;
    const n = Xn();
    n && Un(n, Di(e));
  }, [Xn, Un]), Vn = w(async () => {
    const e = await Zi();
    e && un(e), Ge(null);
  }, [un]), pr = w((e, n) => {
    var r, c;
    n.preventDefault();
    const [t, o] = e;
    o < 0 || o >= V.current.length || (Te(null), ee.current && _({ restoreFocus: !1 }), Ge({
      x: (((r = n.bounds) == null ? void 0 : r.x) ?? 0) + (n.localEventX ?? 0),
      y: (((c = n.bounds) == null ? void 0 : c.y) ?? 0) + (n.localEventY ?? 0),
      row: o,
      col: t
    }));
  }, [_]), dn = ((ro = Ve.current) == null ? void 0 : ro.range) !== void 0 || Ve.rows.length > 0 || Ve.columns.length > 0, yr = w((e) => {
    Gt(e), I && Tt.set(I, e);
  }, [I]), br = Q(
    () => [
      ...ji,
      ...Gi,
      ...he ?? []
    ],
    [he]
  ), fn = v && we ? we(v.row, v.colKey) ?? null : null, vr = v && rt ? rt(v.row, v.colKey) : null, qn = Kt(vr), xr = v ? ((io = d.find((e) => e.key === v.colKey)) == null ? void 0 : io.label) ?? v.colKey : "", wr = v ? (Ue == null ? void 0 : Ue(v.row, v.colKey)) ?? `${xr || "Cell"} preview` : "", Cr = q != null && Y && rt ? rt(q, Y) : null, Qn = Kt(Cr), Jn = Y ? ((lo = d.find((e) => e.key === Y)) == null ? void 0 : lo.label) ?? Y : "", kr = q != null && Y != null && (we == null ? void 0 : we(q, Y)) != null, Er = po && !v && kr && Fe != null, Sr = q != null && Y && Ue ? Ue(q, Y) : "Preview selected cell", Tr = ye ? ((ao = d.find((e) => e.key === ye.colKey)) == null ? void 0 : ao.label) ?? ye.colKey : "", hn = se ? ((co = d[se.col]) == null ? void 0 : co.key) ?? null : null, Zn = se && hn && (we == null ? void 0 : we(se.row, hn)) != null ? { row: se.row, colKey: hn } : null, lt = (Pe == null ? void 0 : Pe.defaultView) ?? (typeof window < "u" ? window : null), Fr = (lt == null ? void 0 : lt.innerWidth) ?? 1024, Mr = (lt == null ? void 0 : lt.innerHeight) ?? 768, Ar = Zr(null, Pe), gn = Ce.menu.touchTarget, eo = Math.max(78, 56 + Ce.meta.mdFs * 2), Rr = Fe ? Math.min(Math.max(8, Fe.x + Fe.width - eo), Math.max(8, Fr - eo - 8)) : 0, to = Fe ? Fe.y + Fe.height + 4 : 0, Dr = Fe ? to + gn + 8 <= Mr - 8 ? to : Math.max(8, Fe.y - gn - 8) : 0, no = ei(
    { x: Rr, y: Dr },
    Ar
  );
  return /* @__PURE__ */ S(Go, { density: "compact", children: /* @__PURE__ */ kt(
    "div",
    {
      ref: _e,
      className: `relative ${de}`,
      ...Re ? { [Re]: "" } : {},
      ...zo ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": ke,
      "data-glide-height-mode": B,
      ...B !== "fill" && !Jo ? { "data-glide-fit": "" } : {},
      style: {
        ...Dt ? { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 } : null,
        // Shared canvas chrome tokens: the header face + accent for DOM chrome
        // (header bands and section frames around the canvas).
        ...gi(ft, ft.accentColor)
      },
      onClickCapture: (e) => {
        var o;
        const n = e.target;
        if (!n || typeof n.closest != "function" || !n.closest('[data-testid="data-grid-canvas"], .dvn-scroller') || n.closest('input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="button"]')) return;
        const t = n.ownerDocument.activeElement;
        t && typeof t.matches == "function" && t.matches('input, textarea, select, [contenteditable="true"], [contenteditable=""]') || (o = z.current) == null || o.focus();
      },
      onFocus: (e) => {
        Fo(e.target) && Bn(!0);
      },
      onBlur: (e) => {
        var r, c, l, f;
        const n = e.relatedTarget, t = !!n && (((r = _e.current) == null ? void 0 : r.contains(n)) || ((c = Xe.current) == null ? void 0 : c.contains(n)) || ((l = Lt.current) == null ? void 0 : l.contains(n)));
        Fo(n) && ((f = _e.current) != null && f.contains(n)) || (Bn(!1), vt.reset()), ee.current && !t && _({ restoreFocus: !1 }), t || Te((u) => u && null), Mt && (t || sn());
      },
      onPasteCapture: (e) => {
        if (Be || !Ao(e)) return;
        const n = e.clipboardData.getData("text/plain");
        n && (e.preventDefault(), e.stopPropagation(), un(n));
      },
      onKeyDownCapture: (e) => {
        var o, r, c, l, f, u, T, k, K, E;
        if (!Be && (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey) {
          const h = e.key.toLowerCase();
          if ((h === "c" || h === "x" || h === "v") && Ao(e)) {
            e.preventDefault(), e.stopPropagation(), h === "c" ? Yn() : h === "x" ? jn() : Vn();
            return;
          }
        }
        if (le) {
          const h = e.target, G = (o = h == null ? void 0 : h.closest) == null ? void 0 : o.call(h, 'input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="listbox"]'), H = (c = (r = ce.current) == null ? void 0 : r.current) == null ? void 0 : c.cell;
          if (!G && H && le(H, e.key, e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        {
          const h = e.target;
          if (!((l = h == null ? void 0 : h.closest) == null ? void 0 : l.call(h, 'input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="dialog"], [role="listbox"], [role="option"]')) && Hn.length > 1 && vt.handleKeyDown(e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        if (e.key === " " && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const h = e.target;
          if (!(h != null && h.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"]'))) {
            if (!ee.current) {
              const G = (u = (f = ce.current) == null ? void 0 : f.current) == null ? void 0 : u.cell;
              if (G && or(G)) {
                const H = Le.current[G[0]];
                if (H) {
                  e.preventDefault(), e.stopPropagation(), bt(G[1], H.key, "hold");
                  return;
                }
              }
            }
          }
        }
        if (e.key !== "Enter" || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const n = (k = (T = ce.current) == null ? void 0 : T.current) == null ? void 0 : k.cell;
        if (!n) return;
        const t = Wn(n);
        !Wt(t) || !t.data.action || (e.preventDefault(), e.stopPropagation(), (E = (K = t.data.action).onActivate) == null || E.call(K), requestAnimationFrame(() => {
          var h;
          return (h = z.current) == null ? void 0 : h.updateCells([{ cell: n }]);
        }));
      },
      onKeyUpCapture: (e) => {
        var n;
        e.key === " " && ((n = ee.current) == null ? void 0 : n.mode) === "hold" && (e.preventDefault(), e.stopPropagation(), _({ restoreFocus: !1 }));
      },
      onPointerLeave: () => {
        var t;
        const e = it.current;
        if (it.current = null, Te((o) => o && null), e == null || Ee === "none") return;
        const n = [];
        if (Ee === "cell") n.push({ cell: [e.col, e.row] });
        else for (let o = 0; o < d.length; o++) n.push({ cell: [o, e.row] });
        (t = z.current) == null || t.updateCells(n);
      },
      children: [
        /* @__PURE__ */ S(
          "div",
          {
            ref: Wo,
            style: {
              touchAction: "manipulation",
              ...Dt ? { flex: "1 1 0%", minHeight: 0 } : null
            },
            children: a.length === 0 && b && !F ? /* @__PURE__ */ S("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: b }) : U > 0 ? /* @__PURE__ */ S(
              Hr,
              {
                ref: z,
                rowDetailBottomInset: F && nt ? ht : 0,
                clearSelectionOnOutsideClick: At,
                onSelectionCleared: Vt,
                pickerInputMode: _o,
                flashOnChange: Ko,
                getRowKey: pe,
                width: Math.max(120, Math.floor(U) - 1),
                height: Fn,
                columns: Uo,
                rows: a.length,
                getCellContent: Wn,
                onCellsEdited: gr,
                keybindings: el,
                provideEditor: er,
                ...rn,
                onCellActivated: hr,
                getCellsForSelection: !0,
                getStickyRowAncestors: Ft,
                getStickyRowPush: ze,
                gridSelection: Ve,
                onGridSelectionChange: yr,
                theme: No,
                tableOutline: Je,
                onVisibleRegionChanged: (e, n, t, o) => {
                  Gn.current = {
                    x: e.x,
                    y: e.y,
                    width: e.width,
                    height: e.height,
                    freezeRegions: o == null ? void 0 : o.freezeRegions
                  };
                  const r = ee.current;
                  if (r) {
                    const c = Ie(r.row, r.colKey);
                    c ? (c.x !== r.bounds.x || c.y !== r.bounds.y || c.width !== r.bounds.width || c.height !== r.bounds.height) && mt({ ...r, bounds: c }) : _({ restoreFocus: !1 });
                  }
                  cn(), Te((c) => c && null);
                },
                rowHeight: ht,
                ...Se ? {
                  getRowDetailHeight: Jt,
                  getRowDetailKey: pe,
                  renderRowDetail: jo,
                  onRowDetailHeights: Xo,
                  detailLayoutRevision: qo
                } : {},
                headerHeight: gt,
                drawHeader: dr,
                drawCell: ur,
                ...ge ? { onColumnMoved: ar } : {},
                ...me ? { onColumnProposeMove: cr } : {},
                ...De ? { onColumnResize: lr } : {},
                onCellClicked: fr,
                onItemHovered: sr,
                onCellContextMenu: pr,
                customRenderers: br,
                editOnType: !0,
                rangeSelect: "rect",
                cellActivationBehavior: "double-click",
                fillHandle: xe && !g,
                portalElementRef: Xe,
                overlayBridge: Zo ?? void 0,
                minColumnWidth: 1,
                maxColumnWidth: 1e4,
                overscrollY: Ut,
                freezeColumns: ut,
                smoothScrollX: dt,
                smoothScrollY: dt,
                ...O ? { rowMarkers: O } : {},
                ...F ? {
                  trailingRowOptions: { hint: We ?? "Add row", sticky: nt },
                  onRowAppended: () => {
                    F();
                  }
                } : {}
              }
            ) : /* @__PURE__ */ S("div", { style: { height: Fn } })
          }
        ),
        /* @__PURE__ */ S("div", { "aria-live": "polite", "data-glide-annotation-live": "", style: To, children: Qn.items.length > 0 ? `${Jn ? `${Jn}: ` : ""}${Qn.text}` : "" }),
        /* @__PURE__ */ S("div", { "aria-live": "polite", "aria-atomic": "true", "data-glide-action-live": "", style: To, children: vt.announcement }),
        Er && Fe && /* @__PURE__ */ kt(
          ti,
          {
            "data-glide-peek-trigger": "",
            "aria-label": Sr,
            style: {
              position: "fixed",
              left: no.x,
              top: no.y,
              zIndex: 9998,
              minHeight: gn,
              padding: `0 ${Ce.meta.gap}px`,
              fontSize: Ce.meta.mdFs
            },
            className: "inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
            onPointerDown: (e) => e.stopPropagation(),
            onClick: (e) => {
              e.stopPropagation(), q != null && Y && bt(q, Y, "pinned");
            },
            children: [
              /* @__PURE__ */ S(mo, { style: { width: Ce.toolbar.glyph, height: Ce.toolbar.glyph }, "aria-hidden": "true" }),
              "Preview"
            ]
          }
        ),
        /* @__PURE__ */ kt(
          yo,
          {
            open: !!v && !!fn,
            anchorRect: v ? { left: v.bounds.x, top: v.bounds.y, width: v.bounds.width, height: v.bounds.height } : null,
            anchorRef: _e,
            label: wr,
            interactive: (v == null ? void 0 : v.mode) === "pinned",
            onClose: () => _({ restoreFocus: !0 }),
            dataAttr: "data-glide-peek",
            testId: "glide-peek-overlay",
            panelRef: Lt,
            mode: ke,
            children: [
              qn.items.length > 0 && /* @__PURE__ */ S("div", { className: fn ? "mb-2 border-b border-[color:var(--ui-border)] pb-2" : "", children: /* @__PURE__ */ S(bo, { summary: qn, compact: !0 }) }),
              fn
            ]
          }
        ),
        /* @__PURE__ */ S(
          yo,
          {
            open: !!ye && !v,
            anchorRect: ye ? {
              left: ye.bounds.x,
              top: ye.bounds.y,
              width: ye.bounds.width,
              height: ye.bounds.height
            } : null,
            anchorRef: _e,
            label: `Annotations for ${Tr}`,
            interactive: !1,
            dataAttr: "data-glide-annotation-hover",
            role: "tooltip",
            mode: ke,
            children: ye && /* @__PURE__ */ S(bo, { summary: ye.summary, compact: !0 })
          }
        ),
        /* @__PURE__ */ kt(
          ni,
          {
            open: !!se,
            x: (se == null ? void 0 : se.x) ?? 0,
            y: (se == null ? void 0 : se.y) ?? 0,
            onClose: () => Ge(null),
            theme: ke,
            children: [
              Zn && /* @__PURE__ */ kt(Gr, { children: [
                /* @__PURE__ */ S(
                  Et,
                  {
                    onClick: () => {
                      const e = Zn;
                      Ge(null), bt(e.row, e.colKey, "pinned");
                    },
                    icon: /* @__PURE__ */ S(mo, { className: "w-3.5 h-3.5" }),
                    children: "Preview"
                  }
                ),
                /* @__PURE__ */ S(vo, {})
              ] }),
              /* @__PURE__ */ S(Et, { onClick: () => void Yn(), icon: /* @__PURE__ */ S(Br, { className: "w-3.5 h-3.5" }), disabled: !dn, children: "Copy" }),
              /* @__PURE__ */ S(Et, { onClick: () => void Vn(), icon: /* @__PURE__ */ S(Pr, { className: "w-3.5 h-3.5" }), disabled: g || Be, children: "Paste" }),
              /* @__PURE__ */ S(Et, { onClick: mr, icon: /* @__PURE__ */ S(_r, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !dn || g, children: "Clear" }),
              /* @__PURE__ */ S(vo, {}),
              /* @__PURE__ */ S(Et, { onClick: () => void jn(), icon: /* @__PURE__ */ S(Kr, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !dn || g, children: "Cut" })
            ]
          }
        )
      ]
    }
  ) });
};
export {
  pl as GLIDE_ANNOTATION_FILL_GUARD,
  yl as GLIDE_ANNOTATION_KINDS,
  Qr as GLIDE_ANNOTATION_LANE,
  bl as GLIDE_ANNOTATION_SEVERITIES,
  jr as GLIDE_DEFAULT_FONT_SIZE,
  Yr as GLIDE_DEFAULT_HEADER_HEIGHT,
  Ur as GLIDE_DEFAULT_ROW_HEIGHT,
  vl as GLIDE_FOCUS_QUIET_FILL,
  Kl as GLIDE_KEYBOARD_MARGIN_PX,
  xl as GlideAnnotationIcon,
  bo as GlideAnnotationSummaryView,
  yo as GlidePeekOverlay,
  dl as GlideSheet,
  wl as GlideTableSection,
  gl as GridCellKind,
  Rl as PENDING_DRAFT_ROW_FLAG,
  Dl as PENDING_DRAFT_ROW_KEY,
  Cl as RowDisclosureButton,
  Gl as composePendingDraftRows,
  bi as createGlideOverlayBridge,
  kl as createPendingDraftRows,
  Jr as drawGlideAnnotationLane,
  El as formatGlideAnnotationCount,
  Sl as glideAnnotationColor,
  Tl as glideAnnotationLaneGeometry,
  Fl as glideAnnotationSeverity,
  si as glideCellActionLabels,
  qr as glideFocusQuietFill,
  ai as glideHeaderChrome,
  Nl as glideKeyboardBand,
  zl as glideKeyboardRevealDelta,
  ii as glideRowCap,
  $r as glideVerticalMetrics,
  Vr as isGlideFocusQuietRow,
  Ll as isPendingDraftRow,
  Xr as mountGlideEditorLayer,
  Ml as normalizeGlideAnnotationCount,
  Il as normalizePendingDraftValidation,
  Ul as pendingDraftActionCell,
  Ol as pendingDraftKeyOf,
  wo as pendingDraftRowPalette,
  Yl as pendingDraftRowTheme,
  jl as pendingDraftTextCell,
  Hl as resolveGlideActionKey,
  oi as resolveGlideFocusRow,
  Wl as scrollPageToReveal,
  Xl as seededTextCell,
  Vl as staticCell,
  Kt as summarizeGlideAnnotations,
  Bl as summarizePendingDraftIssues,
  ql as textCell,
  ui as useGlideCellActionFocus,
  xo as withGlideActionFocus,
  Pl as withGlideCellSelectable,
  Ql as withGlideCellTint,
  ki as wrapGlyphGroupActivation
};
