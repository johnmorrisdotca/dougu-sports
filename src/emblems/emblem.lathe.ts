// A body of revolution: the shape of a cup, a bowl, an urn, a column or a globe on a stand. A profile says the radius at each height; the parts that stand on it (handles, balls, flags, rings and
// grooves round the body, a pattern on a dish) are placed by the angle they are turned to. One model draws the still emblem (yaw 0) and the emblem turned (`frame`), so the 2D and the turning view
// come from the same data. The silhouette is the profile at every yaw; the light, the handles, the grooves and the seams move to where `sin(yaw)` puts them, and are drawn back to front. Plain SVG.
// Imports only the core.
import {
  type Emblem, type EmblemOptions, type EmblemSource, type FrameOptions, type Gradient, type Metal, type Resolved, type Rgb,
  cylinderGradient, defsOf, hexOf, labelled, mainOf, mix, orbGradient, readColour, resolve, wrap,
} from "./emblem.core.ts";
import { type Band, cylinderText, engravingInk, engravingOf, flatText, sideText } from "./emblem.engrave.ts";

/**
 * A point of the profile: the height `y` (0 at the top of the 64 unit box), the radius `r` from the axis (x = 32), 1 for a sharp corner (a smooth run of points ends at one), and the tone of the piece that starts here.
 * @example
 * ```ts
 * import type { Pt } from "@johnmorrisdotca/dougu-sports/emblems";
 * const point: Pt = [10, 4];
 * console.log(point);
 * ```
 */
export type Pt = readonly [y: number, r: number, corner?: 0 | 1, tone?: string];

/**
 * Something drawn on the surface, by height and angle (90 degrees is the right side, 0 faces the eye): a `ring` round the body at a height; `mer`idians from one height to another; `helix` strands that wind `turns` times; a diamond `net`; `dots` (beads) round at a height with a size; on an open top, a `disc` of a tone out to a radius and `pills`, short rounded marks, round a radius.
 * @example
 * ```ts
 * import type { Decor } from "@johnmorrisdotca/dougu-sports/emblems";
 * const decor: Decor[] = [["ring", 20], ["dots", 30, 8, 1]];
 * console.log(decor.length);
 * ```
 */
export type Decor =
  | readonly ["ring", y: number]
  | readonly ["mer", y0: number, y1: number, n: number, off?: number]
  | readonly ["helix", y0: number, y1: number, n: number, turns: number]
  | readonly ["net", y0: number, y1: number, n: number]
  | readonly ["dots", y: number, n: number, size: number, off?: number]
  | readonly ["disc", rho: number, tone: string]
  | readonly ["pills", rho: number, n: number, length: number, width: number, tone: string]
  | ExtraDecor;

/**
 * Decorations that only some bodies use, drawn by the model's own `extras` (`lathe.extras.ts`) so that a body without them carries none of their code: a `mesh` is `rows` rows of diamonds stacked down the body from `y0` to `y1`
 * with `n` strands round (strands that wind a column to the side at each row, one way and the other: an etched net, in a tone of its own and a line `width` when given); a `patch` is a tone laid on a round body between two angles and two heights (a shield on a helmet); a
 * `panel` is a tone laid on one flat face of a body with flat sides, from a fraction `u0` to `u1` across the face (a nameplate on a block).
 */
export type ExtraDecor =
  | readonly ["mesh", y0: number, y1: number, n: number, rows: number, tone?: string, width?: number]
  | readonly ["patch", y0: number, y1: number, deg0: number, deg1: number, tone: string]
  | readonly ["panel", face: number, y0: number, y1: number, u0: number, u1: number, tone: string];

/** What a drawer of `extras` is given: the solid, the turn and the helpers that place a point of its surface. */
export interface DecorCtx {
  p: readonly Pt[];
  solid: Solid;
  yaw: number;
  base: Tone;
  tone: (name?: string) => Tone;
  at: (R: number, y: number, deg: number) => readonly [number, number, number];
  where: (R: number, y: number, deg: number) => string;
}

/**
 * One solid of revolution: a profile from the top down, whether its top is an open rim, how many flat sides it has (none: round) and what is drawn on it.
 * @example
 * ```ts
 * import type { Solid } from "@johnmorrisdotca/dougu-sports/emblems";
 * const solid: Solid = { p: [[2, 6], [20, 10], [40, 4]], open: true };
 * console.log(solid.p.length);
 * ```
 */
export interface Solid {
  p: readonly Pt[];
  open?: boolean;
  sides?: number;
  /** The angle in degrees that a body with flat sides is turned about its axis at rest: -45 on a square body shows a flat face to the eye, and 0 a corner. */
  turn?: number;
  /** Stands off the axis: at the distance `r` from it, at the angle `deg` (90 is the right side, 0 faces the eye), and turns round the axis with the rest. Its own profile is about its own axis. */
  at?: readonly [r: number, deg: number];
  /** Leans the body: at the height `y0` it stands on the axis, and each unit above that its centre is `k` units further toward the angle `deg` (90 is the right side, 0 faces the eye), so a tapering vase can stand oblique, its mouth forward of its foot. The slant turns with the rest, and what is drawn on the body leans with it. */
  lean?: readonly [k: number, deg: number, y0: number];
  tone?: string;
  decor?: readonly Decor[];
}

/**
 * A handle: a curve through points `[r, y]` (the distance from the axis and the height) in the plane of the azimuth `a`, drawn as a tube `w` thick. The handle of the other side is `a + 180`.
 * @example
 * ```ts
 * import type { Handle } from "@johnmorrisdotca/dougu-sports/emblems";
 * const handle: Handle = { a: 90, pts: [[10, 20], [16, 28], [10, 36]], w: 2 };
 * console.log(handle.pts.length);
 * ```
 */
