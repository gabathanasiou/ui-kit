"use client";
const u = [
  "editable",
  "calculated",
  "read-only",
  "structural",
  "action"
], s = ["none", "cell", "row"], l = "cell";
function r(e) {
  return e === "none" || e === "cell" || e === "row" ? e : l;
}
function c(e) {
  return r(e) !== "none";
}
function d(e, t, n, i) {
  if (!t) return !1;
  const a = r(e);
  return a === "none" ? !1 : a === "cell" ? t[0] === n && t[1] === i : t[1] === i;
}
function f(e) {
  return (e == null ? void 0 : e.selectable) !== !1;
}
function R(e, t) {
  return { ...e, selectable: t };
}
function o(e, t) {
  const n = e == null ? void 0 : e.glideRole;
  return n === "structural" || n === "action" || n === "calculated" || n === "read-only" ? n : !t.gridReadOnly && t.columnEditable && (e == null ? void 0 : e.readonly) !== !0 ? "editable" : "read-only";
}
function b(e, t) {
  return o(e, t) === "editable";
}
function g(e) {
  return e === "editable";
}
function E(e) {
  return e !== "action";
}
function G(e) {
  return e === "editable";
}
function w(e) {
  switch (e) {
    case "calculated":
      return "Calculated value";
    case "read-only":
      return "Read-only";
    case "structural":
      return "Heading";
    case "action":
      return "Action";
    default:
      return;
  }
}
function y(e, t) {
  return { ...e, glideRole: t };
}
function C(e) {
  const t = e == null ? void 0 : e.glideRole;
  return t === "editable" || t === "calculated" || t === "read-only" || t === "structural" || t === "action" ? t : void 0;
}
function D(e, t) {
  return { ...e, glideHoverMode: r(t) };
}
export {
  l as D,
  u as G,
  s as a,
  c as b,
  g as c,
  G as d,
  w as e,
  E as f,
  C as g,
  d as h,
  b as i,
  f as j,
  R as k,
  D as l,
  r as n,
  o as r,
  y as w
};
