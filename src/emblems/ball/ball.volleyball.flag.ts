// Volleyballs in national colours: the 18-panel indoor ball (six groups of three strips) with its panels in the colours of a country's flag, three colours to a ball. They are only colours: no flag is drawn,
// no crest or federation's mark, and the ball is the indoor ball of the FIVB's rule. `colors` takes any three colours for any of them, and `ball:volleyball-colours` is the same ball with colours of your own.
import { type BallSpec, defineBall } from "./ball.engine.ts";
import { ON_A_CORNER, panels18 } from "./ball.family.panelled.ts";
import { BALL_VOLLEYBALL } from "./ball.volleyball.ts";

const WHITE = "#f6f4ee";
type Trio = readonly [string, string, string];

/**
 * How one country's ball is laid out. `panels` is 18 letters, `a`, `b` or `c` for the first, second or third colour, three to each of the cube's six faces in the order of `paintEach18` (+z, -z, +x, -x, +y, -y), the strips of a face
 * from one edge to the other. `corner` stands the ball on a corner of its cube, so three faces make the top and three the bottom and it turns about that corner.
 * The layouts differ in where the colours sit, not only in which they are, so that two balls with alike colours (white and red, or red, white and blue) still look different at 16 pixels.
 */
export interface VolleyballPlan {
  readonly colours: Trio;
  readonly panels: string;
  readonly corner?: boolean;
}

const plan = (colours: Trio, faces: string, corner = false): VolleyballPlan => ({ colours, panels: faces.replace(/ /g, ""), corner });

/** The national balls: colours and layout of each, by the id's last word. */
export const VOLLEYBALL_PLANS = {
  // Three colours in turn, as before: the middle strips of two faces and the outer strips of the others.
  brazil: plan(["#009c3b", "#ffdf00", "#002776"], "aba bcb cac aca bab cbc"),
  // White with one band of crimson: the three strips of the front face run from the top round the side as one broad sash; the dark red is a thin shadow strip on each side of it.
  japan: plan([WHITE, "#bc002d", "#7d0020"], "baa aab aba aba bab aca"),
  // Red with a white pale down the middle, like the flag: the white middle strips of the front and the back, red everywhere else, the dark red on the two ends.
  canada: plan(["#d52b1e", WHITE, "#9b1c14"], "aba aba aaa aaa ccc ccc"),
  // A navy field of two faces (the canton), the other four faces in red and white stripes.
  usa: plan(["#b22234", WHITE, "#3c3b6e"], "aba bab ccc ccc aba bab"),
  // The flag's green, white and red in three bands round the ball: green on one side, white across the front and red on the other.
  italy: plan(["#009246", WHITE, "#ce2b37"], "abc cba ccc aaa bbb bbb"),
  // White above and red below, as the flag is cut: the three faces round the top corner white, the three round the bottom red.
  poland: plan([WHITE, "#dc143c", "#9b1030"], "aaa bcb aaa bcb aaa bcb", true),
  // Blue, white and red as three big fields turning round one corner, each on two opposite faces.
  france: plan(["#0055a4", WHITE, "#ef4135"], "aaa aaa bbb bbb ccc ccc", true),
  // The flag's red, blue and white from the top down: a red cap, a blue belt and a white foot.
  serbia: plan(["#c6363c", "#0c4076", WHITE], "bbb bbb cba cba aaa ccc"),
  // Thin stripes of red, white and blue on every face of a ball standing on its corner.
  netherlands: plan(["#ae1c28", WHITE, "#21468b"], "abc abc abc abc abc abc", true),
  germany: plan(["#1b1b1b", "#dd0000", "#ffce00"], "aaa ccc bbb aaa ccc bbb", true),
} as const satisfies Record<string, VolleyballPlan>;

const SEAM = "#3a4560";

/** The ball with the colours of one flag: `tint` replaces the first colour, `accent` the second and `colors` all three. */
function nation(id: string, en: string, ja: string, fr: string, laid: VolleyballPlan, view: BallSpec["view"] = laid.corner === true ? { yaw: 20, pitch: 24, roll: 0 } : { yaw: 28, pitch: 22, roll: 0 }): ReturnType<typeof defineBall> {
  const colours = laid.colours;
  return defineBall({
    id,
    en,
    ja,
    fr,
    size: BALL_VOLLEYBALL.size!,
    spec: {
      view,
      base: colours[0],
      ground: "#e9e7e0",
      mat: { gloss: 0.75, shade: "#1a2a50", grain: { f: 1.2, a: 0.12 } },
      draw: (s, base, accent, picked) => {
        const [a, b, c] = picked ?? ([base, accent ?? colours[1], colours[2]] as const);
        const by = { a, b, c } as const;
        return panels18(s, [...laid.panels].map((ch) => by[ch as "a" | "b" | "c"]), SEAM, laid.corner === true ? ON_A_CORNER : undefined);
      },
    },
  });
}

