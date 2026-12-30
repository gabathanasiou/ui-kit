"use client";
import { jsx as E, jsxs as nt, Fragment as _o } from "react/jsx-runtime";
import { useMemo as ce, useRef as k, useEffect as Y, useState as Ie, useCallback as v } from "react";
import { getDefaultTheme as $o, GridCellKind as L, TextCellEntry as Wo, CompactSelection as wt, DataEditorWithDomCells as Uo } from "@glideapps/glide-data-grid";
import { GridCellKind as li } from "@glideapps/glide-data-grid";
import { Eye as An, Copy as zo, ClipboardPaste as jo, Trash2 as Yo, Scissors as Xo } from "lucide-react";
import { u as Wt, a as $n, P as qo, M as Qo, b as Vo, c as Jo, I as Hn, s as pt, i as Zo, g as er, G as On, d as tr, e as Bn, f as In, C as nr, h as ot, j as Dn, r as or, k as rr } from "./chunks/RowDisclosure-w16HImDM.js";
import { l as ai, m as si, n as ui, o as di, p as fi, R as hi, q as gi, t as mi, v as bi, w as yi, x as pi } from "./chunks/RowDisclosure-w16HImDM.js";
import { x as Wn, y as Un, z as ir, B as Gn, n as lr, l as Ln, m as Nn, k as vt, v as Pn, h as cr, s as Kn, D as ar, E as sr, F as ur, H as dr, I as fr, f as hr, u as gr, c as mr } from "./chunks/controlCells-O5cUSCe4.js";
import { w as wi } from "./chunks/controlCells-O5cUSCe4.js";
import { l as br, r as _t, w as yr, h as pr, j as $t, i as vr, D as wr, n as xr } from "./chunks/roles-BkDH3g0c.js";
import { k as ki } from "./chunks/roles-BkDH3g0c.js";
function zn(i = "light") {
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
function kr(i = "zinc") {
  switch (i) {
    case "blue":
      return "#2563eb";
    case "emerald":
      return "#059669";
    default:
      return "#52525b";
  }
}
function Cr(i = {}) {
  const { fontSize: l = 12, mode: c = "light", accent: f = "#2563eb", overrides: y } = i, h = $o(), m = c === "light";
  return {
    ...h,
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
    ...y
  };
}
function Er(i = 12, l) {
  const c = Wt(), f = (c == null ? void 0 : c.mode) ?? "light";
  return ce(() => {
    const y = kr((c == null ? void 0 : c.accent) ?? "zinc");
    return {
      theme: Cr({ fontSize: i, mode: f, accent: y, overrides: l }),
      cellColors: zn(f),
      mode: f
    };
  }, [f, c == null ? void 0 : c.accent, i]);
}
function jn(i, l = {}) {
  return {
    kind: L.Text,
    data: i,
    displayData: l.displayData ?? i,
    allowOverlay: l.allowOverlay ?? !0,
    readonly: l.readonly ?? !1,
    contentAlign: l.align,
    cursor: l.cursor,
    themeOverride: l.themeOverride,
    selectionRange: l.selectionRange,
    ...l.span ? { span: l.span } : {},
    ...l.role ? { glideRole: l.role } : {},
    ...l.selectable !== void 0 ? { selectable: l.selectable } : {}
  };
}
function ti(i, l = {}) {
  return jn(i, {
    ...l,
    selectionRange: i.length > 0 ? [0, i.length] : void 0
  });
}
function ni(i, l = {}) {
  return jn(i, { ...l, allowOverlay: !1, readonly: !0, cursor: l.cursor ?? "default", role: l.role ?? "read-only" });
}
function Tr(i = {}) {
  return {
    kind: L.Text,
    data: "",
    displayData: "",
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    cursor: i.readonly ? "default" : "pointer",
    themeOverride: i.hovered && i.hoverBg ? { bgCell: i.hoverBg, bgCellMedium: i.hoverBg } : void 0
  };
}
function Sr(i, l, c, f) {
  var h, m;
  const y = [];
  for (let T = c.y; T < c.y + c.height; T++) {
    if (T >= i.length) continue;
    const S = [];
    for (let b = c.x; b < c.x + c.width; b++) {
      const M = (h = l[b]) == null ? void 0 : h.key;
      !M || M === "actions" || S.push(f && !f(T, b) ? "" : String(((m = i[T]) == null ? void 0 : m[M]) ?? ""));
    }
    y.push(S.join("	"));
  }
  return y.join(`
`);
}
function Mr(i, l, c, f) {
  var m, T;
  const y = [], h = [];
  for (let S = c.y; S < c.y + c.height; S++) {
    if (S >= i.length) continue;
    const b = [];
    for (let M = c.x; M < c.x + c.width; M++) {
      const A = (m = l[M]) == null ? void 0 : m.key;
      if (!A || A === "actions") continue;
      const $ = f ? f(S, M) : !0;
      b.push($ ? String(((T = i[S]) == null ? void 0 : T[A]) ?? "") : ""), $ && h.push({ row: S, colKey: A });
    }
    y.push(b.join("	"));
  }
  return { text: y.join(`
`), committers: h };
}
function Fr(i) {
  const l = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  let f = 0;
  const y = (h) => {
    let m = l.get(h);
    m || (m = { current: null }, l.set(h, m));
    let T = c.get(h);
    return T || (T = (S) => {
      const { value: b, onChange: M, onFinishedEditing: A, isHighlighted: $, validatedSelection: de, initialValue: fe } = S, oe = m.current, { cfg: F, align: D, activation: H, selectAllOnOpen: ae, portal: G } = oe, X = k(b), O = k(!1), xe = k(null), Q = (b == null ? void 0 : b.kind) === L.Custom ? b.data : void 0, he = (Q == null ? void 0 : Q.kind) === "kit-action-field", ke = String(he ? (Q == null ? void 0 : Q.value) ?? "" : (b == null ? void 0 : b.data) ?? ""), V = (R) => {
        var at, qe, Qe;
        const N = ((at = X.current) == null ? void 0 : at.kind) === L.Custom && ((qe = X.current.data) == null ? void 0 : qe.kind) === "kit-action-field" ? X.current : (b == null ? void 0 : b.kind) === L.Custom && ((Qe = b.data) == null ? void 0 : Qe.kind) === "kit-action-field" ? b : null, ge = N ? { ...N, copyData: R, data: { ...N.data, value: R, displayValue: R } } : { kind: L.Text, data: R, displayData: R, allowOverlay: !0 };
        X.current = ge, M(ge);
      }, Ye = () => A(X.current), Ke = () => A(X.current, [1, 0]), lt = () => A(void 0, [0, 0]);
      if (Y(() => {
        if (H < 0) return;
        he && fe !== void 0 && V(fe);
        const R = xe.current;
        R && (R.focus(), ae ? R.select() : R.setSelectionRange(R.value.length, R.value.length));
      }, [H]), F === null)
        return /* @__PURE__ */ E(
          Wo,
          {
            style: D ? { textAlign: D } : void 0,
            highlight: $,
            autoFocus: (b == null ? void 0 : b.readonly) !== !0,
            disabled: (b == null ? void 0 : b.readonly) === !0,
            altNewline: !0,
            value: ke,
            validatedSelection: de,
            onChange: (R) => V(R.target.value)
          }
        );
      if (F.kind === "text") {
        const R = (N) => V(F.uppercase ? N.toUpperCase() : N);
        return /* @__PURE__ */ E(
          "input",
          {
            ref: xe,
            className: "ui-input",
            value: ke,
            style: {
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 0,
              background: "transparent",
              textAlign: F.align ?? D,
              outline: "none"
            },
            placeholder: F.placeholder,
            onChange: (N) => R(N.target.value),
            onKeyDown: (N) => {
              if (N.key === "Enter" && !N.shiftKey) {
                N.preventDefault(), N.stopPropagation();
                const ge = X.current;
                window.setTimeout(() => A(ge), 0);
              }
            }
          }
        );
      }
      const Re = (b == null ? void 0 : b.kind) === L.Custom ? b.data : void 0, Xe = F.seedValue ?? (Re ? Re.seedValue ?? Re.value ?? "" : (b == null ? void 0 : b.data) ?? ""), ct = (R) => {
        O.current = !0, V(R[0] ?? "");
      };
      return /* @__PURE__ */ E("div", { style: { width: "100%", height: "100%" }, onKeyDown: (R) => R.stopPropagation(), children: /* @__PURE__ */ E(
        qo,
        {
          appearance: "inline",
          mode: "single",
          values: Xe ? [Xe] : [],
          items: F.items,
          groups: F.groups,
          resolveBy: F.resolveBy ?? "id",
          onChange: ct,
          onExit: () => {
            O.current ? Ye() : lt();
          },
          onTabExit: () => Ke(),
          onEscape: () => {
            O.current = !1, lt();
          },
          placeholder: F.placeholder,
          style: { height: "100%" },
          defaultOpen: !0,
          autoFocus: !0,
          initialQuery: fe,
          selectAllOnOpen: ae,
          browse: F.browse,
          panelMinWidth: F.panelMinWidth,
          createLabel: F.createLabel,
          onCreateItem: F.onCreateItem,
          portalTarget: G,
          allowFreeText: !1
        }
      ) });
    }, c.set(h, T)), { Editor: T, box: m };
  };
  return (h) => {
    var Ke;
    const m = i();
    if (!m) return;
    const { readOnlyRef: T, columns: S, getValue: b, editors: M, getEditor: A, portalRef: $ } = m, de = m.columnOffset ?? 0;
    if (T.current) return;
    const fe = h == null ? void 0 : h.location, oe = (h == null ? void 0 : h.kind) === L.Custom ? (Ke = h.data) == null ? void 0 : Ke.kind : void 0, F = oe === "kit-picker", D = oe === "kit-action-field";
    if (!fe || h.kind !== L.Text && !F && !D || h.readonly === !0) return;
    const [H, ae] = fe, G = S[H - de];
    if (!G) return;
    const X = G.key;
    let O = A ? A(ae, X) : M == null ? void 0 : M[X];
    (O == null ? void 0 : O.kind) === "text" && O.align === void 0 && G.align && (O = { ...O, align: G.align });
    const xe = !O && (G.align === "center" || G.align === "right");
    if (!O && !xe && !D) return;
    const Q = String(b(ae, X) ?? ""), he = String(F ? h.data.seedValue ?? h.data.value ?? "" : h.data ?? ""), ke = Q === he, { Editor: V, box: Ye } = y(X);
    return Ye.current = {
      cfg: O ?? null,
      align: G.align,
      activation: ++f,
      selectAllOnOpen: ke,
      portal: $.current
    }, !O || O.kind === "text" ? { editor: V } : { editor: V, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function Rr() {
  const i = $n(), l = k(!1);
  return Y(() => {
    const c = i ?? (typeof document < "u" ? document : null), f = c == null ? void 0 : c.defaultView;
    if (!f) return;
    const y = (h) => {
      h.key === "Escape" && l.current && h.preventDefault();
    };
    return f.addEventListener("keydown", y, { capture: !0 }), () => f.removeEventListener("keydown", y, { capture: !0 });
  }, [i]), {
    onCellActivated: () => {
      l.current = !0;
    },
    onFinishedEditing: () => {
      l.current = !1;
    }
  };
}
const Ar = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, Hr = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function Or(i, l, c, f) {
  const y = Wn(c), h = f.variant ?? "subtle", T = Math.max(14, l.height - 4 * 2), S = l.y + (l.height - T) / 2, b = l.x + 4, M = l.width - 8;
  if (M <= 0) return;
  let A = null, $ = null, de = c.textDark;
  h === "primary" ? (A = c.accentColor, de = c.accentFg) : h === "outline" ? $ = c.borderColor : h === "danger" ? (de = y ? "#fca5a5" : "#b91c1c", $ = y ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : A = c.bgBubble, i.save(), i.globalAlpha = f.disabled ? 0.45 : 1, Un(i, b, S, M, T, 6), A && (i.fillStyle = A, i.fill()), f.hoverAmount > 0 && !f.disabled && (i.fillStyle = h === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", i.globalAlpha *= Math.min(1, f.hoverAmount), i.fill()), f.highlighted && !f.disabled && (i.strokeStyle = c.accentColor, i.globalAlpha = 0.55, i.lineWidth = 1.5, i.stroke(), i.globalAlpha = 1), $ && (i.strokeStyle = $, i.lineWidth = 1, i.stroke());
  const fe = Math.max(10, Math.min(12, T - 8));
  i.font = `600 ${fe}px ${c.fontFamily}`, i.textBaseline = "middle";
  const oe = Math.min(14, T - 6), F = 5, H = i.measureText(f.label).width + (f.icon ? oe + F : 0);
  let ae = b + Math.max(6, (M - H) / 2);
  const G = S + T / 2;
  f.icon && (ir(i, f.icon, ae, G - oe / 2, oe, de), ae += oe + F), i.fillStyle = de, i.textAlign = "left", i.fillText(f.label, ae, G), i.restore();
}
const Br = ({ value: i, onFinishedEditing: l }) => {
  const c = i == null ? void 0 : i.data, f = Wt(), [y, h] = Ie((c == null ? void 0 : c.value) ?? "");
  if (!c) return null;
  const m = (S) => {
    var b;
    S !== void 0 && ((b = c.onSubmit) == null || b.call(c, S)), l(S === void 0 ? void 0 : i);
  }, T = {
    value: y,
    onChange: h,
    triggerLabel: c.label,
    placeholder: c.placeholder ?? (c.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (f == null ? void 0 : f.mode) ?? "light",
    onCancel: () => m(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ E("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: c.mode === "search" ? /* @__PURE__ */ E(Qo, { ...T, onSubmit: (S) => m(S), expandedWidth: 260 }) : /* @__PURE__ */ E(Vo, { ...T, variant: c.variant === "danger" ? "outline" : c.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (S) => m(S) }) });
};
function Ir(i, l) {
  return {
    kind: L.Custom,
    isMatch: (c) => {
      var f;
      return ((f = c.data) == null ? void 0 : f.kind) === i;
    },
    draw: l,
    needsHover: !0
  };
}
const Dr = {
  kind: L.Custom,
  isMatch: (i) => {
    var l;
    return ((l = i.data) == null ? void 0 : l.kind) === "kit-badge";
  },
  draw: ({ ctx: i, rect: l, theme: c }, f) => {
    const y = f.data.tone ?? "neutral", h = Wn(c) ? Hr[y] : Ar[y], m = Math.max(10, Math.min(11, l.height - 10));
    i.save(), i.font = `600 ${m}px ${c.fontFamily}`;
    const T = i.measureText(f.data.label).width, b = Math.min(l.width - 8, T + 7 * 2), M = Math.min(l.height - 8, m + 8), A = l.x + (l.width - b) / 2, $ = l.y + (l.height - M) / 2;
    Un(i, A, $, b, M, M / 2), i.fillStyle = h.bg, i.fill(), i.fillStyle = h.fg, i.textAlign = "center", i.textBaseline = "middle", i.fillText(f.data.label, l.x + l.width / 2, $ + M / 2), i.restore();
  }
}, Gr = {
  ...Ir("kit-field", (i, l) => {
    Or(i.ctx, i.rect, i.theme, {
      label: l.data.value ? `${l.data.label}: ${l.data.value}` : l.data.label,
      icon: l.data.icon ?? (l.data.mode === "search" ? "search" : "plus"),
      variant: l.data.variant ?? (l.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: i.hoverAmount,
      highlighted: i.highlighted
    });
  }),
  provideEditor: () => ({ editor: Br, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, Lr = [
  Dr,
  Gr
], Nr = Lr, Pr = 28, Kr = 30, _r = /* @__PURE__ */ new Map(), $r = {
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
function Wr(i) {
  const l = String(i.bgCell ?? "").trim(), c = /^#([0-9a-f]{6})$/i.exec(l);
  if (c) {
    const f = Number.parseInt(c[1], 16);
    return (0.2126 * (f >> 16 & 255) + 0.7152 * (f >> 8 & 255) + 0.0722 * (f & 255)) / 255 < 0.45;
  }
  return i.textDark === "#ffffff";
}
const rt = {
  columns: wt.empty(),
  rows: wt.empty()
}, it = /* @__PURE__ */ new Map();
let Yn = "";
async function _n(i) {
  Yn = i;
  try {
    await navigator.clipboard.writeText(i);
  } catch {
    const l = document.createElement("textarea");
    l.value = i, l.style.position = "fixed", l.style.left = "-9999px", document.body.appendChild(l), l.select(), document.execCommand("copy"), document.body.removeChild(l);
  }
}
async function Ur() {
  try {
    const i = await navigator.clipboard.readText();
    if (i) return i;
  } catch {
  }
  return Yn;
}
const xt = /* @__PURE__ */ new Set();
typeof window < "u" && window.addEventListener("paste", (i) => {
  var f, y;
  if (xt.size === 0) return;
  const l = i.target;
  if (l && (l.tagName === "INPUT" || l.tagName === "TEXTAREA" || l.isContentEditable) || l && ((f = l.closest) != null && f.call(l, "[data-paste-owner]"))) return;
  const c = (y = i.clipboardData) == null ? void 0 : y.getData("text/plain");
  if (c) {
    i.preventDefault(), i.stopImmediatePropagation();
    for (const h of xt) h(c);
  }
}, !0);
function zr(i) {
  Y(() => (xt.add(i), () => {
    xt.delete(i);
  }), [i]);
}
function jr() {
  const i = k(null), [l, c] = Ie(0);
  return Y(() => {
    const f = i.current;
    if (!f) return;
    const y = () => c((m) => m === f.offsetWidth ? m : f.offsetWidth);
    y();
    const h = new ResizeObserver(y);
    return h.observe(f), () => h.disconnect();
  }, []), { ref: i, width: l };
}
const oi = ({
  columns: i,
  rows: l,
  getCellContent: c,
  onCommit: f,
  editableKeys: y,
  readOnly: h,
  emptyLabel: m,
  baseRowHeight: T = Pr,
  baseHeaderHeight: S = Kr,
  fontSize: b = 12,
  wrapHeaders: M,
  dataAttr: A,
  className: $ = "",
  editors: de,
  getEditor: fe,
  customRenderers: oe,
  onCellClick: F,
  onCellActivated: D,
  selectionKey: H,
  themeOverrides: ae,
  getRowThemeOverride: G,
  fillHandle: X = !0,
  disableClipboard: O,
  domCells: xe,
  headerCells: Q,
  onColumnMoved: he,
  onColumnProposeMove: ke,
  onColumnResize: V,
  stickyRowAncestors: Ye,
  stickyRowPush: Ke,
  overscrollY: lt,
  apiRef: Re,
  height: Xe,
  scrollable: ct,
  freezeColumns: R = 0,
  rowMarkers: N,
  onAddRow: ge,
  addRowHint: at,
  addRowSticky: qe = !1,
  smoothScroll: Qe,
  deselectOnBlur: Xn = !1,
  hoverMode: qn = wr,
  getRowKey: kt,
  expandedRowKeys: _e,
  renderRowDetail: Ct,
  rowDetailEstimate: Ut = 56,
  rowDetailRevision: De,
  getCellAnnotations: $e,
  isRowPriority: zt,
  renderPeek: me,
  peekLabel: Ge,
  focusMode: jt = !1,
  focusRow: Et,
  onCurrentCellChange: Yt
}) => {
  var wn, xn, kn, Cn, En, Tn;
  const J = k(l);
  J.current = l;
  const re = k(!!h);
  re.current = !!h;
  const Tt = Wt(), { theme: Ce } = Er(b, ae), Ae = Wr(Ce) ? "dark" : (Tt == null ? void 0 : Tt.mode) ?? "light", Ee = ce(() => zn(Ae), [Ae]), be = xr(qn), Qn = ce(() => br(Ce, be), [Ce, be]), St = T, Mt = S, Vn = Mt <= 0, { ref: Jn, width: U } = jr(), d = ce(() => {
    if (ct) return i.map((r) => ({ ...r, width: Math.max(40, Math.round(r.width)) }));
    const e = i.reduce((r, a) => r + a.width, 0);
    if (!U || U <= 0 || e <= 0) return i;
    const o = Math.max(120, Math.floor(U) - 1), t = Math.min(1, i.length - 1), n = i.map((r) => Math.max(40, Math.floor(r.width / e * o)));
    if (t >= 0) {
      const r = n.reduce((a, s) => a + s, 0);
      n[t] = Math.max(40, n[t] + (o - r));
    }
    return i.map((r, a) => ({ ...r, width: n[a] }));
  }, [i, U, ct]), Zn = ce(
    () => d.map((e) => ({
      title: e.label.toUpperCase(),
      width: e.width,
      ...e.role ? { glideRole: e.role } : {},
      ...e.trailingRowOptions ? { trailingRowOptions: e.trailingRowOptions } : {}
    })),
    [d]
  ), ye = _e != null && Ct != null && _e.size > 0, [Ft, eo] = Ie(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), Xt = Ft.width === U && Ft.revision === De ? Ft.heights : _r, pe = v((e) => kt ? kt(e) : String(e), [kt]), Rt = v((e) => !ye || !_e.has(pe(e)) ? 0 : Xt.get(pe(e)) ?? Ut, [ye, _e, Xt, pe, Ut]), to = v((e) => {
    if (!ye) return null;
    const o = pe(e);
    return _e.has(o) ? Ct(e, o) ?? null : null;
  }, [ye, _e, Ct, pe]), no = v((e) => {
    !e || e.length === 0 || eo((o) => {
      const t = o.width === U && o.revision === De ? o.heights : null;
      let n = t != null ? null : /* @__PURE__ */ new Map();
      for (const r of e) {
        const a = pe(r.row), s = t == null ? void 0 : t.get(a);
        s != null && Math.abs(s - r.height) < 0.5 || s !== r.height && (n == null && (n = new Map(t ?? void 0)), n.set(a, r.height));
      }
      return n == null ? o.width === U && o.revision === De ? o : { width: U, revision: De, heights: t ?? /* @__PURE__ */ new Map() } : { width: U, revision: De, heights: n };
    });
  }, [U, De, pe]), oo = ce(() => {
    if (!ye) return "";
    const e = [];
    for (let o = 0; o < l.length; o++) e.push(pe(o));
    return e.join("");
  }, [ye, l, pe]), ro = ye ? `${Math.round(U)}:${String(De ?? "")}:${oo}` : void 0, io = ce(() => {
    if (!ye) return 0;
    let e = 0;
    for (let o = 0; o < l.length; o++) e += Rt(o);
    return e;
  }, [ye, l, Rt]), qt = Mt + Math.max(l.length + (ge ? 1 : 0), 1) * St + io, lo = Xe ?? qt;
  Y(() => {
    if (!P.current) return;
    const e = [];
    for (let t = 0; t < l.length; t++)
      for (let n = 0; n < d.length; n++) e.push({ cell: [n, t] });
    const o = setTimeout(() => {
      var t;
      return (t = P.current) == null ? void 0 : t.updateCells(e);
    }, 0);
    return () => clearTimeout(o);
  }, [l, d, G]);
  const co = Jo(), Te = $n(), We = k(null), Ve = k(null);
  Y(() => {
    var a;
    const e = Te ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const o = !!((a = We.current) != null && a.closest('[role="dialog"]')), t = e.createElement("div");
    t.setAttribute("data-glide-overlay-layer", ""), t.style.cssText = o ? "position:fixed;left:0;top:0;z-index:10001;pointer-events:auto;width:0;height:0" : "position:fixed;left:0;top:0;z-index:9999;width:0;height:0";
    const n = (s) => s.stopPropagation();
    let r = null;
    return o && (t.addEventListener("focusin", n), t.addEventListener("focusout", n), r = (s) => {
      const g = s.relatedTarget;
      g && t.contains(g) && s.stopPropagation();
    }, e.addEventListener("focusout", r, !0)), e.body.appendChild(t), Ve.current = t, () => {
      r && e.removeEventListener("focusout", r, !0), t.remove(), Ve.current = null;
    };
  }, [co, Te]);
  const Qt = k(null);
  Qt.current = {
    readOnlyRef: re,
    columns: d,
    getValue: (e, o) => {
      var t;
      return String(((t = J.current[e]) == null ? void 0 : t[o]) ?? "");
    },
    editors: de,
    getEditor: fe,
    portalRef: Ve,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: N ? 1 : 0
  };
  const ao = ce(() => Fr(() => Qt.current), []), At = Rr(), P = k(null), [Le, st] = Ie(() => (H ? it.get(H) : void 0) ?? rt);
  Y(() => {
    st(H ? it.get(H) ?? rt : rt);
  }, [H]);
  const He = k(Le);
  He.current = Le;
  const [ie, Se] = Ie(null), Ue = k(null), [p, Je] = Ie(null), Z = k(p);
  Z.current = p;
  const ut = k(null), [se, ve] = Ie(null), [we, Vt] = Ie(null), Jt = k(y);
  Jt.current = y;
  const Ne = k(d);
  Ne.current = d;
  const Ze = k($e);
  Ze.current = $e;
  const dt = k(zt);
  dt.current = zt;
  const ee = k(me);
  ee.current = me;
  const so = k(Ge);
  so.current = Ge;
  const Ht = k(jt);
  Ht.current = jt;
  const uo = k(Et);
  uo.current = Et;
  const ft = k(Yt);
  ft.current = Yt;
  const Ot = k(Ae);
  Ot.current = Ae;
  const Zt = k(R);
  Zt.current = R;
  const Bt = k(c);
  Bt.current = c;
  const en = k(null), tn = v((e, o) => {
    var a;
    const t = en.current;
    if (!t) return !0;
    const n = e >= t.x && e < t.x + t.width && o >= t.y && o < t.y + t.height, r = e < Zt.current || (((a = t.freezeRegions) == null ? void 0 : a.some((s) => e >= s.x && e < s.x + s.width && o >= s.y && o < s.y + s.height)) ?? !1);
    return n || r;
  }, []), Me = v((e, o) => {
    var r;
    const t = Ne.current.findIndex((a) => a.key === o);
    if (t < 0 || e < 0 || !tn(t, e)) return null;
    const n = (r = P.current) == null ? void 0 : r.getBounds(t, e);
    return !n || n.width <= 0 || n.height <= 0 ? null : { x: n.x, y: n.y, width: n.width, height: n.height };
  }, [tn]), I = v((e) => {
    var t;
    const o = Z.current;
    Je(null), (o == null ? void 0 : o.mode) === "pinned" && (e == null ? void 0 : e.restoreFocus) !== !1 && ((t = P.current) == null || t.focus());
  }, []), et = v((e, o, t) => {
    var r;
    if (e < 0 || e >= J.current.length || !Ne.current.some((a) => a.key === o) || ((r = ee.current) == null ? void 0 : r.call(ee, e, o)) == null) return !1;
    const n = Me(e, o);
    return n ? (ve(null), Je({ row: e, colKey: o, mode: t, bounds: n }), !0) : !1;
  }, [Me]), fo = v((e) => {
    var g;
    const [o, t] = e, n = Ne.current[o], r = J.current[t];
    if (!n || !r) return !1;
    const a = Bt.current(n, r, t);
    if (!a || a.selectable === !1 || a.kind === L.Boolean || a.kind === L.Custom) return !1;
    const s = _t(a, {
      columnEditable: Jt.current.has(n.key),
      gridReadOnly: !!re.current
    });
    return s === "editable" || s === "action" ? !1 : ((g = ee.current) == null ? void 0 : g.call(ee, t, n.key)) != null;
  }, []), tt = (wn = Le.current) == null ? void 0 : wn.cell, z = tt ? tt[1] : null, K = tt && d[tt[0]] ? d[tt[0]].key : null, nn = k(K);
  nn.current = K;
  const on = k(z);
  on.current = z;
  const rn = or(Et, z), ln = k(rn);
  ln.current = rn, Y(() => {
    var e;
    (e = ft.current) == null || e.call(
      ft,
      z != null && K ? { row: z, colKey: K } : null
    );
  }, [z, K]);
  const It = v(() => {
    var n;
    if (!Hn) return;
    const e = on.current, o = nn.current;
    if (e == null || !o || Z.current) {
      Vt((r) => r && null);
      return;
    }
    const t = ((n = ee.current) == null ? void 0 : n.call(ee, e, o)) != null ? Me(e, o) : null;
    Vt((r) => t ? r && r.x === t.x && r.y === t.y && r.width === t.width && r.height === t.height ? r : t : r && null);
  }, [Me]);
  Y(() => {
    It();
  }, [It, z, K, U, l, d]), Y(() => {
    Je((e) => e && null), ve((e) => e && null);
  }, [l, i, U]);
  const cn = p != null, ho = p == null ? void 0 : p.mode;
  Y(() => {
    if (!cn) return;
    const e = Te ?? (typeof document < "u" ? document : null), o = (e == null ? void 0 : e.defaultView) ?? null;
    if (!e) return;
    const t = (g) => {
      const u = Z.current;
      if (u) {
        if (g.key === "Escape") {
          g.preventDefault(), g.stopPropagation(), I({ restoreFocus: !0 });
          return;
        }
        g.key === " " && u.mode === "hold" && (g.preventDefault(), g.stopPropagation());
      }
    }, n = (g) => {
      const u = Z.current;
      g.key === " " && (u == null ? void 0 : u.mode) === "hold" && (g.preventDefault(), g.stopPropagation(), I({ restoreFocus: !1 }));
    }, r = (g) => {
      var x, w;
      const u = g.target;
      u && ((x = We.current) != null && x.contains(u) || (w = ut.current) != null && w.contains(u) || I({ restoreFocus: !1 }));
    }, a = () => I({ restoreFocus: !1 }), s = (g) => {
      var w;
      const u = Z.current;
      if (!u || u.mode !== "pinned") return;
      const x = g.target;
      x && ((w = ut.current) != null && w.contains(x)) || I({ restoreFocus: !1 });
    };
    return e.addEventListener("keydown", t, !0), e.addEventListener("keyup", n, !0), e.addEventListener("focusin", r, !0), e.addEventListener("pointerdown", s, !0), o == null || o.addEventListener("blur", a), () => {
      e.removeEventListener("keydown", t, !0), e.removeEventListener("keyup", n, !0), e.removeEventListener("focusin", r, !0), e.removeEventListener("pointerdown", s, !0), o == null || o.removeEventListener("blur", a);
    };
  }, [cn, ho, Te, I]), Y(() => {
    var o;
    if (!p) return;
    if (((o = ee.current) == null ? void 0 : o.call(ee, p.row, p.colKey)) == null) {
      I({ restoreFocus: !1 });
      return;
    }
    const e = Me(p.row, p.colKey);
    if (!e) {
      I({ restoreFocus: !1 });
      return;
    }
    (e.x !== p.bounds.x || e.y !== p.bounds.y || e.width !== p.bounds.width || e.height !== p.bounds.height) && Je({ ...p, bounds: e });
  }, [p, Me, I]);
  const an = ce(() => {
    const e = /* @__PURE__ */ new Map();
    for (const o of xe ?? []) {
      const t = d.findIndex((n) => n.key === o.colKey);
      t >= 0 && e.set(`${t}:${o.row}`, { node: o.node, passthrough: o.passthrough, bleed: o.bleed });
    }
    return e;
  }, [xe, d]), Dt = v(() => {
    He.current = rt, st(rt), H && it.delete(H);
  }, [H]), ze = v((e, o) => {
    var a, s;
    const t = d.findIndex((g) => g.key === o);
    if (t < 0 || e < 0) return;
    const r = {
      current: { cell: [t, e], range: { x: t, y: e, width: 1, height: 1 }, rangeStack: [] },
      columns: wt.empty(),
      rows: wt.empty()
    };
    He.current = r, st(r), H && it.set(H, r), (a = P.current) == null || a.focus(), (s = P.current) == null || s.scrollTo(t, e, "vertical");
  }, [d, H]);
  Y(() => {
    if (Re)
      return Re.current = {
        openCellEditor: (e, o) => {
          var n;
          const t = d.findIndex((r) => r.key === o);
          t >= 0 && ((n = P.current) == null || n.openCellEditor(t, e));
        },
        getCellBounds: (e, o) => {
          var n;
          const t = d.findIndex((r) => r.key === o);
          return t >= 0 ? (n = P.current) == null ? void 0 : n.getBounds(t, e) : void 0;
        },
        selectCell: ze,
        clearSelection: Dt,
        openPeek: (e, o) => {
          et(e, o, "pinned");
        },
        closePeek: () => I({ restoreFocus: !0 })
      }, () => {
        Re.current = null;
      };
  }, [Re, d, ze, Dt, et, I]);
  const go = v(
    (e, o) => an.get(`${e}:${o}`) ?? null,
    [an]
  ), ht = ce(() => {
    const e = /* @__PURE__ */ new Map();
    for (const [o, t] of Object.entries(Q ?? {})) {
      const n = d.findIndex((r) => r.key === o);
      n >= 0 && e.set(n, t);
    }
    return e;
  }, [Q, d]), mo = v(
    (e) => ht.get(e) ?? null,
    [ht]
  ), bo = v((e, o, t) => {
    var r;
    const n = (r = d[t]) == null ? void 0 : r.key;
    n && Number.isFinite(o) && (V == null || V(n, Math.max(40, Math.round(o))));
  }, [d, V]), gt = ce(() => d.map((e) => e.key), [d]), yo = v((e, o) => {
    const t = Gn(gt, e, o);
    t && (he == null || he(t.fromKey, t.toKey));
  }, [gt, he]), po = v((e, o) => {
    const t = Gn(gt, e, o);
    return t ? ke ? ke(t.fromKey, t.toKey) !== !1 : !0 : !1;
  }, [gt, ke]), vo = v((e) => {
    var s, g;
    const o = e == null ? void 0 : e.location, t = (e == null ? void 0 : e.kind) === "cell" && o && o[1] >= 0 && o[1] < J.current.length ? { col: o[0], row: o[1] } : null, n = Ue.current;
    if ((n == null ? void 0 : n.col) === (t == null ? void 0 : t.col) && (n == null ? void 0 : n.row) === (t == null ? void 0 : t.row)) return;
    if (Ue.current = t, t && Ze.current && !Z.current) {
      const u = (s = Ne.current[t.col]) == null ? void 0 : s.key, x = u ? Ze.current(t.row, u) : null, w = pt(x), _ = rr();
      if (w.items.length > 0 && _ !== "touch" && _ !== "pen") {
        const C = Me(t.row, u);
        C && ve((B) => B && B.row === t.row && B.colKey === u && B.summary.text === w.text && B.bounds.x === C.x && B.bounds.y === C.y && B.bounds.width === C.width && B.bounds.height === C.height ? B : { row: t.row, colKey: u, bounds: C, summary: w });
      } else
        ve((C) => C && null);
    } else
      ve((u) => u && null);
    if (be === "none") return;
    const r = /* @__PURE__ */ new Map(), a = (u, x) => {
      u >= 0 && u < d.length && x >= 0 && r.set(`${u}:${x}`, { cell: [u, x] });
    };
    if (be === "cell")
      n && a(n.col, n.row), t && a(t.col, t.row);
    else {
      const u = /* @__PURE__ */ new Set();
      n && u.add(n.row), t && u.add(t.row);
      for (const x of u) for (let w = 0; w < d.length; w++) a(w, x);
    }
    r.size && ((g = P.current) == null || g.updateCells([...r.values()]));
  }, [d.length, be, Me]);
  Y(() => {
    if (Ue.current = null, !P.current) return;
    const e = [];
    for (let o = 0; o < l.length; o++)
      for (let t = 0; t < d.length; t++) e.push({ cell: [t, o] });
    e.length && P.current.updateCells(e);
  }, [be, l.length, d.length]);
  const sn = v(([e, o]) => {
    var yt;
    const t = d[e], n = J.current[o];
    if (!t || !n) return Tr({ readonly: !0 });
    const r = c(t, n, o), a = !!re.current, s = _t(r, {
      columnEditable: y.has(t.key),
      gridReadOnly: a
    }), g = a ? { ...r, readonly: !0, allowOverlay: !1 } : s !== "editable" ? { ...r, allowOverlay: !1 } : r, u = yr(g, s), x = Ue.current, w = pr(
      be,
      x ? [x.col, x.row] : null,
      e,
      o
    ), _ = u.themeOverride ?? {}, C = _.bgCell !== void 0 || _.bgCellMedium !== void 0, B = (j, W) => gr(j, W), te = (j) => B(u, j), ne = w ? Ee.editableHoverBg : Ee.editableBg, le = w ? Ee.calculatedHoverBg : Ee.calculatedBg, ue = G == null ? void 0 : G(o), q = (j) => {
      if (!ue) return j;
      const W = j.themeOverride ?? {}, Be = ue.bgCell !== void 0 || ue.bgCellMedium !== void 0, Pe = { ...ue, ...W }, Sn = Be && !C;
      if (Sn) {
        const Fn = ue.bgCell ?? ue.bgCellMedium, Kt = w ? ue.bgCellMedium ?? Fn : Fn, Rn = ue.bgCellMedium ?? Kt;
        Kt !== void 0 && (Pe.bgCell = Kt), Rn !== void 0 && (Pe.bgCellMedium = Rn);
      }
      const Mn = { ...j, themeOverride: Pe };
      return Sn && delete Mn.glideRoleBg, Mn;
    };
    if (u.kind === L.Custom) {
      if (lr(u))
        return q(s === "editable" && !C ? te(ne) : u);
      if (Ln(u) || Nn(u))
        return q(w && s === "action" && !C ? te(Ee.readonlyHoverBg) : u);
      if (vt(u)) {
        const j = ((yt = d[u.span ? u.span[0] : e]) == null ? void 0 : yt.key) ?? t.key, W = Pn(u, () => ze(o, j));
        return q(s === "editable" ? C ? W : B(W, ne) : s === "calculated" ? C ? W : B(W, le) : s === "read-only" && w ? C ? W : B(W, Ee.readonlyHoverBg) : W);
      }
      return q(u);
    }
    return q(s === "editable" ? C ? u : te(ne) : s === "calculated" ? C ? u : te(le) : s === "read-only" && w ? C ? u : te(Ee.readonlyHoverBg) : u);
  }, [d, c, Ee, y, be, ze, G]), wo = v((e, o) => {
    var C, B, te, ne;
    const { ctx: t, rect: n, theme: r } = e, a = (C = Ne.current[e.col]) == null ? void 0 : C.key, s = a && Ze.current ? Ze.current(e.row, a) : null, g = s && s.length > 0 ? pt(s) : null, u = ((B = dt.current) == null ? void 0 : B.call(dt, e.row)) ?? !1;
    Zo({
      focusMode: Ht.current,
      focusRow: Ht.current ? ln.current : null,
      row: e.row,
      highlighted: !!e.highlighted,
      priority: u || !!(g != null && g.hasErrors)
    }) && (t.save(), t.fillStyle = er(Ot.current), t.fillRect(n.x, n.y, n.width, n.height), t.restore());
    const w = ((te = e.cell) == null ? void 0 : te.kind) === L.Text || ((ne = e.cell) == null ? void 0 : ne.kind) === L.Number, _ = g != null && g.primary && w && n.width >= On + 12 ? On : 0;
    _ > 0 ? (t.save(), t.beginPath(), t.rect(n.x, n.y, n.width - _, n.height), t.clip(), o(), t.restore(), tr(
      t,
      { rect: n, theme: r, hoverAmount: e.hoverAmount, highlighted: e.highlighted },
      g,
      Ot.current
    )) : o();
  }, []), xo = v((e, o) => {
    o();
    const { ctx: t, rect: n, column: r, columnIndex: a, theme: s } = e, g = d[a];
    if (!g) return;
    const u = g.align ?? "left", x = u === "center", w = u === "right", _ = ht.has(a);
    if (!x && !w && !M && !_) return;
    const C = _ ? 18 : 0;
    t.save(), t.fillStyle = s.bgHeader, t.fillRect(n.x + 1, n.y, n.width - 2, n.height), (e.isSelected || e.hasSelectedCell) && (t.fillStyle = s.bgHeaderHasFocus, t.fillRect(n.x + 1, n.y, n.width - 2, n.height)), e.hoverAmount > 0 && (t.globalAlpha = e.hoverAmount, t.fillStyle = s.bgHeaderHovered, t.fillRect(n.x + 1, n.y, n.width - 2, n.height), t.globalAlpha = 1), t.fillStyle = e.isSelected || e.hasSelectedCell ? s.textDark : s.textHeader, t.textAlign = x ? "center" : w ? "right" : "left", t.textBaseline = "middle", t.beginPath(), t.rect(n.x, n.y, n.width - C, n.height), t.clip();
    const B = x ? n.x + (n.width - C) / 2 : w ? n.x + n.width - C - 6 : n.x + 6, te = String(r.title);
    if (!M)
      t.fillText(te, B, n.y + n.height / 2);
    else {
      const ne = [];
      let le = "";
      const ue = n.width - 8 - C;
      for (const j of te.split(/\s+/)) {
        const W = le ? `${le} ${j}` : j;
        if (t.measureText(W).width <= ue) {
          le = W;
          continue;
        }
        le && (ne.push(le), le = "");
        let Be = "";
        for (const Pe of j)
          Be && t.measureText(Be + Pe).width > ue ? (ne.push(Be), Be = Pe) : Be += Pe;
        le = Be;
      }
      le && ne.push(le);
      const q = Math.min(14, n.height / Math.max(1, ne.length)), yt = n.y + n.height / 2 - (ne.length - 1) * q / 2;
      ne.forEach((j, W) => t.fillText(j, B, yt + W * q));
    }
    t.restore();
  }, [d, M, ht]), ko = v((e, o) => {
    F == null || F(e, o);
    const [t, n] = e, r = d[t], a = J.current[n];
    if (!r || !a) return;
    const s = c(r, a, n);
    !cr(s) && !vt(s) || requestAnimationFrame(() => {
      var g;
      return (g = P.current) == null ? void 0 : g.updateCells([{ cell: e }]);
    });
  }, [d, c, F]), Co = v((e, o) => {
    var u, x, w, _, C;
    ve(null), Z.current && I({ restoreFocus: !1 });
    const [t, n] = e, r = d[t], a = J.current[n], s = r && a ? c(r, a, n) : null;
    if (!$t(s)) return;
    const g = s && !re.current ? Nn(s) ? s.data.buttons[0] : Ln(s) ? s.data : void 0 : void 0;
    if (g) {
      Kn(e, g.label), (u = g.onActivate) == null || u.call(g), (x = P.current) == null || x.updateCells([{ cell: e }]), D == null || D(e, o);
      return;
    }
    if (s && vt(s) && _t(s, {
      columnEditable: y.has(r.key),
      gridReadOnly: !!re.current
    }) !== "editable" && s.data.action) {
      const te = Pn(s, () => ze(n, r.key));
      Kn(e, s.data.action.label), (_ = (w = te.data.action) == null ? void 0 : w.onActivate) == null || _.call(w), (C = P.current) == null || C.updateCells([{ cell: e }]), D == null || D(e, o);
      return;
    }
    At.onCellActivated(), D == null || D(e, o);
  }, [d, c, D, At, y, ze, I]), Fe = v((e) => {
    if (re.current) return;
    const o = [];
    for (const t of e) {
      if (!y.has(t.colKey)) continue;
      const n = J.current[t.row];
      if (!n) continue;
      const r = d.find((s) => s.key === t.colKey);
      if (!r) continue;
      const a = Bt.current(r, n, t.row);
      $t(a) && vr(a, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && o.push({ row: t.row, colKey: t.colKey, value: t.val });
    }
    o.length > 0 && f(o);
  }, [d, y, f]), Oe = v(
    () => ar(He.current, l.length, d.length),
    [l.length, d.length]
  ), Eo = v((e) => {
    if (re.current) return !1;
    const o = (n) => {
      if (n.kind === L.Text) return n.data;
      if (n.kind === L.Boolean) return String(n.data);
      const r = mr(n);
      return r !== void 0 ? r : null;
    }, t = e.length === 1 ? o(e[0].value) : null;
    if (t !== null) {
      const n = Oe();
      if (n && n.width * n.height > 1) {
        const r = sr(n, d, t);
        if (r.length > 1)
          return Fe(r), !0;
      }
    }
    return Fe(e.map((n) => {
      var r;
      return {
        row: n.location[1],
        colKey: ((r = d[n.location[0]]) == null ? void 0 : r.key) ?? "",
        val: o(n.value) ?? ""
      };
    })), !0;
  }, [d, Fe, Oe]), Gt = v((e, o) => {
    var n, r;
    if (re.current) return !1;
    const t = ur(
      [e[0], e[1]],
      o,
      J.current.length,
      d,
      (r = (n = He.current) == null ? void 0 : n.current) == null ? void 0 : r.range
    );
    return Fe(t), !1;
  }, [d, Fe]), mt = v((e, o) => {
    const t = d[o], n = J.current[e];
    return !t || !n ? !0 : $t(c(t, n, e));
  }, [d, c]), un = v(async () => {
    const e = Oe();
    if (!e) return;
    const o = Sr(l, d, e, mt);
    o.length > 0 && await _n(o), Se(null);
  }, [l, d, mt, Oe]), dn = v(async () => {
    if (re.current) {
      Se(null);
      return;
    }
    const e = Oe();
    if (!e) return;
    const { text: o, committers: t } = Mr(l, d, e, mt);
    o.length > 0 && (await _n(o), Fe(t.map((n) => ({ ...n, val: "" })))), Se(null);
  }, [l, d, Fe, mt, Oe]), To = v(() => {
    if (re.current) {
      Se(null);
      return;
    }
    const e = Oe();
    e && (Fe(dr(e, d, y)), Se(null));
  }, [d, y, Fe, Oe]), fn = v(() => {
    var t;
    const e = He.current;
    let o = (t = e.current) == null ? void 0 : t.cell;
    if (!o && e.rows.length > 0) {
      for (let n = 0; n < J.current.length; n++)
        if (e.rows.hasIndex(n)) {
          o = [0, n];
          break;
        }
    }
    return o ?? null;
  }, []), bt = v((e) => {
    if (re.current) return;
    const o = fn();
    o && Gt(o, fr(e));
  }, [fn, Gt]), hn = v(async () => {
    const e = await Ur();
    e && bt(e), Se(null);
  }, [bt]);
  zr(v((e) => {
    O || bt(e);
  }, [O, bt]));
  const gn = k({ copy: () => {
  }, cut: () => {
  }, paste: () => {
  } });
  gn.current = { copy: un, cut: dn, paste: hn }, Y(() => {
    if (O) return;
    const e = Te ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const o = (n) => n instanceof HTMLElement ? n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.isContentEditable : !1, t = (n) => {
      if (!(n.metaKey || n.ctrlKey) || n.shiftKey || n.altKey) return;
      const r = n.key.toLowerCase();
      if (r !== "c" && r !== "x" && r !== "v" || o(n.target)) return;
      n.preventDefault(), n.stopPropagation();
      const a = gn.current;
      r === "c" ? a.copy() : r === "x" ? a.cut() : a.paste();
    };
    return e.addEventListener("keydown", t, !0), () => e.removeEventListener("keydown", t, !0);
  }, [Te, O]);
  const So = v((e, o) => {
    var r, a;
    o.preventDefault();
    const [t, n] = e;
    n < 0 || n >= J.current.length || (ve(null), Z.current && I({ restoreFocus: !1 }), Se({
      x: (((r = o.bounds) == null ? void 0 : r.x) ?? 0) + (o.localEventX ?? 0),
      y: (((a = o.bounds) == null ? void 0 : a.y) ?? 0) + (o.localEventY ?? 0),
      row: n,
      col: t
    }));
  }, [I]), Lt = ((xn = Le.current) == null ? void 0 : xn.range) !== void 0 || Le.rows.length > 0 || Le.columns.length > 0, Mo = v((e) => {
    st(e), H && it.set(H, e);
  }, [H]), Fo = ce(
    () => [
      ...Nr,
      ...hr,
      ...oe ?? []
    ],
    [oe]
  ), Nt = p && me ? me(p.row, p.colKey) ?? null : null, Ro = p && $e ? $e(p.row, p.colKey) : null, mn = pt(Ro), Ao = p ? ((kn = d.find((e) => e.key === p.colKey)) == null ? void 0 : kn.label) ?? p.colKey : "", Ho = p ? (Ge == null ? void 0 : Ge(p.row, p.colKey)) ?? `${Ao || "Cell"} preview` : "", Oo = z != null && K && $e ? $e(z, K) : null, bn = pt(Oo), yn = K ? ((Cn = d.find((e) => e.key === K)) == null ? void 0 : Cn.label) ?? K : "", Bo = z != null && K != null && (me == null ? void 0 : me(z, K)) != null, Io = Hn && !p && Bo && we != null, Do = z != null && K && Ge ? Ge(z, K) : "Preview selected cell", Go = se ? ((En = d.find((e) => e.key === se.colKey)) == null ? void 0 : En.label) ?? se.colKey : "", Pt = ie ? ((Tn = d[ie.col]) == null ? void 0 : Tn.key) ?? null : null, pn = ie && Pt && (me == null ? void 0 : me(ie.row, Pt)) != null ? { row: ie.row, colKey: Pt } : null, je = (Te == null ? void 0 : Te.defaultView) ?? (typeof window < "u" ? window : null), Lo = (je == null ? void 0 : je.innerWidth) ?? 1024, No = (je == null ? void 0 : je.innerHeight) ?? 768, Po = we ? Math.min(Math.max(8, we.x + we.width - 78), Math.max(8, Lo - 86)) : 0, vn = we ? we.y + we.height + 4 : 0, Ko = we ? vn + 34 <= No - 8 ? vn : Math.max(8, we.y - 36) : 0;
  return /* @__PURE__ */ nt(
    "div",
    {
      ref: We,
      className: `relative ${$}`,
      ...A ? { [A]: "" } : {},
      ...Vn ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": Ae,
      ...Xe == null ? { "data-glide-fit": "" } : {},
      style: {
        "--glide-dom-hover-bg": Ee.readonlyHoverBg,
        "--glide-dom-accent": Ce.accentColor,
        // The header face, for real DOM header controls (they cover the canvas).
        "--glide-header-bg": Ce.bgHeader,
        "--glide-header-fg": Ce.textHeader,
        "--glide-header-fg-selected": Ce.textHeaderSelected,
        "--glide-header-hover-bg": Ce.bgHeaderHovered,
        "--glide-header-focus-bg": Ce.bgHeaderHasFocus
      },
      onBlur: (e) => {
        var n, r, a;
        const o = e.relatedTarget, t = !!o && (((n = We.current) == null ? void 0 : n.contains(o)) || ((r = Ve.current) == null ? void 0 : r.contains(o)) || ((a = ut.current) == null ? void 0 : a.contains(o)));
        Z.current && !t && I({ restoreFocus: !1 }), t || ve((s) => s && null), Xn && (t || Dt());
      },
      onKeyDownCapture: (e) => {
        var n, r, a, s, g, u;
        if (e.key === " " && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const x = e.target;
          if (!(x != null && x.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"], [data-glide-dom-cell]'))) {
            if (!Z.current) {
              const w = (r = (n = He.current) == null ? void 0 : n.current) == null ? void 0 : r.cell;
              if (w && fo(w)) {
                const _ = Ne.current[w[0]];
                if (_) {
                  e.preventDefault(), e.stopPropagation(), et(w[1], _.key, "hold");
                  return;
                }
              }
            }
          }
        }
        if (e.key !== "Enter" || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const o = (s = (a = He.current) == null ? void 0 : a.current) == null ? void 0 : s.cell;
        if (!o) return;
        const t = sn(o);
        !vt(t) || !t.data.action || (e.preventDefault(), e.stopPropagation(), (u = (g = t.data.action).onActivate) == null || u.call(g), requestAnimationFrame(() => {
          var x;
          return (x = P.current) == null ? void 0 : x.updateCells([{ cell: o }]);
        }));
      },
      onKeyUpCapture: (e) => {
        var o;
        e.key === " " && ((o = Z.current) == null ? void 0 : o.mode) === "hold" && (e.preventDefault(), e.stopPropagation(), I({ restoreFocus: !1 }));
      },
      onPointerLeave: () => {
        var t;
        const e = Ue.current;
        if (Ue.current = null, ve((n) => n && null), e == null || be === "none") return;
        const o = [];
        if (be === "cell") o.push({ cell: [e.col, e.row] });
        else for (let n = 0; n < d.length; n++) o.push({ cell: [n, e.row] });
        (t = P.current) == null || t.updateCells(o);
      },
      children: [
        /* @__PURE__ */ E("div", { ref: Jn, style: { touchAction: "none" }, children: l.length === 0 && m && !ge ? /* @__PURE__ */ E("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: m }) : U > 0 ? /* @__PURE__ */ E(
          Uo,
          {
            ref: P,
            getDomCell: xe && xe.length > 0 ? go : void 0,
            getDomHeaderCell: Q && Object.keys(Q).length > 0 ? mo : void 0,
            domCellBottomInset: ge && qe ? St : 0,
            width: Math.max(120, Math.floor(U) - 1),
            height: lo,
            columns: Zn,
            rows: l.length,
            getCellContent: sn,
            onCellsEdited: Eo,
            onPaste: Gt,
            provideEditor: ao,
            ...At,
            onCellActivated: Co,
            getCellsForSelection: !0,
            getStickyRowAncestors: Ye,
            getStickyRowPush: Ke,
            gridSelection: Le,
            onGridSelectionChange: Mo,
            theme: Qn,
            drawCell: wo,
            onVisibleRegionChanged: (e, o, t, n) => {
              en.current = {
                x: e.x,
                y: e.y,
                width: e.width,
                height: e.height,
                freezeRegions: n == null ? void 0 : n.freezeRegions
              };
              const r = Z.current;
              if (r) {
                const a = Me(r.row, r.colKey);
                a ? (a.x !== r.bounds.x || a.y !== r.bounds.y || a.width !== r.bounds.width || a.height !== r.bounds.height) && Je({ ...r, bounds: a }) : I({ restoreFocus: !1 });
              }
              It(), ve((a) => a && null);
            },
            rowHeight: St,
            ...ye ? {
              getRowDetailHeight: Rt,
              getRowDetailKey: pe,
              renderRowDetail: to,
              onRowDetailHeights: no,
              detailLayoutRevision: ro
            } : {},
            headerHeight: Mt,
            drawHeader: xo,
            ...he ? { onColumnMoved: yo } : {},
            ...ke ? { onColumnProposeMove: po } : {},
            ...V ? { onColumnResize: bo } : {},
            onCellClicked: ko,
            onItemHovered: vo,
            onCellContextMenu: So,
            customRenderers: Fo,
            editOnType: !0,
            rangeSelect: "rect",
            cellActivationBehavior: "double-click",
            fillHandle: X && !h,
            portalElementRef: Ve,
            minColumnWidth: 1,
            maxColumnWidth: 1e4,
            overscrollY: lt,
            freezeColumns: R,
            smoothScrollX: Qe,
            smoothScrollY: Qe,
            ...N ? { rowMarkers: N } : {},
            ...ge ? {
              trailingRowOptions: { hint: at ?? "Add row", sticky: qe },
              onRowAppended: () => {
                ge();
              }
            } : {}
          }
        ) : /* @__PURE__ */ E("div", { style: { height: qt } }) }),
        /* @__PURE__ */ E("div", { "aria-live": "polite", "data-glide-annotation-live": "", style: $r, children: bn.items.length > 0 ? `${yn ? `${yn}: ` : ""}${bn.text}` : "" }),
        Io && we && /* @__PURE__ */ nt(
          "button",
          {
            type: "button",
            "data-glide-peek-trigger": "",
            "aria-label": Do,
            style: {
              position: "fixed",
              left: Po,
              top: Ko,
              zIndex: 9998
            },
            className: "inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-[11px] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
            onPointerDown: (e) => e.stopPropagation(),
            onClick: (e) => {
              e.stopPropagation(), z != null && K && et(z, K, "pinned");
            },
            children: [
              /* @__PURE__ */ E(An, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              "Preview"
            ]
          }
        ),
        /* @__PURE__ */ nt(
          Bn,
          {
            open: !!p && !!Nt,
            anchorRect: p ? { left: p.bounds.x, top: p.bounds.y, width: p.bounds.width, height: p.bounds.height } : null,
            anchorRef: We,
            label: Ho,
            interactive: (p == null ? void 0 : p.mode) === "pinned",
            onClose: () => I({ restoreFocus: !0 }),
            dataAttr: "data-glide-peek",
            testId: "glide-peek-overlay",
            panelRef: ut,
            mode: Ae,
            children: [
              mn.items.length > 0 && /* @__PURE__ */ E("div", { className: Nt ? "mb-2 border-b border-[color:var(--ui-border)] pb-2" : "", children: /* @__PURE__ */ E(In, { summary: mn, compact: !0 }) }),
              Nt
            ]
          }
        ),
        /* @__PURE__ */ E(
          Bn,
          {
            open: !!se && !p,
            anchorRect: se ? {
              left: se.bounds.x,
              top: se.bounds.y,
              width: se.bounds.width,
              height: se.bounds.height
            } : null,
            anchorRef: We,
            label: `Annotations for ${Go}`,
            interactive: !1,
            dataAttr: "data-glide-annotation-hover",
            role: "tooltip",
            mode: Ae,
            children: se && /* @__PURE__ */ E(In, { summary: se.summary, compact: !0 })
          }
        ),
        /* @__PURE__ */ nt(
          nr,
          {
            open: !!ie,
            x: (ie == null ? void 0 : ie.x) ?? 0,
            y: (ie == null ? void 0 : ie.y) ?? 0,
            onClose: () => Se(null),
            theme: Ae,
            children: [
              pn && /* @__PURE__ */ nt(_o, { children: [
                /* @__PURE__ */ E(
                  ot,
                  {
                    onClick: () => {
                      const e = pn;
                      Se(null), et(e.row, e.colKey, "pinned");
                    },
                    icon: /* @__PURE__ */ E(An, { className: "w-3.5 h-3.5" }),
                    children: "Preview"
                  }
                ),
                /* @__PURE__ */ E(Dn, {})
              ] }),
              /* @__PURE__ */ E(ot, { onClick: () => void un(), icon: /* @__PURE__ */ E(zo, { className: "w-3.5 h-3.5" }), disabled: !Lt, children: "Copy" }),
              /* @__PURE__ */ E(ot, { onClick: () => void hn(), icon: /* @__PURE__ */ E(jo, { className: "w-3.5 h-3.5" }), disabled: h || O, children: "Paste" }),
              /* @__PURE__ */ E(ot, { onClick: To, icon: /* @__PURE__ */ E(Yo, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !Lt || h, children: "Clear" }),
              /* @__PURE__ */ E(Dn, {}),
              /* @__PURE__ */ E(ot, { onClick: () => void dn(), icon: /* @__PURE__ */ E(Xo, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !Lt || h, children: "Cut" })
            ]
          }
        )
      ]
    }
  );
};
export {
  ai as GLIDE_ANNOTATION_FILL_GUARD,
  si as GLIDE_ANNOTATION_KINDS,
  On as GLIDE_ANNOTATION_LANE,
  ui as GLIDE_ANNOTATION_SEVERITIES,
  di as GLIDE_FOCUS_QUIET_FILL,
  fi as GlideAnnotationIcon,
  In as GlideAnnotationSummaryView,
  Bn as GlidePeekOverlay,
  oi as GlideSheet,
  li as GridCellKind,
  hi as RowDisclosureButton,
  tr as drawGlideAnnotationLane,
  gi as formatGlideAnnotationCount,
  mi as glideAnnotationColor,
  bi as glideAnnotationLaneGeometry,
  yi as glideAnnotationSeverity,
  er as glideFocusQuietFill,
  Zo as isGlideFocusQuietRow,
  pi as normalizeGlideAnnotationCount,
  or as resolveGlideFocusRow,
  ti as seededTextCell,
  ni as staticCell,
  pt as summarizeGlideAnnotations,
  jn as textCell,
  ki as withGlideCellSelectable,
  wi as withGlideCellTint
};