export interface Handle {
  a: number;
  pts: readonly (readonly [r: number, y: number])[];
  w?: number;
  tone?: string;
}

/**
 * What a ball on a body is drawn as: plain, basketball, soccer, baseball, globe, football or pine cone.
 * @example
 * ```ts
 * import type { BallKind } from "@johnmorrisdotca/dougu-sports/emblems";
 * const kind: BallKind = "globe";
 * console.log(kind);
 * ```
 */
export type BallKind = "plain" | "basket" | "soccer" | "base" | "globe" | "football" | "pine";
/**
 * A ball on the body: `cy` its centre, `r` its radius (and `ry` when it is longer than it is wide), `rot` the lean of a football in degrees. `fwd` sets the ball that far from the axis, toward the eye or, with `dir`, toward that angle (and so round the axis with the turn).
 * `nba` gives it the seams of a basketball as grooves, drawn by the model's `ballExtras` (`LATHE_BALL`): in the tone `seam` when given, the ball leaning by `lean` (degrees about the line of sight, then about the horizontal)
 * and, when `grain` is a number, that many specks of a grained finish. On a soccer ball, `seam` outlines the panels in that tone.
 * @example
 * ```ts
 * import type { Ball } from "@johnmorrisdotca/dougu-sports/emblems";
 * const ball: Ball = { kind: "soccer", cy: 12, r: 6 };
 * console.log(ball.kind);
 * ```
 */
export interface Ball {
  kind: BallKind;
  cx?: number;
  cy: number;
  r: number;
  ry?: number;
  rot?: number;
  tone?: string;
  fwd?: number;
  dir?: number;
  nba?: boolean;
  seam?: string;
  lean?: readonly [number, number];
  grain?: number;
  /** Draws a ball that sits partly inside its support behind the solid's front. */
  under?: boolean;
}

/** What a drawer of `ballExtras` is given: the ball, where it is drawn, the turn and the eye's elevation, and the tones. */
export interface BallCtx {
  ball: Ball;
  cx: number;
  cy: number;
  yaw: number;
  elevation: number;
  line: boolean;
  flat: boolean;
  tone: (name?: string) => Tone;
}

/**
 * A ring of `n` poles that stand from a ring of radius `r0` at `y0` up to a ring of radius `r1`, their tops stepping from the height `top1` down to `top2` once round, each with a pennant `size` tall.
 * @example
 * ```ts
 * import type { Poles } from "@johnmorrisdotca/dougu-sports/emblems";
 * const poles: Poles = { n: 6, y0: 40, r0: 8, r1: 14, top1: 20, top2: 28, size: 2 };
 * console.log(poles.n);
 * ```
 */
export interface Poles {
  n: number;
  y0: number;
  r0: number;
  r1: number;
  top1: number;
  top2: number;
  size: number;
  /** The tops lie on a tilted ring, not a spiral: `top1` at the pole that faces the eye at rest, `top2` at the one opposite, and the sides between. */
  tilted?: boolean;
}

/**
 * What a model's own `framed` drawer is given: the turn (`yaw`, and `s`, the sine of the elevation of the eye), the style, and the tones of the body. The drawer places a point of its own 3D parts with `yaw` and `s`
 * the way the body's surface is placed (x grows to the right, z toward the eye, y down) and returns SVG that is drawn over the solids, so a model with swept or framed parts (the open football of a conference
 * trophy, the rods of a ball held up on three) keeps the body, the light and the turn of the rest.
 */
export interface FramedCtx {
  yaw: number;
  s: number;
  line: boolean;
  flat: boolean;
  tone: (name?: string) => Tone;
  /** The fill of a gradient of the model's own: its `url(#id)` in the metal style (the definition goes into the drawing), and the colour `rgb` flat in the `color` style. */
  paint: (g: Gradient, rgb: Rgb) => string;
  /** The engraving asked for, as one line (empty when none): a drawer that has its own plinth sets it on one flat side with `sideText`, in `ink`. */
  engrave: string;
  ink: string;
}

/** What a drawer of `parts` is given: the turn, the tilt (the sine of the elevation), the tones and the style. */
export interface SculptCtx {
  yaw: number;
  s: number;
  tone: (name?: string) => Tone;
  line: boolean;
  flat: boolean;
  /** The text of the engraving the options ask for, on one line ("" when none). */
  words: string;
}

/**
 * One layer of a cut-out: a tone, a path (absolute `M L H V C Q Z` in the 64 unit box) and how it is painted: by default the tone's own metal shading with an edge; `dk` and `lt` a darker and a lighter
 * shade laid over it (a fold, a highlight); `ln` a thin line; `gl` clear glass; `rf` a bright reflection; `fl` a flat fill; `sh` a white shine. The first layer is the silhouette, and the thickness of the cut-out is the extrusion of it.
 */
export type Layer = readonly [tone: string, d: string, mode?: "dk" | "lt" | "ln" | "gl" | "rf" | "fl" | "sh"];

/**
 * A flat cut-out with thickness that stands in a plane and turns with the body: a silhouette (a player, a jersey, a plate of glass) drawn as original paths, extruded `t` thick. `at` is where its plane stands (`x`
 * to the right and `z` toward the eye, from the axis), `y` moves it down, `rot` turns the way it faces (90 faces the right side), `copies` stand more of it at other places (`[x, z, y]`). A `decal` is on a
 * face of a body and is not drawn when it faces away; a cut-out that is `under` is drawn before the bodies (a clear arc behind a cup). `n` is how many steps of edge a thick one is given at most; `fine` is left out of the line style.
 */
