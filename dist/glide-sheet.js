"use client";
import { jsx as T, jsxs as Ot } from "react/jsx-runtime";
import { useMemo as oe, useRef as P, useEffect as ie, useState as De, useCallback as b } from "react";
import { getDefaultTheme as vn, GridCellKind as $, TextCellEntry as yn, CompactSelection as Xe, DataEditorWithDomCells as xn } from "@glideapps/glide-data-grid";
import { GridCellKind as Rr } from "@glideapps/glide-data-grid";
import { Copy as wn, ClipboardPaste as Cn, Trash2 as kn, Scissors as En } from "lucide-react";
import { u as st, a as Lt, P as Sn, M as Hn, b as Tn, c as Mn, C as Bn, d as Ue, e as On } from "./chunks/RowDisclosure-DX1V5Wf6.js";
import { R as Ar } from "./chunks/RowDisclosure-DX1V5Wf6.js";
import { x as Nt, y as Wt, z as Rn, B as Rt, n as Fn, l as Ft, m as At, k as Ye, v as Gt, h as An, s as Dt, D as Gn, E as Dn, F as In, H as Pn, I as Ln, f as Nn, u as Wn, c as $n } from "./chunks/controlCells-O5cUSCe4.js";
import { w as Dr } from "./chunks/controlCells-O5cUSCe4.js";
import { l as _n, r as It, w as Kn, h as jn, j as ct, i as zn, D as Un, n as Yn } from "./chunks/roles-BkDH3g0c.js";
import { k as Pr } from "./chunks/roles-BkDH3g0c.js";
function Xn(o = "light") {
  return o === "dark" ? {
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
function qn(o = "zinc") {
  switch (o) {
    case "blue":
      return "#2563eb";
    case "emerald":
      return "#059669";
    default:
      return "#52525b";
  }
}
function Qn(o = {}) {
  const { fontSize: i = 12, mode: a = "light", accent: c = "#2563eb", overrides: m } = o, d = vn(), f = a === "light";
  return {
    ...d,
    accentColor: c,
    accentFg: "#ffffff",
    accentLight: f ? "#dbeafe" : "#3f3f46",
    textDark: f ? "#18181b" : "#ffffff",
    textMedium: f ? "#71717a" : "#a1a1aa",
    textLight: f ? "#a1a1aa" : "#71717a",
    textBubble: f ? "#18181b" : "#ffffff",
    bgIconHeader: f ? "#ffffff" : "#27272a",
    fgIconHeader: f ? "#52525b" : "#a1a1aa",
    textHeader: f ? "#71717a" : "#a1a1aa",
    textHeaderSelected: "#ffffff",
    bgCell: f ? "#ffffff" : "#18181b",
    bgCellMedium: f ? "#fafafa" : "#1c1c1f",
    bgHeader: f ? "#ffffff" : "#27272a",
    bgHeaderHasFocus: f ? "#e4e4e7" : "#3f3f46",
    bgHeaderHovered: f ? "#f4f4f5" : "#3f3f46",
    bgBubble: f ? "#f4f4f5" : "#27272a",
    bgBubbleSelected: f ? "#dbeafe" : "#3f3f46",
    bgSearchResult: f ? "#fef08a" : "#713f12",
    borderColor: f ? "#e4e4e7" : "#3f3f46",
    drilldownBorder: f ? "#e4e4e7" : "#3f3f46",
    linkColor: c,
    cellHorizontalPadding: 8,
    cellVerticalPadding: 4,
    headerFontStyle: `600 ${Math.max(10, i - 1)}px`,
    baseFontStyle: `${i}px`,
    markerFontStyle: `500 ${i}px`,
    fontFamily: "Inter, Roboto, -apple-system, BlinkMacSystemFont, avenir next, avenir, segoe ui, helvetica neue, helvetica, Ubuntu, noto, arial, sans-serif",
    editorFontSize: `${i}px`,
    lineHeight: 1.4,
    /* fork: role-aware focus reads this; editable focus stays the accent. */
    glideMutedFocusColor: f ? "#71717a" : "#a1a1aa",
    ...m
  };
}
function Jn(o = 12, i) {
  const a = st(), c = (a == null ? void 0 : a.mode) ?? "light";
  return oe(() => {
    const m = qn((a == null ? void 0 : a.accent) ?? "zinc");
    return {
      theme: Qn({ fontSize: o, mode: c, accent: m, overrides: i }),
      cellColors: Xn(c),
      mode: c
    };
  }, [c, a == null ? void 0 : a.accent, o]);
}
function $t(o, i = {}) {
  return {
    kind: $.Text,
    data: o,
    displayData: i.displayData ?? o,
    allowOverlay: i.allowOverlay ?? !0,
    readonly: i.readonly ?? !1,
    contentAlign: i.align,
    cursor: i.cursor,
    themeOverride: i.themeOverride,
    selectionRange: i.selectionRange,
    ...i.span ? { span: i.span } : {},
    ...i.role ? { glideRole: i.role } : {},
    ...i.selectable !== void 0 ? { selectable: i.selectable } : {}
  };
}
function Hr(o, i = {}) {
  return $t(o, {
    ...i,
    selectionRange: o.length > 0 ? [0, o.length] : void 0
  });
}
function Tr(o, i = {}) {
  return $t(o, { ...i, allowOverlay: !1, readonly: !0, cursor: i.cursor ?? "default", role: i.role ?? "read-only" });
}
function Zn(o = {}) {
  return {
    kind: $.Text,
    data: "",
    displayData: "",
    allowOverlay: !1,
    readonly: !0,
    glideRole: "action",
    cursor: o.readonly ? "default" : "pointer",
    themeOverride: o.hovered && o.hoverBg ? { bgCell: o.hoverBg, bgCellMedium: o.hoverBg } : void 0
  };
}
function Vn(o, i, a, c) {
  var d, f;
  const m = [];
  for (let y = a.y; y < a.y + a.height; y++) {
    if (y >= o.length) continue;
    const x = [];
    for (let h = a.x; h < a.x + a.width; h++) {
      const w = (d = i[h]) == null ? void 0 : d.key;
      !w || w === "actions" || x.push(c && !c(y, h) ? "" : String(((f = o[y]) == null ? void 0 : f[w]) ?? ""));
    }
    m.push(x.join("	"));
  }
  return m.join(`
`);
}
function er(o, i, a, c) {
  var f, y;
  const m = [], d = [];
  for (let x = a.y; x < a.y + a.height; x++) {
    if (x >= o.length) continue;
    const h = [];
    for (let w = a.x; w < a.x + a.width; w++) {
      const k = (f = i[w]) == null ? void 0 : f.key;
      if (!k || k === "actions") continue;
      const F = c ? c(x, w) : !0;
      h.push(F ? String(((y = o[x]) == null ? void 0 : y[k]) ?? "") : ""), F && d.push({ row: x, colKey: k });
    }
    m.push(h.join("	"));
  }
  return { text: m.join(`
`), committers: d };
}
function tr(o) {
  const i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let c = 0;
  const m = (d) => {
    let f = i.get(d);
    f || (f = { current: null }, i.set(d, f));
    let y = a.get(d);
    return y || (y = (x) => {
      const { value: h, onChange: w, onFinishedEditing: k, isHighlighted: F, validatedSelection: J, initialValue: Z } = x, z = f.current, { cfg: C, align: M, activation: S, selectAllOnOpen: Y, portal: B } = z, L = P(h), H = P(!1), le = P(null), _ = (h == null ? void 0 : h.kind) === $.Custom ? h.data : void 0, V = (_ == null ? void 0 : _.kind) === "kit-action-field", ae = String(V ? (_ == null ? void 0 : _.value) ?? "" : (h == null ? void 0 : h.data) ?? ""), K = (E) => {
        var Le, Be, Oe;
        const O = ((Le = L.current) == null ? void 0 : Le.kind) === $.Custom && ((Be = L.current.data) == null ? void 0 : Be.kind) === "kit-action-field" ? L.current : (h == null ? void 0 : h.kind) === $.Custom && ((Oe = h.data) == null ? void 0 : Oe.kind) === "kit-action-field" ? h : null, ee = O ? { ...O, copyData: E, data: { ...O.data, value: E, displayValue: E } } : { kind: $.Text, data: E, displayData: E, allowOverlay: !0 };
        L.current = ee, w(ee);
      }, Te = () => k(L.current), ke = () => k(L.current, [1, 0]), Ie = () => k(void 0, [0, 0]);
      if (ie(() => {
        if (S < 0) return;
        V && Z !== void 0 && K(Z);
        const E = le.current;
        E && (E.focus(), Y ? E.select() : E.setSelectionRange(E.value.length, E.value.length));
      }, [S]), C === null)
        return /* @__PURE__ */ T(
          yn,
          {
            style: M ? { textAlign: M } : void 0,
            highlight: F,
            autoFocus: (h == null ? void 0 : h.readonly) !== !0,
            disabled: (h == null ? void 0 : h.readonly) === !0,
            altNewline: !0,
            value: ae,
            validatedSelection: J,
            onChange: (E) => K(E.target.value)
          }
        );
      if (C.kind === "text") {
        const E = (O) => K(C.uppercase ? O.toUpperCase() : O);
        return /* @__PURE__ */ T(
          "input",
          {
            ref: le,
            className: "ui-input",
            value: ae,
            style: {
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 0,
              background: "transparent",
              textAlign: C.align ?? M,
              outline: "none"
            },
            placeholder: C.placeholder,
            onChange: (O) => E(O.target.value),
            onKeyDown: (O) => {
              if (O.key === "Enter" && !O.shiftKey) {
                O.preventDefault(), O.stopPropagation();
                const ee = L.current;
                window.setTimeout(() => k(ee), 0);
              }
            }
          }
        );
      }
      const fe = (h == null ? void 0 : h.kind) === $.Custom ? h.data : void 0, Me = C.seedValue ?? (fe ? fe.seedValue ?? fe.value ?? "" : (h == null ? void 0 : h.data) ?? ""), Pe = (E) => {
        H.current = !0, K(E[0] ?? "");
      };
      return /* @__PURE__ */ T("div", { style: { width: "100%", height: "100%" }, onKeyDown: (E) => E.stopPropagation(), children: /* @__PURE__ */ T(
        Sn,
        {
          appearance: "inline",
          mode: "single",
          values: Me ? [Me] : [],
          items: C.items,
          groups: C.groups,
          resolveBy: C.resolveBy ?? "id",
          onChange: Pe,
          onExit: () => {
            H.current ? Te() : Ie();
          },
          onTabExit: () => ke(),
          onEscape: () => {
            H.current = !1, Ie();
          },
          placeholder: C.placeholder,
          style: { height: "100%" },
          defaultOpen: !0,
          autoFocus: !0,
          initialQuery: Z,
          selectAllOnOpen: Y,
          browse: C.browse,
          panelMinWidth: C.panelMinWidth,
          createLabel: C.createLabel,
          onCreateItem: C.onCreateItem,
          portalTarget: B,
          allowFreeText: !1
        }
      ) });
    }, a.set(d, y)), { Editor: y, box: f };
  };
  return (d) => {
    var ke;
    const f = o();
    if (!f) return;
    const { readOnlyRef: y, columns: x, getValue: h, editors: w, getEditor: k, portalRef: F } = f, J = f.columnOffset ?? 0;
    if (y.current) return;
    const Z = d == null ? void 0 : d.location, z = (d == null ? void 0 : d.kind) === $.Custom ? (ke = d.data) == null ? void 0 : ke.kind : void 0, C = z === "kit-picker", M = z === "kit-action-field";
    if (!Z || d.kind !== $.Text && !C && !M || d.readonly === !0) return;
    const [S, Y] = Z, B = x[S - J];
    if (!B) return;
    const L = B.key;
    let H = k ? k(Y, L) : w == null ? void 0 : w[L];
    (H == null ? void 0 : H.kind) === "text" && H.align === void 0 && B.align && (H = { ...H, align: B.align });
    const le = !H && (B.align === "center" || B.align === "right");
    if (!H && !le && !M) return;
    const _ = String(h(Y, L) ?? ""), V = String(C ? d.data.seedValue ?? d.data.value ?? "" : d.data ?? ""), ae = _ === V, { Editor: K, box: Te } = m(L);
    return Te.current = {
      cfg: H ?? null,
      align: B.align,
      activation: ++c,
      selectAllOnOpen: ae,
      portal: F.current
    }, !H || H.kind === "text" ? { editor: K } : { editor: K, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function nr() {
  const o = Lt(), i = P(!1);
  return ie(() => {
    const a = o ?? (typeof document < "u" ? document : null), c = a == null ? void 0 : a.defaultView;
    if (!c) return;
    const m = (d) => {
      d.key === "Escape" && i.current && d.preventDefault();
    };
    return c.addEventListener("keydown", m, { capture: !0 }), () => c.removeEventListener("keydown", m, { capture: !0 });
  }, [o]), {
    onCellActivated: () => {
      i.current = !0;
    },
    onFinishedEditing: () => {
      i.current = !1;
    }
  };
}
const rr = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, or = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function ir(o, i, a, c) {
  const m = Nt(a), d = c.variant ?? "subtle", y = Math.max(14, i.height - 4 * 2), x = i.y + (i.height - y) / 2, h = i.x + 4, w = i.width - 8;
  if (w <= 0) return;
  let k = null, F = null, J = a.textDark;
  d === "primary" ? (k = a.accentColor, J = a.accentFg) : d === "outline" ? F = a.borderColor : d === "danger" ? (J = m ? "#fca5a5" : "#b91c1c", F = m ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : k = a.bgBubble, o.save(), o.globalAlpha = c.disabled ? 0.45 : 1, Wt(o, h, x, w, y, 6), k && (o.fillStyle = k, o.fill()), c.hoverAmount > 0 && !c.disabled && (o.fillStyle = d === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", o.globalAlpha *= Math.min(1, c.hoverAmount), o.fill()), c.highlighted && !c.disabled && (o.strokeStyle = a.accentColor, o.globalAlpha = 0.55, o.lineWidth = 1.5, o.stroke(), o.globalAlpha = 1), F && (o.strokeStyle = F, o.lineWidth = 1, o.stroke());
  const Z = Math.max(10, Math.min(12, y - 8));
  o.font = `600 ${Z}px ${a.fontFamily}`, o.textBaseline = "middle";
  const z = Math.min(14, y - 6), C = 5, S = o.measureText(c.label).width + (c.icon ? z + C : 0);
  let Y = h + Math.max(6, (w - S) / 2);
  const B = x + y / 2;
  c.icon && (Rn(o, c.icon, Y, B - z / 2, z, J), Y += z + C), o.fillStyle = J, o.textAlign = "left", o.fillText(c.label, Y, B), o.restore();
}
const lr = ({ value: o, onFinishedEditing: i }) => {
  const a = o == null ? void 0 : o.data, c = st(), [m, d] = De((a == null ? void 0 : a.value) ?? "");
  if (!a) return null;
  const f = (x) => {
    var h;
    x !== void 0 && ((h = a.onSubmit) == null || h.call(a, x)), i(x === void 0 ? void 0 : o);
  }, y = {
    value: m,
    onChange: d,
    triggerLabel: a.label,
    placeholder: a.placeholder ?? (a.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (c == null ? void 0 : c.mode) ?? "light",
    onCancel: () => f(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ T("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: a.mode === "search" ? /* @__PURE__ */ T(Hn, { ...y, onSubmit: (x) => f(x), expandedWidth: 260 }) : /* @__PURE__ */ T(Tn, { ...y, variant: a.variant === "danger" ? "outline" : a.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (x) => f(x) }) });
};
function ar(o, i) {
  return {
    kind: $.Custom,
    isMatch: (a) => {
      var c;
      return ((c = a.data) == null ? void 0 : c.kind) === o;
    },
    draw: i,
    needsHover: !0
  };
}
const cr = {
  kind: $.Custom,
  isMatch: (o) => {
    var i;
    return ((i = o.data) == null ? void 0 : i.kind) === "kit-badge";
  },
  draw: ({ ctx: o, rect: i, theme: a }, c) => {
    const m = c.data.tone ?? "neutral", d = Nt(a) ? or[m] : rr[m], f = Math.max(10, Math.min(11, i.height - 10));
    o.save(), o.font = `600 ${f}px ${a.fontFamily}`;
    const y = o.measureText(c.data.label).width, h = Math.min(i.width - 8, y + 7 * 2), w = Math.min(i.height - 8, f + 8), k = i.x + (i.width - h) / 2, F = i.y + (i.height - w) / 2;
    Wt(o, k, F, h, w, w / 2), o.fillStyle = d.bg, o.fill(), o.fillStyle = d.fg, o.textAlign = "center", o.textBaseline = "middle", o.fillText(c.data.label, i.x + i.width / 2, F + w / 2), o.restore();
  }
}, sr = {
  ...ar("kit-field", (o, i) => {
    ir(o.ctx, o.rect, o.theme, {
      label: i.data.value ? `${i.data.label}: ${i.data.value}` : i.data.label,
      icon: i.data.icon ?? (i.data.mode === "search" ? "search" : "plus"),
      variant: i.data.variant ?? (i.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: o.hoverAmount,
      highlighted: o.highlighted
    });
  }),
  provideEditor: () => ({ editor: lr, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, dr = [
  cr,
  sr
], ur = dr, fr = 28, hr = 30, gr = /* @__PURE__ */ new Map(), Ae = {
  columns: Xe.empty(),
  rows: Xe.empty()
}, Ge = /* @__PURE__ */ new Map();
let _t = "";
async function Pt(o) {
  _t = o;
  try {
    await navigator.clipboard.writeText(o);
  } catch {
    const i = document.createElement("textarea");
    i.value = o, i.style.position = "fixed", i.style.left = "-9999px", document.body.appendChild(i), i.select(), document.execCommand("copy"), document.body.removeChild(i);
  }
}
async function mr() {
  try {
    const o = await navigator.clipboard.readText();
    if (o) return o;
  } catch {
  }
  return _t;
}
const qe = /* @__PURE__ */ new Set();
typeof window < "u" && window.addEventListener("paste", (o) => {
  var c, m;
  if (qe.size === 0) return;
  const i = o.target;
  if (i && (i.tagName === "INPUT" || i.tagName === "TEXTAREA" || i.isContentEditable) || i && ((c = i.closest) != null && c.call(i, "[data-paste-owner]"))) return;
  const a = (m = o.clipboardData) == null ? void 0 : m.getData("text/plain");
  if (a) {
    o.preventDefault(), o.stopImmediatePropagation();
    for (const d of qe) d(a);
  }
}, !0);
function pr(o) {
  ie(() => (qe.add(o), () => {
    qe.delete(o);
  }), [o]);
}
function br() {
  const o = P(null), [i, a] = De(0);
  return ie(() => {
    const c = o.current;
    if (!c) return;
    const m = () => a((f) => f === c.offsetWidth ? f : c.offsetWidth);
    m();
    const d = new ResizeObserver(m);
    return d.observe(c), () => d.disconnect();
  }, []), { ref: o, width: i };
}
const Mr = ({
  columns: o,
  rows: i,
  getCellContent: a,
  onCommit: c,
  editableKeys: m,
  readOnly: d,
  emptyLabel: f,
  baseRowHeight: y = fr,
  baseHeaderHeight: x = hr,
  fontSize: h = 12,
  wrapHeaders: w,
  dataAttr: k,
  className: F = "",
  editors: J,
  getEditor: Z,
  customRenderers: z,
  onCellClick: C,
  onCellActivated: M,
  selectionKey: S,
  themeOverrides: Y,
  getRowThemeOverride: B,
  fillHandle: L = !0,
  disableClipboard: H,
  domCells: le,
  headerCells: _,
  onColumnMoved: V,
  onColumnProposeMove: ae,
  onColumnResize: K,
  stickyRowAncestors: Te,
  stickyRowPush: ke,
  overscrollY: Ie,
  apiRef: fe,
  height: Me,
  scrollable: Pe,
  freezeColumns: E = 0,
  rowMarkers: O,
  onAddRow: ee,
  addRowHint: Le,
  addRowSticky: Be = !1,
  smoothScroll: Oe,
  deselectOnBlur: Kt = !1,
  hoverMode: jt = Un,
  getRowKey: Qe,
  expandedRowKeys: Re,
  renderRowDetail: Je,
  rowDetailEstimate: dt = 56,
  rowDetailRevision: ye
}) => {
  var St;
  const X = P(i);
  X.current = i;
  const q = P(!!d);
  q.current = !!d;
  const Ze = st(), { theme: he, cellColors: ce } = Jn(h, Y), ut = (Ze == null ? void 0 : Ze.mode) ?? "light", te = Yn(jt), zt = oe(() => _n(he, te), [he, te]), Ve = y, et = x, Ut = et <= 0, { ref: Yt, width: j } = br(), u = oe(() => {
    if (Pe) return o.map((l) => ({ ...l, width: Math.max(40, Math.round(l.width)) }));
    const e = o.reduce((l, g) => l + g.width, 0);
    if (!j || j <= 0 || e <= 0) return o;
    const r = Math.max(120, Math.floor(j) - 1), n = Math.min(1, o.length - 1), t = o.map((l) => Math.max(40, Math.floor(l.width / e * r)));
    if (n >= 0) {
      const l = t.reduce((g, s) => g + s, 0);
      t[n] = Math.max(40, t[n] + (r - l));
    }
    return o.map((l, g) => ({ ...l, width: t[g] }));
  }, [o, j, Pe]), Xt = oe(
    () => u.map((e) => ({
      title: e.label.toUpperCase(),
      width: e.width,
      ...e.role ? { glideRole: e.role } : {},
      ...e.trailingRowOptions ? { trailingRowOptions: e.trailingRowOptions } : {}
    })),
    [u]
  ), se = Re != null && Je != null, [tt, qt] = De(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), ft = tt.width === j && tt.revision === ye ? tt.heights : gr, de = b((e) => Qe ? Qe(e) : String(e), [Qe]), ht = b((e) => !se || !Re.has(de(e)) ? 0 : ft.get(de(e)) ?? dt, [se, Re, ft, de, dt]), Qt = b((e) => {
    if (!se) return null;
    const r = de(e);
    return Re.has(r) ? Je(e, r) ?? null : null;
  }, [se, Re, Je, de]), Jt = b((e) => {
    !e || e.length === 0 || qt((r) => {
      const n = r.width === j && r.revision === ye ? r.heights : null;
      let t = n != null ? null : /* @__PURE__ */ new Map();
      for (const l of e) {
        const g = de(l.row), s = n == null ? void 0 : n.get(g);
        s != null && Math.abs(s - l.height) < 0.5 || s !== l.height && (t == null && (t = new Map(n ?? void 0)), t.set(g, l.height));
      }
      return t == null ? r.width === j && r.revision === ye ? r : { width: j, revision: ye, heights: n ?? /* @__PURE__ */ new Map() } : { width: j, revision: ye, heights: t };
    });
  }, [j, ye, de]), Zt = oe(() => {
    if (!se) return "";
    const e = [];
    for (let r = 0; r < i.length; r++) e.push(de(r));
    return e.join("");
  }, [se, i, de]), Vt = se ? `${Math.round(j)}:${String(ye ?? "")}:${Zt}` : void 0;
  let gt = 0;
  if (se)
    for (let e = 0; e < i.length; e++) gt += ht(e);
  const mt = et + Math.max(i.length + (ee ? 1 : 0), 1) * Ve + gt, en = Me ?? mt;
  ie(() => {
    if (!G.current) return;
    const e = [];
    for (let n = 0; n < i.length; n++)
      for (let t = 0; t < u.length; t++) e.push({ cell: [t, n] });
    const r = setTimeout(() => {
      var n;
      return (n = G.current) == null ? void 0 : n.updateCells(e);
    }, 0);
    return () => clearTimeout(r);
  }, [i, u, B]);
  const tn = Mn(), Ne = Lt(), nt = P(null), Fe = P(null);
  ie(() => {
    var g;
    const e = Ne ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const r = !!((g = nt.current) != null && g.closest('[role="dialog"]')), n = e.createElement("div");
    n.setAttribute("data-glide-overlay-layer", ""), n.style.cssText = r ? "position:fixed;left:0;top:0;z-index:10001;pointer-events:auto;width:0;height:0" : "position:fixed;left:0;top:0;z-index:9999;width:0;height:0";
    const t = (s) => s.stopPropagation();
    let l = null;
    return r && (n.addEventListener("focusin", t), n.addEventListener("focusout", t), l = (s) => {
      const p = s.relatedTarget;
      p && n.contains(p) && s.stopPropagation();
    }, e.addEventListener("focusout", l, !0)), e.body.appendChild(n), Fe.current = n, () => {
      l && e.removeEventListener("focusout", l, !0), n.remove(), Fe.current = null;
    };
  }, [tn, Ne]);
  const pt = P(null);
  pt.current = {
    readOnlyRef: q,
    columns: u,
    getValue: (e, r) => {
      var n;
      return String(((n = X.current[e]) == null ? void 0 : n[r]) ?? "");
    },
    editors: J,
    getEditor: Z,
    portalRef: Fe,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: O ? 1 : 0
  };
  const nn = oe(() => tr(() => pt.current), []), rt = nr(), G = P(null), [Ee, We] = De(() => (S ? Ge.get(S) : void 0) ?? Ae);
  ie(() => {
    We(S ? Ge.get(S) ?? Ae : Ae);
  }, [S]);
  const xe = P(Ee);
  xe.current = Ee;
  const [we, ge] = De(null), Se = P(null), bt = oe(() => {
    const e = /* @__PURE__ */ new Map();
    for (const r of le ?? []) {
      const n = u.findIndex((t) => t.key === r.colKey);
      n >= 0 && e.set(`${n}:${r.row}`, { node: r.node, passthrough: r.passthrough, bleed: r.bleed });
    }
    return e;
  }, [le, u]), ot = b(() => {
    xe.current = Ae, We(Ae), S && Ge.delete(S);
  }, [S]), He = b((e, r) => {
    var g, s;
    const n = u.findIndex((p) => p.key === r);
    if (n < 0 || e < 0) return;
    const l = {
      current: { cell: [n, e], range: { x: n, y: e, width: 1, height: 1 }, rangeStack: [] },
      columns: Xe.empty(),
      rows: Xe.empty()
    };
    xe.current = l, We(l), S && Ge.set(S, l), (g = G.current) == null || g.focus(), (s = G.current) == null || s.scrollTo(n, e, "vertical");
  }, [u, S]);
  ie(() => {
    if (fe)
      return fe.current = {
        openCellEditor: (e, r) => {
          var t;
          const n = u.findIndex((l) => l.key === r);
          n >= 0 && ((t = G.current) == null || t.openCellEditor(n, e));
        },
        getCellBounds: (e, r) => {
          var t;
          const n = u.findIndex((l) => l.key === r);
          return n >= 0 ? (t = G.current) == null ? void 0 : t.getBounds(n, e) : void 0;
        },
        selectCell: He,
        clearSelection: ot
      }, () => {
        fe.current = null;
      };
  }, [fe, u, He, ot]);
  const rn = b(
    (e, r) => bt.get(`${e}:${r}`) ?? null,
    [bt]
  ), $e = oe(() => {
    const e = /* @__PURE__ */ new Map();
    for (const [r, n] of Object.entries(_ ?? {})) {
      const t = u.findIndex((l) => l.key === r);
      t >= 0 && e.set(t, n);
    }
    return e;
  }, [_, u]), on = b(
    (e) => $e.get(e) ?? null,
    [$e]
  ), ln = b((e, r, n) => {
    var l;
    const t = (l = u[n]) == null ? void 0 : l.key;
    t && Number.isFinite(r) && (K == null || K(t, Math.max(40, Math.round(r))));
  }, [u, K]), _e = oe(() => u.map((e) => e.key), [u]), an = b((e, r) => {
    const n = Rt(_e, e, r);
    n && (V == null || V(n.fromKey, n.toKey));
  }, [_e, V]), cn = b((e, r) => {
    const n = Rt(_e, e, r);
    return n ? ae ? ae(n.fromKey, n.toKey) !== !1 : !0 : !1;
  }, [_e, ae]), sn = b((e) => {
    var s;
    const r = e == null ? void 0 : e.location, n = (e == null ? void 0 : e.kind) === "cell" && r && r[1] >= 0 && r[1] < X.current.length ? { col: r[0], row: r[1] } : null, t = Se.current;
    if ((t == null ? void 0 : t.col) === (n == null ? void 0 : n.col) && (t == null ? void 0 : t.row) === (n == null ? void 0 : n.row) || (Se.current = n, te === "none")) return;
    const l = /* @__PURE__ */ new Map(), g = (p, v) => {
      p >= 0 && p < u.length && v >= 0 && l.set(`${p}:${v}`, { cell: [p, v] });
    };
    if (te === "cell")
      t && g(t.col, t.row), n && g(n.col, n.row);
    else {
      const p = /* @__PURE__ */ new Set();
      t && p.add(t.row), n && p.add(n.row);
      for (const v of p) for (let N = 0; N < u.length; N++) g(N, v);
    }
    l.size && ((s = G.current) == null || s.updateCells([...l.values()]));
  }, [u.length, te]);
  ie(() => {
    if (Se.current = null, !G.current) return;
    const e = [];
    for (let r = 0; r < i.length; r++)
      for (let n = 0; n < u.length; n++) e.push({ cell: [n, r] });
    e.length && G.current.updateCells(e);
  }, [te, i.length, u.length]);
  const vt = P(a);
  vt.current = a;
  const yt = b(([e, r]) => {
    var ze;
    const n = u[e], t = X.current[r];
    if (!n || !t) return Zn({ readonly: !0 });
    const l = a(n, t, r), g = !!q.current, s = It(l, {
      columnEditable: m.has(n.key),
      gridReadOnly: g
    }), p = g ? { ...l, readonly: !0, allowOverlay: !1 } : s !== "editable" ? { ...l, allowOverlay: !1 } : l, v = Kn(p, s), N = Se.current, D = jn(
      te,
      N ? [N.col, N.row] : null,
      e,
      r
    ), pe = v.themeOverride ?? {}, R = pe.bgCell !== void 0 || pe.bgCellMedium !== void 0, be = (I, A) => Wn(I, A), ne = (I) => be(v, I), re = D ? ce.editableHoverBg : ce.editableBg, U = D ? ce.calculatedHoverBg : ce.calculatedBg, Q = B == null ? void 0 : B(r), W = (I) => {
      if (!Q) return I;
      const A = I.themeOverride ?? {}, ve = Q.bgCell !== void 0 || Q.bgCellMedium !== void 0, Ce = { ...Q, ...A }, Ht = ve && !R;
      if (Ht) {
        const Mt = Q.bgCell ?? Q.bgCellMedium, at = D ? Q.bgCellMedium ?? Mt : Mt, Bt = Q.bgCellMedium ?? at;
        at !== void 0 && (Ce.bgCell = at), Bt !== void 0 && (Ce.bgCellMedium = Bt);
      }
      const Tt = { ...I, themeOverride: Ce };
      return Ht && delete Tt.glideRoleBg, Tt;
    };
    if (v.kind === $.Custom) {
      if (Fn(v))
        return W(s === "editable" && !R ? ne(re) : v);
      if (Ft(v) || At(v))
        return W(D && s === "action" && !R ? ne(ce.readonlyHoverBg) : v);
      if (Ye(v)) {
        const I = ((ze = u[v.span ? v.span[0] : e]) == null ? void 0 : ze.key) ?? n.key, A = Gt(v, () => He(r, I));
        return W(s === "editable" ? R ? A : be(A, re) : s === "calculated" ? R ? A : be(A, U) : s === "read-only" && D ? R ? A : be(A, ce.readonlyHoverBg) : A);
      }
      return W(v);
    }
    return W(s === "editable" ? R ? v : ne(re) : s === "calculated" ? R ? v : ne(U) : s === "read-only" && D ? R ? v : ne(ce.readonlyHoverBg) : v);
  }, [u, a, ce, m, te, He, B]), dn = b((e, r) => {
    r();
    const { ctx: n, rect: t, column: l, columnIndex: g, theme: s } = e, p = u[g];
    if (!p) return;
    const v = p.align ?? "left", N = v === "center", D = v === "right", pe = $e.has(g);
    if (!N && !D && !w && !pe) return;
    const R = pe ? 18 : 0;
    n.save(), n.fillStyle = s.bgHeader, n.fillRect(t.x + 1, t.y, t.width - 2, t.height), (e.isSelected || e.hasSelectedCell) && (n.fillStyle = s.bgHeaderHasFocus, n.fillRect(t.x + 1, t.y, t.width - 2, t.height)), e.hoverAmount > 0 && (n.globalAlpha = e.hoverAmount, n.fillStyle = s.bgHeaderHovered, n.fillRect(t.x + 1, t.y, t.width - 2, t.height), n.globalAlpha = 1), n.fillStyle = e.isSelected || e.hasSelectedCell ? s.textDark : s.textHeader, n.textAlign = N ? "center" : D ? "right" : "left", n.textBaseline = "middle", n.beginPath(), n.rect(t.x, t.y, t.width - R, t.height), n.clip();
    const be = N ? t.x + (t.width - R) / 2 : D ? t.x + t.width - R - 6 : t.x + 6, ne = String(l.title);
    if (!w)
      n.fillText(ne, be, t.y + t.height / 2);
    else {
      const re = [];
      let U = "";
      const Q = t.width - 8 - R;
      for (const I of ne.split(/\s+/)) {
        const A = U ? `${U} ${I}` : I;
        if (n.measureText(A).width <= Q) {
          U = A;
          continue;
        }
        U && (re.push(U), U = "");
        let ve = "";
        for (const Ce of I)
          ve && n.measureText(ve + Ce).width > Q ? (re.push(ve), ve = Ce) : ve += Ce;
        U = ve;
      }
      U && re.push(U);
      const W = Math.min(14, t.height / Math.max(1, re.length)), ze = t.y + t.height / 2 - (re.length - 1) * W / 2;
      re.forEach((I, A) => n.fillText(I, be, ze + A * W));
    }
    n.restore();
  }, [u, w, $e]), un = b((e, r) => {
    C == null || C(e, r);
    const [n, t] = e, l = u[n], g = X.current[t];
    if (!l || !g) return;
    const s = a(l, g, t);
    !An(s) && !Ye(s) || requestAnimationFrame(() => {
      var p;
      return (p = G.current) == null ? void 0 : p.updateCells([{ cell: e }]);
    });
  }, [u, a, C]), fn = b((e, r) => {
    var v, N, D, pe, R;
    const [n, t] = e, l = u[n], g = X.current[t], s = l && g ? a(l, g, t) : null;
    if (!ct(s)) return;
    const p = s && !q.current ? At(s) ? s.data.buttons[0] : Ft(s) ? s.data : void 0 : void 0;
    if (p) {
      Dt(e, p.label), (v = p.onActivate) == null || v.call(p), (N = G.current) == null || N.updateCells([{ cell: e }]), M == null || M(e, r);
      return;
    }
    if (s && Ye(s) && It(s, {
      columnEditable: m.has(l.key),
      gridReadOnly: !!q.current
    }) !== "editable" && s.data.action) {
      const ne = Gt(s, () => He(t, l.key));
      Dt(e, s.data.action.label), (pe = (D = ne.data.action) == null ? void 0 : D.onActivate) == null || pe.call(D), (R = G.current) == null || R.updateCells([{ cell: e }]), M == null || M(e, r);
      return;
    }
    rt.onCellActivated(), M == null || M(e, r);
  }, [u, a, M, rt, m, He]), ue = b((e) => {
    if (q.current) return;
    const r = [];
    for (const n of e) {
      if (!m.has(n.colKey)) continue;
      const t = X.current[n.row];
      if (!t) continue;
      const l = u.find((s) => s.key === n.colKey);
      if (!l) continue;
      const g = vt.current(l, t, n.row);
      ct(g) && zn(g, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && r.push({ row: n.row, colKey: n.colKey, value: n.val });
    }
    r.length > 0 && c(r);
  }, [u, m, c]), me = b(
    () => Gn(xe.current, i.length, u.length),
    [i.length, u.length]
  ), hn = b((e) => {
    if (q.current) return !1;
    const r = (t) => {
      if (t.kind === $.Text) return t.data;
      if (t.kind === $.Boolean) return String(t.data);
      const l = $n(t);
      return l !== void 0 ? l : null;
    }, n = e.length === 1 ? r(e[0].value) : null;
    if (n !== null) {
      const t = me();
      if (t && t.width * t.height > 1) {
        const l = Dn(t, u, n);
        if (l.length > 1)
          return ue(l), !0;
      }
    }
    return ue(e.map((t) => {
      var l;
      return {
        row: t.location[1],
        colKey: ((l = u[t.location[0]]) == null ? void 0 : l.key) ?? "",
        val: r(t.value) ?? ""
      };
    })), !0;
  }, [u, ue, me]), it = b((e, r) => {
    var t, l;
    if (q.current) return !1;
    const n = In(
      [e[0], e[1]],
      r,
      X.current.length,
      u,
      (l = (t = xe.current) == null ? void 0 : t.current) == null ? void 0 : l.range
    );
    return ue(n), !1;
  }, [u, ue]), Ke = b((e, r) => {
    const n = u[r], t = X.current[e];
    return !n || !t ? !0 : ct(a(n, t, e));
  }, [u, a]), xt = b(async () => {
    const e = me();
    if (!e) return;
    const r = Vn(i, u, e, Ke);
    r.length > 0 && await Pt(r), ge(null);
  }, [i, u, Ke, me]), wt = b(async () => {
    if (q.current) {
      ge(null);
      return;
    }
    const e = me();
    if (!e) return;
    const { text: r, committers: n } = er(i, u, e, Ke);
    r.length > 0 && (await Pt(r), ue(n.map((t) => ({ ...t, val: "" })))), ge(null);
  }, [i, u, ue, Ke, me]), gn = b(() => {
    if (q.current) {
      ge(null);
      return;
    }
    const e = me();
    e && (ue(Pn(e, u, m)), ge(null));
  }, [u, m, ue, me]), Ct = b(() => {
    var n;
    const e = xe.current;
    let r = (n = e.current) == null ? void 0 : n.cell;
    if (!r && e.rows.length > 0) {
      for (let t = 0; t < X.current.length; t++)
        if (e.rows.hasIndex(t)) {
          r = [0, t];
          break;
        }
    }
    return r ?? null;
  }, []), je = b((e) => {
    if (q.current) return;
    const r = Ct();
    r && it(r, Ln(e));
  }, [Ct, it]), kt = b(async () => {
    const e = await mr();
    e && je(e), ge(null);
  }, [je]);
  pr(b((e) => {
    H || je(e);
  }, [H, je]));
  const Et = P({ copy: () => {
  }, cut: () => {
  }, paste: () => {
  } });
  Et.current = { copy: xt, cut: wt, paste: kt }, ie(() => {
    if (H) return;
    const e = Ne ?? (typeof document < "u" ? document : null);
    if (!e) return;
    const r = (t) => t instanceof HTMLElement ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable : !1, n = (t) => {
      if (!(t.metaKey || t.ctrlKey) || t.shiftKey || t.altKey) return;
      const l = t.key.toLowerCase();
      if (l !== "c" && l !== "x" && l !== "v" || r(t.target)) return;
      t.preventDefault(), t.stopPropagation();
      const g = Et.current;
      l === "c" ? g.copy() : l === "x" ? g.cut() : g.paste();
    };
    return e.addEventListener("keydown", n, !0), () => e.removeEventListener("keydown", n, !0);
  }, [Ne, H]);
  const mn = b((e, r) => {
    var l, g;
    r.preventDefault();
    const [n, t] = e;
    t < 0 || t >= X.current.length || ge({
      x: (((l = r.bounds) == null ? void 0 : l.x) ?? 0) + (r.localEventX ?? 0),
      y: (((g = r.bounds) == null ? void 0 : g.y) ?? 0) + (r.localEventY ?? 0),
      row: t,
      col: n
    });
  }, []), lt = ((St = Ee.current) == null ? void 0 : St.range) !== void 0 || Ee.rows.length > 0 || Ee.columns.length > 0, pn = b((e) => {
    We(e), S && Ge.set(S, e);
  }, [S]), bn = oe(
    () => [
      ...ur,
      ...Nn,
      ...z ?? []
    ],
    [z]
  );
  return /* @__PURE__ */ Ot(
    "div",
    {
      ref: nt,
      className: `relative ${F}`,
      ...k ? { [k]: "" } : {},
      ...Ut ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": ut,
      ...Me == null ? { "data-glide-fit": "" } : {},
      style: {
        "--glide-dom-hover-bg": ce.readonlyHoverBg,
        "--glide-dom-accent": he.accentColor,
        // The header face, for real DOM header controls (they cover the canvas).
        "--glide-header-bg": he.bgHeader,
        "--glide-header-fg": he.textHeader,
        "--glide-header-fg-selected": he.textHeaderSelected,
        "--glide-header-hover-bg": he.bgHeaderHovered,
        "--glide-header-focus-bg": he.bgHeaderHasFocus
      },
      onBlur: (e) => {
        var n, t;
        if (!Kt) return;
        const r = e.relatedTarget;
        r && ((n = nt.current) != null && n.contains(r) || (t = Fe.current) != null && t.contains(r)) || ot();
      },
      onKeyDownCapture: (e) => {
        var t, l, g, s;
        if (e.key !== "Enter" || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const r = (l = (t = xe.current) == null ? void 0 : t.current) == null ? void 0 : l.cell;
        if (!r) return;
        const n = yt(r);
        !Ye(n) || !n.data.action || (e.preventDefault(), e.stopPropagation(), (s = (g = n.data.action).onActivate) == null || s.call(g), requestAnimationFrame(() => {
          var p;
          return (p = G.current) == null ? void 0 : p.updateCells([{ cell: r }]);
        }));
      },
      onPointerLeave: () => {
        var n;
        const e = Se.current;
        if (e == null || (Se.current = null, te === "none")) return;
        const r = [];
        if (te === "cell") r.push({ cell: [e.col, e.row] });
        else for (let t = 0; t < u.length; t++) r.push({ cell: [t, e.row] });
        (n = G.current) == null || n.updateCells(r);
      },
      children: [
        /* @__PURE__ */ T("div", { ref: Yt, style: { touchAction: "none" }, children: i.length === 0 && f && !ee ? /* @__PURE__ */ T("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: f }) : j > 0 ? /* @__PURE__ */ T(
          xn,
          {
            ref: G,
            getDomCell: le && le.length > 0 ? rn : void 0,
            getDomHeaderCell: _ && Object.keys(_).length > 0 ? on : void 0,
            domCellBottomInset: ee && Be ? Ve : 0,
            width: Math.max(120, Math.floor(j) - 1),
            height: en,
            columns: Xt,
            rows: i.length,
            getCellContent: yt,
            onCellsEdited: hn,
            onPaste: it,
            provideEditor: nn,
            ...rt,
            onCellActivated: fn,
            getCellsForSelection: !0,
            getStickyRowAncestors: Te,
            getStickyRowPush: ke,
            gridSelection: Ee,
            onGridSelectionChange: pn,
            theme: zt,
            rowHeight: Ve,
            ...se ? {
              getRowDetailHeight: ht,
              renderRowDetail: Qt,
              onRowDetailHeights: Jt,
              detailLayoutRevision: Vt
            } : {},
            headerHeight: et,
            drawHeader: dn,
            ...V ? { onColumnMoved: an } : {},
            ...ae ? { onColumnProposeMove: cn } : {},
            ...K ? { onColumnResize: ln } : {},
            onCellClicked: un,
            onItemHovered: sn,
            onCellContextMenu: mn,
            customRenderers: bn,
            editOnType: !0,
            rangeSelect: "rect",
            cellActivationBehavior: "double-click",
            fillHandle: L && !d,
            portalElementRef: Fe,
            minColumnWidth: 1,
            maxColumnWidth: 1e4,
            overscrollY: Ie,
            freezeColumns: E,
            smoothScrollX: Oe,
            smoothScrollY: Oe,
            ...O ? { rowMarkers: O } : {},
            ...ee ? {
              trailingRowOptions: { hint: Le ?? "Add row", sticky: Be },
              onRowAppended: () => {
                ee();
              }
            } : {}
          }
        ) : /* @__PURE__ */ T("div", { style: { height: mt } }) }),
        /* @__PURE__ */ Ot(
          Bn,
          {
            open: !!we,
            x: (we == null ? void 0 : we.x) ?? 0,
            y: (we == null ? void 0 : we.y) ?? 0,
            onClose: () => ge(null),
            theme: ut,
            children: [
              /* @__PURE__ */ T(Ue, { onClick: () => void xt(), icon: /* @__PURE__ */ T(wn, { className: "w-3.5 h-3.5" }), disabled: !lt, children: "Copy" }),
              /* @__PURE__ */ T(Ue, { onClick: () => void kt(), icon: /* @__PURE__ */ T(Cn, { className: "w-3.5 h-3.5" }), disabled: d || H, children: "Paste" }),
              /* @__PURE__ */ T(Ue, { onClick: gn, icon: /* @__PURE__ */ T(kn, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !lt || d, children: "Clear" }),
              /* @__PURE__ */ T(On, {}),
              /* @__PURE__ */ T(Ue, { onClick: () => void wt(), icon: /* @__PURE__ */ T(En, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !lt || d, children: "Cut" })
            ]
          }
        )
      ]
    }
  );
};
export {
  Mr as GlideSheet,
  Rr as GridCellKind,
  Ar as RowDisclosureButton,
  Hr as seededTextCell,
  Tr as staticCell,
  $t as textCell,
  Pr as withGlideCellSelectable,
  Dr as withGlideCellTint
};
