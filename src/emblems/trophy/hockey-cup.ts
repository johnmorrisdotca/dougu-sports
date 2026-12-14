// A tall silver cup: a flared bowl on a short stem and a collar, a bell that widens over a stack of bands, each a little wider than the one above, and a dark foot. Drawn for this package; it is a
// generic cup and carries no name, mark or engraving.
import { defineLathe } from "../emblem.lathe.ts";

/**
 * A tall silver cup: a small bowl on a collar over a tall tiered barrel of widening bands.
 * @example
 * ```ts
 * import { TROPHY_HOCKEY_CUP } from "@johnmorrisdotca/dougu-sports";
 * console.log(TROPHY_HOCKEY_CUP.id, TROPHY_HOCKEY_CUP.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const TROPHY_HOCKEY_CUP = /* @__PURE__ */ defineLathe("trophy:hockey-cup", "Banded silver cup", "段付きの銀カップ", "Coupe d'argent à bandes", "ours", {
  metal: "silver",
  box: "-0.4 -0.8 64.8 64.8",
  turnBox: "-8.8 -9.2 81.6 81.6",
  tones: { dark: "#2b2f36" },
  solids: [
    {
      open: true,
      p: [
        [3, 11.4, 1], [6, 10.6], [9.5, 6.6], [12, 4.4, 1],
        [13.4, 3.8, 1], [13.4, 5.6, 1], [15, 5.6, 1], [15, 4.4, 1], [17.4, 4.6, 1], [17.4, 5.8, 1],
        [19.4, 6], [22.6, 7.3], [25.6, 8.2, 1],
        [25.6, 10.4, 1], [30.8, 10.4, 1], [30.8, 10.9, 1], [36.2, 10.9, 1], [36.2, 11.4, 1], [41.6, 11.4, 1], [41.6, 11.9, 1], [47, 11.9, 1], [47, 12.4, 1], [52.4, 12.4, 1],
        [52.4, 13.6, 1, "dark"], [58, 13.6, 1, "dark"],
      ],
      decor: [["mer", 4.5, 10, 14]],
    },
  ],
  plate: { y0: 52.4, y1: 58, tone: "dark" },
});