export interface Cut {
  kind: "cut";
  layers: readonly Layer[];
  at?: readonly [x: number, z: number];
  y?: number;
  rot?: number;
  t?: number;
  decal?: boolean;
  /** Left out of the line style, where small things only crowd the outline. */
  fine?: boolean;
  /** Where a text cut into the face goes, as the box's `[x0, x1, y0, y1]` (a nameplate); a decal with no layers carries only this. */
  plate?: readonly [x0: number, x1: number, y0: number, y1: number];
  under?: boolean;
  copies?: readonly (readonly [x: number, z: number, y?: number])[];
  n?: number;
}

/**
 * A ribbon of metal that twists as it rises: a centre line through points `[x, y, z, phi, w]` (a place in the 3D of the body, the way the width lies in the horizontal plane in degrees, and the half width),
 * drawn as a strip of quadrilaterals, each shaded by which way it faces.
 */
export interface Ribbon {
  kind: "ribbon";
  pts: readonly (readonly [x: number, y: number, z: number, phi: number, w: number])[];
  tone?: string;
  steps?: number;
  under?: boolean;
}

/**
 * A box with flat faces, wider than it is deep when the model says so (a body of revolution with flat sides is square): `x`, `y` and `z` are the faces' places (from the axis to the right, from the top of the
 * box down, and from the back toward the eye), in `tone` with `top` for its upper face. Boxes are drawn in the order they are given, before the cut-outs and ribbons, so a base is listed from the bottom up.
 */
export interface Block {
  kind: "box";
  x: readonly [number, number];
  y: readonly [number, number];
  z: readonly [number, number];
  tone?: string;
  top?: string;
  /** A tone for the edge of the upper face: a polished rim round the top of a tier. */
  rim?: string;
  under?: boolean;
}

export type Part = Cut | Ribbon | Block;

/**
 * What a body of revolution is made of. All of it is in the 64 by 64 box with the axis at x = 32.
 * @example
 * ```ts
 * import { emblemModel } from "@johnmorrisdotca/dougu-sports/emblems";
 * import type { LatheModel } from "@johnmorrisdotca/dougu-sports/emblems";
 * const model = emblemModel("trophy:hockey-cup") as LatheModel;
 * console.log(model.solids.length > 0);
 * ```
 */
export interface LatheModel {
  metal: Metal;
  /** The main colour when the caller gives no tint and the metal is `flat` (the clay of an urn). */
  color?: string;
  /** The colours of the other tones the profile names (`gilt`, `dark`, `green`...). The `accent` option replaces the tone named `accent`. */
  tones?: Readonly<Record<string, string>>;
  /** The elevation of the eye in degrees at rest: how much of the top of a rim shows. */
  tilt?: number;
  /** The view box of the still drawing, `x y width height`; "0 0 64 64" unless the still reaches past it (the stroke of a rim at the top edge). */
  box?: string;
  /**
   * The view box of every turned frame. A turn tilts the body toward the eye by up to 60 degrees and away by 40: the rim and the foot swing up and down by the sine of the elevation times their radius, past the
   * 64 by 64 box of the still drawing, and the handles, balls and poles swing out to their full reach. It is the box that holds the drawing at every yaw and pitch, so the drawing does not change size as it turns.
   * `test/turnbox.test.ts` measures every frame against it, and `scripts/turn-boxes.mjs` prints the box a model needs.
   */
  turnBox?: string;
  solids: readonly Solid[];
  handles?: readonly Handle[];
  balls?: readonly Ball[];
  poles?: Poles;
  /** The plinth: the band of the body (heights, the tone it is cut into, and for a body with flat sides which side) that holds an engraving, which turns with the body. */
  plate?: Band;
  /** Draws the `mesh`, `patch` and `panel` decorations of the solids (`LATHE_EXTRAS` in `lathe.extras.ts`); a body that uses none leaves it out. */
  extras?: (c: DecorCtx, d: ExtraDecor) => string;
  /** Cut-outs and ribbons that stand beside the solids and turn with them (`lathe.sculpt.ts`): a player, a plate of glass, a twisting ribbon. */
  parts?: readonly Part[];
  /** Draws the `parts` (`LATHE_SCULPT`); a body with no parts leaves it out, and carries none of the code. */
  sculptor?: (c: SculptCtx, parts: readonly Part[]) => { under: string; over: string };
  /** Draws parts that are not bodies of revolution (see `FramedCtx`, `lathe.framed.ts`), over the solids and under the handles and balls; a body without any leaves it out. */
  framed?: (c: FramedCtx) => string;
  /** The stroke of the `line` style when 2.3 is too heavy for the drawing's fine parts. */
  lineWidth?: number;
  /** The thin edge of the metal and colour styles (0.6) when that is too heavy for a polished one. */
  edgeWidth?: number;
  /** The highest elevation of the eye in degrees that a turn may reach (75 by default): a body that leans far from the axis swings its far end up the page by the sine of the elevation times its depth, so one that is tall and leaning stops short of a view from straight above. */
  maxElevation?: number;
  /** Draws a ball's own details, such as the seams and grain of a basketball (`LATHE_BALL` in `lathe.extras.ts`). */
  ballExtras?: (c: BallCtx) => string;
}

const CX = 32;
const RAD = Math.PI / 180;
const f = (n: number): string => String(Math.round(n * 10) / 10 + 0);
const pt = (x: number, y: number): string => `${f(x)} ${f(y)}`;

