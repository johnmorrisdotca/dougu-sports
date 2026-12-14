// The 3x3 basketball: two-tone, orange above and charcoal below, the size of a 6 and the weight of a 7. Our own two-tone scheme; the rules fix the size and the weight.
import { defineBall } from "./ball.engine.ts";
import { basketballSpec } from "./ball.basketball.ts";

/**
 * The Basketball, 3x3 emblem (3x3バスケットボール in Japanese): id `ball:basketball-3x3`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_BASKETBALL_3X3 } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_BASKETBALL_3X3.id, BALL_BASKETBALL_3X3.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_BASKETBALL_3X3 = /* @__PURE__ */ defineBall({
  id: "ball:basketball-3x3",
  en: "Basketball, 3x3",
  ja: "3x3バスケットボール", fr: "Ballon de basketball 3x3",
  size: { extentMm: 232.4, diameterMm: 232.4, circumferenceMm: 730.0, massG: [580, 620], rule: "FIBA 3x3 Equipment & Software Appendix to the 3x3 Official Rules (December 2024), section 5.7 and Table 1", note: "Table 1 gives a circumference of 720 to 740 mm and a mass of 580 to 620 g. Diameter worked out from the middle of the circumference range." },
  spec: basketballSpec("#e0701f", "#2b2d33"),
});
