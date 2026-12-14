// The original NBA championship trophy, measured on the Hall of Fame display photograph. The wide bowl is about four-fifths as wide as the trophy is high.
// The rim relief is suggested by raised beads, the angular wooden base has four rows of blank plates, and the separate figured decoration is simplified.
import { defineLathe } from "../emblem.lathe.ts";
import { LATHE_EXTRAS } from "../lathe.extras.ts";

/**
 * The Walter A. Brown Trophy: a wide silver bowl above a wood pedestal of four rows of champion plates.
 * @example
 * ```ts
 * import { TROPHY_WALTER_A_BROWN_TROPHY } from "@johnmorrisdotca/dougu-sports";
 * console.log(TROPHY_WALTER_A_BROWN_TROPHY.id, TROPHY_WALTER_A_BROWN_TROPHY.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const TROPHY_WALTER_A_BROWN_TROPHY = /* @__PURE__ */ defineLathe("trophy:walter-a-brown-trophy", "Walter A. Brown Trophy", "ウォルター・ブラウン杯", "Trophée Walter A. Brown", "ours", {
  metal: "silver",
  tones: { wood: "#533326", plate: "#a29a87" },
  tilt: 11,
  lineWidth: 1.35,
  box: "-1.3 -1.6 66.6 66.6",
  turnBox: "-16 -18.7 96 96",
  extras: LATHE_EXTRAS,
  solids: [
    {
      open: true,
      p: [[4.2, 22.9, 1], [6, 23.3], [12.7, 22.5], [14, 22.3, 1], [14.5, 22.7, 1], [15.4, 22.2, 1],
        [21, 20.6], [25, 18.1], [28.3, 14.9], [30.2, 11.3], [31.2, 8.7, 1], [33.1, 8.5, 1],
        [34.4, 10.4], [36.7, 11.8], [38.2, 10.8, 1]],
      decor: [["pills", 22.6, 16, 4, 2.5, "main"], ["ring", 14], ["mer", 25, 31.2, 36], ["mer", 34, 37.7, 34]],
    },
    {
      sides: 8,
      tone: "wood",
      p: [[37.5, 11.4, 1], [43.7, 12.5, 1], [49.6, 13.8, 1], [55.3, 15.1, 1], [61, 16.3, 1]],
      decor: Array.from({ length: 8 }, (_, face) => [
        ["panel", face, 38, 43.1, 0.055, 0.945, "plate"],
        ["panel", face, 43.9, 49, 0.055, 0.945, "plate"],
        ["panel", face, 49.8, 54.7, 0.055, 0.945, "plate"],
        ["panel", face, 55.5, 60.7, 0.055, 0.945, "plate"],
      ] as const).flat(),
    },
  ],
  plate: { y0: 55.5, y1: 60.7, face: 0, tone: "plate" },
});