/** The radius of the body at a height. */
export function radiusAt(profile: readonly Pt[], y: number): number {
  if (y <= profile[0][0]) return profile[0][1];
  for (let i = 1; i < profile.length; i++) {
    const [y1, r1] = profile[i];
    const [y0, r0] = profile[i - 1];
    if (y <= y1) return y1 === y0 ? r1 : r0 + ((r1 - r0) * (y - y0)) / (y1 - y0);
  }
  return profile[profile.length - 1][1];
}

/** The edge of the body on one side, smoothed through its vertices, as path segments that continue from the first point. */
function edge(points: readonly (readonly [number, number])[]): string {
  let d = "";
  let cur = points[0];
  const last = points.length - 1;
  for (let i = 1; i <= last; i++) {
    const p = points[i];
    if (i === last) {
      d += `L${pt(p[0], p[1])}`;
      break;
    }
    const before = points[i - 1];
    const after = points[i + 1];
    const m0 = [(before[0] + p[0]) / 2, (before[1] + p[1]) / 2] as const;
    const m1 = [(p[0] + after[0]) / 2, (p[1] + after[1]) / 2] as const;
    if (Math.abs(cur[0] - m0[0]) > 0.05 || Math.abs(cur[1] - m0[1]) > 0.05) d += `L${pt(m0[0], m0[1])}`;
    d += `Q${pt(p[0], p[1])} ${pt(m1[0], m1[1])}`;
    cur = m1;
  }
  return d;
}

/** The pieces of a profile, as lists of vertex indexes: a new piece starts at a sharp corner and after a step (two points at one height). */
function piecesOf(p: readonly Pt[]): number[][] {
  const out: number[][] = [];
  let cur = [0];
  for (let i = 1; i < p.length; i++) {
    if (p[i][0] === p[i - 1][0]) {
      out.push(cur);
      cur = [i];
      continue;
    }
    cur.push(i);
    if (p[i][2] === 1 && i < p.length - 1 && p[i + 1][0] !== p[i][0]) {
      out.push(cur);
      cur = [i];
    }
  }
  out.push(cur);
  return out.filter((c) => c.length > 1);
}

/** A front arc of the rim of radius `r` at height `y`, from the right to the left, sagging toward the eye by `r * s`. */
const arc = (y: number, r: number, s: number, toLeft: boolean): string => `Q${pt(CX, y + 2 * r * s)} ${pt(CX + (toLeft ? -r : r), y)}`;
const ellipse = (cx: number, cy: number, rx: number, ry: number, fill: string, extra = ""): string => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(Math.max(ry, 0.25))}" fill="${fill}"${extra}/>`;

/** One tone: its colour, its fill in the style, and the colours it makes. */
export interface Tone {
  rgb: Rgb;
  fill: string;
  light: string;
  deep: string;
  edge: string;
}

