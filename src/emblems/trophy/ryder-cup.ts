// The display trophy in JoeSchilp's 2025 photograph gives the bowl, stem and tiered base.
// The Scottish Government's 2014 photograph confirms the handles and golfer finial. The golfer
// is simplified to a small figure and club. The bands are plain for optional engraving.
import { defineLathe } from "../emblem.lathe.ts";

/**
 * The Ryder Cup: a gold lidded bowl with loop handles, a golfer finial and a tiered base.
 * @example
 * ```ts
 * import { TROPHY_RYDER_CUP } from "@johnmorrisdotca/dougu-sports/trophy/ryder-cup";
 * console.log(TROPHY_RYDER_CUP.id, TROPHY_RYDER_CUP.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const TROPHY_RYDER_CUP = /* @__PURE__ */ defineLathe("trophy:ryder-cup", "Ryder Cup", "ライダーカップ", "Coupe Ryder", "ours", {
  metal: "gold",
  turnBox: "-3.2 0 70.4 70.4",
  tones: { gilt: "#e8b54a", band: "#b77a2d", wood: "#8f4a24" },
  tilt: 6,
  solids: [
    { at: [1.1, 90], lean: [0.15, 90, 12], p: [[5.8, 0.65], [7.2, 1.2], [9, 0.85], [10.4, 0.8, 1]] },
    { at: [0.45, -90], p: [[9.7, 0.55], [11.5, 0.45], [12.1, 0.75, 1]] },
    { at: [1.3, 90], p: [[9.7, 0.55], [11.5, 0.45], [12.1, 0.75, 1]] },
    {
      p: [
        [12, 2.6, 1], [12.9, 2.6, 1], [13.2, 2.1], [14, 3.2], [15.2, 5.5], [16.1, 8.7],
        [16.6, 9.2, 1], [17.6, 9.1, 1], [18, 8.7, 1], [19.6, 8.4], [21.3, 7.3],
        [22.8, 5.4], [23.5, 2.5], [24.4, 1.2, 1], [25.2, 2.2], [26.1, 2.8, 1],
        [27.3, 2.3], [28, 1.4], [29.3, 1.65], [30.5, 1.25], [33.4, 0.9],
        [38, 0.85], [39.3, 1.4], [40.4, 2.2], [41.2, 2.8], [42.2, 4.8],
        [43.3, 6.1, 1], [45.7, 6.1, 1, "band"], [46.3, 6.5, 1], [47.1, 7.4, 1],
        [50.7, 7.4, 1, "band"], [51.3, 8, 1], [52.1, 8.7, 1], [56.6, 8.7, 1, "band"],
        [57.2, 9.3, 1], [58.7, 9.8, 1, "wood"], [60, 9.8, 1, "wood"],
      ],
      decor: [["ring", 17.1], ["ring", 19.2], ["ring", 26.2], ["ring", 41.7], ["ring", 43.4], ["ring", 47.4], ["ring", 52.4]],
    },
  ],
  handles: [
    { a: 90, w: 0.65, pts: [[8.7, 17.4], [11.8, 17.6], [13.7, 16], [14.1, 17.7], [12.9, 20.3], [9.5, 22.4], [6.8, 22.6]] },
    { a: -90, w: 0.65, pts: [[8.7, 17.4], [11.8, 17.6], [13.7, 16], [14.1, 17.7], [12.9, 20.3], [9.5, 22.4], [6.8, 22.6]] },
    { a: 90, w: 1, pts: [[0.8, 6.7], [0, 5.1], [-1.2, 4.4]], tone: "gilt" },
    { a: 90, w: 0.32, pts: [[-1.2, 4.4], [-3, 8], [-3.9, 9.3], [-4.5, 9.3]], tone: "band" },
  ],
  balls: [{ kind: "plain", cy: 5.25, r: 0.82, fwd: 1.55, dir: 90, tone: "gilt" }],
  plate: { y0: 52.7, y1: 56, tone: "band" },
});
