"use client";
import { jsx as T, jsxs as wt, Fragment as Fr } from "react/jsx-runtime";
import Mr, { useMemo as V, useEffect as ne, useRef as C, useLayoutEffect as ao, useState as Se, useCallback as w } from "react";
import { getDefaultTheme as Ar, GridCellKind as z, TextCellEntry as Dr, CompactSelection as Wt, DataEditorWithRowDetails as Rr } from "@glideapps/glide-data-grid";
import { GridCellKind as sl } from "@glideapps/glide-data-grid";
import { Eye as uo, Copy as Gr, ClipboardPaste as Ir, Trash2 as Lr, Scissors as Or } from "lucide-react";
import { u as gn, a as Br, b as So, P as Hr, M as Fo, c as Pr, d as _r, g as Nr, G as Kr, e as Wr, f as $r, m as Ur, I as fo, s as Pt, i as zr, h as Yr, j as ho, k as jr, l as Vr, n as Xr, o as go, p as mo, C as qr, q as Ct, r as po, t as Qr, v as Jr, w as Zr } from "./chunks/RowDisclosure-D4RJP8O3.js";
import { x as ul, y as dl, z as fl, A as hl, B as gl, D as ml, R as pl, E as bl, F as yl, H as vl, J as xl, K as wl, L as Cl } from "./chunks/RowDisclosure-D4RJP8O3.js";
import { t as ei, c as ti, s as ni, m as hn, l as _t, g as oi, u as ri, o as ii, k as li, w as bo, p as yo, j as ci, v as si, D as ai, x as ui, n as di } from "./chunks/roles-CVhqGQUB.js";
import { P as El, y as Tl, z as Sl, A as Fl, B as Ml, C as Al, r as Dl, E as Rl, q as Gl } from "./chunks/roles-CVhqGQUB.js";
import { c as fi } from "./chunks/glide-overlay-CCv3ziiI.js";
import { G as Ll, g as Ol, a as Bl, s as Hl } from "./chunks/glide-overlay-CCv3ziiI.js";
import { D as Mo, E as Ao, F as hi, v as gi, H as vo, I as mi, n as pi, l as xo, m as Nt, B as bi, k as Kt, z as wo, h as yi, J as vi, L as xi, M as wi, N as Ci, O as ki, Q as Ei, R as Ti, f as Si, y as Fi, c as Mi } from "./chunks/pendingDraftCells-qrD5cF69.js";
import { s as _l, t as Nl, u as Kl, S as Wl, T as $l, U as Ul, x as zl } from "./chunks/pendingDraftCells-qrD5cF69.js";
function Do(i = "light") {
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
  const { fontSize: c = 12, mode: a = "light", accent: p = "#2563eb", controlLane: v, overrides: g } = i, M = Ar(), x = a === "light";
  return {
    ...M,
    accentColor: p,
    accentFg: "#ffffff",
    accentLight: x ? "#dbeafe" : "#3f3f46",
    textDark: x ? "#18181b" : "#ffffff",
    textMedium: x ? "#71717a" : "#a1a1aa",
    textLight: x ? "#a1a1aa" : "#71717a",
    textBubble: x ? "#18181b" : "#ffffff",
    ...ti(a),
    bgCell: x ? "#ffffff" : "#18181b",
    bgCellMedium: x ? "#fafafa" : "#1c1c1f",
    bgBubble: x ? "#f4f4f5" : "#27272a",
    bgBubbleSelected: x ? "#dbeafe" : "#3f3f46",
    bgSearchResult: x ? "#fef08a" : "#713f12",
    borderColor: x ? "#e4e4e7" : "#3f3f46",
    drilldownBorder: x ? "#e4e4e7" : "#3f3f46",
    linkColor: p,
    cellHorizontalPadding: 8,
    cellVerticalPadding: 4,
    headerFontStyle: `600 ${Math.max(10, c - 1)}px`,
    baseFontStyle: `${c}px`,
    markerFontStyle: `500 ${c}px`,
    fontFamily: "Inter, Roboto, -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Ubuntu, noto, arial, sans-serif",
    editorFontSize: `${c}px`,
    lineHeight: 1.4,
    /* fork: role-aware focus reads this; editable focus stays the accent. */
    glideMutedFocusColor: x ? "#71717a" : "#a1a1aa",
    ...v !== void 0 ? { glideControlLane: v } : null,
    ...g
  };
}
function Di(i = 12, c) {
  const a = gn(), p = (a == null ? void 0 : a.mode) ?? "light", { menu: v } = Br(), g = v.touchTarget;
  return V(() => {
    const M = ei((a == null ? void 0 : a.accent) ?? "zinc");
    return {
      theme: Ai({ fontSize: i, mode: p, accent: M, controlLane: g, overrides: c }),
      cellColors: Do(p),
      mode: p
    };
  }, [p, a == null ? void 0 : a.accent, i, g, c]);
}
function Ri(i) {
  const c = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let p = 0;
  const v = (g) => {
    let M = c.get(g);
    M || (M = { current: null }, c.set(g, M));
    let x = a.get(g);
    if (!x) {
      x = (G) => {
        const { value: m, onChange: X, onBaselineChange: H, onFinishedEditing: oe, isHighlighted: re, validatedSelection: Fe, initialValue: Me, pickerInputMode: Oe } = G, Q = Oe === "select-only", ie = M.current, { cfg: b, align: I, activation: N, selectAllOnOpen: qe, originalValue: le, portal: Qe } = ie, ce = C(m), ye = C(!1), Be = C(null), fe = C(null), he = (m == null ? void 0 : m.kind) === z.Custom ? m.data : void 0, Ae = (he == null ? void 0 : he.kind) === "kit-action-field", Tt = String(Ae ? (he == null ? void 0 : he.value) ?? "" : (m == null ? void 0 : m.data) ?? ""), Ne = (L, A = !1) => {
          var ut, St, Ft;
          const Ke = ((ut = ce.current) == null ? void 0 : ut.kind) === z.Custom && ((St = ce.current.data) == null ? void 0 : St.kind) === "kit-action-field" ? ce.current : (m == null ? void 0 : m.kind) === z.Custom && ((Ft = m.data) == null ? void 0 : Ft.kind) === "kit-action-field" ? m : null, et = Ke ? { ...Ke, copyData: L, data: { ...Ke.data, value: L, displayValue: L } } : { kind: z.Text, data: L, displayData: L, allowOverlay: !0 };
          ce.current = et, A && H ? H(et) : X(et);
        }, $t = () => oe(ye.current ? ce.current : void 0), Je = () => oe(
          ye.current ? ce.current : void 0,
          [1, 0]
        ), Ze = () => oe(void 0, [0, 0]);
        if (ao(() => {
          if (N < 0) return;
          const L = (b == null ? void 0 : b.kind) === "select";
          Me !== void 0 && (Ae && !L ? Ne(Me) : L && (!Ae && (m == null ? void 0 : m.kind) === z.Text && m.data !== le ? Ne(le, !0) : H == null || H(m)));
          const A = Be.current;
          A && (A.focus({ preventScroll: !0 }), qe ? A.select() : A.setSelectionRange(A.value.length, A.value.length));
        }, [N]), ao(() => {
          if (N < 0 || (b == null ? void 0 : b.kind) !== "select") return;
          const L = fe.current;
          if (!L) return;
          const A = L.querySelector("input, textarea, [data-search-trigger]");
          !A || A.ownerDocument.activeElement === A || A.focus({ preventScroll: !0 });
        }, [N]), b === null)
          return /* @__PURE__ */ T(
            Dr,
            {
              style: I ? { textAlign: I } : void 0,
              highlight: re,
              autoFocus: (m == null ? void 0 : m.readonly) !== !0,
              disabled: (m == null ? void 0 : m.readonly) === !0,
              altNewline: !0,
              value: Tt,
              validatedSelection: Fe,
              onChange: (L) => Ne(L.target.value)
            }
          );
        if (b.kind === "text") {
          const L = (A) => Ne(b.uppercase ? A.toUpperCase() : A);
          return /* @__PURE__ */ T(
            "input",
            {
              ref: Be,
              className: "ui-input ui-touch-editable",
              value: Tt,
              style: {
                width: "100%",
                height: "100%",
                border: "none",
                borderRadius: 0,
                background: "transparent",
                textAlign: b.align ?? I,
                outline: "none"
              },
              placeholder: b.placeholder,
              onChange: (A) => L(A.target.value),
              onKeyDown: (A) => {
                if (A.key === "Enter" && !A.shiftKey) {
                  A.preventDefault(), A.stopPropagation();
                  const Ke = ce.current;
                  window.setTimeout(() => oe(Ke), 0);
                }
              }
            }
          );
        }
        const ct = (m == null ? void 0 : m.kind) === z.Custom ? m.data : void 0, st = b.seedValue ?? (ct ? ct.seedValue ?? ct.value ?? "" : le), at = (L) => {
          ye.current = !0, Ne(L[0] ?? "");
        };
        return /* @__PURE__ */ T("div", { ref: fe, style: { width: "100%", height: "100%" }, onKeyDown: (L) => L.stopPropagation(), children: /* @__PURE__ */ T(
          Hr,
          {
            appearance: "inline",
            mode: "single",
            values: st ? [st] : [],
            items: b.items,
            groups: b.groups,
            resolveBy: b.resolveBy ?? "id",
            onChange: at,
            onExit: () => {
              ye.current ? $t() : Ze();
            },
            onTabExit: () => Je(),
            onEscape: () => {
              ye.current = !1, Ze();
            },
            placeholder: b.placeholder,
            style: { height: "100%" },
            defaultOpen: !0,
            autoFocus: !0,
            inputReadOnly: Q,
            initialQuery: Q ? void 0 : Me,
            selectAllOnOpen: qe,
            browse: b.browse,
            panelMinWidth: b.panelMinWidth,
            createLabel: Q ? void 0 : b.createLabel,
            onCreateItem: Q ? void 0 : b.onCreateItem,
            portalTarget: Qe,
            allowFreeText: !1
          }
        ) });
      };
      const B = x;
      x = (G) => /* @__PURE__ */ T(Fo, { density: "compact", children: /* @__PURE__ */ T(B, { ...G }) }), a.set(g, x);
    }
    return { Editor: x, box: M };
  };
  return (g) => {
    var fe;
    const M = i();
    if (!M) return;
    const { readOnlyRef: x, columns: B, getValue: G, editors: m, getEditor: X, portalRef: H } = M, oe = M.columnOffset ?? 0;
    if (x.current) return;
    const re = g == null ? void 0 : g.location, Fe = (g == null ? void 0 : g.kind) === z.Custom ? (fe = g.data) == null ? void 0 : fe.kind : void 0, Me = Fe === "kit-picker", Oe = Fe === "kit-action-field";
    if (!re || g.kind !== z.Text && !Me && !Oe || g.readonly === !0) return;
    const [Q, ie] = re, b = B[Q - oe];
    if (!b) return;
    const I = b.key;
    let N = X ? X(ie, I) : m == null ? void 0 : m[I];
    (N == null ? void 0 : N.kind) === "text" && N.align === void 0 && b.align && (N = { ...N, align: b.align });
    const qe = !N && (b.align === "center" || b.align === "right");
    if (!N && !qe && !Oe) return;
    const le = String(G(ie, I) ?? ""), Qe = String(Me ? g.data.seedValue ?? g.data.value ?? "" : g.data ?? ""), ce = le === Qe, { Editor: ye, box: Be } = v(I);
    return Be.current = {
      cfg: N ?? null,
      align: b.align,
      activation: ++p,
      selectAllOnOpen: ce,
      originalValue: le,
      portal: H.current
    }, !N || N.kind === "text" ? { editor: ye } : { editor: ye, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function Gi() {
  const i = So(), c = Mr.useMemo(() => {
    var v;
    const a = (v = i ?? (typeof document < "u" ? document : null)) == null ? void 0 : v.defaultView, p = (g) => {
      g.key === "Escape" && g.preventDefault();
    };
    return {
      onCellActivated: () => a == null ? void 0 : a.addEventListener("keydown", p, !0),
      onFinishedEditing: () => a == null ? void 0 : a.removeEventListener("keydown", p, !0)
    };
  }, [i]);
  return ne(() => c.onFinishedEditing, [c]), c;
}
const Ii = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, Li = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function Ro(i) {
  const c = Math.max(14, i.height - 8);
  return {
    boxX: i.x + 4,
    boxY: i.y + (i.height - c) / 2,
    boxW: i.width - 8,
    boxH: c
  };
}
function Oi(i, c, a, p) {
  const v = Mo(a), g = p.variant ?? "subtle", { boxX: M, boxY: x, boxW: B, boxH: G } = Ro(c);
  if (B <= 0) return;
  let m = null, X = null, H = a.textDark;
  g === "primary" ? (m = a.accentColor, H = a.accentFg) : g === "outline" ? X = a.borderColor : g === "danger" ? (H = v ? "#fca5a5" : "#b91c1c", X = v ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : m = a.bgBubble, i.save(), i.globalAlpha = p.disabled ? 0.45 : 1, Ao(i, M, x, B, G, 6), m && (i.fillStyle = m, i.fill()), p.hoverAmount > 0 && !p.disabled && (i.fillStyle = g === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", i.globalAlpha *= Math.min(1, p.hoverAmount), i.fill()), p.highlighted && !p.disabled && (i.strokeStyle = a.accentColor, i.globalAlpha = 0.55, i.lineWidth = 1.5, i.stroke(), i.globalAlpha = 1), X && (i.strokeStyle = X, i.lineWidth = 1, i.stroke());
  const oe = Math.max(10, Math.min(12, G - 8));
  i.font = `600 ${oe}px ${a.fontFamily}`, i.textBaseline = "middle";
  const re = Math.min(14, G - 6), Fe = 5, Oe = i.measureText(p.label).width + (p.icon ? re + Fe : 0);
  let Q = M + Math.max(6, (B - Oe) / 2);
  const ie = x + G / 2;
  p.icon && (hi(i, p.icon, Q, ie - re / 2, re, H), Q += re + Fe), i.fillStyle = H, i.textAlign = "left", i.fillText(p.label, Q, ie), i.restore();
}
const Bi = ({ value: i, onFinishedEditing: c }) => {
  const a = i == null ? void 0 : i.data, p = gn(), [v, g] = Se((a == null ? void 0 : a.value) ?? "");
  if (!a) return null;
  const M = (B) => {
    var G;
    B !== void 0 && ((G = a.onSubmit) == null || G.call(a, B)), c(B === void 0 ? void 0 : i);
  }, x = {
    value: v,
    onChange: g,
    triggerLabel: a.label,
    placeholder: a.placeholder ?? (a.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (p == null ? void 0 : p.mode) ?? "light",
    onCancel: () => M(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ T("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: a.mode === "search" ? /* @__PURE__ */ T(Pr, { ...x, onSubmit: (B) => M(B), expandedWidth: 260 }) : /* @__PURE__ */ T(_r, { ...x, variant: a.variant === "danger" ? "outline" : a.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (B) => M(B) }) });
};
function Hi(i, c) {
  return {
    kind: z.Custom,
    isMatch: (a) => {
      var p;
      return ((p = a.data) == null ? void 0 : p.kind) === i;
    },
    draw: c,
    needsHover: !0
  };
}
const Pi = {
  kind: z.Custom,
  isMatch: (i) => {
    var c;
    return ((c = i.data) == null ? void 0 : c.kind) === "kit-badge";
  },
  draw: ({ ctx: i, rect: c, theme: a }, p) => {
    const v = p.data.tone ?? "neutral", g = Mo(a) ? Li[v] : Ii[v], M = Math.max(10, Math.min(11, c.height - 10));
    i.save(), i.font = `600 ${M}px ${a.fontFamily}`;
    const x = i.measureText(p.data.label).width, G = Math.min(c.width - 8, x + 7 * 2), m = Math.min(c.height - 8, M + 8), X = c.x + (c.width - G) / 2, H = c.y + (c.height - m) / 2;
    Ao(i, X, H, G, m, m / 2), i.fillStyle = g.bg, i.fill(), i.fillStyle = g.fg, i.textAlign = "center", i.textBaseline = "middle", i.fillText(p.data.label, c.x + c.width / 2, H + m / 2), i.restore();
  }
}, _i = {
  ...Hi("kit-field", (i, c) => {
    Oi(i.ctx, i.rect, i.theme, {
      label: c.data.value ? `${c.data.label}: ${c.data.value}` : c.data.label,
      icon: c.data.icon ?? (c.data.mode === "search" ? "search" : "plus"),
      variant: c.data.variant ?? (c.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: i.hoverAmount,
      highlighted: i.highlighted
    });
  }),
  getControlRects: (i, c) => {
    if (!(c.width > 0) || !(c.height > 0)) return [];
    const { boxX: a, boxY: p, boxW: v, boxH: g } = Ro(c);
    return v > 0 && g > 0 ? [{ x: a, y: p, width: v, height: g }] : [];
  },
  provideEditor: () => ({ editor: Bi, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, Ni = [
  Pi,
  _i
], Ki = Ni, Wi = Kr, $i = Wr, Ui = /* @__PURE__ */ new Map(), Co = {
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
const kt = {
  columns: Wt.empty(),
  rows: Wt.empty()
}, Yi = Object.freeze([]);
function ko(i) {
  return i instanceof Element ? i.matches("canvas") || !!i.closest("canvas") : !1;
}
const Et = /* @__PURE__ */ new Map();
let Go = "";
async function Eo(i) {
  Go = i;
  try {
    await navigator.clipboard.writeText(i);
  } catch {
    const c = document.createElement("textarea");
    c.value = i, c.style.position = "fixed", c.style.left = "-9999px", document.body.appendChild(c), c.select(), document.execCommand("copy"), document.body.removeChild(c);
  }
}
async function ji() {
  try {
    const i = await navigator.clipboard.readText();
    if (i) return i;
  } catch {
  }
  return Go;
}
const Vi = { paste: !1 };
function To(i) {
  const c = i.target;
  return c.closest("[data-glide-sheet]") === i.currentTarget && !c.closest("input, textarea, select, [data-paste-owner]") && !c.isContentEditable;
}
function Xi(i = !1) {
  const c = C(null), [a, p] = Se({ width: 0, height: 0 });
  return ne(() => {
    const v = c.current;
    if (!v) return;
    const g = () => {
      const x = v.offsetWidth, B = i ? v.clientHeight : 0;
      p((G) => G.width === x && G.height === B ? G : { width: x, height: B });
    };
    g();
    const M = new ResizeObserver(g);
    return M.observe(v), () => M.disconnect();
  }, [i]), { ref: c, width: a.width, height: a.height };
}
const il = ({
  columns: i,
  rows: c,
  getCellContent: a,
  onCommit: p,
  editableKeys: v,
  readOnly: g,
  emptyLabel: M,
  baseRowHeight: x = Wi,
  baseHeaderHeight: B = $i,
  fontSize: G = $r,
  baseFontSize: m,
  heightScale: X,
  heightMode: H = "content",
  wrapHeaders: oe,
  dataAttr: re,
  className: Fe = "",
  editors: Me,
  getEditor: Oe,
  customRenderers: Q,
  onCellClick: ie,
  onCellActivated: b,
  selectionKey: I,
  themeOverrides: N,
  tableOutline: qe,
  getRowThemeOverride: le,
  pendingDraftRow: Qe,
  onCellKeyDown: ce,
  fillHandle: ye = !0,
  disableClipboard: Be,
  onColumnMoved: fe,
  onColumnProposeMove: he,
  onColumnResize: Ae,
  stickyRowAncestors: Tt,
  stickyRowPush: Ne,
  overscrollY: $t,
  apiRef: Je,
  height: Ze,
  visibleRows: ct,
  scrollable: st,
  freezeColumns: at = 0,
  rowMarkers: L,
  onAddRow: A,
  addRowHint: Ke,
  addRowSticky: et = !1,
  smoothScroll: ut,
  deselectOnBlur: St = !1,
  clearSelectionOnOutsideClick: Ft = !0,
  onSelectionCleared: mn,
  hoverMode: Io = ai,
  pickerInputMode: Lo = "search",
  flashOnChange: Oo = !0,
  getRowKey: Ut,
  expandedRowKeys: tt,
  renderRowDetail: zt,
  rowDetailEstimate: pn = 56,
  rowDetailRevision: We,
  getCellAnnotations: nt,
  isRowPriority: bn,
  renderPeek: ve,
  peekLabel: $e,
  focusMode: yn = !1,
  focusRow: Yt,
  onCurrentCellChange: vn
}) => {
  var Jn, Zn, eo, to, no, oo;
  const Y = C(c);
  Y.current = c;
  const se = C(!!g);
  se.current = !!g;
  const Mt = C(mn);
  Mt.current = mn;
  const jt = w(() => {
    var e;
    (e = Mt.current) == null || e.call(Mt);
  }, []), Vt = gn(), { theme: dt } = Di(G, N), xe = zi(dt) ? "dark" : (Vt == null ? void 0 : Vt.mode) ?? "light", Ue = V(() => Do(xe), [xe]), ze = C(Qe);
  ze.current = Qe;
  const we = di(Io), Bo = V(() => ni(dt, we), [dt, we]), { rowHeight: ft, headerHeight: ht } = V(
    () => Nr({ baseRowHeight: x, baseHeaderHeight: B, fontSize: G, baseFontSize: m, heightScale: X }),
    [x, B, G, m, X]
  ), Ho = ht <= 0, { ref: Po, width: $, height: _o } = Xi(H === "fill"), d = V(() => {
    if (st) return i.map((r) => ({ ...r, width: Math.max(40, Math.round(r.width)) }));
    const e = i.reduce((r, s) => r + s.width, 0);
    if (!$ || $ <= 0 || e <= 0) return i;
    const n = Math.max(120, Math.floor($) - 1), t = Math.min(1, i.length - 1), o = i.map((r) => Math.max(40, Math.floor(r.width / e * n)));
    if (t >= 0) {
      const r = o.reduce((s, l) => s + l, 0);
      o[t] = Math.max(40, o[t] + (n - r));
    }
    return i.map((r, s) => ({ ...r, width: o[s] }));
  }, [i, $, st]), No = V(
    () => d.map((e) => ({
      id: e.key,
      title: e.label.toUpperCase(),
      width: e.width,
      ...e.role ? { glideRole: e.role } : {},
      ...e.trailingRowOptions ? { trailingRowOptions: e.trailingRowOptions } : {}
    })),
    [d]
  ), Ce = tt != null && zt != null && tt.size > 0, [Xt, Ko] = Se(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), xn = Xt.width === $ && Xt.revision === We ? Xt.heights : Ui, ge = w((e) => Ut ? Ut(e) : String(e), [Ut]), qt = w((e) => !Ce || !tt.has(ge(e)) ? 0 : xn.get(ge(e)) ?? pn, [Ce, tt, xn, ge, pn]), Wo = w((e) => {
    if (!Ce) return null;
    const n = ge(e);
    return tt.has(n) ? zt(e, n) ?? null : null;
  }, [Ce, tt, zt, ge]), $o = w((e) => {
    !e || e.length === 0 || Ko((n) => {
      const t = n.width === $ && n.revision === We ? n.heights : null;
      let o = t != null ? null : /* @__PURE__ */ new Map();
      for (const r of e) {
        const s = ge(r.row), l = t == null ? void 0 : t.get(s);
        l != null && Math.abs(l - r.height) < 0.5 || l !== r.height && (o == null && (o = new Map(t ?? void 0)), o.set(s, r.height));
      }
      return o == null ? n.width === $ && n.revision === We ? n : { width: $, revision: We, heights: t ?? /* @__PURE__ */ new Map() } : { width: $, revision: We, heights: o };
    });
  }, [$, We, ge]), Uo = V(() => {
    if (!Ce) return "";
    const e = [];
    for (let n = 0; n < c.length; n++) e.push(ge(n));
    return e.join("");
  }, [Ce, c, ge]), zo = Ce ? `${Math.round($)}:${String(We ?? "")}:${Uo}` : void 0, wn = V(() => {
    if (!Ce) return 0;
    let e = 0;
    for (let n = 0; n < c.length; n++) e += qt(n);
    return e;
  }, [Ce, c, qt]), Qt = c.length + (A ? 1 : 0), Yo = ht + Math.max(Qt, 1) * ft + wn, Cn = Zr(ct), Jt = Cn !== void 0 ? Math.min(Math.max(Qt, 1), Cn) : null, Zt = Jt !== null ? ht + Jt * ft + (Jt === Math.max(Qt, 1) ? wn : 0) : null, At = Ze == null && Zt == null && H === "fill", kn = Ze ?? Zt ?? (At ? Math.max(ht + ft, _o) : Yo), jo = Ze != null || Zt != null || At;
  ne(() => {
    if (!K.current) return;
    const e = [];
    for (let t = 0; t < c.length; t++)
      for (let o = 0; o < d.length; o++) e.push({ cell: [o, t] });
    const n = setTimeout(() => {
      var t;
      return (t = K.current) == null ? void 0 : t.updateCells(e);
    }, 0);
    return () => clearTimeout(n);
  }, [c, d, le]);
  const He = So(), Pe = C(null), Ye = C(null), [en, tn] = Se(null);
  ne(() => {
    const e = He ?? (typeof document < "u" ? document : null), n = Ur({ host: Pe.current, doc: e });
    if (!n) {
      Ye.current = null, tn(null);
      return;
    }
    return Ye.current = n.layer, tn(n.layer), () => {
      Ye.current === n.layer && (Ye.current = null), tn((t) => t === n.layer ? null : t), n.dispose();
    };
  }, [He]);
  const Vo = V(
    () => en ? fi(en, Pe) : null,
    [en]
  ), En = C(null);
  En.current = {
    readOnlyRef: se,
    columns: d,
    getValue: (e, n) => {
      var t;
      return String(((t = Y.current[e]) == null ? void 0 : t[n]) ?? "");
    },
    editors: Me,
    getEditor: Oe,
    portalRef: Ye,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: L ? 1 : 0
  };
  const Xo = V(() => Ri(() => En.current), []), nn = Gi(), K = C(null), [je, Dt] = Se(() => (I ? Et.get(I) : void 0) ?? kt);
  ne(() => {
    Dt(I ? Et.get(I) ?? kt : kt);
  }, [I]);
  const ae = C(je);
  ae.current = je;
  const [ue, De] = Se(null), ot = C(null), [y, gt] = Se(null), J = C(y);
  J.current = y;
  const Rt = C(null), [me, ke] = Se(null), [Ee, Tn] = Se(null), Sn = C(v);
  Sn.current = v;
  const Re = C(d);
  Re.current = d;
  const mt = C(nt);
  mt.current = nt;
  const Gt = C(bn);
  Gt.current = bn;
  const Z = C(ve);
  Z.current = ve;
  const qo = C($e);
  qo.current = $e;
  const on = C(yn);
  on.current = yn;
  const Qo = C(Yt);
  Qo.current = Yt;
  const It = C(vn);
  It.current = vn;
  const Lt = C(xe);
  Lt.current = xe;
  const Fn = C(at);
  Fn.current = at;
  const pt = C(a);
  pt.current = a;
  const Mn = C(null), An = w((e, n) => {
    var s;
    const t = Mn.current;
    if (!t) return !0;
    const o = e >= t.x && e < t.x + t.width && n >= t.y && n < t.y + t.height, r = e < Fn.current || (((s = t.freezeRegions) == null ? void 0 : s.some((l) => e >= l.x && e < l.x + l.width && n >= l.y && n < l.y + l.height)) ?? !1);
    return o || r;
  }, []), Ge = w((e, n) => {
    var r;
    const t = Re.current.findIndex((s) => s.key === n);
    if (t < 0 || e < 0 || !An(t, e)) return null;
    const o = (r = K.current) == null ? void 0 : r.getBounds(t, e);
    return !o || o.width <= 0 || o.height <= 0 ? null : { x: o.x, y: o.y, width: o.width, height: o.height };
  }, [An]), _ = w((e) => {
    var t;
    const n = J.current;
    gt(null), (n == null ? void 0 : n.mode) === "pinned" && (e == null ? void 0 : e.restoreFocus) !== !1 && ((t = K.current) == null || t.focus());
  }, []), bt = w((e, n, t) => {
    var r;
    if (e < 0 || e >= Y.current.length || !Re.current.some((s) => s.key === n) || ((r = Z.current) == null ? void 0 : r.call(Z, e, n)) == null) return !1;
    const o = Ge(e, n);
    return o ? (ke(null), gt({ row: e, colKey: n, mode: t, bounds: o }), !0) : !1;
  }, [Ge]), Jo = w((e) => {
    var f;
    const [n, t] = e, o = Re.current[n], r = Y.current[t];
    if (!o || !r) return !1;
    const s = pt.current(o, r, t);
    if (!s || s.selectable === !1 || s.kind === z.Boolean || s.kind === z.Custom) return !1;
    const l = hn(s, {
      columnEditable: Sn.current.has(o.key),
      gridReadOnly: !!se.current
    });
    return l === "editable" || l === "action" ? !1 : ((f = Z.current) == null ? void 0 : f.call(Z, t, o.key)) != null;
  }, []), R = (Jn = je.current) == null ? void 0 : Jn.cell, j = R ? R[1] : null, U = R && d[R[0]] ? d[R[0]].key : null, Dn = C(U);
  Dn.current = U;
  const Rn = C(j);
  Rn.current = j;
  const Ve = V(() => {
    if (!R) return null;
    const e = d[R[0]], n = c[R[1]];
    return !e || !n ? null : a(e, n, R[1]);
  }, [R, d, c, a]), Gn = V(() => !Ve || g || !_t(Ve) ? Yi : oi(Ve), [Ve, g]), Zo = V(
    () => ({ rows: c, columns: i, gridWidth: $ }),
    [c, i, $]
  ), [rn, In] = Se(!1), Ot = w((e, n) => {
    var t, o;
    return n ? (gi(e, n.label), (t = n.onActivate) == null || t.call(n), (o = K.current) == null || o.updateCells([{ cell: e }]), !0) : !1;
  }, []), yt = ri({
    cell: R ?? null,
    actions: Gn,
    resetKey: Zo,
    onActivate: (e, n, t) => {
      if (!R || !Ve || !Nt(Ve)) return;
      const o = Ve.data.buttons[e];
      o && (Ot(R, o), b == null || b(R, { inputType: "keyboard", key: t }));
    }
  }), vt = yt.activeIndex, Ln = C(vt);
  Ln.current = vt;
  const On = yt.syncFromPointer, Bn = Qr(Yt, j), Hn = C(Bn);
  Hn.current = Bn, ne(() => {
    var e;
    (e = It.current) == null || e.call(
      It,
      j != null && U ? { row: j, colKey: U } : null
    );
  }, [j, U]);
  const ln = w(() => {
    var o;
    if (!fo) return;
    const e = Rn.current, n = Dn.current;
    if (e == null || !n || J.current) {
      Tn((r) => r && null);
      return;
    }
    const t = ((o = Z.current) == null ? void 0 : o.call(Z, e, n)) != null ? Ge(e, n) : null;
    Tn((r) => t ? r && r.x === t.x && r.y === t.y && r.width === t.width && r.height === t.height ? r : t : r && null);
  }, [Ge]);
  ne(() => {
    ln();
  }, [ln, j, U, $, c, d]), ne(() => {
    gt((e) => e && null), ke((e) => e && null);
  }, [c, i, $]);
  const Pn = y != null, er = y == null ? void 0 : y.mode;
  ne(() => {
    if (!Pn) return;
    const e = He ?? (typeof document < "u" ? document : null), n = (e == null ? void 0 : e.defaultView) ?? null;
    if (!e) return;
    const t = (f) => {
      const u = J.current;
      if (u) {
        if (f.key === "Escape") {
          f.preventDefault(), f.stopPropagation(), _({ restoreFocus: !0 });
          return;
        }
        f.key === " " && u.mode === "hold" && (f.preventDefault(), f.stopPropagation());
      }
    }, o = (f) => {
      const u = J.current;
      f.key === " " && (u == null ? void 0 : u.mode) === "hold" && (f.preventDefault(), f.stopPropagation(), _({ restoreFocus: !1 }));
    }, r = (f) => {
      var S, k;
      const u = f.target;
      u && ((S = Pe.current) != null && S.contains(u) || (k = Rt.current) != null && k.contains(u) || _({ restoreFocus: !1 }));
    }, s = () => _({ restoreFocus: !1 }), l = (f) => {
      var k;
      const u = J.current;
      if (!u || u.mode !== "pinned") return;
      const S = f.target;
      S && ((k = Rt.current) != null && k.contains(S)) || _({ restoreFocus: !1 });
    };
    return e.addEventListener("keydown", t, !0), e.addEventListener("keyup", o, !0), e.addEventListener("focusin", r, !0), e.addEventListener("pointerdown", l, !0), n == null || n.addEventListener("blur", s), () => {
      e.removeEventListener("keydown", t, !0), e.removeEventListener("keyup", o, !0), e.removeEventListener("focusin", r, !0), e.removeEventListener("pointerdown", l, !0), n == null || n.removeEventListener("blur", s);
    };
  }, [Pn, er, He, _]), ne(() => {
    var n;
    if (!y) return;
    if (((n = Z.current) == null ? void 0 : n.call(Z, y.row, y.colKey)) == null) {
      _({ restoreFocus: !1 });
      return;
    }
    const e = Ge(y.row, y.colKey);
    if (!e) {
      _({ restoreFocus: !1 });
      return;
    }
    (e.x !== y.bounds.x || e.y !== y.bounds.y || e.width !== y.bounds.width || e.height !== y.bounds.height) && gt({ ...y, bounds: e });
  }, [y, Ge, _]);
  const cn = w(() => {
    const e = ae.current, n = e.current !== void 0 || e.rows.length > 0 || e.columns.length > 0;
    ae.current = kt, Dt(kt), I && Et.delete(I), n && jt();
  }, [I, jt]), Xe = w((e, n) => {
    var s, l;
    const t = d.findIndex((f) => f.key === n);
    if (t < 0 || e < 0) return;
    const r = {
      current: { cell: [t, e], range: { x: t, y: e, width: 1, height: 1 }, rangeStack: [] },
      columns: Wt.empty(),
      rows: Wt.empty()
    };
    (s = K.current) == null || s.focus(), ae.current = r, Dt(r), I && Et.set(I, r), (l = K.current) == null || l.scrollTo(t, e, "vertical");
  }, [d, I]);
  ne(() => {
    if (Je)
      return Je.current = {
        openCellEditor: (e, n) => {
          var o;
          const t = d.findIndex((r) => r.key === n);
          t >= 0 && ((o = K.current) == null || o.openCellEditor(t, e));
        },
        getCellBounds: (e, n) => {
          var o;
          const t = d.findIndex((r) => r.key === n);
          return t >= 0 ? (o = K.current) == null ? void 0 : o.getBounds(t, e) : void 0;
        },
        selectCell: Xe,
        clearSelection: cn,
        openPeek: (e, n) => {
          bt(e, n, "pinned");
        },
        closePeek: () => _({ restoreFocus: !0 })
      }, () => {
        Je.current = null;
      };
  }, [Je, d, Xe, cn, bt, _]);
  const tr = w((e, n, t) => {
    var r;
    const o = (r = d[t]) == null ? void 0 : r.key;
    o && Number.isFinite(n) && (Ae == null || Ae(o, Math.max(40, Math.round(n))));
  }, [d, Ae]), Bt = V(() => d.map((e) => e.key), [d]), nr = w((e, n) => {
    const t = vo(Bt, e, n);
    t && (fe == null || fe(t.fromKey, t.toKey));
  }, [Bt, fe]), or = w((e, n) => {
    const t = vo(Bt, e, n);
    return t ? he ? he(t.fromKey, t.toKey) !== !1 : !0 : !1;
  }, [Bt, he]), rr = w((e) => {
    var l, f;
    const n = e == null ? void 0 : e.location, t = (e == null ? void 0 : e.kind) === "cell" && n && n[1] >= 0 && n[1] < Y.current.length ? { col: n[0], row: n[1] } : null, o = ot.current;
    if ((o == null ? void 0 : o.col) === (t == null ? void 0 : t.col) && (o == null ? void 0 : o.row) === (t == null ? void 0 : t.row)) return;
    if (ot.current = t, t && mt.current && !J.current) {
      const u = (l = Re.current[t.col]) == null ? void 0 : l.key, S = u ? mt.current(t.row, u) : null, k = Pt(S), W = Jr();
      if (k.items.length > 0 && W !== "touch" && W !== "pen") {
        const E = Ge(t.row, u);
        E && ke((h) => h && h.row === t.row && h.colKey === u && h.summary.text === k.text && h.bounds.x === E.x && h.bounds.y === E.y && h.bounds.width === E.width && h.bounds.height === E.height ? h : { row: t.row, colKey: u, bounds: E, summary: k });
      } else
        ke((E) => E && null);
    } else
      ke((u) => u && null);
    if (we === "none") return;
    const r = /* @__PURE__ */ new Map(), s = (u, S) => {
      u >= 0 && u < d.length && S >= 0 && r.set(`${u}:${S}`, { cell: [u, S] });
    };
    if (we === "cell")
      o && s(o.col, o.row), t && s(t.col, t.row);
    else {
      const u = /* @__PURE__ */ new Set();
      o && u.add(o.row), t && u.add(t.row);
      for (const S of u) for (let k = 0; k < d.length; k++) s(k, S);
    }
    r.size && ((f = K.current) == null || f.updateCells([...r.values()]));
  }, [d.length, we, Ge]);
  ne(() => {
    if (ot.current = null, !K.current) return;
    const e = [];
    for (let n = 0; n < c.length; n++)
      for (let t = 0; t < d.length; t++) e.push({ cell: [t, n] });
    e.length && K.current.updateCells(e);
  }, [we, c.length, d.length]);
  const _n = w(([e, n]) => {
    var ro, io;
    const t = d[e], o = Y.current[n];
    if (!t || !o) return mi({ readonly: !0 });
    const r = pt.current(t, o, n), s = !!se.current, l = hn(r, {
      columnEditable: v.has(t.key),
      gridReadOnly: s
    }), f = s ? { ...r, readonly: !0, allowOverlay: !1 } : l !== "editable" ? { ...r, allowOverlay: !1 } : r, u = ii(f, l), S = ot.current, k = li(
      we,
      S ? [S.col, S.row] : null,
      e,
      n
    ), W = u.themeOverride ?? {}, E = W.bgCell !== void 0 || W.bgCellMedium !== void 0, h = (q, te) => Fi(q, te), D = (q) => h(u, q), O = k ? Ue.editableHoverBg : Ue.editableBg, F = k ? Ue.calculatedHoverBg : Ue.calculatedBg, de = ((ro = ze.current) == null ? void 0 : ro.call(ze, o, n)) ?? !1 ? yo(xe) : null, ee = (le == null ? void 0 : le(n)) ?? (de ? {
      bgCell: de.bgCell,
      bgCellMedium: de.bgCellMedium,
      textDark: de.textDark,
      textMedium: de.textMedium,
      textLight: de.textLight
    } : void 0), P = (q) => {
      if (!ee) return q;
      const te = q.themeOverride ?? {}, be = ee.bgCell !== void 0 || ee.bgCellMedium !== void 0, lt = { ...ee, ...te }, xt = be && !E;
      if (xt) {
        const co = ee.bgCell ?? ee.bgCellMedium, fn = k ? ee.bgCellMedium ?? co : co, so = ee.bgCellMedium ?? fn;
        fn !== void 0 && (lt.bgCell = fn), so !== void 0 && (lt.bgCellMedium = so);
      }
      const lo = { ...q, themeOverride: lt };
      return xt && delete lo.glideRoleBg, lo;
    }, pe = u.span, Le = !!R && R[1] === n && (R[0] === e || pe !== void 0 && R[0] >= pe[0] && R[0] <= pe[1]) ? { activeIndex: vt, focused: rn } : null;
    if (u.kind === z.Custom) {
      if (pi(u))
        return P(l === "editable" && !E ? D(O) : u);
      if (xo(u) || Nt(u)) {
        let q = u;
        return Nt(q) && (q = bi(q, (te) => {
          var lt, xt;
          On(te, [e, n]);
          const be = (xt = (lt = ae.current) == null ? void 0 : lt.current) == null ? void 0 : xt.cell;
          (!be || be[0] !== e || be[1] !== n) && Xe(n, t.key);
        })), bo(P(q), Le);
      }
      if (Kt(u)) {
        const q = ((io = d[u.span ? u.span[0] : e]) == null ? void 0 : io.key) ?? t.key, te = wo(u, () => Xe(n, q));
        let be;
        return l === "editable" ? be = P(E ? te : h(te, O)) : l === "calculated" ? be = P(E ? te : h(te, F)) : l === "read-only" && k ? be = P(E ? te : h(te, Ue.readonlyHoverBg)) : be = P(te), bo(be, Le);
      }
      return P(u);
    }
    return P(l === "editable" ? E ? u : D(O) : l === "calculated" ? E ? u : D(F) : l === "read-only" && k ? E ? u : D(Ue.readonlyHoverBg) : u);
  }, [d, a, Ue, v, we, Xe, le, xe, R, vt, rn, On]), Nn = C([]);
  ne(() => {
    const e = K.current;
    if (!e) return;
    const t = R ? ((l, f) => {
      const u = [], S = (D, O) => {
        D < 0 || O < 0 || u.some((F) => F[0] === D && F[1] === O) || u.push([D, O]);
      };
      S(l, f);
      const k = Re.current[l], W = Y.current[f], E = k && W ? pt.current(k, W, f) : null, h = E == null ? void 0 : E.span;
      if (h && h[1] > h[0]) for (let D = h[0]; D <= h[1]; D++) S(D, f);
      return u;
    })(R[0], R[1]) : [], o = [], r = /* @__PURE__ */ new Set(), s = (l) => {
      const f = `${l[0]}:${l[1]}`;
      r.has(f) || (r.add(f), o.push(l));
    };
    for (const l of Nn.current) s(l);
    for (const l of t) s(l);
    Nn.current = t, o.length > 0 && e.updateCells(o.map((l) => ({ cell: l })));
  }, [R ? R[0] : -1, R ? R[1] : -1, vt, rn]);
  const ir = w((e, n) => {
    var ee, P, pe, Te, Le;
    const { ctx: t, rect: o, theme: r } = e, s = (ee = Re.current[e.col]) == null ? void 0 : ee.key, l = s && mt.current ? mt.current(e.row, s) : null, f = l && l.length > 0 ? Pt(l) : null, u = ((P = Gt.current) == null ? void 0 : P.call(Gt, e.row)) ?? !1;
    zr({
      focusMode: on.current,
      focusRow: on.current ? Hn.current : null,
      row: e.row,
      highlighted: !!e.highlighted,
      priority: u || !!(f != null && f.hasErrors)
    }) && (t.save(), t.fillStyle = Yr(Lt.current), t.fillRect(o.x, o.y, o.width, o.height), t.restore());
    const k = ((pe = e.cell) == null ? void 0 : pe.kind) === z.Text || ((Te = e.cell) == null ? void 0 : Te.kind) === z.Number, W = f != null && f.primary && k && o.width >= ho + 12 ? ho : 0;
    if (W > 0 ? (t.save(), t.beginPath(), t.rect(o.x, o.y, o.width - W, o.height), t.clip(), n(), t.restore(), jr(
      t,
      { rect: o, theme: r, hoverAmount: e.hoverAmount, highlighted: e.highlighted },
      f,
      Lt.current
    )) : n(), e.row < 0 || e.col < 0) return;
    const E = Y.current[e.row];
    if (!E || !((Le = ze.current) != null && Le.call(ze, E, e.row))) return;
    const h = yo(Lt.current), D = e.col === 0, O = e.col === Re.current.length - 1, F = 2.5, it = o.x + (D ? F : 0), de = o.x + o.width - (O ? F : 0);
    t.save(), t.strokeStyle = h.outline, t.lineWidth = 1, t.setLineDash([4, 3]), t.beginPath(), t.moveTo(it, o.y + F), t.lineTo(de, o.y + F), t.moveTo(it, o.y + o.height - F), t.lineTo(de, o.y + o.height - F), D && (t.moveTo(o.x + F, o.y + F), t.lineTo(o.x + F, o.y + o.height - F)), O && (t.moveTo(o.x + o.width - F, o.y + F), t.lineTo(o.x + o.width - F, o.y + o.height - F)), t.stroke(), t.restore();
  }, []), lr = w((e, n) => {
    const { ctx: t, rect: o, column: r, columnIndex: s, theme: l } = e, f = d[s];
    if (!f) return n();
    const u = f.align ?? "left", S = u === "center", k = u === "right";
    if (!(S || k || oe)) return n();
    const E = t.globalAlpha;
    t.fillStyle = e.isSelected || e.hasSelectedCell ? l.bgHeaderHasFocus : l.bgHeader, t.fillRect(o.x, o.y, o.width, o.height), e.hoverAmount > 0 && (t.globalAlpha = e.hoverAmount, t.fillStyle = l.bgHeaderHovered, t.fillRect(o.x, o.y, o.width, o.height)), t.globalAlpha = E, t.save(), t.fillStyle = e.isSelected || e.hasSelectedCell ? l.textDark : l.textHeader, t.textAlign = S ? "center" : k ? "right" : "left", t.textBaseline = "middle", t.beginPath(), t.rect(o.x, o.y, o.width, o.height), t.clip();
    const h = S ? o.x + o.width / 2 : k ? o.x + o.width - 6 : o.x + 6, D = String(r.title);
    if (!oe)
      t.fillText(D, h, o.y + o.height / 2);
    else {
      const O = [];
      let F = "";
      const it = o.width - 8;
      for (const P of D.split(/\s+/)) {
        const pe = F ? `${F} ${P}` : P;
        if (t.measureText(pe).width <= it) {
          F = pe;
          continue;
        }
        F && (O.push(F), F = "");
        let Te = "";
        for (const Le of P)
          Te && t.measureText(Te + Le).width > it ? (O.push(Te), Te = Le) : Te += Le;
        F = Te;
      }
      F && O.push(F);
      const de = Math.min(14, o.height / Math.max(1, O.length)), ee = o.y + o.height / 2 - (O.length - 1) * de / 2;
      O.forEach((P, pe) => t.fillText(P, h, ee + pe * de));
    }
    t.restore();
  }, [d, oe]), cr = w((e, n) => {
    ie == null || ie(e, n);
    const [t, o] = e, r = d[t], s = Y.current[o];
    if (!r || !s) return;
    const l = a(r, s, o);
    !yi(l) && !Kt(l) || requestAnimationFrame(() => {
      var f;
      return (f = K.current) == null ? void 0 : f.updateCells([{ cell: e }]);
    });
  }, [d, a, ie]), sr = w((e, n) => {
    var W, E;
    ke(null), J.current && _({ restoreFocus: !1 });
    const [t, o] = e, r = d[t], s = Y.current[o], l = r && s ? a(r, s, o) : null;
    if (!_t(l)) return;
    const f = (E = (W = ae.current) == null ? void 0 : W.current) == null ? void 0 : E.cell, u = !!f && f[0] === t && f[1] === o, S = l && Nt(l) ? l.data.buttons : null, k = l && !se.current ? S ? S[Math.min(
      Math.max(u ? Ln.current : 0, 0),
      Math.max(0, S.length - 1)
    )] : xo(l) ? l.data : void 0 : void 0;
    if (k) {
      Ot(e, k), b == null || b(e, n);
      return;
    }
    if (l && Kt(l) && hn(l, {
      columnEditable: v.has(r.key),
      gridReadOnly: !!se.current
    }) !== "editable" && l.data.action) {
      const D = wo(l, () => Xe(o, r.key));
      Ot(e, D.data.action), b == null || b(e, n);
      return;
    }
    nn.onCellActivated(), b == null || b(e, n);
  }, [d, a, b, nn, v, Xe, _, Ot]), Ie = w((e) => {
    if (se.current) return;
    const n = [];
    for (const t of e) {
      if (!v.has(t.colKey)) continue;
      const o = Y.current[t.row];
      if (!o) continue;
      const r = d.find((l) => l.key === t.colKey);
      if (!r) continue;
      const s = pt.current(r, o, t.row);
      _t(s) && ci(s, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && n.push({ row: t.row, colKey: t.colKey, value: t.val });
    }
    n.length > 0 && p(n);
  }, [d, v, p]), _e = w(
    () => vi(ae.current, c.length, d.length),
    [c.length, d.length]
  ), ar = w((e) => {
    var r;
    if (se.current) return !1;
    const n = (s) => {
      if (s.kind === z.Text) return s.data;
      if (s.kind === z.Boolean) return String(s.data);
      const l = Mi(s);
      return l !== void 0 ? l : null;
    }, t = e.length === 1 ? n(e[0].value) : null;
    if (t !== null) {
      const s = _e();
      if (s && s.width * s.height > 1) {
        const l = xi(s, d, t);
        if (l.length > 1)
          return Ie(l), !0;
      }
    }
    const o = [];
    for (const s of e) {
      const l = n(s.value);
      l !== null && o.push({
        row: s.location[1],
        colKey: ((r = d[s.location[0]]) == null ? void 0 : r.key) ?? "",
        val: l
      });
    }
    return Ie(o), !0;
  }, [d, Ie, _e]), Kn = w((e, n) => {
    var o, r;
    if (se.current) return !1;
    const t = wi(
      [e[0], e[1]],
      n,
      Y.current.length,
      d,
      (r = (o = ae.current) == null ? void 0 : o.current) == null ? void 0 : r.range
    );
    return Ie(t), !1;
  }, [d, Ie]), Ht = w((e, n) => {
    const t = d[n], o = Y.current[e];
    return !t || !o ? !0 : _t(a(t, o, e));
  }, [d, a]), Wn = w(async () => {
    const e = _e();
    if (!e) return;
    const n = Ci(c, d, e, Ht);
    n.length > 0 && await Eo(n), De(null);
  }, [c, d, Ht, _e]), $n = w(async () => {
    if (se.current) {
      De(null);
      return;
    }
    const e = _e();
    if (!e) return;
    const { text: n, committers: t } = ki(c, d, e, Ht);
    n.length > 0 && (await Eo(n), Ie(t.map((o) => ({ ...o, val: "" })))), De(null);
  }, [c, d, Ie, Ht, _e]), ur = w(() => {
    if (se.current) {
      De(null);
      return;
    }
    const e = _e();
    e && (Ie(Ei(e, d, v)), De(null));
  }, [d, v, Ie, _e]), Un = w(() => {
    var t;
    const e = ae.current;
    let n = (t = e.current) == null ? void 0 : t.cell;
    if (!n && e.rows.length > 0) {
      for (let o = 0; o < Y.current.length; o++)
        if (e.rows.hasIndex(o)) {
          n = [0, o];
          break;
        }
    }
    return n ?? null;
  }, []), sn = w((e) => {
    if (se.current) return;
    const n = Un();
    n && Kn(n, Ti(e));
  }, [Un, Kn]), zn = w(async () => {
    const e = await ji();
    e && sn(e), De(null);
  }, [sn]), dr = w((e, n) => {
    var r, s;
    n.preventDefault();
    const [t, o] = e;
    o < 0 || o >= Y.current.length || (ke(null), J.current && _({ restoreFocus: !1 }), De({
      x: (((r = n.bounds) == null ? void 0 : r.x) ?? 0) + (n.localEventX ?? 0),
      y: (((s = n.bounds) == null ? void 0 : s.y) ?? 0) + (n.localEventY ?? 0),
      row: o,
      col: t
    }));
  }, [_]), an = ((Zn = je.current) == null ? void 0 : Zn.range) !== void 0 || je.rows.length > 0 || je.columns.length > 0, fr = w((e) => {
    Dt(e), I && Et.set(I, e);
  }, [I]), hr = V(
    () => [
      ...Ki,
      ...Si,
      ...Q ?? []
    ],
    [Q]
  ), un = y && ve ? ve(y.row, y.colKey) ?? null : null, gr = y && nt ? nt(y.row, y.colKey) : null, Yn = Pt(gr), mr = y ? ((eo = d.find((e) => e.key === y.colKey)) == null ? void 0 : eo.label) ?? y.colKey : "", pr = y ? ($e == null ? void 0 : $e(y.row, y.colKey)) ?? `${mr || "Cell"} preview` : "", br = j != null && U && nt ? nt(j, U) : null, jn = Pt(br), Vn = U ? ((to = d.find((e) => e.key === U)) == null ? void 0 : to.label) ?? U : "", yr = j != null && U != null && (ve == null ? void 0 : ve(j, U)) != null, vr = fo && !y && yr && Ee != null, xr = j != null && U && $e ? $e(j, U) : "Preview selected cell", wr = me ? ((no = d.find((e) => e.key === me.colKey)) == null ? void 0 : no.label) ?? me.colKey : "", dn = ue ? ((oo = d[ue.col]) == null ? void 0 : oo.key) ?? null : null, Xn = ue && dn && (ve == null ? void 0 : ve(ue.row, dn)) != null ? { row: ue.row, colKey: dn } : null, rt = (He == null ? void 0 : He.defaultView) ?? (typeof window < "u" ? window : null), Cr = (rt == null ? void 0 : rt.innerWidth) ?? 1024, kr = (rt == null ? void 0 : rt.innerHeight) ?? 768, Er = Vr(null, He), Tr = Ee ? Math.min(Math.max(8, Ee.x + Ee.width - 78), Math.max(8, Cr - 86)) : 0, qn = Ee ? Ee.y + Ee.height + 4 : 0, Sr = Ee ? qn + 34 <= kr - 8 ? qn : Math.max(8, Ee.y - 36) : 0, Qn = Xr(
    { x: Tr, y: Sr },
    Er
  );
  return /* @__PURE__ */ T(Fo, { density: "compact", children: /* @__PURE__ */ wt(
    "div",
    {
      ref: Pe,
      className: `relative ${Fe}`,
      ...re ? { [re]: "" } : {},
      ...Ho ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": xe,
      "data-glide-height-mode": H,
      ...H !== "fill" && !jo ? { "data-glide-fit": "" } : {},
      style: {
        ...At ? { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 } : null,
        // Shared canvas chrome tokens: the header face + accent for DOM chrome
        // (header bands and section frames around the canvas).
        ...si(dt, dt.accentColor)
      },
      onClickCapture: (e) => {
        var o;
        const n = e.target;
        if (!n || typeof n.closest != "function" || !n.closest('[data-testid="data-grid-canvas"], .dvn-scroller') || n.closest('input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="button"]')) return;
        const t = n.ownerDocument.activeElement;
        t && typeof t.matches == "function" && t.matches('input, textarea, select, [contenteditable="true"], [contenteditable=""]') || (o = K.current) == null || o.focus();
      },
      onFocus: (e) => {
        ko(e.target) && In(!0);
      },
      onBlur: (e) => {
        var r, s, l, f;
        const n = e.relatedTarget, t = !!n && (((r = Pe.current) == null ? void 0 : r.contains(n)) || ((s = Ye.current) == null ? void 0 : s.contains(n)) || ((l = Rt.current) == null ? void 0 : l.contains(n)));
        ko(n) && ((f = Pe.current) != null && f.contains(n)) || (In(!1), yt.reset()), J.current && !t && _({ restoreFocus: !1 }), t || ke((u) => u && null), St && (t || cn());
      },
      onPasteCapture: (e) => {
        if (Be || !To(e)) return;
        const n = e.clipboardData.getData("text/plain");
        n && (e.preventDefault(), e.stopPropagation(), sn(n));
      },
      onKeyDownCapture: (e) => {
        var o, r, s, l, f, u, S, k, W, E;
        if (!Be && (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey) {
          const h = e.key.toLowerCase();
          if ((h === "c" || h === "x" || h === "v") && To(e)) {
            e.preventDefault(), e.stopPropagation(), h === "c" ? Wn() : h === "x" ? $n() : zn();
            return;
          }
        }
        if (ce) {
          const h = e.target, D = (o = h == null ? void 0 : h.closest) == null ? void 0 : o.call(h, 'input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="listbox"]'), O = (s = (r = ae.current) == null ? void 0 : r.current) == null ? void 0 : s.cell;
          if (!D && O && ce(O, e.key, e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        {
          const h = e.target;
          if (!((l = h == null ? void 0 : h.closest) == null ? void 0 : l.call(h, 'input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="dialog"], [role="listbox"], [role="option"]')) && Gn.length > 1 && yt.handleKeyDown(e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        if (e.key === " " && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const h = e.target;
          if (!(h != null && h.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"]'))) {
            if (!J.current) {
              const D = (u = (f = ae.current) == null ? void 0 : f.current) == null ? void 0 : u.cell;
              if (D && Jo(D)) {
                const O = Re.current[D[0]];
                if (O) {
                  e.preventDefault(), e.stopPropagation(), bt(D[1], O.key, "hold");
                  return;
                }
              }
            }
          }
        }
        if (e.key !== "Enter" || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const n = (k = (S = ae.current) == null ? void 0 : S.current) == null ? void 0 : k.cell;
        if (!n) return;
        const t = _n(n);
        !Kt(t) || !t.data.action || (e.preventDefault(), e.stopPropagation(), (E = (W = t.data.action).onActivate) == null || E.call(W), requestAnimationFrame(() => {
          var h;
          return (h = K.current) == null ? void 0 : h.updateCells([{ cell: n }]);
        }));
      },
      onKeyUpCapture: (e) => {
        var n;
        e.key === " " && ((n = J.current) == null ? void 0 : n.mode) === "hold" && (e.preventDefault(), e.stopPropagation(), _({ restoreFocus: !1 }));
      },
      onPointerLeave: () => {
        var t;
        const e = ot.current;
        if (ot.current = null, ke((o) => o && null), e == null || we === "none") return;
        const n = [];
        if (we === "cell") n.push({ cell: [e.col, e.row] });
        else for (let o = 0; o < d.length; o++) n.push({ cell: [o, e.row] });
        (t = K.current) == null || t.updateCells(n);
      },
      children: [
        /* @__PURE__ */ T(
          "div",
          {
            ref: Po,
            style: {
              touchAction: "manipulation",
              ...At ? { flex: "1 1 0%", minHeight: 0 } : null
            },
            children: c.length === 0 && M && !A ? /* @__PURE__ */ T("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: M }) : $ > 0 ? /* @__PURE__ */ T(
              Rr,
              {
                ref: K,
                rowDetailBottomInset: A && et ? ft : 0,
                clearSelectionOnOutsideClick: Ft,
                onSelectionCleared: jt,
                pickerInputMode: Lo,
                flashOnChange: Oo,
                getRowKey: ge,
                width: Math.max(120, Math.floor($) - 1),
                height: kn,
                columns: No,
                rows: c.length,
                getCellContent: _n,
                onCellsEdited: ar,
                keybindings: Vi,
                provideEditor: Xo,
                ...nn,
                onCellActivated: sr,
                getCellsForSelection: !0,
                getStickyRowAncestors: Tt,
                getStickyRowPush: Ne,
                gridSelection: je,
                onGridSelectionChange: fr,
                theme: Bo,
                tableOutline: qe,
                onVisibleRegionChanged: (e, n, t, o) => {
                  Mn.current = {
                    x: e.x,
                    y: e.y,
                    width: e.width,
                    height: e.height,
                    freezeRegions: o == null ? void 0 : o.freezeRegions
                  };
                  const r = J.current;
                  if (r) {
                    const s = Ge(r.row, r.colKey);
                    s ? (s.x !== r.bounds.x || s.y !== r.bounds.y || s.width !== r.bounds.width || s.height !== r.bounds.height) && gt({ ...r, bounds: s }) : _({ restoreFocus: !1 });
                  }
                  ln(), ke((s) => s && null);
                },
                rowHeight: ft,
                ...Ce ? {
                  getRowDetailHeight: qt,
                  getRowDetailKey: ge,
                  renderRowDetail: Wo,
                  onRowDetailHeights: $o,
                  detailLayoutRevision: zo
                } : {},
                headerHeight: ht,
                drawHeader: lr,
                drawCell: ir,
                ...fe ? { onColumnMoved: nr } : {},
                ...he ? { onColumnProposeMove: or } : {},
                ...Ae ? { onColumnResize: tr } : {},
                onCellClicked: cr,
                onItemHovered: rr,
                onCellContextMenu: dr,
                customRenderers: hr,
                editOnType: !0,
                rangeSelect: "rect",
                cellActivationBehavior: "double-click",
                fillHandle: ye && !g,
                portalElementRef: Ye,
                overlayBridge: Vo ?? void 0,
                minColumnWidth: 1,
                maxColumnWidth: 1e4,
                overscrollY: $t,
                freezeColumns: at,
                smoothScrollX: ut,
                smoothScrollY: ut,
                ...L ? { rowMarkers: L } : {},
                ...A ? {
                  trailingRowOptions: { hint: Ke ?? "Add row", sticky: et },
                  onRowAppended: () => {
                    A();
                  }
                } : {}
              }
            ) : /* @__PURE__ */ T("div", { style: { height: kn } })
          }
        ),
        /* @__PURE__ */ T("div", { "aria-live": "polite", "data-glide-annotation-live": "", style: Co, children: jn.items.length > 0 ? `${Vn ? `${Vn}: ` : ""}${jn.text}` : "" }),
        /* @__PURE__ */ T("div", { "aria-live": "polite", "aria-atomic": "true", "data-glide-action-live": "", style: Co, children: yt.announcement }),
        vr && Ee && /* @__PURE__ */ wt(
          "button",
          {
            type: "button",
            "data-glide-peek-trigger": "",
            "aria-label": xr,
            style: {
              position: "fixed",
              left: Qn.x,
              top: Qn.y,
              zIndex: 9998
            },
            className: "inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-[11px] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
            onPointerDown: (e) => e.stopPropagation(),
            onClick: (e) => {
              e.stopPropagation(), j != null && U && bt(j, U, "pinned");
            },
            children: [
              /* @__PURE__ */ T(uo, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              "Preview"
            ]
          }
        ),
        /* @__PURE__ */ wt(
          go,
          {
            open: !!y && !!un,
            anchorRect: y ? { left: y.bounds.x, top: y.bounds.y, width: y.bounds.width, height: y.bounds.height } : null,
            anchorRef: Pe,
            label: pr,
            interactive: (y == null ? void 0 : y.mode) === "pinned",
            onClose: () => _({ restoreFocus: !0 }),
            dataAttr: "data-glide-peek",
            testId: "glide-peek-overlay",
            panelRef: Rt,
            mode: xe,
            children: [
              Yn.items.length > 0 && /* @__PURE__ */ T("div", { className: un ? "mb-2 border-b border-[color:var(--ui-border)] pb-2" : "", children: /* @__PURE__ */ T(mo, { summary: Yn, compact: !0 }) }),
              un
            ]
          }
        ),
        /* @__PURE__ */ T(
          go,
          {
            open: !!me && !y,
            anchorRect: me ? {
              left: me.bounds.x,
              top: me.bounds.y,
              width: me.bounds.width,
              height: me.bounds.height
            } : null,
            anchorRef: Pe,
            label: `Annotations for ${wr}`,
            interactive: !1,
            dataAttr: "data-glide-annotation-hover",
            role: "tooltip",
            mode: xe,
            children: me && /* @__PURE__ */ T(mo, { summary: me.summary, compact: !0 })
          }
        ),
        /* @__PURE__ */ wt(
          qr,
          {
            open: !!ue,
            x: (ue == null ? void 0 : ue.x) ?? 0,
            y: (ue == null ? void 0 : ue.y) ?? 0,
            onClose: () => De(null),
            theme: xe,
            children: [
              Xn && /* @__PURE__ */ wt(Fr, { children: [
                /* @__PURE__ */ T(
                  Ct,
                  {
                    onClick: () => {
                      const e = Xn;
                      De(null), bt(e.row, e.colKey, "pinned");
                    },
                    icon: /* @__PURE__ */ T(uo, { className: "w-3.5 h-3.5" }),
                    children: "Preview"
                  }
                ),
                /* @__PURE__ */ T(po, {})
              ] }),
              /* @__PURE__ */ T(Ct, { onClick: () => void Wn(), icon: /* @__PURE__ */ T(Gr, { className: "w-3.5 h-3.5" }), disabled: !an, children: "Copy" }),
              /* @__PURE__ */ T(Ct, { onClick: () => void zn(), icon: /* @__PURE__ */ T(Ir, { className: "w-3.5 h-3.5" }), disabled: g || Be, children: "Paste" }),
              /* @__PURE__ */ T(Ct, { onClick: ur, icon: /* @__PURE__ */ T(Lr, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !an || g, children: "Clear" }),
              /* @__PURE__ */ T(po, {}),
              /* @__PURE__ */ T(Ct, { onClick: () => void $n(), icon: /* @__PURE__ */ T(Or, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !an || g, children: "Cut" })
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
  ho as GLIDE_ANNOTATION_LANE,
  fl as GLIDE_ANNOTATION_SEVERITIES,
  $r as GLIDE_DEFAULT_FONT_SIZE,
  Wr as GLIDE_DEFAULT_HEADER_HEIGHT,
  Kr as GLIDE_DEFAULT_ROW_HEIGHT,
  hl as GLIDE_FOCUS_QUIET_FILL,
  Ll as GLIDE_KEYBOARD_MARGIN_PX,
  gl as GlideAnnotationIcon,
  mo as GlideAnnotationSummaryView,
  go as GlidePeekOverlay,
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
  Ol as glideKeyboardBand,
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
  yo as pendingDraftRowPalette,
  Nl as pendingDraftRowTheme,
  Kl as pendingDraftTextCell,
  Dl as resolveGlideActionKey,
  Qr as resolveGlideFocusRow,
  Hl as scrollPageToReveal,
  Wl as seededTextCell,
  $l as staticCell,
  Pt as summarizeGlideAnnotations,
  Rl as summarizePendingDraftIssues,
  Ul as textCell,
  ri as useGlideCellActionFocus,
  bo as withGlideActionFocus,
  Gl as withGlideCellSelectable,
  zl as withGlideCellTint,
  bi as wrapGlyphGroupActivation
};