/** The geometry and paint of one drawing of the model at a yaw and a pitch. */
function draw(model: LatheModel, r: Resolved, o: EmblemOptions | undefined, yaw: number, pitch: number): { body: string; defs: string; edge: string } {
  const line = r.style === "line";
  const flat = r.style === "color";
  const elevation = Math.max(0, Math.min(model.maxElevation ?? 75, (model.tilt ?? 12) + pitch));
  const s = Math.sin(elevation * RAD);
  const spin = Math.sin(yaw * RAD);
  const shift = 0.2 * spin;
  const grads: Gradient[] = [];
  const tones = new Map<string, Tone>();
  const tone = (name = "main"): Tone => {
    const known = tones.get(name);
    if (known !== undefined) return known;
    const rgb = name === "main" ? (r.tint ?? readColour(model.color) ?? mainOf(model.metal, undefined)) : name === "accent" && r.accent !== undefined ? (readColour(r.accent) as Rgb) : (readColour(model.tones?.[name]) ?? mainOf(model.metal, undefined));
    const g = cylinderGradient(rgb, shift);
    if (!line && !flat) grads.push(g);
    const made = { rgb, fill: line ? "none" : flat ? hexOf(rgb) : g.fill, light: line ? "none" : mix(rgb, 0.4), deep: line ? "none" : mix(rgb, -0.55), edge: mix(rgb, -0.55) };
    tones.set(name, made);
    return made;
  };
  const main = tone("main");
  const back: string[] = [];
  const mid: string[] = [];
  const front: string[] = [];
  const own = (t: Tone): string => (t === main || line ? "" : ` stroke="${t.edge}"`);

  // The point of the surface of a body of revolution at a radius, a height and an angle.
  const at = (R: number, y: number, deg: number): readonly [number, number, number] => [CX + R * Math.sin(deg * RAD), y + s * R * Math.cos(deg * RAD), Math.cos(deg * RAD)];
  const where = (R: number, y: number, deg: number): string => pt(...(at(R, y, deg).slice(0, 2) as [number, number]));

  for (const solid of model.solids) {
    const mark = mid.length;
    const p = solid.p;
    const list = piecesOf(p);
    const base = tone(solid.tone);
    const top = p[0];
    for (let k = list.length - 1; k >= 0; k--) {
      const idx = list[k];
      const a = p[idx[0]];
      const b = p[idx[idx.length - 1]];
      const t = tone(a[3] ?? solid.tone);
      const rows = idx.map((i) => p[i]);
      const right = rows.map((q) => [CX + q[1], q[0]] as const);
      const left = rows.map((q) => [CX - q[1], q[0]] as const).reverse();
      const height = b[0] - a[0];
      if (solid.sides === undefined) {
        // In the line style a piece is open at the top (the piece above, or the rim, draws that edge), and a small step between pieces is a short line, not a ring, so that a tall stack stays a clean outline.
        const below = list[k + 1] === undefined ? undefined : p[list[k + 1][0]];
        const small = below !== undefined && Math.abs(below[1] - b[1]) < 1.4 && height < 8;
        const d = line
          ? `M${pt(right[0][0], right[0][1])}${edge(right)}${small ? `M${pt(CX - b[1], b[0])}` : arc(b[0], b[1], s, true)}${edge(left)}${k === 0 ? arc(a[0], a[1], s, false) : ""}${below !== undefined && below[1] !== b[1] ? `M${pt(CX + b[1], b[0])}H${f(CX + below[1])}M${pt(CX - b[1], b[0])}H${f(CX - below[1])}` : ""}`
          : `M${pt(right[0][0], right[0][1])}${edge(right)}${arc(b[0], b[1], s, true)}${edge(left)}${arc(a[0], a[1], s, false)}z`;
        mid.push(`<path d="${d}" fill="${t.fill}"${own(t)}/>`);
        if (!line && height >= 6 && Math.min(a[1], b[1]) >= 2.2) {
          const c = 0.4 - 2 * shift;
          const l1 = rows.map((q) => pt(CX - (c + 0.09) * q[1], q[0] + 0.6));
          const l2 = rows.map((q) => pt(CX - (c - 0.09) * q[1], q[0] + 0.6)).reverse();
          if (!flat) mid.push(`<path d="M${l1.join("L")}L${l2.join("L")}z" fill="#fff" fill-opacity=".34" stroke="none"/>`);
          else {
            const e1 = rows.map((q) => pt(CX + 0.3 * q[1], q[0]));
            const e2 = rows.map((q) => pt(CX + 0.96 * q[1], q[0])).reverse();
            mid.push(`<path d="M${e1.join("L")}L${e2.join("L")}z" fill="${mix(t.rgb, -0.22)}" stroke="none"/>`);
          }
        }
      } else {
        // A body with flat faces: each face that looks toward the eye is a quadrilateral, lit by which way it faces.
        const n = solid.sides;
        for (let face = 0; face < n; face++) {
          const a0 = (360 * face) / n + yaw + (solid.turn ?? 0);
          const a1 = (360 * (face + 1)) / n + yaw + (solid.turn ?? 0);
          const m = (a0 + a1) / 2;
          if (Math.cos(m * RAD) <= 1e-9) continue;
          const lit = -Math.sin(m * RAD);
          const colour = line ? "none" : mix(t.rgb, 0.18 + 0.36 * lit);
          mid.push(`<path d="M${where(a[1], a[0], a0)}L${where(a[1], a[0], a1)}L${where(b[1], b[0], a1)}L${where(b[1], b[0], a0)}z" fill="${colour}"${own(t)}/>`);
        }
      }
      // The top of a piece that steps out beyond the one above it, or the cap of the body, shows as a lighter ring.
      const above = k > 0 ? p[list[k - 1][list[k - 1].length - 1]] : undefined;
      if (!line && ((above === undefined && solid.open !== true && a[1] > 1) || (above !== undefined && a[1] > above[1] + 0.3))) {
        const sides = solid.sides;
        mid.push(sides === undefined ? ellipse(CX, a[0], a[1], a[1] * s, t.light) : `<path d="M${Array.from({ length: sides }, (_, i) => where(a[1], a[0], (360 * i) / sides + yaw + (solid.turn ?? 0))).join("L")}z" fill="${t.light}"${own(t)}/>`);
      }
    }
    if (solid.open === true) {
      const lip = top[1];
      const inner = Math.max(lip - 1.3, lip * 0.7);
      mid.push(ellipse(CX, top[0], lip, lip * s, base.light));
      mid.push(ellipse(CX, top[0] + 0.1, inner, inner * s, base.deep, ' stroke="none"'));
      if (!line && s > 0.12) mid.push(ellipse(CX, top[0] + inner * s * 0.35, inner * 0.8, inner * s * 0.55, mix(base.rgb, -0.3), ' stroke="none"'));
    }
    // What is drawn on the surface.
    for (const d of solid.decor ?? []) {
      const kind = d[0];
      if (kind === "ring") {
        const R = radiusAt(p, d[1]);
        mid.push(`<path d="M${pt(CX - R, d[1])}${arc(d[1], R, s, false)}" stroke-width="${line ? 2 : 0.8}"/>`);
        if (!line) mid.push(`<path d="M${pt(CX - R, d[1] + 0.9)}${arc(d[1] + 0.9, R, s, false)}" stroke="${mix(base.rgb, 0.5)}" stroke-width=".6" stroke-opacity=".7"/>`);
      } else if (line) {
        continue;
      } else if (kind === "mer") {
        const [, y0, y1, n, off = 0] = d;
        let m = "";
        for (let i = 0; i < n; i++) {
          const deg = yaw + off + (360 * i) / n;
          if (Math.cos(deg * RAD) <= 0.08) continue;
          m += `M${where(radiusAt(p, y0), y0, deg)}L${where(radiusAt(p, y1), y1, deg)}`;
        }
        if (m !== "") mid.push(`<path d="${m}" stroke-width=".7"/>`);
      } else if (kind === "helix") {
        const [, y0, y1, n, turns] = d;
        let m = "";
        for (let i = 0; i < n; i++) {
          let pen = false;
          for (let j = 0; j <= 16; j++) {
            const u = j / 16;
            const y = y0 + (y1 - y0) * u;
            const deg = yaw + (360 * i) / n + 360 * turns * u;
            if (Math.cos(deg * RAD) <= 0.05) {
              pen = false;
              continue;
            }
            m += `${pen ? "L" : "M"}${where(radiusAt(p, y), y, deg)}`;
            pen = true;
          }
        }
        if (m !== "") {
          mid.push(`<path d="${m}" stroke-width="1.3" stroke-opacity=".75"/>`);
          mid.push(`<path d="${m}" transform="translate(.9 -.5)" stroke="${mix(base.rgb, 0.6)}" stroke-width=".8" stroke-opacity=".7"/>`);
        }
      } else if (kind === "net") {
        const [, y0, y1, n] = d;
        let m = "";
        for (let i = 0; i < n; i++) {
          const deg = yaw + (360 * i) / n;
          for (const to of [deg + 360 / n, deg - 360 / n]) if (Math.cos(((deg + to) / 2) * RAD) > 0.05) m += `M${where(radiusAt(p, y0), y0, deg)}L${where(radiusAt(p, y1), y1, to)}`;
        }
        if (m !== "") mid.push(`<path d="${m}" stroke-width=".7"/>`);
      } else if (kind === "dots") {
        const [, y, n, size, off = 0] = d;
        let m = "";
        for (let i = 0; i < n; i++) {
          const deg = yaw + off + (360 * i) / n;
          if (Math.cos(deg * RAD) > 0.1) m += `M${where(radiusAt(p, y), y, deg)}h0`;
        }
        if (m !== "") mid.push(`<path d="${m}" stroke-width="${size}" stroke="${mix(base.rgb, 0.45)}"/>`);
      } else if (kind === "disc") {
        const t = tone(d[2]);
        mid.push(ellipse(CX, top[0], d[1], d[1] * s, t.fill, ` stroke="${t.edge}"`));
      } else if (kind === "pills") {
        const [, rho, n, length, width, name] = d;
        const t = tone(name);
        let m = "";
        for (let i = 0; i < n; i++) {
          const deg = yaw + (360 * i) / n;
          m += `M${where(rho, top[0], deg - length / 2)}L${where(rho, top[0], deg + length / 2)}`;
        }
        mid.push(`<path d="${m}" stroke-width="${width}" stroke="${t.edge}"/><path d="${m}" stroke-width="${width - 0.9}" stroke="${t.light}"/>`);
      } else if (model.extras !== undefined) {
        const m = model.extras({ p, solid, yaw, base, tone, at, where }, d);
        if (m !== "") mid.push(m);
      }
    }
    if (solid.lean !== undefined) {
      const [k, a, y0] = solid.lean;
      const th = (a + yaw) * RAD;
      const c = -k * Math.sin(th);
      const d = 1 - s * k * Math.cos(th);
      const g = (n: number): string => String(Math.round(n * 1e3) / 1e3);
      mid.push(`<g transform="matrix(1 0 ${g(c)} ${g(d)} ${g(-c * y0)} ${g(y0 * (1 - d))})">${mid.splice(mark).join("")}</g>`);
    }
    // A solid that stands off the axis is moved to its place, behind the body when it is on the far side and in front of it when it is on the near side.
    if (solid.at !== undefined) {
      const deg = solid.at[1] + yaw;
      const piece = mid.splice(mark);
      (Math.cos(deg * RAD) >= 0 ? front : back).push(`<g transform="translate(${f(solid.at[0] * Math.sin(deg * RAD))} ${f(s * solid.at[0] * Math.cos(deg * RAD))})">${piece.join("")}</g>`);
    }
  }

  if (model.framed !== undefined) mid.push(model.framed({ yaw, s, line, flat, tone, paint: (g, rgb) => (line ? "none" : flat ? hexOf(rgb) : (grads.push(g), g.fill)), engrave: model.plate === undefined ? flatText(engravingOf(o)) : "", ink: engravingInk(r.style, main.rgb) }));

  // Handles: a tube through the points of its plane, behind the body when it is on the far side.
  for (const h of model.handles ?? []) {
    const deg = h.a + yaw;
    const t = tone(h.tone);
    const sin = Math.sin(deg * RAD);
    const cos = Math.cos(deg * RAD);
    if (Math.abs(cos) < 0.02 && Math.abs(sin) < 0.1) continue;
    const pts = h.pts.map(([R, y]) => [CX + R * sin, y + s * R * cos] as const);
    let d = `M${pt(pts[0][0], pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      d += `C${pt(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)} ${pt(p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)} ${pt(p2[0], p2[1])}`;
    }
    const w = h.w ?? 2.6;
    const piece = line ? `<path d="${d}" stroke-width="${f(w + 0.6)}"/>` : `<path d="${d}" stroke-width="${f(w + 1.1)}"${own(t)}/><path d="${d}" stroke="${flat ? t.fill : mix(t.rgb, 0.05)}" stroke-width="${f(w)}"/>`;
    (cos >= 0 ? front : back).push(piece);
  }

  // Poles standing round a ring, each with a pennant at its top: those on the far side behind, those on the near side in front.
  if (model.poles !== undefined) {
    const o = model.poles;
    const pole = tone("pole");
    const flag = tone("accent");
    const lines = { back: "", front: "" };
    const flags = { back: "", front: "" };
    for (let i = 0; i < o.n; i++) {
      const deg = yaw + (360 * i) / o.n;
      const near = Math.cos(deg * RAD) >= 0 ? "front" : "back";
      const topY = o.tilted === true ? o.top1 + ((o.top2 - o.top1) * (1 - Math.cos((2 * Math.PI * i) / o.n))) / 2 : o.top1 + ((o.top2 - o.top1) * i) / o.n;
      const [x0, y0] = at(o.r0, o.y0, deg);
      const [x1, y1] = at(o.r1, topY, deg);
      lines[near] += `M${pt(x0, y0)}L${pt(x1, y1)}`;
      const dir = Math.cos(deg * RAD) >= 0 ? 1 : -1;
      const len = o.size * (0.5 + 0.9 * Math.abs(Math.cos(deg * RAD)));
      flags[near] += `M${pt(x1, y1 + 0.2)}l${f(dir * len)} ${f(o.size * 0.28)} ${f(-dir * len)} ${f(o.size * 0.28)}z`;
    }
    const stick = line ? 1.2 : 1;
    for (const near of ["back", "front"] as const) {
      const out = near === "back" ? back : front;
      out.push(`<path d="${lines[near]}" stroke="${line ? "currentColor" : mix(pole.rgb, -0.12)}" stroke-width="${stick}"/>`);
      out.push(`<path d="${flags[near]}" fill="${line ? "none" : flat ? flag.fill : flag.fill}" stroke-width="${line ? 1.2 : 0.5}"${line ? "" : ` stroke="${flag.edge}"`}/>`);
    }
  }

  // Balls (and the pineapple): a sphere with its seams, which turn with the yaw.
  for (const ball of model.balls ?? []) {
    const t = tone(ball.tone);
    const rx = ball.r;
    const ry = ball.ry ?? ball.r;
    const [fx, cy] = at(ball.fwd ?? 0, ball.cy, yaw + (ball.dir ?? 0));
    const cx = fx + (ball.cx ?? CX) - CX;
    const spherical = line || flat || ball.kind === "pine" ? t.fill : (() => {
      const g = orbGradient(t.rgb);
      grads.push(g);
      return g.fill;
    })();
    const parts: string[] = [];
    if (ball.kind === "football") {
      const k = 1.36;
      const shape = `M0 ${f(-ry)}C${f(k * rx)} ${f(-0.25 * ry)} ${f(k * rx)} ${f(0.25 * ry)} 0 ${f(ry)}C${f(-k * rx)} ${f(0.25 * ry)} ${f(-k * rx)} ${f(-0.25 * ry)} 0 ${f(-ry)}z`;
      const sx = Math.sin(yaw * RAD) * rx * 0.55;
      const lit = Math.cos(yaw * RAD) > 0.1;
      const laces = lit ? `M${f(sx)} ${f(-ry * 0.5)}V${f(ry * 0.5)}${[-2, -1, 0, 1, 2].map((i) => `M${f(sx - 1.3)} ${f(i * ry * 0.19)}h2.6`).join("")}` : "";
      parts.push(`<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(ball.rot ?? 0)})"><path d="${shape}" fill="${spherical}"/>${line || flat ? "" : `<path d="M${f(-rx * 0.62)} ${f(-ry * 0.42)}Q${f(-rx * 0.5)} ${f(-ry * 0.1)} ${f(-rx * 0.54)} ${f(ry * 0.3)}" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" fill="none"/>`}<path d="${laces}" stroke-width="1.1"/></g>`);
    } else {
      parts.push(ellipse(cx, cy, rx, ry, spherical, ball.nba ? own(t) : ""));
      let seams = "";
      const meridian = (lon: number): string => {
        const l = ((((lon + 90) % 360) + 360) % 360) - 90;
        if (l >= 90 && l <= 270) return "";
        const a = l > 90 ? l - 360 : l;
        const sin = Math.sin(a * RAD);
        return `M${pt(cx, cy - ry)}A${f(Math.abs(rx * sin))} ${f(ry)} 0 0 ${sin >= 0 ? 1 : 0} ${pt(cx, cy + ry)}`;
      };
      const equator = (k: number, dy = 0): string => `M${pt(cx - rx * Math.sqrt(Math.max(0, 1 - (dy / ry) ** 2)), cy + dy)}Q${pt(cx, cy + dy + 2 * rx * s * Math.sqrt(Math.max(0, 1 - (dy / ry) ** 2)) * k)} ${pt(cx + rx * Math.sqrt(Math.max(0, 1 - (dy / ry) ** 2)), cy + dy)}`;
      let patches = "";
      switch (ball.kind) {
        case "basket":
          seams += equator(1);
          for (let i = 0; i < 4; i++) seams += meridian(yaw + i * 90);
          break;
        case "globe":
          seams += equator(1) + equator(1, -ry * 0.5) + equator(1, ry * 0.5);
          for (let i = 0; i < 6; i++) seams += meridian(yaw + i * 30);
          break;
        case "base":
          seams += meridian(yaw + 62) + meridian(yaw - 62);
          break;
        case "pine":
          for (let i = 0; i < 6; i++) seams += meridian(yaw + i * 30);
          seams += equator(1, -ry * 0.45) + equator(1, 0) + equator(1, ry * 0.45);
          break;
        case "soccer":
          for (const [lat, lon] of PENTAGONS) {
            const la = lat * RAD;
            const lo = (lon + yaw) * RAD;
            const z = Math.cos(la) * Math.cos(lo);
            if (z < 0.12) continue;
            const px = cx + rx * Math.cos(la) * Math.sin(lo);
            const py = cy - rx * Math.sin(la) + s * rx * 0.0;
            const dx = px - cx;
            const dy = py - cy;
            const dist = Math.hypot(dx, dy);
            const ux = dist < 0.01 ? 1 : dx / dist;
            const uy = dist < 0.01 ? 0 : dy / dist;
            const squash = Math.max(0.28, z);
            let d = "";
            for (let i = 0; i < 5; i++) {
              const ang = (i * 72 - 90) * RAD;
              const lx = rx * 0.36 * Math.cos(ang);
              const ly = rx * 0.36 * Math.sin(ang);
              const along = lx * ux + ly * uy;
              const across = -lx * uy + ly * ux;
              d += `${i === 0 ? "M" : "L"}${pt(px + along * squash * ux - across * uy, py + along * squash * uy + across * ux)}`;
            }
            patches += `${d}z`;
          }
          break;
        default:
          break;
      }
      if (model.ballExtras !== undefined) parts.push(model.ballExtras({ ball, cx, cy, yaw, elevation, line, flat, tone }));
      if (patches !== "") {
        const seam = ball.seam === undefined || line ? "" : ` stroke="${tone(ball.seam).fill}"`;
        parts.push(`<path d="${patches}" fill="${line || seam !== "" ? "none" : t.deep}" stroke-width="1"${seam}/>`);
      }
      if (seams !== "") {
        if (ball.kind === "base") parts.push(`<path d="${seams}" stroke="${line ? "currentColor" : "#c0392b"}" stroke-width="${line ? 1.6 : 1.1}" stroke-dasharray="${line ? "none" : "1.4 1"}"/>`);
        else parts.push(`<path d="${seams}" stroke-width="${line ? 1.5 : ball.kind === "pine" ? 0.7 : 1}"${ball.kind === "basket" && !line ? ` stroke="${mix(t.rgb, -0.55)}"` : ""}/>`);
      }
      if (!line && !flat && ball.kind !== "pine") parts.push(`<ellipse cx="${f(cx - rx * 0.36)}" cy="${f(cy - ry * 0.4)}" rx="${f(rx * 0.3)}" ry="${f(ry * 0.2)}" fill="#fff" fill-opacity=".38" stroke="none" transform="rotate(-30 ${f(cx - rx * 0.36)} ${f(cy - ry * 0.4)})"/>`);
    }
    (ball.under ? back : mid).push(...parts);
  }

  // Cut-outs and ribbons: the ones behind the bodies first, then the rest in front of them.
  if (model.parts !== undefined && model.sculptor !== undefined) {
    const made = model.sculptor({ yaw, s, tone, line, flat, words: flatText(engravingOf(o)) }, model.parts);
    if (made.under !== "") back.unshift(made.under);
    if (made.over !== "") mid.push(made.over);
  }

  // The engraving on the plinth: letters set round the body (or along one flat side), foreshortened and hidden as they turn away.
  const plate = model.plate;
  const words = plate === undefined ? "" : flatText(engravingOf(o));
  if (plate !== undefined && words !== "") {
    const y = (plate.y0 + plate.y1) / 2;
    const solid = model.solids.find((q) => (q.p[0] as Pt)[0] <= y && y <= (q.p[q.p.length - 1] as Pt)[0]) ?? (model.solids[0] as Solid);
    const radius = radiusAt(solid.p, y);
    const ink = engravingInk(r.style, tone(plate.tone ?? solid.tone).rgb);
    if (solid.sides === undefined) mid.push(cylinderText(words, radius, plate.y1 - plate.y0, ink, yaw, plate.at ?? 0, (deg) => at(radius, y, deg)));
    else {
      const n = solid.sides;
      const k = plate.face ?? 0;
      const a0 = (360 * k) / n + yaw + (solid.turn ?? 0);
      const a1 = (360 * (k + 1)) / n + yaw + (solid.turn ?? 0);
      const [ax, ay] = at(radius, y, a0);
      const [bx, by] = at(radius, y, a1);
      mid.push(sideText(words, 2 * radius * Math.sin(Math.PI / n), plate.y1 - plate.y0, ink, [ax, ay], [bx, by], Math.cos(((a0 + a1) / 2) * RAD)));
    }
  }

  // A tone that was only asked for its colour (a box, a shade) has a gradient nothing paints with: it is left out of the definitions.
  const body = back.join("") + mid.join("") + front.join("");
  return { body, defs: line || flat ? "" : defsOf(grads.filter((g) => body.includes(g.id))), edge: main.edge };
}

