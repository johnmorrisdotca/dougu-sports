// The 2023 NWSL Championship trophy. The Kansas City lift shows the whole profile and the plinth, and the Gotham ceremony shows the ribbons and ball close up.
// The base is about 36 percent of the full height across, the ball about 29 percent. The ribbons are simplified to four swept strips, with generic soccer-ball panels and a plain engraving band.
import { defineLathe } from "../emblem.lathe.ts";
import { LATHE_SCULPT } from "../lathe.sculpt.ts";

/**
 * The NWSL Championship Trophy: a silver ball held aloft by twisting silver and gold ribbons.
 * @example
 * ```ts
 * import { TROPHY_NWSL_CHAMPIONSHIP_TROPHY } from "@johnmorrisdotca/dougu-sports";
 * console.log(TROPHY_NWSL_CHAMPIONSHIP_TROPHY.id, TROPHY_NWSL_CHAMPIONSHIP_TROPHY.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const TROPHY_NWSL_CHAMPIONSHIP_TROPHY = /* @__PURE__ */ defineLathe("trophy:nwsl-championship-trophy", "NWSL Championship Trophy", "NWSL優勝トロフィー", "ours", {
  metal: "silver",
  tones: { gilt: "#c99d44", panel: "#6d767e" },
  tilt: 8,
  lineWidth: 1.2,
  turnBox: "-3.8 0 71.5 71.5",
  solids: [
    { p: [[54.5, 8.7, 1], [55.4, 9.3, 1], [56, 9.3, 1], [56.5, 9.8, 1], [60, 10.4, 1], [61, 10.4, 1]] },
  ],
  balls: [{ kind: "soccer", cy: 11.8, r: 8.4, seam: "panel" }],
  sculptor: LATHE_SCULPT,
  parts: [
    { kind: "ribbon", tone: "gilt", steps: 18, pts: [[6.2, 55, 4.1, 10, 1.8], [6.4, 45, 4, 15, 2.0], [5.4, 36, 4.1, 28, 2.2], [2.6, 28, 4.9, 39, 2.4], [-1.6, 22, 5.4, 42, 1.9], [-5.4, 17, 5.4, 52, 1.1], [-7.5, 13.5, 3.6, 72, 0.4]] },
    { kind: "ribbon", tone: "gilt", steps: 18, under: true, pts: [[-6.2, 55, -4.1, 10, 1.8], [-6.4, 45, -4, 15, 2.0], [-5.4, 36, -4.1, 28, 2.2], [-2.6, 28, -4.9, 39, 2.4], [1.6, 22, -5.4, 42, 1.9], [5.4, 17, -5.4, 52, 1.1], [7.5, 13.5, -3.6, 72, 0.4]] },
    { kind: "ribbon", steps: 18, pts: [[-6.6, 55, 3.1, -15, 1], [-6.5, 45, 3.2, -13, 1.25], [-5.5, 36, 3.6, -20, 1.12], [-3.4, 28, 4, -28, 0.9], [0.9, 22, 4.8, -34, 0.85], [5.3, 17, 4.8, -54, 0.65], [7.2, 14, 3.9, -68, 0.38]] },
    { kind: "ribbon", steps: 18, under: true, pts: [[6.6, 55, -3.1, -15, 1], [6.5, 45, -3.2, -13, 1.25], [5.5, 36, -3.6, -20, 1.12], [3.4, 28, -4, -28, 0.9], [-0.9, 22, -4.8, -34, 0.85], [-5.3, 17, -4.8, -54, 0.65], [-7.2, 14, -3.9, -68, 0.38]] },
  ],
  plate: { y0: 56.5, y1: 60 },
});
