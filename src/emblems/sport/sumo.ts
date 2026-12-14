// Sumo: a pictogram of two rikishi in the shikiri, the crouch they face each other in before the charge, on the edge of the ring, drawn for this package, in a 64 by 64 box. The metal style paints its main
// shapes with a grey sheet, the line style draws one outline.
import { defineIcon } from "../emblem.shapes.ts";

/**
 * Sumo.
 * @example
 * ```ts
 * import { SPORT_SUMO } from "@johnmorrisdotca/dougu-sports";
 * console.log(SPORT_SUMO.id, SPORT_SUMO.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const SPORT_SUMO = /* @__PURE__ */ defineIcon("sport:sumo", "Sumo", "相撲", "Sumo", "ours", {
  box: "-0.7 0 65.3 65.3",
  metal: "flat",
  ink: true,
  front: [
    ["m", "M21.8 22.5L19.8 21.4L18.5 21.8L17.7 22.9L17.7 24.8L19.2 26.2L19.5 29.6L18.2 30.2L17.1 32.1L13.5 32.8L11.8 33.6L9.1 36L8.2 37.6L7.4 40.9L8.1 44.1L6.6 46.2L4.6 57.9L3.6 59.2L3.8 60.8L4.6 61.6L11.9 61.9L13.7 60.8L14 59.7L13.4 58.2L12.4 57.7L10.5 57.6L11.4 51.7L17.6 55.6L18 60.3L19 61.6L25.4 61.9L27.2 60.8L27.5 59.7L26.9 58.2L25.9 57.7L23.7 57.6L23.3 54.7L24.5 51.8L26.1 52.3L28.2 51.4L28.8 50.5L28.9 48.7L26.3 36L23.8 32.6L26 32.3L27.6 31.1L28.7 29.5L29 26.4L28.2 24.6L26 22.6L24.1 22.3ZM23.3 48.6L23 48.2L23.8 47.6Z"],
    ["m", "M42.2 22.5L44.2 21.4L45.5 21.8L46.3 22.9L46.3 24.8L44.8 26.2L44.5 29.6L45.8 30.2L46.9 32.1L50.5 32.8L52.2 33.6L54.9 36L55.8 37.6L56.6 40.9L55.9 44.1L57.4 46.2L59.4 57.9L60.4 59.2L60.2 60.8L59.4 61.6L52.1 61.9L50.3 60.8L50 59.7L50.6 58.2L51.6 57.7L53.5 57.6L52.6 51.7L46.4 55.6L46 60.3L45 61.6L38.6 61.9L36.8 60.8L36.5 59.7L37.1 58.2L38.1 57.7L40.3 57.6L40.7 54.7L39.5 51.8L37.9 52.3L35.8 51.4L35.2 50.5L35.1 48.7L37.7 36L40.2 32.6L38 32.3L36.4 31.1L35.3 29.5L35 26.4L35.8 24.6L38 22.6L40 22.3ZM40.7 48.6L41 48.2L40.2 47.6Z"],
    ["k", "M8 44.2L7.5 47.6L21.4 51.5L22.6 51.3L23.4 50.3L23.2 49L22.2 48.3Z"],
    ["k", "M56 44.2L56.5 47.6L42.6 51.5L41.4 51.3L40.6 50.3L40.8 49L41.8 48.3Z"],
    ["b", "M2 62.8H62"],
  ],
});
