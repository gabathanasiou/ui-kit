"use client";
import { jsx as k, jsxs as xt, Fragment as Sr } from "react/jsx-runtime";
import Fr, { useMemo as j, useEffect as ie, useRef as w, useLayoutEffect as co, useState as Te, useCallback as v } from "react";
import { getDefaultTheme as Mr, GridCellKind as V, TextCellEntry as Dr, CompactSelection as Nt, DataEditorWithDomCells as Ar } from "@glideapps/glide-data-grid";
import { GridCellKind as cl } from "@glideapps/glide-data-grid";
import { Eye as so, Copy as Rr, ClipboardPaste as Gr, Trash2 as Ir, Scissors as Lr } from "lucide-react";
import { u as fn, a as Or, b as Eo, P as Br, M as To, c as Hr, d as Pr, g as _r, G as Nr, e as Kr, f as $r, m as Wr, I as ao, s as Bt, i as Ur, h as zr, j as uo, k as Yr, l as jr, n as qr, o as fo, p as ho, C as Vr, q as wt, r as go, t as Xr, v as Qr, w as Jr } from "./chunks/RowDisclosure-DESBJB3Z.js";
import { x as al, y as ul, z as dl, A as fl, B as hl, D as gl, R as ml, E as pl, F as bl, H as yl, J as vl, K as xl, L as wl } from "./chunks/RowDisclosure-DESBJB3Z.js";
import { t as Zr, c as ei, s as ti, m as dn, l as Ht, g as ni, u as oi, o as ri, k as ii, w as mo, p as po, j as li, v as ci, D as si, x as ai, n as ui } from "./chunks/roles-CVhqGQUB.js";
import { P as kl, y as El, z as Tl, A as Sl, B as Fl, C as Ml, r as Dl, E as Al, q as Rl } from "./chunks/roles-CVhqGQUB.js";
import { c as di } from "./chunks/glide-overlay-BfumWupD.js";
import { G as Il, g as Ll, a as Ol, s as Bl } from "./chunks/glide-overlay-BfumWupD.js";
import { D as So, E as Fo, F as fi, v as hi, H as bo, I as gi, n as mi, l as yo, m as Pt, B as pi, k as _t, z as vo, h as bi, J as yi, L as vi, M as xi, N as wi, O as Ci, Q as ki, R as Ei, f as Ti, y as Si, c as Fi } from "./chunks/pendingDraftCells-D7P-HrWP.js";
import { s as Pl, t as _l, u as Nl, S as Kl, T as $l, U as Wl, x as Ul } from "./chunks/pendingDraftCells-D7P-HrWP.js";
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
function Mi(i = {}) {
  const { fontSize: l = 12, mode: u = "light", accent: p = "#2563eb", controlLane: C, overrides: g } = i, F = Mr(), y = u === "light";
  return {
    ...F,
    accentColor: p,
    accentFg: "#ffffff",
    accentLight: y ? "#dbeafe" : "#3f3f46",
    textDark: y ? "#18181b" : "#ffffff",
    textMedium: y ? "#71717a" : "#a1a1aa",
    textLight: y ? "#a1a1aa" : "#71717a",
    textBubble: y ? "#18181b" : "#ffffff",
    ...ei(u),
    bgCell: y ? "#ffffff" : "#18181b",
    bgCellMedium: y ? "#fafafa" : "#1c1c1f",
    bgBubble: y ? "#f4f4f5" : "#27272a",
    bgBubbleSelected: y ? "#dbeafe" : "#3f3f46",
    bgSearchResult: y ? "#fef08a" : "#713f12",
    borderColor: y ? "#e4e4e7" : "#3f3f46",
    drilldownBorder: y ? "#e4e4e7" : "#3f3f46",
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
    glideMutedFocusColor: y ? "#71717a" : "#a1a1aa",
    ...C !== void 0 ? { glideControlLane: C } : null,
    ...g
  };
}
function Di(i = 12, l) {
  const u = fn(), p = (u == null ? void 0 : u.mode) ?? "light", { menu: C } = Or(), g = C.touchTarget;
  return j(() => {
    const F = Zr((u == null ? void 0 : u.accent) ?? "zinc");
    return {
      theme: Mi({ fontSize: i, mode: p, accent: F, controlLane: g, overrides: l }),
      cellColors: Mo(p),
      mode: p
    };
  }, [p, u == null ? void 0 : u.accent, i, g, l]);
}
function Ai(i) {
  const l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let p = 0;
  const C = (g) => {
    let F = l.get(g);
    F || (F = { current: null }, l.set(g, F));
    let y = u.get(g);
    if (!y) {
      y = (L) => {
        const { value: m, onChange: J, onFinishedEditing: _, isHighlighted: le, validatedSelection: Se, initialValue: te } = L, Fe = F.current, { cfg: R, align: ge, activation: q, selectAllOnOpen: M, portal: B } = Fe, H = w(m), $e = w(!1), me = w(null), We = w(null), ue = (m == null ? void 0 : m.kind) === V.Custom ? m.data : void 0, Ue = (ue == null ? void 0 : ue.kind) === "kit-action-field", Oe = String(Ue ? (ue == null ? void 0 : ue.value) ?? "" : (m == null ? void 0 : m.data) ?? ""), ce = (A) => {
          var Tt, st, tt;
          const G = ((Tt = H.current) == null ? void 0 : Tt.kind) === V.Custom && ((st = H.current.data) == null ? void 0 : st.kind) === "kit-action-field" ? H.current : (m == null ? void 0 : m.kind) === V.Custom && ((tt = m.data) == null ? void 0 : tt.kind) === "kit-action-field" ? m : null, Be = G ? { ...G, copyData: A, data: { ...G.data, value: A, displayValue: A } } : { kind: V.Text, data: A, displayData: A, allowOverlay: !0 };
          H.current = Be, J(Be);
        }, et = () => _(H.current), ze = () => _(H.current, [1, 0]), Ye = () => _(void 0, [0, 0]);
        if (co(() => {
          if (q < 0) return;
          Ue && te !== void 0 && ce(te);
          const A = me.current;
          A && (A.focus({ preventScroll: !0 }), M ? A.select() : A.setSelectionRange(A.value.length, A.value.length));
        }, [q]), co(() => {
          if (q < 0 || (R == null ? void 0 : R.kind) !== "select") return;
          const A = We.current;
          if (!A) return;
          const G = A.querySelector("input, textarea, [data-search-trigger]");
          !G || G.ownerDocument.activeElement === G || G.focus({ preventScroll: !0 });
        }, [q]), R === null)
          return /* @__PURE__ */ k(
            Dr,
            {
              style: ge ? { textAlign: ge } : void 0,
              highlight: le,
              autoFocus: (m == null ? void 0 : m.readonly) !== !0,
              disabled: (m == null ? void 0 : m.readonly) === !0,
              altNewline: !0,
              value: Oe,
              validatedSelection: Se,
              onChange: (A) => ce(A.target.value)
            }
          );
        if (R.kind === "text") {
          const A = (G) => ce(R.uppercase ? G.toUpperCase() : G);
          return /* @__PURE__ */ k(
            "input",
            {
              ref: me,
              className: "ui-input ui-touch-editable",
              value: Oe,
              style: {
                width: "100%",
                height: "100%",
                border: "none",
                borderRadius: 0,
                background: "transparent",
                textAlign: R.align ?? ge,
                outline: "none"
              },
              placeholder: R.placeholder,
              onChange: (G) => A(G.target.value),
              onKeyDown: (G) => {
                if (G.key === "Enter" && !G.shiftKey) {
                  G.preventDefault(), G.stopPropagation();
                  const Be = H.current;
                  window.setTimeout(() => _(Be), 0);
                }
              }
            }
          );
        }
        const Me = (m == null ? void 0 : m.kind) === V.Custom ? m.data : void 0, Et = R.seedValue ?? (Me ? Me.seedValue ?? Me.value ?? "" : (m == null ? void 0 : m.data) ?? ""), Kt = (A) => {
          $e.current = !0, ce(A[0] ?? "");
        };
        return /* @__PURE__ */ k("div", { ref: We, style: { width: "100%", height: "100%" }, onKeyDown: (A) => A.stopPropagation(), children: /* @__PURE__ */ k(
          Br,
          {
            appearance: "inline",
            mode: "single",
            values: Et ? [Et] : [],
            items: R.items,
            groups: R.groups,
            resolveBy: R.resolveBy ?? "id",
            onChange: Kt,
            onExit: () => {
              $e.current ? et() : Ye();
            },
            onTabExit: () => ze(),
            onEscape: () => {
              $e.current = !1, Ye();
            },
            placeholder: R.placeholder,
            style: { height: "100%" },
            defaultOpen: !0,
            autoFocus: !0,
            initialQuery: te,
            selectAllOnOpen: M,
            browse: R.browse,
            panelMinWidth: R.panelMinWidth,
            createLabel: R.createLabel,
            onCreateItem: R.onCreateItem,
            portalTarget: B,
            allowFreeText: !1
          }
        ) });
      };
      const O = y;
      y = (L) => /* @__PURE__ */ k(To, { density: "compact", children: /* @__PURE__ */ k(O, { ...L }) }), u.set(g, y);
    }
    return { Editor: y, box: F };
  };
  return (g) => {
    var ce;
    const F = i();
    if (!F) return;
    const { readOnlyRef: y, columns: O, getValue: L, editors: m, getEditor: J, portalRef: _ } = F, le = F.columnOffset ?? 0;
    if (y.current) return;
    const Se = g == null ? void 0 : g.location, te = (g == null ? void 0 : g.kind) === V.Custom ? (ce = g.data) == null ? void 0 : ce.kind : void 0, Fe = te === "kit-picker", R = te === "kit-action-field";
    if (!Se || g.kind !== V.Text && !Fe && !R || g.readonly === !0) return;
    const [ge, q] = Se, M = O[ge - le];
    if (!M) return;
    const B = M.key;
    let H = J ? J(q, B) : m == null ? void 0 : m[B];
    (H == null ? void 0 : H.kind) === "text" && H.align === void 0 && M.align && (H = { ...H, align: M.align });
    const $e = !H && (M.align === "center" || M.align === "right");
    if (!H && !$e && !R) return;
    const me = String(L(q, B) ?? ""), We = String(Fe ? g.data.seedValue ?? g.data.value ?? "" : g.data ?? ""), ue = me === We, { Editor: Ue, box: Oe } = C(B);
    return Oe.current = {
      cfg: H ?? null,
      align: M.align,
      activation: ++p,
      selectAllOnOpen: ue,
      portal: _.current
    }, !H || H.kind === "text" ? { editor: Ue } : { editor: Ue, disablePadding: !0, styleOverride: { overflow: "visible" } };
  };
}
function Ri() {
  const i = Eo(), l = Fr.useMemo(() => {
    var C;
    const u = (C = i ?? (typeof document < "u" ? document : null)) == null ? void 0 : C.defaultView, p = (g) => {
      g.key === "Escape" && g.preventDefault();
    };
    return {
      onCellActivated: () => u == null ? void 0 : u.addEventListener("keydown", p, !0),
      onFinishedEditing: () => u == null ? void 0 : u.removeEventListener("keydown", p, !0)
    };
  }, [i]);
  return ie(() => l.onFinishedEditing, [l]), l;
}
const Gi = {
  neutral: { bg: "rgba(113, 113, 122, 0.16)", fg: "#52525b" },
  accent: { bg: "rgba(37, 99, 235, 0.14)", fg: "#1d4ed8" },
  success: { bg: "rgba(5, 150, 105, 0.14)", fg: "#047857" },
  warning: { bg: "rgba(217, 119, 6, 0.16)", fg: "#b45309" },
  danger: { bg: "rgba(220, 38, 38, 0.14)", fg: "#b91c1c" }
}, Ii = {
  neutral: { bg: "rgba(161, 161, 170, 0.18)", fg: "#d4d4d8" },
  accent: { bg: "rgba(96, 165, 250, 0.2)", fg: "#bfdbfe" },
  success: { bg: "rgba(52, 211, 153, 0.2)", fg: "#a7f3d0" },
  warning: { bg: "rgba(251, 191, 36, 0.2)", fg: "#fde68a" },
  danger: { bg: "rgba(248, 113, 113, 0.2)", fg: "#fecaca" }
};
function Li(i, l, u, p) {
  const C = So(u), g = p.variant ?? "subtle", y = Math.max(14, l.height - 4 * 2), O = l.y + (l.height - y) / 2, L = l.x + 4, m = l.width - 8;
  if (m <= 0) return;
  let J = null, _ = null, le = u.textDark;
  g === "primary" ? (J = u.accentColor, le = u.accentFg) : g === "outline" ? _ = u.borderColor : g === "danger" ? (le = C ? "#fca5a5" : "#b91c1c", _ = C ? "rgba(248, 113, 113, 0.4)" : "rgba(220, 38, 38, 0.35)") : J = u.bgBubble, i.save(), i.globalAlpha = p.disabled ? 0.45 : 1, Fo(i, L, O, m, y, 6), J && (i.fillStyle = J, i.fill()), p.hoverAmount > 0 && !p.disabled && (i.fillStyle = g === "primary" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", i.globalAlpha *= Math.min(1, p.hoverAmount), i.fill()), p.highlighted && !p.disabled && (i.strokeStyle = u.accentColor, i.globalAlpha = 0.55, i.lineWidth = 1.5, i.stroke(), i.globalAlpha = 1), _ && (i.strokeStyle = _, i.lineWidth = 1, i.stroke());
  const Se = Math.max(10, Math.min(12, y - 8));
  i.font = `600 ${Se}px ${u.fontFamily}`, i.textBaseline = "middle";
  const te = Math.min(14, y - 6), Fe = 5, ge = i.measureText(p.label).width + (p.icon ? te + Fe : 0);
  let q = L + Math.max(6, (m - ge) / 2);
  const M = O + y / 2;
  p.icon && (fi(i, p.icon, q, M - te / 2, te, le), q += te + Fe), i.fillStyle = le, i.textAlign = "left", i.fillText(p.label, q, M), i.restore();
}
const Oi = ({ value: i, onFinishedEditing: l }) => {
  const u = i == null ? void 0 : i.data, p = fn(), [C, g] = Te((u == null ? void 0 : u.value) ?? "");
  if (!u) return null;
  const F = (O) => {
    var L;
    O !== void 0 && ((L = u.onSubmit) == null || L.call(u, O)), l(O === void 0 ? void 0 : i);
  }, y = {
    value: C,
    onChange: g,
    triggerLabel: u.label,
    placeholder: u.placeholder ?? (u.mode === "search" ? "Search…" : "Type…"),
    autoFocus: !0,
    theme: (p == null ? void 0 : p.mode) ?? "light",
    onCancel: () => F(void 0),
    cancelOnEscape: !0,
    cancelOnOutside: !0
  };
  return /* @__PURE__ */ k("div", { style: { width: "100%", height: "100%", display: "flex", alignItems: "center" }, children: u.mode === "search" ? /* @__PURE__ */ k(Hr, { ...y, onSubmit: (O) => F(O), expandedWidth: 260 }) : /* @__PURE__ */ k(Pr, { ...y, variant: u.variant === "danger" ? "outline" : u.variant ?? "primary", triggerIcon: void 0, clearOnSubmit: !1, onSubmit: (O) => F(O) }) });
};
function Bi(i, l) {
  return {
    kind: V.Custom,
    isMatch: (u) => {
      var p;
      return ((p = u.data) == null ? void 0 : p.kind) === i;
    },
    draw: l,
    needsHover: !0
  };
}
const Hi = {
  kind: V.Custom,
  isMatch: (i) => {
    var l;
    return ((l = i.data) == null ? void 0 : l.kind) === "kit-badge";
  },
  draw: ({ ctx: i, rect: l, theme: u }, p) => {
    const C = p.data.tone ?? "neutral", g = So(u) ? Ii[C] : Gi[C], F = Math.max(10, Math.min(11, l.height - 10));
    i.save(), i.font = `600 ${F}px ${u.fontFamily}`;
    const y = i.measureText(p.data.label).width, L = Math.min(l.width - 8, y + 7 * 2), m = Math.min(l.height - 8, F + 8), J = l.x + (l.width - L) / 2, _ = l.y + (l.height - m) / 2;
    Fo(i, J, _, L, m, m / 2), i.fillStyle = g.bg, i.fill(), i.fillStyle = g.fg, i.textAlign = "center", i.textBaseline = "middle", i.fillText(p.data.label, l.x + l.width / 2, _ + m / 2), i.restore();
  }
}, Pi = {
  ...Bi("kit-field", (i, l) => {
    Li(i.ctx, i.rect, i.theme, {
      label: l.data.value ? `${l.data.label}: ${l.data.value}` : l.data.label,
      icon: l.data.icon ?? (l.data.mode === "search" ? "search" : "plus"),
      variant: l.data.variant ?? (l.data.mode === "action" ? "primary" : "subtle"),
      hoverAmount: i.hoverAmount,
      highlighted: i.highlighted
    });
  }),
  provideEditor: () => ({ editor: Oi, disablePadding: !0, styleOverride: { overflow: "visible" } })
}, _i = [
  Hi,
  Pi
], Ni = _i, Ki = Nr, $i = Kr, Wi = /* @__PURE__ */ new Map(), xo = {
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
function Ui(i) {
  return ai(i.bgCell) ?? i.textDark === "#ffffff";
}
const Ct = {
  columns: Nt.empty(),
  rows: Nt.empty()
}, zi = Object.freeze([]);
function wo(i) {
  return i instanceof Element ? i.matches("canvas") || !!i.closest("canvas") : !1;
}
const kt = /* @__PURE__ */ new Map();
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
async function Yi() {
  try {
    const i = await navigator.clipboard.readText();
    if (i) return i;
  } catch {
  }
  return Do;
}
const ji = { paste: !1 };
function ko(i) {
  const l = i.target;
  return l.closest("[data-glide-sheet]") === i.currentTarget && !l.closest("input, textarea, select, [data-paste-owner]") && !l.isContentEditable;
}
function qi(i = !1) {
  const l = w(null), [u, p] = Te({ width: 0, height: 0 });
  return ie(() => {
    const C = l.current;
    if (!C) return;
    const g = () => {
      const y = C.offsetWidth, O = i ? C.clientHeight : 0;
      p((L) => L.width === y && L.height === O ? L : { width: y, height: O });
    };
    g();
    const F = new ResizeObserver(g);
    return F.observe(C), () => F.disconnect();
  }, [i]), { ref: l, width: u.width, height: u.height };
}
const rl = ({
  columns: i,
  rows: l,
  getCellContent: u,
  onCommit: p,
  editableKeys: C,
  readOnly: g,
  emptyLabel: F,
  baseRowHeight: y = Ki,
  baseHeaderHeight: O = $i,
  fontSize: L = $r,
  baseFontSize: m,
  heightScale: J,
  heightMode: _ = "content",
  wrapHeaders: le,
  dataAttr: Se,
  className: te = "",
  editors: Fe,
  getEditor: R,
  customRenderers: ge,
  onCellClick: q,
  onCellActivated: M,
  selectionKey: B,
  themeOverrides: H,
  tableOutline: $e,
  getRowThemeOverride: me,
  pendingDraftRow: We,
  onCellKeyDown: ue,
  fillHandle: Ue = !0,
  disableClipboard: Oe,
  domCells: ce,
  headerCells: et,
  onColumnMoved: ze,
  onColumnProposeMove: Ye,
  onColumnResize: Me,
  stickyRowAncestors: Et,
  stickyRowPush: Kt,
  overscrollY: A,
  apiRef: G,
  height: Be,
  visibleRows: Tt,
  scrollable: st,
  freezeColumns: tt = 0,
  rowMarkers: $t,
  onAddRow: at,
  addRowHint: Ao,
  addRowSticky: hn = !1,
  smoothScroll: gn,
  deselectOnBlur: Ro = !1,
  hoverMode: Go = si,
  getRowKey: Wt,
  expandedRowKeys: nt,
  renderRowDetail: Ut,
  rowDetailEstimate: mn = 56,
  rowDetailRevision: je,
  getCellAnnotations: ot,
  isRowPriority: pn,
  renderPeek: pe,
  peekLabel: qe,
  focusMode: bn = !1,
  focusRow: zt,
  onCurrentCellChange: yn
}) => {
  var Jn, Zn, eo, to, no, oo;
  const X = w(l);
  X.current = l;
  const se = w(!!g);
  se.current = !!g;
  const Yt = fn(), { theme: ut } = Di(L, H), be = Ui(ut) ? "dark" : (Yt == null ? void 0 : Yt.mode) ?? "light", He = j(() => Mo(be), [be]), Ve = w(We);
  Ve.current = We;
  const ye = ui(Go), Io = j(() => ti(ut, ye), [ut, ye]), { rowHeight: dt, headerHeight: ft } = j(
    () => _r({ baseRowHeight: y, baseHeaderHeight: O, fontSize: L, baseFontSize: m, heightScale: J }),
    [y, O, L, m, J]
  ), Lo = ft <= 0, { ref: Oo, width: U, height: Bo } = qi(_ === "fill"), d = j(() => {
    if (st) return i.map((r) => ({ ...r, width: Math.max(40, Math.round(r.width)) }));
    const e = i.reduce((r, s) => r + s.width, 0);
    if (!U || U <= 0 || e <= 0) return i;
    const o = Math.max(120, Math.floor(U) - 1), t = Math.min(1, i.length - 1), n = i.map((r) => Math.max(40, Math.floor(r.width / e * o)));
    if (t >= 0) {
      const r = n.reduce((s, c) => s + c, 0);
      n[t] = Math.max(40, n[t] + (o - r));
    }
    return i.map((r, s) => ({ ...r, width: n[s] }));
  }, [i, U, st]), Ho = j(
    () => d.map((e) => ({
      title: e.label.toUpperCase(),
      width: e.width,
      ...e.role ? { glideRole: e.role } : {},
      ...e.trailingRowOptions ? { trailingRowOptions: e.trailingRowOptions } : {}
    })),
    [d]
  ), ve = nt != null && Ut != null && nt.size > 0, [jt, Po] = Te(() => ({ width: -1, revision: void 0, heights: /* @__PURE__ */ new Map() })), vn = jt.width === U && jt.revision === je ? jt.heights : Wi, xe = v((e) => Wt ? Wt(e) : String(e), [Wt]), qt = v((e) => !ve || !nt.has(xe(e)) ? 0 : vn.get(xe(e)) ?? mn, [ve, nt, vn, xe, mn]), _o = v((e) => {
    if (!ve) return null;
    const o = xe(e);
    return nt.has(o) ? Ut(e, o) ?? null : null;
  }, [ve, nt, Ut, xe]), No = v((e) => {
    !e || e.length === 0 || Po((o) => {
      const t = o.width === U && o.revision === je ? o.heights : null;
      let n = t != null ? null : /* @__PURE__ */ new Map();
      for (const r of e) {
        const s = xe(r.row), c = t == null ? void 0 : t.get(s);
        c != null && Math.abs(c - r.height) < 0.5 || c !== r.height && (n == null && (n = new Map(t ?? void 0)), n.set(s, r.height));
      }
      return n == null ? o.width === U && o.revision === je ? o : { width: U, revision: je, heights: t ?? /* @__PURE__ */ new Map() } : { width: U, revision: je, heights: n };
    });
  }, [U, je, xe]), Ko = j(() => {
    if (!ve) return "";
    const e = [];
    for (let o = 0; o < l.length; o++) e.push(xe(o));
    return e.join("");
  }, [ve, l, xe]), $o = ve ? `${Math.round(U)}:${String(je ?? "")}:${Ko}` : void 0, xn = j(() => {
    if (!ve) return 0;
    let e = 0;
    for (let o = 0; o < l.length; o++) e += qt(o);
    return e;
  }, [ve, l, qt]), Vt = l.length + (at ? 1 : 0), Wo = ft + Math.max(Vt, 1) * dt + xn, wn = Jr(Tt), Xt = wn !== void 0 ? Math.min(Math.max(Vt, 1), wn) : null, Qt = Xt !== null ? ft + Xt * dt + (Xt === Math.max(Vt, 1) ? xn : 0) : null, St = Be == null && Qt == null && _ === "fill", Cn = Be ?? Qt ?? (St ? Math.max(ft + dt, Bo) : Wo), Uo = Be != null || Qt != null || St;
  ie(() => {
    if (!W.current) return;
    const e = [];
    for (let t = 0; t < l.length; t++)
      for (let n = 0; n < d.length; n++) e.push({ cell: [n, t] });
    const o = setTimeout(() => {
      var t;
      return (t = W.current) == null ? void 0 : t.updateCells(e);
    }, 0);
    return () => clearTimeout(o);
  }, [l, d, me]);
  const Pe = Eo(), _e = w(null), Xe = w(null), [Jt, Zt] = Te(null);
  ie(() => {
    const e = Pe ?? (typeof document < "u" ? document : null), o = Wr({ host: _e.current, doc: e });
    if (!o) {
      Xe.current = null, Zt(null);
      return;
    }
    return Xe.current = o.layer, Zt(o.layer), () => {
      Xe.current === o.layer && (Xe.current = null), Zt((t) => t === o.layer ? null : t), o.dispose();
    };
  }, [Pe]);
  const zo = j(
    () => Jt ? di(Jt, _e) : null,
    [Jt]
  ), kn = w(null);
  kn.current = {
    readOnlyRef: se,
    columns: d,
    getValue: (e, o) => {
      var t;
      return String(((t = X.current[e]) == null ? void 0 : t[o]) ?? "");
    },
    editors: Fe,
    getEditor: R,
    portalRef: Xe,
    // `provideEditor` receives Glide's RAW column index; the row-marker gutter
    // is column 0 when it exists (roadmap: the classic Glide offset trap).
    columnOffset: $t ? 1 : 0
  };
  const Yo = j(() => Ai(() => kn.current), []), en = Ri(), W = w(null), [Qe, Ft] = Te(() => (B ? kt.get(B) : void 0) ?? Ct);
  ie(() => {
    Ft(B ? kt.get(B) ?? Ct : Ct);
  }, [B]);
  const de = w(Qe);
  de.current = Qe;
  const [ae, De] = Te(null), rt = w(null), [b, ht] = Te(null), ne = w(b);
  ne.current = b;
  const Mt = w(null), [fe, we] = Te(null), [Ce, En] = Te(null), Tn = w(C);
  Tn.current = C;
  const Ae = w(d);
  Ae.current = d;
  const gt = w(ot);
  gt.current = ot;
  const Dt = w(pn);
  Dt.current = pn;
  const oe = w(pe);
  oe.current = pe;
  const jo = w(qe);
  jo.current = qe;
  const tn = w(bn);
  tn.current = bn;
  const qo = w(zt);
  qo.current = zt;
  const At = w(yn);
  At.current = yn;
  const Rt = w(be);
  Rt.current = be;
  const Sn = w(tt);
  Sn.current = tt;
  const mt = w(u);
  mt.current = u;
  const Fn = w(null), Mn = v((e, o) => {
    var s;
    const t = Fn.current;
    if (!t) return !0;
    const n = e >= t.x && e < t.x + t.width && o >= t.y && o < t.y + t.height, r = e < Sn.current || (((s = t.freezeRegions) == null ? void 0 : s.some((c) => e >= c.x && e < c.x + c.width && o >= c.y && o < c.y + c.height)) ?? !1);
    return n || r;
  }, []), Re = v((e, o) => {
    var r;
    const t = Ae.current.findIndex((s) => s.key === o);
    if (t < 0 || e < 0 || !Mn(t, e)) return null;
    const n = (r = W.current) == null ? void 0 : r.getBounds(t, e);
    return !n || n.width <= 0 || n.height <= 0 ? null : { x: n.x, y: n.y, width: n.width, height: n.height };
  }, [Mn]), N = v((e) => {
    var t;
    const o = ne.current;
    ht(null), (o == null ? void 0 : o.mode) === "pinned" && (e == null ? void 0 : e.restoreFocus) !== !1 && ((t = W.current) == null || t.focus());
  }, []), pt = v((e, o, t) => {
    var r;
    if (e < 0 || e >= X.current.length || !Ae.current.some((s) => s.key === o) || ((r = oe.current) == null ? void 0 : r.call(oe, e, o)) == null) return !1;
    const n = Re(e, o);
    return n ? (we(null), ht({ row: e, colKey: o, mode: t, bounds: n }), !0) : !1;
  }, [Re]), Vo = v((e) => {
    var f;
    const [o, t] = e, n = Ae.current[o], r = X.current[t];
    if (!n || !r) return !1;
    const s = mt.current(n, r, t);
    if (!s || s.selectable === !1 || s.kind === V.Boolean || s.kind === V.Custom) return !1;
    const c = dn(s, {
      columnEditable: Tn.current.has(n.key),
      gridReadOnly: !!se.current
    });
    return c === "editable" || c === "action" ? !1 : ((f = oe.current) == null ? void 0 : f.call(oe, t, n.key)) != null;
  }, []), D = (Jn = Qe.current) == null ? void 0 : Jn.cell, Q = D ? D[1] : null, z = D && d[D[0]] ? d[D[0]].key : null, Dn = w(z);
  Dn.current = z;
  const An = w(Q);
  An.current = Q;
  const Je = j(() => {
    if (!D) return null;
    const e = d[D[0]], o = l[D[1]];
    return !e || !o ? null : u(e, o, D[1]);
  }, [D, d, l, u]), Rn = j(() => !Je || g || !Ht(Je) ? zi : ni(Je), [Je, g]), Xo = j(
    () => ({ rows: l, columns: i, gridWidth: U }),
    [l, i, U]
  ), [nn, Gn] = Te(!1), Gt = v((e, o) => {
    var t, n;
    return o ? (hi(e, o.label), (t = o.onActivate) == null || t.call(o), (n = W.current) == null || n.updateCells([{ cell: e }]), !0) : !1;
  }, []), bt = oi({
    cell: D ?? null,
    actions: Rn,
    resetKey: Xo,
    onActivate: (e, o, t) => {
      if (!D || !Je || !Pt(Je)) return;
      const n = Je.data.buttons[e];
      n && (Gt(D, n), M == null || M(D, { inputType: "keyboard", key: t }));
    }
  }), yt = bt.activeIndex, In = w(yt);
  In.current = yt;
  const Ln = bt.syncFromPointer, On = Xr(zt, Q), Bn = w(On);
  Bn.current = On, ie(() => {
    var e;
    (e = At.current) == null || e.call(
      At,
      Q != null && z ? { row: Q, colKey: z } : null
    );
  }, [Q, z]);
  const on = v(() => {
    var n;
    if (!ao) return;
    const e = An.current, o = Dn.current;
    if (e == null || !o || ne.current) {
      En((r) => r && null);
      return;
    }
    const t = ((n = oe.current) == null ? void 0 : n.call(oe, e, o)) != null ? Re(e, o) : null;
    En((r) => t ? r && r.x === t.x && r.y === t.y && r.width === t.width && r.height === t.height ? r : t : r && null);
  }, [Re]);
  ie(() => {
    on();
  }, [on, Q, z, U, l, d]), ie(() => {
    ht((e) => e && null), we((e) => e && null);
  }, [l, i, U]);
  const Hn = b != null, Qo = b == null ? void 0 : b.mode;
  ie(() => {
    if (!Hn) return;
    const e = Pe ?? (typeof document < "u" ? document : null), o = (e == null ? void 0 : e.defaultView) ?? null;
    if (!e) return;
    const t = (f) => {
      const a = ne.current;
      if (a) {
        if (f.key === "Escape") {
          f.preventDefault(), f.stopPropagation(), N({ restoreFocus: !0 });
          return;
        }
        f.key === " " && a.mode === "hold" && (f.preventDefault(), f.stopPropagation());
      }
    }, n = (f) => {
      const a = ne.current;
      f.key === " " && (a == null ? void 0 : a.mode) === "hold" && (f.preventDefault(), f.stopPropagation(), N({ restoreFocus: !1 }));
    }, r = (f) => {
      var E, x;
      const a = f.target;
      a && ((E = _e.current) != null && E.contains(a) || (x = Mt.current) != null && x.contains(a) || N({ restoreFocus: !1 }));
    }, s = () => N({ restoreFocus: !1 }), c = (f) => {
      var x;
      const a = ne.current;
      if (!a || a.mode !== "pinned") return;
      const E = f.target;
      E && ((x = Mt.current) != null && x.contains(E)) || N({ restoreFocus: !1 });
    };
    return e.addEventListener("keydown", t, !0), e.addEventListener("keyup", n, !0), e.addEventListener("focusin", r, !0), e.addEventListener("pointerdown", c, !0), o == null || o.addEventListener("blur", s), () => {
      e.removeEventListener("keydown", t, !0), e.removeEventListener("keyup", n, !0), e.removeEventListener("focusin", r, !0), e.removeEventListener("pointerdown", c, !0), o == null || o.removeEventListener("blur", s);
    };
  }, [Hn, Qo, Pe, N]), ie(() => {
    var o;
    if (!b) return;
    if (((o = oe.current) == null ? void 0 : o.call(oe, b.row, b.colKey)) == null) {
      N({ restoreFocus: !1 });
      return;
    }
    const e = Re(b.row, b.colKey);
    if (!e) {
      N({ restoreFocus: !1 });
      return;
    }
    (e.x !== b.bounds.x || e.y !== b.bounds.y || e.width !== b.bounds.width || e.height !== b.bounds.height) && ht({ ...b, bounds: e });
  }, [b, Re, N]);
  const Pn = j(() => {
    const e = /* @__PURE__ */ new Map();
    for (const o of ce ?? []) {
      const t = d.findIndex((n) => n.key === o.colKey);
      t >= 0 && e.set(`${t}:${o.row}`, { node: o.node, passthrough: o.passthrough, bleed: o.bleed });
    }
    return e;
  }, [ce, d]), rn = v(() => {
    de.current = Ct, Ft(Ct), B && kt.delete(B);
  }, [B]), Ze = v((e, o) => {
    var s, c;
    const t = d.findIndex((f) => f.key === o);
    if (t < 0 || e < 0) return;
    const r = {
      current: { cell: [t, e], range: { x: t, y: e, width: 1, height: 1 }, rangeStack: [] },
      columns: Nt.empty(),
      rows: Nt.empty()
    };
    (s = W.current) == null || s.focus(), de.current = r, Ft(r), B && kt.set(B, r), (c = W.current) == null || c.scrollTo(t, e, "vertical");
  }, [d, B]);
  ie(() => {
    if (G)
      return G.current = {
        openCellEditor: (e, o) => {
          var n;
          const t = d.findIndex((r) => r.key === o);
          t >= 0 && ((n = W.current) == null || n.openCellEditor(t, e));
        },
        getCellBounds: (e, o) => {
          var n;
          const t = d.findIndex((r) => r.key === o);
          return t >= 0 ? (n = W.current) == null ? void 0 : n.getBounds(t, e) : void 0;
        },
        selectCell: Ze,
        clearSelection: rn,
        openPeek: (e, o) => {
          pt(e, o, "pinned");
        },
        closePeek: () => N({ restoreFocus: !0 })
      }, () => {
        G.current = null;
      };
  }, [G, d, Ze, rn, pt, N]);
  const Jo = v(
    (e, o) => Pn.get(`${e}:${o}`) ?? null,
    [Pn]
  ), It = j(() => {
    const e = /* @__PURE__ */ new Map();
    for (const [o, t] of Object.entries(et ?? {})) {
      const n = d.findIndex((r) => r.key === o);
      n >= 0 && e.set(n, t);
    }
    return e;
  }, [et, d]), Zo = v(
    (e) => It.get(e) ?? null,
    [It]
  ), er = v((e, o, t) => {
    var r;
    const n = (r = d[t]) == null ? void 0 : r.key;
    n && Number.isFinite(o) && (Me == null || Me(n, Math.max(40, Math.round(o))));
  }, [d, Me]), Lt = j(() => d.map((e) => e.key), [d]), tr = v((e, o) => {
    const t = bo(Lt, e, o);
    t && (ze == null || ze(t.fromKey, t.toKey));
  }, [Lt, ze]), nr = v((e, o) => {
    const t = bo(Lt, e, o);
    return t ? Ye ? Ye(t.fromKey, t.toKey) !== !1 : !0 : !1;
  }, [Lt, Ye]), or = v((e) => {
    var c, f;
    const o = e == null ? void 0 : e.location, t = (e == null ? void 0 : e.kind) === "cell" && o && o[1] >= 0 && o[1] < X.current.length ? { col: o[0], row: o[1] } : null, n = rt.current;
    if ((n == null ? void 0 : n.col) === (t == null ? void 0 : t.col) && (n == null ? void 0 : n.row) === (t == null ? void 0 : t.row)) return;
    if (rt.current = t, t && gt.current && !ne.current) {
      const a = (c = Ae.current[t.col]) == null ? void 0 : c.key, E = a ? gt.current(t.row, a) : null, x = Bt(E), P = Qr();
      if (x.items.length > 0 && P !== "touch" && P !== "pen") {
        const T = Re(t.row, a);
        T && we((h) => h && h.row === t.row && h.colKey === a && h.summary.text === x.text && h.bounds.x === T.x && h.bounds.y === T.y && h.bounds.width === T.width && h.bounds.height === T.height ? h : { row: t.row, colKey: a, bounds: T, summary: x });
      } else
        we((T) => T && null);
    } else
      we((a) => a && null);
    if (ye === "none") return;
    const r = /* @__PURE__ */ new Map(), s = (a, E) => {
      a >= 0 && a < d.length && E >= 0 && r.set(`${a}:${E}`, { cell: [a, E] });
    };
    if (ye === "cell")
      n && s(n.col, n.row), t && s(t.col, t.row);
    else {
      const a = /* @__PURE__ */ new Set();
      n && a.add(n.row), t && a.add(t.row);
      for (const E of a) for (let x = 0; x < d.length; x++) s(x, E);
    }
    r.size && ((f = W.current) == null || f.updateCells([...r.values()]));
  }, [d.length, ye, Re]);
  ie(() => {
    if (rt.current = null, !W.current) return;
    const e = [];
    for (let o = 0; o < l.length; o++)
      for (let t = 0; t < d.length; t++) e.push({ cell: [t, o] });
    e.length && W.current.updateCells(e);
  }, [ye, l.length, d.length]);
  const _n = v(([e, o]) => {
    var Le, lt;
    const t = d[e], n = X.current[o];
    if (!t || !n) return gi({ readonly: !0 });
    const r = mt.current(t, n, o), s = !!se.current, c = dn(r, {
      columnEditable: C.has(t.key),
      gridReadOnly: s
    }), f = s ? { ...r, readonly: !0, allowOverlay: !1 } : c !== "editable" ? { ...r, allowOverlay: !1 } : r, a = ri(f, c), E = rt.current, x = ii(
      ye,
      E ? [E.col, E.row] : null,
      e,
      o
    ), P = a.themeOverride ?? {}, T = P.bgCell !== void 0 || P.bgCellMedium !== void 0, h = (ee, re) => Si(ee, re), S = (ee) => h(a, ee), K = x ? He.editableHoverBg : He.editableBg, I = x ? He.calculatedHoverBg : He.calculatedBg, $ = ((Le = Ve.current) == null ? void 0 : Le.call(Ve, n, o)) ?? !1 ? po(be) : null, Z = (me == null ? void 0 : me(o)) ?? ($ ? {
      bgCell: $.bgCell,
      bgCellMedium: $.bgCellMedium,
      textDark: $.textDark,
      textMedium: $.textMedium,
      textLight: $.textLight
    } : void 0), Y = (ee) => {
      if (!Z) return ee;
      const re = ee.themeOverride ?? {}, he = Z.bgCell !== void 0 || Z.bgCellMedium !== void 0, ct = { ...Z, ...re }, vt = he && !T;
      if (vt) {
        const io = Z.bgCell ?? Z.bgCellMedium, un = x ? Z.bgCellMedium ?? io : io, lo = Z.bgCellMedium ?? un;
        un !== void 0 && (ct.bgCell = un), lo !== void 0 && (ct.bgCellMedium = lo);
      }
      const ro = { ...ee, themeOverride: ct };
      return vt && delete ro.glideRoleBg, ro;
    }, Ke = a.span, Ee = !!D && D[1] === o && (D[0] === e || Ke !== void 0 && D[0] >= Ke[0] && D[0] <= Ke[1]) ? { activeIndex: yt, focused: nn } : null;
    if (a.kind === V.Custom) {
      if (mi(a))
        return Y(c === "editable" && !T ? S(K) : a);
      if (yo(a) || Pt(a)) {
        let ee = a;
        return Pt(ee) && (ee = pi(ee, (re) => {
          var ct, vt;
          Ln(re, [e, o]);
          const he = (vt = (ct = de.current) == null ? void 0 : ct.current) == null ? void 0 : vt.cell;
          (!he || he[0] !== e || he[1] !== o) && Ze(o, t.key);
        })), mo(Y(ee), Ee);
      }
      if (_t(a)) {
        const ee = ((lt = d[a.span ? a.span[0] : e]) == null ? void 0 : lt.key) ?? t.key, re = vo(a, () => Ze(o, ee));
        let he;
        return c === "editable" ? he = Y(T ? re : h(re, K)) : c === "calculated" ? he = Y(T ? re : h(re, I)) : c === "read-only" && x ? he = Y(T ? re : h(re, He.readonlyHoverBg)) : he = Y(re), mo(he, Ee);
      }
      return Y(a);
    }
    return Y(c === "editable" ? T ? a : S(K) : c === "calculated" ? T ? a : S(I) : c === "read-only" && x ? T ? a : S(He.readonlyHoverBg) : a);
  }, [d, u, He, C, ye, Ze, me, be, D, yt, nn, Ln]), Nn = w([]);
  ie(() => {
    const e = W.current;
    if (!e) return;
    const t = D ? ((c, f) => {
      const a = [], E = (S, K) => {
        S < 0 || K < 0 || a.some((I) => I[0] === S && I[1] === K) || a.push([S, K]);
      };
      E(c, f);
      const x = Ae.current[c], P = X.current[f], T = x && P ? mt.current(x, P, f) : null, h = T == null ? void 0 : T.span;
      if (h && h[1] > h[0]) for (let S = h[0]; S <= h[1]; S++) E(S, f);
      return a;
    })(D[0], D[1]) : [], n = [], r = /* @__PURE__ */ new Set(), s = (c) => {
      const f = `${c[0]}:${c[1]}`;
      r.has(f) || (r.add(f), n.push(c));
    };
    for (const c of Nn.current) s(c);
    for (const c of t) s(c);
    Nn.current = t, n.length > 0 && e.updateCells(n.map((c) => ({ cell: c })));
  }, [D ? D[0] : -1, D ? D[1] : -1, yt, nn]);
  const rr = v((e, o) => {
    var Z, Y, Ke, Ie, Ee;
    const { ctx: t, rect: n, theme: r } = e, s = (Z = Ae.current[e.col]) == null ? void 0 : Z.key, c = s && gt.current ? gt.current(e.row, s) : null, f = c && c.length > 0 ? Bt(c) : null, a = ((Y = Dt.current) == null ? void 0 : Y.call(Dt, e.row)) ?? !1;
    Ur({
      focusMode: tn.current,
      focusRow: tn.current ? Bn.current : null,
      row: e.row,
      highlighted: !!e.highlighted,
      priority: a || !!(f != null && f.hasErrors)
    }) && (t.save(), t.fillStyle = zr(Rt.current), t.fillRect(n.x, n.y, n.width, n.height), t.restore());
    const x = ((Ke = e.cell) == null ? void 0 : Ke.kind) === V.Text || ((Ie = e.cell) == null ? void 0 : Ie.kind) === V.Number, P = f != null && f.primary && x && n.width >= uo + 12 ? uo : 0;
    if (P > 0 ? (t.save(), t.beginPath(), t.rect(n.x, n.y, n.width - P, n.height), t.clip(), o(), t.restore(), Yr(
      t,
      { rect: n, theme: r, hoverAmount: e.hoverAmount, highlighted: e.highlighted },
      f,
      Rt.current
    )) : o(), e.row < 0 || e.col < 0) return;
    const T = X.current[e.row];
    if (!T || !((Ee = Ve.current) != null && Ee.call(Ve, T, e.row))) return;
    const h = po(Rt.current), S = e.col === 0, K = e.col === Ae.current.length - 1, I = 2.5, ke = n.x + (S ? I : 0), $ = n.x + n.width - (K ? I : 0);
    t.save(), t.strokeStyle = h.outline, t.lineWidth = 1, t.setLineDash([4, 3]), t.beginPath(), t.moveTo(ke, n.y + I), t.lineTo($, n.y + I), t.moveTo(ke, n.y + n.height - I), t.lineTo($, n.y + n.height - I), S && (t.moveTo(n.x + I, n.y + I), t.lineTo(n.x + I, n.y + n.height - I)), K && (t.moveTo(n.x + n.width - I, n.y + I), t.lineTo(n.x + n.width - I, n.y + n.height - I)), t.stroke(), t.restore();
  }, []), ir = v((e, o) => {
    const { ctx: t, rect: n, column: r, columnIndex: s, theme: c } = e, f = d[s];
    if (!f) return o();
    const a = f.align ?? "left", E = a === "center", x = a === "right", P = It.has(s);
    if (!(E || x || le || P)) return o();
    const h = t.globalAlpha;
    t.fillStyle = e.isSelected || e.hasSelectedCell ? c.bgHeaderHasFocus : c.bgHeader, t.fillRect(n.x, n.y, n.width, n.height), e.hoverAmount > 0 && (t.globalAlpha = e.hoverAmount, t.fillStyle = c.bgHeaderHovered, t.fillRect(n.x, n.y, n.width, n.height)), t.globalAlpha = h;
    const S = P ? 18 : 0;
    t.save(), t.fillStyle = e.isSelected || e.hasSelectedCell ? c.textDark : c.textHeader, t.textAlign = E ? "center" : x ? "right" : "left", t.textBaseline = "middle", t.beginPath(), t.rect(n.x, n.y, n.width - S, n.height), t.clip();
    const K = E ? n.x + (n.width - S) / 2 : x ? n.x + n.width - S - 6 : n.x + 6, I = String(r.title);
    if (!le)
      t.fillText(I, K, n.y + n.height / 2);
    else {
      const ke = [];
      let $ = "";
      const Z = n.width - 8 - S;
      for (const Ie of I.split(/\s+/)) {
        const Ee = $ ? `${$} ${Ie}` : Ie;
        if (t.measureText(Ee).width <= Z) {
          $ = Ee;
          continue;
        }
        $ && (ke.push($), $ = "");
        let Le = "";
        for (const lt of Ie)
          Le && t.measureText(Le + lt).width > Z ? (ke.push(Le), Le = lt) : Le += lt;
        $ = Le;
      }
      $ && ke.push($);
      const Y = Math.min(14, n.height / Math.max(1, ke.length)), Ke = n.y + n.height / 2 - (ke.length - 1) * Y / 2;
      ke.forEach((Ie, Ee) => t.fillText(Ie, K, Ke + Ee * Y));
    }
    t.restore();
  }, [d, le, It]), lr = v((e, o) => {
    q == null || q(e, o);
    const [t, n] = e, r = d[t], s = X.current[n];
    if (!r || !s) return;
    const c = u(r, s, n);
    !bi(c) && !_t(c) || requestAnimationFrame(() => {
      var f;
      return (f = W.current) == null ? void 0 : f.updateCells([{ cell: e }]);
    });
  }, [d, u, q]), cr = v((e, o) => {
    var P, T;
    we(null), ne.current && N({ restoreFocus: !1 });
    const [t, n] = e, r = d[t], s = X.current[n], c = r && s ? u(r, s, n) : null;
    if (!Ht(c)) return;
    const f = (T = (P = de.current) == null ? void 0 : P.current) == null ? void 0 : T.cell, a = !!f && f[0] === t && f[1] === n, E = c && Pt(c) ? c.data.buttons : null, x = c && !se.current ? E ? E[Math.min(
      Math.max(a ? In.current : 0, 0),
      Math.max(0, E.length - 1)
    )] : yo(c) ? c.data : void 0 : void 0;
    if (x) {
      Gt(e, x), M == null || M(e, o);
      return;
    }
    if (c && _t(c) && dn(c, {
      columnEditable: C.has(r.key),
      gridReadOnly: !!se.current
    }) !== "editable" && c.data.action) {
      const S = vo(c, () => Ze(n, r.key));
      Gt(e, S.data.action), M == null || M(e, o);
      return;
    }
    en.onCellActivated(), M == null || M(e, o);
  }, [d, u, M, en, C, Ze, N, Gt]), Ge = v((e) => {
    if (se.current) return;
    const o = [];
    for (const t of e) {
      if (!C.has(t.colKey)) continue;
      const n = X.current[t.row];
      if (!n) continue;
      const r = d.find((c) => c.key === t.colKey);
      if (!r) continue;
      const s = mt.current(r, n, t.row);
      Ht(s) && li(s, {
        columnEditable: !0,
        gridReadOnly: !1
      }) && o.push({ row: t.row, colKey: t.colKey, value: t.val });
    }
    o.length > 0 && p(o);
  }, [d, C, p]), Ne = v(
    () => yi(de.current, l.length, d.length),
    [l.length, d.length]
  ), sr = v((e) => {
    if (se.current) return !1;
    const o = (n) => {
      if (n.kind === V.Text) return n.data;
      if (n.kind === V.Boolean) return String(n.data);
      const r = Fi(n);
      return r !== void 0 ? r : null;
    }, t = e.length === 1 ? o(e[0].value) : null;
    if (t !== null) {
      const n = Ne();
      if (n && n.width * n.height > 1) {
        const r = vi(n, d, t);
        if (r.length > 1)
          return Ge(r), !0;
      }
    }
    return Ge(e.map((n) => {
      var r;
      return {
        row: n.location[1],
        colKey: ((r = d[n.location[0]]) == null ? void 0 : r.key) ?? "",
        val: o(n.value) ?? ""
      };
    })), !0;
  }, [d, Ge, Ne]), Kn = v((e, o) => {
    var n, r;
    if (se.current) return !1;
    const t = xi(
      [e[0], e[1]],
      o,
      X.current.length,
      d,
      (r = (n = de.current) == null ? void 0 : n.current) == null ? void 0 : r.range
    );
    return Ge(t), !1;
  }, [d, Ge]), Ot = v((e, o) => {
    const t = d[o], n = X.current[e];
    return !t || !n ? !0 : Ht(u(t, n, e));
  }, [d, u]), $n = v(async () => {
    const e = Ne();
    if (!e) return;
    const o = wi(l, d, e, Ot);
    o.length > 0 && await Co(o), De(null);
  }, [l, d, Ot, Ne]), Wn = v(async () => {
    if (se.current) {
      De(null);
      return;
    }
    const e = Ne();
    if (!e) return;
    const { text: o, committers: t } = Ci(l, d, e, Ot);
    o.length > 0 && (await Co(o), Ge(t.map((n) => ({ ...n, val: "" })))), De(null);
  }, [l, d, Ge, Ot, Ne]), ar = v(() => {
    if (se.current) {
      De(null);
      return;
    }
    const e = Ne();
    e && (Ge(ki(e, d, C)), De(null));
  }, [d, C, Ge, Ne]), Un = v(() => {
    var t;
    const e = de.current;
    let o = (t = e.current) == null ? void 0 : t.cell;
    if (!o && e.rows.length > 0) {
      for (let n = 0; n < X.current.length; n++)
        if (e.rows.hasIndex(n)) {
          o = [0, n];
          break;
        }
    }
    return o ?? null;
  }, []), ln = v((e) => {
    if (se.current) return;
    const o = Un();
    o && Kn(o, Ei(e));
  }, [Un, Kn]), zn = v(async () => {
    const e = await Yi();
    e && ln(e), De(null);
  }, [ln]), ur = v((e, o) => {
    var r, s;
    o.preventDefault();
    const [t, n] = e;
    n < 0 || n >= X.current.length || (we(null), ne.current && N({ restoreFocus: !1 }), De({
      x: (((r = o.bounds) == null ? void 0 : r.x) ?? 0) + (o.localEventX ?? 0),
      y: (((s = o.bounds) == null ? void 0 : s.y) ?? 0) + (o.localEventY ?? 0),
      row: n,
      col: t
    }));
  }, [N]), cn = ((Zn = Qe.current) == null ? void 0 : Zn.range) !== void 0 || Qe.rows.length > 0 || Qe.columns.length > 0, dr = v((e) => {
    Ft(e), B && kt.set(B, e);
  }, [B]), fr = j(
    () => [
      ...Ni,
      ...Ti,
      ...ge ?? []
    ],
    [ge]
  ), sn = b && pe ? pe(b.row, b.colKey) ?? null : null, hr = b && ot ? ot(b.row, b.colKey) : null, Yn = Bt(hr), gr = b ? ((eo = d.find((e) => e.key === b.colKey)) == null ? void 0 : eo.label) ?? b.colKey : "", mr = b ? (qe == null ? void 0 : qe(b.row, b.colKey)) ?? `${gr || "Cell"} preview` : "", pr = Q != null && z && ot ? ot(Q, z) : null, jn = Bt(pr), qn = z ? ((to = d.find((e) => e.key === z)) == null ? void 0 : to.label) ?? z : "", br = Q != null && z != null && (pe == null ? void 0 : pe(Q, z)) != null, yr = ao && !b && br && Ce != null, vr = Q != null && z && qe ? qe(Q, z) : "Preview selected cell", xr = fe ? ((no = d.find((e) => e.key === fe.colKey)) == null ? void 0 : no.label) ?? fe.colKey : "", an = ae ? ((oo = d[ae.col]) == null ? void 0 : oo.key) ?? null : null, Vn = ae && an && (pe == null ? void 0 : pe(ae.row, an)) != null ? { row: ae.row, colKey: an } : null, it = (Pe == null ? void 0 : Pe.defaultView) ?? (typeof window < "u" ? window : null), wr = (it == null ? void 0 : it.innerWidth) ?? 1024, Cr = (it == null ? void 0 : it.innerHeight) ?? 768, kr = jr(null, Pe), Er = Ce ? Math.min(Math.max(8, Ce.x + Ce.width - 78), Math.max(8, wr - 86)) : 0, Xn = Ce ? Ce.y + Ce.height + 4 : 0, Tr = Ce ? Xn + 34 <= Cr - 8 ? Xn : Math.max(8, Ce.y - 36) : 0, Qn = qr(
    { x: Er, y: Tr },
    kr
  );
  return /* @__PURE__ */ k(To, { density: "compact", children: /* @__PURE__ */ xt(
    "div",
    {
      ref: _e,
      className: `relative ${te}`,
      ...Se ? { [Se]: "" } : {},
      ...Lo ? { "data-glide-no-header": "" } : {},
      "data-glide-sheet": be,
      "data-glide-height-mode": _,
      ..._ !== "fill" && !Uo ? { "data-glide-fit": "" } : {},
      style: {
        ...St ? { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 } : null,
        "--glide-dom-hover-bg": He.readonlyHoverBg,
        // Shared canvas chrome tokens: the header face + accent for DOM chrome
        // (header bands, real DOM header controls that cover the canvas).
        ...ci(ut, ut.accentColor)
      },
      onClickCapture: (e) => {
        var n;
        const o = e.target;
        if (!o || typeof o.closest != "function" || !o.closest('[data-testid="data-grid-canvas"], .dvn-scroller') || o.closest('input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="button"], [data-glide-dom-cell]')) return;
        const t = o.ownerDocument.activeElement;
        t && typeof t.matches == "function" && t.matches('input, textarea, select, [contenteditable="true"], [contenteditable=""]') || (n = W.current) == null || n.focus();
      },
      onFocus: (e) => {
        wo(e.target) && Gn(!0);
      },
      onBlur: (e) => {
        var r, s, c, f;
        const o = e.relatedTarget, t = !!o && (((r = _e.current) == null ? void 0 : r.contains(o)) || ((s = Xe.current) == null ? void 0 : s.contains(o)) || ((c = Mt.current) == null ? void 0 : c.contains(o)));
        wo(o) && ((f = _e.current) != null && f.contains(o)) || (Gn(!1), bt.reset()), ne.current && !t && N({ restoreFocus: !1 }), t || we((a) => a && null), Ro && (t || rn());
      },
      onPasteCapture: (e) => {
        if (Oe || !ko(e)) return;
        const o = e.clipboardData.getData("text/plain");
        o && (e.preventDefault(), e.stopPropagation(), ln(o));
      },
      onKeyDownCapture: (e) => {
        var n, r, s, c, f, a, E, x, P, T;
        if (!Oe && (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey) {
          const h = e.key.toLowerCase();
          if ((h === "c" || h === "x" || h === "v") && ko(e)) {
            e.preventDefault(), e.stopPropagation(), h === "c" ? $n() : h === "x" ? Wn() : zn();
            return;
          }
        }
        if (ue) {
          const h = e.target, S = (n = h == null ? void 0 : h.closest) == null ? void 0 : n.call(h, 'input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="listbox"]'), K = (s = (r = de.current) == null ? void 0 : r.current) == null ? void 0 : s.cell;
          if (!S && K && ue(K, e.key, e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        {
          const h = e.target;
          if (!((c = h == null ? void 0 : h.closest) == null ? void 0 : c.call(h, 'input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="menu"], [role="dialog"], [role="listbox"], [role="option"], [data-glide-dom-cell]')) && Rn.length > 1 && bt.handleKeyDown(e)) {
            e.preventDefault(), e.stopPropagation();
            return;
          }
        }
        if (e.key === " " && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
          const h = e.target;
          if (!(h != null && h.closest('input, textarea, select, button, a, [contenteditable="true"], [role="menu"], [role="dialog"], [role="listbox"], [role="option"], [data-glide-dom-cell]'))) {
            if (!ne.current) {
              const S = (a = (f = de.current) == null ? void 0 : f.current) == null ? void 0 : a.cell;
              if (S && Vo(S)) {
                const K = Ae.current[S[0]];
                if (K) {
                  e.preventDefault(), e.stopPropagation(), pt(S[1], K.key, "hold");
                  return;
                }
              }
            }
          }
        }
        if (e.key !== "Enter" || !e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const o = (x = (E = de.current) == null ? void 0 : E.current) == null ? void 0 : x.cell;
        if (!o) return;
        const t = _n(o);
        !_t(t) || !t.data.action || (e.preventDefault(), e.stopPropagation(), (T = (P = t.data.action).onActivate) == null || T.call(P), requestAnimationFrame(() => {
          var h;
          return (h = W.current) == null ? void 0 : h.updateCells([{ cell: o }]);
        }));
      },
      onKeyUpCapture: (e) => {
        var o;
        e.key === " " && ((o = ne.current) == null ? void 0 : o.mode) === "hold" && (e.preventDefault(), e.stopPropagation(), N({ restoreFocus: !1 }));
      },
      onPointerLeave: () => {
        var t;
        const e = rt.current;
        if (rt.current = null, we((n) => n && null), e == null || ye === "none") return;
        const o = [];
        if (ye === "cell") o.push({ cell: [e.col, e.row] });
        else for (let n = 0; n < d.length; n++) o.push({ cell: [n, e.row] });
        (t = W.current) == null || t.updateCells(o);
      },
      children: [
        /* @__PURE__ */ k(
          "div",
          {
            ref: Oo,
            style: {
              touchAction: "none",
              ...St ? { flex: "1 1 0%", minHeight: 0 } : null
            },
            children: l.length === 0 && F && !at ? /* @__PURE__ */ k("div", { className: "px-2.5 py-6 text-center text-xs text-[color:var(--ui-text-faint)]", children: F }) : U > 0 ? /* @__PURE__ */ k(
              Ar,
              {
                ref: W,
                getDomCell: ce && ce.length > 0 ? Jo : void 0,
                getDomHeaderCell: et && Object.keys(et).length > 0 ? Zo : void 0,
                domCellBottomInset: at && hn ? dt : 0,
                width: Math.max(120, Math.floor(U) - 1),
                height: Cn,
                columns: Ho,
                rows: l.length,
                getCellContent: _n,
                onCellsEdited: sr,
                keybindings: ji,
                provideEditor: Yo,
                ...en,
                onCellActivated: cr,
                getCellsForSelection: !0,
                getStickyRowAncestors: Et,
                getStickyRowPush: Kt,
                gridSelection: Qe,
                onGridSelectionChange: dr,
                theme: Io,
                tableOutline: $e,
                onVisibleRegionChanged: (e, o, t, n) => {
                  Fn.current = {
                    x: e.x,
                    y: e.y,
                    width: e.width,
                    height: e.height,
                    freezeRegions: n == null ? void 0 : n.freezeRegions
                  };
                  const r = ne.current;
                  if (r) {
                    const s = Re(r.row, r.colKey);
                    s ? (s.x !== r.bounds.x || s.y !== r.bounds.y || s.width !== r.bounds.width || s.height !== r.bounds.height) && ht({ ...r, bounds: s }) : N({ restoreFocus: !1 });
                  }
                  on(), we((s) => s && null);
                },
                rowHeight: dt,
                ...ve ? {
                  getRowDetailHeight: qt,
                  getRowDetailKey: xe,
                  renderRowDetail: _o,
                  onRowDetailHeights: No,
                  detailLayoutRevision: $o
                } : {},
                headerHeight: ft,
                drawHeader: ir,
                drawCell: rr,
                ...ze ? { onColumnMoved: tr } : {},
                ...Ye ? { onColumnProposeMove: nr } : {},
                ...Me ? { onColumnResize: er } : {},
                onCellClicked: lr,
                onItemHovered: or,
                onCellContextMenu: ur,
                customRenderers: fr,
                editOnType: !0,
                rangeSelect: "rect",
                cellActivationBehavior: "double-click",
                fillHandle: Ue && !g,
                portalElementRef: Xe,
                overlayBridge: zo ?? void 0,
                minColumnWidth: 1,
                maxColumnWidth: 1e4,
                overscrollY: A,
                freezeColumns: tt,
                smoothScrollX: gn,
                smoothScrollY: gn,
                ...$t ? { rowMarkers: $t } : {},
                ...at ? {
                  trailingRowOptions: { hint: Ao ?? "Add row", sticky: hn },
                  onRowAppended: () => {
                    at();
                  }
                } : {}
              }
            ) : /* @__PURE__ */ k("div", { style: { height: Cn } })
          }
        ),
        /* @__PURE__ */ k("div", { "aria-live": "polite", "data-glide-annotation-live": "", style: xo, children: jn.items.length > 0 ? `${qn ? `${qn}: ` : ""}${jn.text}` : "" }),
        /* @__PURE__ */ k("div", { "aria-live": "polite", "aria-atomic": "true", "data-glide-action-live": "", style: xo, children: bt.announcement }),
        yr && Ce && /* @__PURE__ */ xt(
          "button",
          {
            type: "button",
            "data-glide-peek-trigger": "",
            "aria-label": vr,
            style: {
              position: "fixed",
              left: Qn.x,
              top: Qn.y,
              zIndex: 9998
            },
            className: "inline-flex items-center gap-1 rounded-md border border-[color:var(--ui-border-strong)] bg-[var(--ui-panel-bg)] px-2 py-1 text-[11px] font-semibold text-[color:var(--ui-text-strong)] shadow-lg transition-colors hover:bg-[var(--ui-card-hover)] active:bg-[var(--ui-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--ui-accent-solid)]",
            onPointerDown: (e) => e.stopPropagation(),
            onClick: (e) => {
              e.stopPropagation(), Q != null && z && pt(Q, z, "pinned");
            },
            children: [
              /* @__PURE__ */ k(so, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
              "Preview"
            ]
          }
        ),
        /* @__PURE__ */ xt(
          fo,
          {
            open: !!b && !!sn,
            anchorRect: b ? { left: b.bounds.x, top: b.bounds.y, width: b.bounds.width, height: b.bounds.height } : null,
            anchorRef: _e,
            label: mr,
            interactive: (b == null ? void 0 : b.mode) === "pinned",
            onClose: () => N({ restoreFocus: !0 }),
            dataAttr: "data-glide-peek",
            testId: "glide-peek-overlay",
            panelRef: Mt,
            mode: be,
            children: [
              Yn.items.length > 0 && /* @__PURE__ */ k("div", { className: sn ? "mb-2 border-b border-[color:var(--ui-border)] pb-2" : "", children: /* @__PURE__ */ k(ho, { summary: Yn, compact: !0 }) }),
              sn
            ]
          }
        ),
        /* @__PURE__ */ k(
          fo,
          {
            open: !!fe && !b,
            anchorRect: fe ? {
              left: fe.bounds.x,
              top: fe.bounds.y,
              width: fe.bounds.width,
              height: fe.bounds.height
            } : null,
            anchorRef: _e,
            label: `Annotations for ${xr}`,
            interactive: !1,
            dataAttr: "data-glide-annotation-hover",
            role: "tooltip",
            mode: be,
            children: fe && /* @__PURE__ */ k(ho, { summary: fe.summary, compact: !0 })
          }
        ),
        /* @__PURE__ */ xt(
          Vr,
          {
            open: !!ae,
            x: (ae == null ? void 0 : ae.x) ?? 0,
            y: (ae == null ? void 0 : ae.y) ?? 0,
            onClose: () => De(null),
            theme: be,
            children: [
              Vn && /* @__PURE__ */ xt(Sr, { children: [
                /* @__PURE__ */ k(
                  wt,
                  {
                    onClick: () => {
                      const e = Vn;
                      De(null), pt(e.row, e.colKey, "pinned");
                    },
                    icon: /* @__PURE__ */ k(so, { className: "w-3.5 h-3.5" }),
                    children: "Preview"
                  }
                ),
                /* @__PURE__ */ k(go, {})
              ] }),
              /* @__PURE__ */ k(wt, { onClick: () => void $n(), icon: /* @__PURE__ */ k(Rr, { className: "w-3.5 h-3.5" }), disabled: !cn, children: "Copy" }),
              /* @__PURE__ */ k(wt, { onClick: () => void zn(), icon: /* @__PURE__ */ k(Gr, { className: "w-3.5 h-3.5" }), disabled: g || Oe, children: "Paste" }),
              /* @__PURE__ */ k(wt, { onClick: ar, icon: /* @__PURE__ */ k(Ir, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !cn || g, children: "Clear" }),
              /* @__PURE__ */ k(go, {}),
              /* @__PURE__ */ k(wt, { onClick: () => void Wn(), icon: /* @__PURE__ */ k(Lr, { className: "w-3.5 h-3.5 text-[color:var(--ui-text-faint)]" }), disabled: !cn || g, children: "Cut" })
            ]
          }
        )
      ]
    }
  ) });
};
export {
  al as GLIDE_ANNOTATION_FILL_GUARD,
  ul as GLIDE_ANNOTATION_KINDS,
  uo as GLIDE_ANNOTATION_LANE,
  dl as GLIDE_ANNOTATION_SEVERITIES,
  $r as GLIDE_DEFAULT_FONT_SIZE,
  Kr as GLIDE_DEFAULT_HEADER_HEIGHT,
  Nr as GLIDE_DEFAULT_ROW_HEIGHT,
  fl as GLIDE_FOCUS_QUIET_FILL,
  Il as GLIDE_KEYBOARD_MARGIN_PX,
  hl as GlideAnnotationIcon,
  ho as GlideAnnotationSummaryView,
  fo as GlidePeekOverlay,
  rl as GlideSheet,
  gl as GlideTableSection,
  cl as GridCellKind,
  kl as PENDING_DRAFT_ROW_FLAG,
  El as PENDING_DRAFT_ROW_KEY,
  ml as RowDisclosureButton,
  Tl as composePendingDraftRows,
  di as createGlideOverlayBridge,
  pl as createPendingDraftRows,
  Yr as drawGlideAnnotationLane,
  bl as formatGlideAnnotationCount,
  yl as glideAnnotationColor,
  vl as glideAnnotationLaneGeometry,
  xl as glideAnnotationSeverity,
  ni as glideCellActionLabels,
  zr as glideFocusQuietFill,
  ei as glideHeaderChrome,
  Ll as glideKeyboardBand,
  Ol as glideKeyboardRevealDelta,
  Jr as glideRowCap,
  _r as glideVerticalMetrics,
  Ur as isGlideFocusQuietRow,
  Sl as isPendingDraftRow,
  Wr as mountGlideEditorLayer,
  wl as normalizeGlideAnnotationCount,
  Fl as normalizePendingDraftValidation,
  Pl as pendingDraftActionCell,
  Ml as pendingDraftKeyOf,
  po as pendingDraftRowPalette,
  _l as pendingDraftRowTheme,
  Nl as pendingDraftTextCell,
  Dl as resolveGlideActionKey,
  Xr as resolveGlideFocusRow,
  Bl as scrollPageToReveal,
  Kl as seededTextCell,
  $l as staticCell,
  Bt as summarizeGlideAnnotations,
  Al as summarizePendingDraftIssues,
  Wl as textCell,
  oi as useGlideCellActionFocus,
  mo as withGlideActionFocus,
  Rl as withGlideCellSelectable,
  Ul as withGlideCellTint,
  pi as wrapGlyphGroupActivation
};