/**
 * The Volleyball, three colours emblem (三色のバレーボール in Japanese): id `ball:volleyball-colours`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_COLOURS } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_COLOURS.id, BALL_VOLLEYBALL_COLOURS.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_COLOURS = /* @__PURE__ */ nation("ball:volleyball-colours", "Volleyball, three colours", "三色のバレーボール", "Volleyball, trois couleurs", plan(["#f3c81c", "#1f5fbf", WHITE], "aba bcb cac aca bab cbc"));
/**
 * The Volleyball, Brazil emblem (バレー（ブラジル） in Japanese): id `ball:volleyball-brazil`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_BRAZIL } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_BRAZIL.id, BALL_VOLLEYBALL_BRAZIL.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_BRAZIL = /* @__PURE__ */ nation("ball:volleyball-brazil", "Volleyball, Brazil", "バレー（ブラジル）", "Volleyball, Brésil", VOLLEYBALL_PLANS.brazil);
/**
 * The Volleyball, Japan emblem (バレー（日本） in Japanese): id `ball:volleyball-japan`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_JAPAN } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_JAPAN.id, BALL_VOLLEYBALL_JAPAN.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_JAPAN = /* @__PURE__ */ nation("ball:volleyball-japan", "Volleyball, Japan", "バレー（日本）", "Volleyball, Japon", VOLLEYBALL_PLANS.japan);
/**
 * The Volleyball, Canada emblem (バレー（カナダ） in Japanese): id `ball:volleyball-canada`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_CANADA } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_CANADA.id, BALL_VOLLEYBALL_CANADA.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_CANADA = /* @__PURE__ */ nation("ball:volleyball-canada", "Volleyball, Canada", "バレー（カナダ）", "Volleyball, Canada", VOLLEYBALL_PLANS.canada);
/**
 * The Volleyball, USA emblem (バレー（アメリカ） in Japanese): id `ball:volleyball-usa`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_USA } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_USA.id, BALL_VOLLEYBALL_USA.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_USA = /* @__PURE__ */ nation("ball:volleyball-usa", "Volleyball, USA", "バレー（アメリカ）", "Volleyball, États-Unis", VOLLEYBALL_PLANS.usa);
/**
 * The Volleyball, Italy emblem (バレー（イタリア） in Japanese): id `ball:volleyball-italy`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_ITALY } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_ITALY.id, BALL_VOLLEYBALL_ITALY.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_ITALY = /* @__PURE__ */ nation("ball:volleyball-italy", "Volleyball, Italy", "バレー（イタリア）", "Volleyball, Italie", VOLLEYBALL_PLANS.italy);
/**
 * The Volleyball, Poland emblem (バレー（ポーランド） in Japanese): id `ball:volleyball-poland`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_POLAND } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_POLAND.id, BALL_VOLLEYBALL_POLAND.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_POLAND = /* @__PURE__ */ nation("ball:volleyball-poland", "Volleyball, Poland", "バレー（ポーランド）", "Volleyball, Pologne", VOLLEYBALL_PLANS.poland);
/**
 * The Volleyball, France emblem (バレー（フランス） in Japanese): id `ball:volleyball-france`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_FRANCE } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_FRANCE.id, BALL_VOLLEYBALL_FRANCE.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_FRANCE = /* @__PURE__ */ nation("ball:volleyball-france", "Volleyball, France", "バレー（フランス）", "Volleyball, France", VOLLEYBALL_PLANS.france);
/**
 * The Volleyball, Serbia emblem (バレー（セルビア） in Japanese): id `ball:volleyball-serbia`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_SERBIA } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_SERBIA.id, BALL_VOLLEYBALL_SERBIA.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_SERBIA = /* @__PURE__ */ nation("ball:volleyball-serbia", "Volleyball, Serbia", "バレー（セルビア）", "Volleyball, Serbie", VOLLEYBALL_PLANS.serbia);
/**
 * The Volleyball, Netherlands emblem (バレー（オランダ） in Japanese): id `ball:volleyball-netherlands`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_NETHERLANDS } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_NETHERLANDS.id, BALL_VOLLEYBALL_NETHERLANDS.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_NETHERLANDS = /* @__PURE__ */ nation("ball:volleyball-netherlands", "Volleyball, Netherlands", "バレー（オランダ）", "Volleyball, Pays-Bas", VOLLEYBALL_PLANS.netherlands);
/**
 * The Volleyball, Germany emblem (バレー（ドイツ） in Japanese): id `ball:volleyball-germany`, a ball turned in 3D.
 * @example
 * ```ts
 * import { BALL_VOLLEYBALL_GERMANY } from "@johnmorrisdotca/dougu-sports";
 * console.log(BALL_VOLLEYBALL_GERMANY.id, BALL_VOLLEYBALL_GERMANY.svg({ size: 48 }).startsWith("<svg"));
 * ```
 */
export const BALL_VOLLEYBALL_GERMANY = /* @__PURE__ */ nation("ball:volleyball-germany", "Volleyball, Germany", "バレー（ドイツ）", "Volleyball, Allemagne", VOLLEYBALL_PLANS.germany);