/** The twelve pentagons of a ball, as the centres of a sphere's faces: the poles and two rings of five. */
const PENTAGONS: readonly (readonly [lat: number, lon: number])[] = [
  [90, 0], [26.57, 0], [26.57, 72], [26.57, 144], [26.57, 216], [26.57, 288],
  [-26.57, 36], [-26.57, 108], [-26.57, 180], [-26.57, 252], [-26.57, 324], [-90, 0],
];

/** A lathe emblem: the object with its names and its model, the still drawing and the turned one. */
export function defineLathe(id: string, en: string, ja: string, fr: string, source: EmblemSource, model: LatheModel): Emblem<LatheModel> {
  const rest = model.box ?? "0 0 64 64";
  const turn = model.turnBox ?? rest;
  // A still drawing is in its own box and a turned frame in the box of the turn, unless the options say otherwise; the box is the same for every angle.
  const make = (o: FrameOptions | undefined, turned: boolean): string => {
    const r = resolve(o);
    const yaw = typeof o?.yaw === "number" && Number.isFinite(o.yaw) ? o.yaw % 360 : 0;
    const pitch = typeof o?.pitch === "number" && Number.isFinite(o.pitch) ? Math.max(-40, Math.min(60, o.pitch)) : 0;
    const d = draw(model, r, o, yaw, pitch);
    const box = (o?.turnBox ?? turned) ? turn : rest;
    return wrap({ title: en, size: r.size, style: r.style, theme: r.theme, defs: d.defs, body: d.body, box, edge: d.edge, width: r.style === "line" ? (model.lineWidth ?? 2.3) : (model.edgeWidth ?? 0.6) });
  };
  const still = labelled(en, ja, fr, (o?: EmblemOptions) => make(o, false));
  return { id, en, ja, fr, source, kind: "lathe", model, svg: still, frame: labelled(en, ja, fr, (o?: FrameOptions) => make(o, true)) };
}
