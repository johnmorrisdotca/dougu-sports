import { drawn, ellipse, poly, rect } from "./gear.core.ts";

/**
 * A padded boxing glove with an attached thumb and a wrist cuff.
 * @example
 * ```ts
 * import { GEAR_BOXING_GLOVE } from "@johnmorrisdotca/dougu-sports/gear/gear.combat";
 * console.log(GEAR_BOXING_GLOVE.id, GEAR_BOXING_GLOVE.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const GEAR_BOXING_GLOVE = /* @__PURE__ */ drawn("gear:boxing-glove", "Boxing glove", "ボクシンググローブ", "Gant de boxe", {
  main: "#c52e3c",
  accent: "#731d2a",
  parts: [
    { d: "M20 46C16 42 12 35 12 26c0-9 6-17 16-19 12-3 23 2 26 12 4 13-2 25-13 30z", fill: "$main" },
    { d: "M16 28c3-5 10-3 12 2 2 4 0 7-3 10l4 7-9 3c-3-3-4-6-7-10-3-4-3-9 3-12z", fill: "$main", shade: 0.65 },
    { d: "M19 45q11 2 24 0l2 11q0 3-3 3H20q-3 0-3-3z", fill: "$accent", cyl: 0.5 },
    { d: "M20 53h22", stroke: "#ebadb1", w: 1, line: "none" },
    { d: "M17 22q5-10 20-11", stroke: "#9a1d2d", w: 0.8, line: "none" },
    { d: "M21 19q8-10 22-6-10-1-20 10z", fill: "#fff", op: 0.14, fx: true },
  ],
});

/**
 * An open-finger MMA glove with a knuckle pad and wrist strap.
 * @example
 * ```ts
 * import { GEAR_MMA_GLOVE } from "@johnmorrisdotca/dougu-sports/gear/gear.combat";
 * console.log(GEAR_MMA_GLOVE.id, GEAR_MMA_GLOVE.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const GEAR_MMA_GLOVE = /* @__PURE__ */ drawn("gear:mma-glove", "MMA glove", "総合格闘技グローブ", "Gant de MMA", {
  main: "#285d9a",
  accent: "#536c8b",
  parts: [
    { d: "M11 35q-4-6 1-10l6-5 5 5-7 14z", fill: "$accent" },
    { d: "M17 22v-9q0-3 4-3t4 3v4M26 17V9q0-3 4.25-3t4.25 3v7M35.5 16.5V10q0-3 4-3t4 3v8M44.5 18.5V15q0-3 3.5-3t3.5 3v6.5", stroke: "$accent", w: 1.7 },
    { d: "M17 14q4 2 8 0M26 10q4.25 2 8.5 0M35.5 11q4 2 8 0M44.5 16q3.5 2 7 0", stroke: "$accent", w: 1.4 },
    { d: "M16 23q7-8 17-8 12-1 20 8l-3 11q-2 6-8 10l-22 2q-1-7-5-13-3-6 1-10z", fill: "$main" },
    { d: "M17 27q17-7 33-3", stroke: "#a0c3ed", w: 1.2 },
    { d: "M19 43q14 1 25-1l2 13q1 3-3 3H21q-3 0-3-3z", fill: "$accent", cyl: 0.5 },
    { d: "M23 50h19", stroke: "#96b1cc", w: 1, line: "none" },
  ],
});

/**
 * A wrestling mat with a circular competition area and an orange passivity band.
 * @example
 * ```ts
 * import { GEAR_WRESTLING_MAT } from "@johnmorrisdotca/dougu-sports/gear/gear.combat";
 * console.log(GEAR_WRESTLING_MAT.id, GEAR_WRESTLING_MAT.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const GEAR_WRESTLING_MAT = /* @__PURE__ */ drawn("gear:wrestling-mat", "Wrestling mat", "レスリングマット", "Tapis de lutte", {
  main: "#427fb7",
  accent: "#ee852f",
  parts: [
    { d: "M4 16 15 46H60v3H15L4 19z", fill: "#234467", line: "none" },
    { d: poly([4, 16], [49, 16], [60, 46], [15, 46]), fill: "$main", shade: 0.6 },
    { d: ellipse(32, 31, 16.875, 11.25), t: "matrix(1 0 .3667 1 -11.37 0)", fill: "$accent", shade: 0.3 },
    { d: ellipse(32, 31, 13.125, 8.75), t: "matrix(1 0 .3667 1 -11.37 0)", fill: "#183756", shade: 0.4 },
    { d: ellipse(32, 31, 1.875, 1.25), t: "matrix(1 0 .3667 1 -11.37 0)", stroke: "$accent", w: 1 },
  ],
});

/**
 * A professional wrestling ring with three ropes and padded corner posts.
 * @example
 * ```ts
 * import { GEAR_WRESTLING_RING } from "@johnmorrisdotca/dougu-sports/gear/gear.combat";
 * console.log(GEAR_WRESTLING_RING.id, GEAR_WRESTLING_RING.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const GEAR_WRESTLING_RING = /* @__PURE__ */ drawn("gear:wrestling-ring", "Pro wrestling ring", "プロレスのリング", "Ring de lutte professionnelle", {
  main: "#38587a",
  accent: "#bc4650",
  parts: [
    { d: poly([4, 40], [32, 26], [60, 40], [60, 49], [32, 62], [4, 49]), fill: "$main" },
    { d: poly([4, 40], [32, 26], [60, 40], [32, 54]), fill: "#d8dde7", shade: 0.5 },
    { d: "M7 34 32 22 57 34M7 28 32 16 57 28M7 22 32 10 57 22", stroke: "$main", w: 1.45 },
    { d: rect(30, 7, 4, 22, 1.5), fill: "$accent", cyl: 0.65 },
    { d: "M7 34 32 46 57 34M7 28 32 40 57 28M7 22 32 34 57 22", stroke: "$accent", w: 1.55 },
    { d: rect(5, 19, 4, 25, 1.5), fill: "$accent", cyl: 0.65 },
    { d: rect(55, 19, 4, 25, 1.5), fill: "$accent", cyl: 0.65 },
    { d: rect(30, 31, 4, 25, 1.5), fill: "$accent", cyl: 0.65 },
  ],
});
