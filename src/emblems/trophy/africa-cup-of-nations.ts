// The 2002 Africa Cup of Nations trophy, measured on the 2021 final's display and presentation photographs. The globe, the ring of small balls,
// the fluted gold support and the blue stone foot are separate parts. The globe shows a simplified geographic coast and the bands are left plain.
import { lonLat, rotation } from "../ball/ball.math.ts";
import { regionPath } from "../ball/ball.region.ts";
import { defineLathe } from "../emblem.lathe.ts";

const RAD = Math.PI / 180;
// Selected points on the shoreline, in longitude and latitude, read from Natural Earth's public-domain 1:110m land data.
const AFRICAN_COAST = [
  [10, 37], [0, 36], [-6, 36], [-13, 28], [-17, 15], [-15, 10], [-8, 5], [3, 6], [9, 4], [9, -1], [13, -9],
  [13, -17], [15, -26], [18, -34], [25, -34], [33, -28], [35, -23], [40, -15], [41, -3], [51, 11],
  [44, 11], [43, 15], [38, 18], [33, 28], [32, 31], [25, 31], [19, 31], [11, 33],
].map(([lon, lat]) => lonLat((lon - 16) * RAD, lat * RAD));

/**
 * The Africa Cup of Nations trophy introduced in 2002: a gold globe on a fluted support over a blue base.
 * @example
 * ```ts
 * import { TROPHY_AFRICA_CUP_OF_NATIONS } from "@johnmorrisdotca/dougu-sports";
 * console.log(TROPHY_AFRICA_CUP_OF_NATIONS.id, TROPHY_AFRICA_CUP_OF_NATIONS.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const TROPHY_AFRICA_CUP_OF_NATIONS = /* @__PURE__ */ defineLathe("trophy:africa-cup-of-nations", "Africa Cup of Nations", "AFCON優勝杯", "Coupe d'Afrique des nations", "ours", {
  metal: "gold",
  tones: { stone: "#263c68" },
  tilt: 5,
  turnBox: "-3.6 0 71.1 71.1",
  lineWidth: 1.35,
  solids: [
    {
      p: [[15.6, 11.6, 1], [17.7, 11.8, 1], [21, 10.3], [25, 8.4], [29.5, 6.3], [34.4, 3.9], [36, 3.6, 1],
        [36.4, 4.3], [37.4, 4.5], [38.3, 4.2], [38.5, 3.5, 1], [43, 3.6], [47.5, 4.4], [52, 5.7], [54.1, 6.8, 1],
        [54.2, 7.7, 1, "stone"], [56.2, 8.5, 1], [56.3, 8.6, 1, "main"], [58.2, 9.4, 1], [58.3, 9.5, 1, "stone"], [61, 10.1, 1]],
      decor: [["dots", 16.2, 14, 3.5], ["mer", 17.7, 35.6, 12], ["mer", 38.5, 54, 12]],
    },
  ],
  balls: [{ kind: "plain", cy: 13.2, r: 10.4, under: true }],
  ballExtras: ({ ball, cx, cy, yaw, elevation, line, tone }) => {
    const rot = rotation(yaw * RAD, (elevation - 20) * RAD, 0);
    const coast = regionPath({ cx, cy, ox: cx, oy: cy, axes: [1, 1, 1], rot, k: ball.r, w: rot[2], wl: 1, rz: rot[2], point: undefined }, AFRICAN_COAST);
    return coast === "" ? "" : `<path d="${coast}" fill="${line ? "none" : tone().deep}" fill-rule="evenodd" stroke-width=".55"/>`;
  },
  plate: { y0: 56.3, y1: 58.2 },
});
