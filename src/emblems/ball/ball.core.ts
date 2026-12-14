// What every ball and every piece of gear is made of: the options, the colour helpers, the way a drawing is wrapped into a document, and the `Piece` object each one is.
// It imports nothing, so a ball stands alone: a bundler can take one ball module without the others. The shape of a piece (`id`, `en`, `ja`, `fr`, `source`, `kind`, `model`, `svg`, `frame`)
// is the shape of an emblem in the emblem registry, so a registry can take a ball or a piece of gear as it is.

import type { FlagRenderer, PuckFace } from "./ball.face.ts";
import type { Surface } from "./ball.engine.ts";
import type { BallDecal, BallMark, BallPaint, BallScript, BallSpots, BallStamp } from "./ball.print.ts";

/** `metal` (also written `colour`): full colour, with shading. `line`: one outline in `currentColor`. */
export type PieceStyle = "metal" | "colour" | "color" | "line";
/** `inherit` (the default): the page's text colour. `auto`: dark ink on a light device and pale ink on a dark one. `light` and `dark` force one. */
export type PieceTheme = "inherit" | "auto" | "light" | "dark";

export interface PieceOptions {
  /** `metal` or `colour` (the default) or `line`. */
  style?: PieceStyle;
  /** The width and height in pixels (64 by default); the drawing is a vector at any size. */
  size?: number;
  /** A colour that replaces the main colour of the piece, where it has one. A hex colour or `rgb()`; anything else is ignored. */
  tint?: string;
  theme?: PieceTheme;
  /** A second colour, where a piece has one (laces, a stripe). */
  accent?: string;
  /** Force the grain on or off. By default it is on for a colour ball of 48 pixels or more that is not turning. */
  grain?: boolean;
  /** The language of the `<title>`: `"en"` (the default), `"ja"` or `"fr"`. */
  locale?: "en" | "ja" | "fr";
  /** A string is the `<title>` (escaped); `false` drops it and marks the drawing `aria-hidden="true"`. */
  title?: string | false;
  /** A ball with panels in several colours (the national volleyballs): the colours of its panels, three of them, each a hex colour or `rgb()` (any that is not is dropped; one or two are repeated to make three). Anything else ignores it. */
  colors?: readonly string[];
  /** A puck: the print on its top face (see `PuckFace`). The printed pucks (`puck:*`) take it, and so does `ball:puck` through `renderEmblem`, `emblemFrame` and `ballFrame`. Anything else ignores it. */
  face?: PuckFace;
  /** A puck: a renderer for the flag codes this package does not draw (`face.flag`), `(code, { shape, size, theme }) => svg`, the one taisen-brackets takes. Synchronous. */
  flags?: FlagRenderer;
  /** A judogi seen from behind: the back number on it (see `Backnumber`). The back views of the judogi (`gear:judogi-back`, `gear:judogi-blue-back`) take it; anything else ignores it. */
  backnumber?: Backnumber;
  /** A baseball, a softball and the classic soccer balls: the colour of the ball, as one colour or two (see `BallPaint`). Any other ball takes the body colour as a tint. */
  paint?: string | BallPaint;
  /** A baseball, a softball and the classic soccer balls: a logo printed on the side of the ball, wrapped to the sphere (see `BallDecal`). An SVG string, a `data:` image URI or an object. */
  decal?: string | BallDecal;
  /** The same balls: stamped text like a ball's stamp, `true` for the default (see `BallStamp`). */
  stamp?: boolean | string | readonly string[] | BallStamp;
  /** The same balls: a cursive script word where a maker's mark sits, `true` for the ball's own word, or your text (see `BallScript`). */
  script?: boolean | string | BallScript;
  /** The same balls: a small mark under the script, `true` for the circled letter, an SVG string of your own, or an object (see `BallMark`). */
  mark?: boolean | string | BallMark;
  /** The same balls: where on the ball the logo and the lettering go (see `BallSpots`). */
  spots?: BallSpots;
  /** @internal The function that draws the print of a ball (`printLayers`). `renderEmblem`, the registry and `printed()` set it; a ball taken from its own module has none and ignores `decal`, `stamp`, `script` and `mark`. */
  printer?: PrintRenderer;
}

/** What draws the print of a ball on its surface: the options, the ball's own word, and the colours the print lies on. */
export type PrintRenderer = (s: Surface, p: PrintOptions | undefined, word: string, grounds: readonly string[]) => string;

/**
 * The back number sewn on the back of a judogi (IJF Sport and Organisation Rules, C1.8): the competitor's family name and the three letters of the National Olympic Committee, on a white patch under a coloured band.
 * Only `gear:judogi-back` and `gear:judogi-blue-back` take it; anything else ignores it.
 * @example
 * ```ts
 * import type { Backnumber } from "@johnmorrisdotca/dougu-sports/emblems";
 * const back: Backnumber = { name: "AOKI", code: "JPN", band: "gold" };
 * console.log(back.name);
 * ```
 */
export interface Backnumber {
  /** The family name, in capitals: letters, digits, spaces, hyphens and apostrophes, 16 characters at most (accents are drawn as the plain letter). Without it the patch reads `TANAKA`. */
  name?: string;
  /** The three letters of the National Olympic Committee (`CAN`, `JPN`, `USA`): letters only, capitals, 3 at most. Without it the patch reads `JPN`. */
  code?: string;
  /** The band the name is on: `blue` (the default), `gold` (an Olympic champion's) or `red` (a world champion's). */
  band?: "blue" | "gold" | "red";
}

/** A turn: `yaw` degrees about the vertical axis (0 is the default view), `pitch` the tilt toward you, `roll` the turn about the line of sight. */
export interface BallFrameOptions extends PieceOptions {
  yaw?: number;
  pitch?: number;
  roll?: number;
}

/** Where a drawing comes from. */
export type PieceSource = "generated" | "drawn";
/** `ball` is turned in 3D; `gear` is a flat drawing in a metal, a colour and a line style, which flips like a coin when turned. */
export type PieceKind = "ball" | "gear";

/**
 * The official size of a ball or an implement, from the rulebook that governs it. Lengths in millimetres, mass in grams.
 * @example
 * ```ts
 * import { emblemInfo } from "@johnmorrisdotca/dougu-sports/emblems";
 * import type { PieceSize } from "@johnmorrisdotca/dougu-sports/emblems";
 * const size: PieceSize | undefined = emblemInfo("ball:soccer").size;
 * console.log(size?.diameterMm, size?.rule);
 * ```
 */
export interface PieceSize {
  /** The largest extent of the drawing (a ball's diameter, a football's length), in millimetres: the scale `lineup` draws at. */
  extentMm: number;
  /** Across a sphere or a disc. */
  diameterMm?: number;
  /** End to end, for a prolate ball or an implement. */
  lengthMm?: number;
  /** The width across the middle of a prolate ball, or a stone's height, a puck's thickness. */
  thicknessMm?: number;
  /** Round the middle, for a ball the rulebook measures that way. */
  circumferenceMm?: number;
  /** Round the long way, for a prolate ball. */
  longCircumferenceMm?: number;
  massG?: readonly [number, number];
  /** The rule the figures are from: document, edition and rule number. */
  rule: string;
  /** Anything the figures leave out, such as a figure that is the middle of a range or a part drawn shorter than it is. */
  note?: string;
}

/** One ball or piece of gear. */
export interface Piece<Model = unknown> {
  readonly id: string;
  readonly en: string;
  readonly ja: string;
  readonly fr: string;
  readonly source: PieceSource;
  readonly kind: PieceKind;
  readonly model: Model;
  /** The official size, where the rulebook gives one. */
  readonly size?: PieceSize;
  /** The still drawing: a document of SVG. */
  svg: (options?: PieceOptions) => string;
  /** The piece turned: a ball in 3D, gear flipped like a coin. */
  frame: (options?: BallFrameOptions) => string;
}

type Rgb = readonly [number, number, number];

export function readColour(value: string | undefined): Rgb | undefined {
  if (value === undefined) return undefined;
  const text = value.trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text)?.[1];
  if (hex !== undefined) {
    const full = hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex;
    return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
  }
  const rgb = /^rgb\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})\s*\)$/i.exec(text);
  return rgb === null ? undefined : [Math.min(255, Number(rgb[1])), Math.min(255, Number(rgb[2])), Math.min(255, Number(rgb[3]))];
}

const hex2 = (n: number): string => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
export const hexOf = (rgb: Rgb): string => `#${hex2(rgb[0])}${hex2(rgb[1])}${hex2(rgb[2])}`;

/** A colour mixed toward black (`amount` below 0) or white (above 0). */
export function mix(colour: string, amount: number): string {
  const rgb = readColour(colour) ?? [128, 128, 128];
  const target = amount < 0 ? 0 : 255;
  const t = Math.abs(amount);
  return hexOf([rgb[0] + (target - rgb[0]) * t, rgb[1] + (target - rgb[1]) * t, rgb[2] + (target - rgb[2]) * t] as const);
}

/** Two colours mixed: `t` 0 is `a`, 1 is `b`. */
export function blend(a: string, b: string, t: number): string {
  const x = readColour(a) ?? [128, 128, 128];
  const y = readColour(b) ?? [128, 128, 128];
  return hexOf([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t] as const);
}

/** Text made safe to write between tags and inside a double-quoted attribute. */
export const escapeXml = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A number written short: at most `digits` decimals, no trailing zeros, no `-0`. */
export const num = (value: number, digits = 1): string => {
  const text = (Math.round(value * 10 ** digits) / 10 ** digits).toString();
  return text === "-0" ? "0" : text;
};

/** A short stable hash of some text, for ids that two drawings of one piece agree on. */
export function hashOf(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}

/** The options as the renderers use them. */
export interface ResolvedOptions {
  style: "colour" | "line";
  size: number;
  theme: PieceTheme;
  tint: string | undefined;
  accent: string | undefined;
  /** Three colours for the panels, or undefined. */
  colors: readonly [string, string, string] | undefined;
  grain: boolean | undefined;
  face: PuckFace | undefined;
  flags: FlagRenderer | undefined;
  /** A string that tells two faces apart, for the ids of a drawing. */
  faceKey: string;
  /** The colours of a printed or painted ball, read and made safe; undefined when none was asked for. */
  paint: ResolvedPaint | undefined;
  /** What a ball is printed with, as the caller gave it (made safe where it is drawn, by `resolvePrint`); undefined when nothing was asked for. */
  print: PrintOptions | undefined;
  /** What draws the print, when the caller has it (see `PieceOptions.printer`). */
  printer: PrintRenderer | undefined;
}

/** The colours of a painted ball, as hex colours. */
export interface ResolvedPaint {
  body: string | undefined;
  second: string | undefined;
  split: "seam" | "half";
  angle: number;
  stitch: string | undefined;
}

/** The printing options of a ball, as given. */
export interface PrintOptions {
  decal?: PieceOptions["decal"];
  stamp?: PieceOptions["stamp"];
  script?: PieceOptions["script"];
  mark?: PieceOptions["mark"];
  spots?: PieceOptions["spots"];
}

/** True when a ball is asked to carry a logo, lettering or a mark. */
export const hasPrint = (p: PrintOptions | undefined): boolean => p !== undefined && ((p.decal !== undefined && (p.decal as unknown) !== false) || ([p.stamp, p.script, p.mark] as unknown[]).some((v) => v !== undefined && v !== false));

function paintOf(value: unknown): ResolvedPaint | undefined {
  const o = typeof value === "string" ? { body: value } : typeof value === "object" && value !== null ? (value as Record<string, unknown>) : undefined;
  if (o === undefined) return undefined;
  const pick = (v: unknown): string | undefined => {
    const rgb = typeof v === "string" ? readColour(v) : undefined;
    return rgb === undefined ? undefined : hexOf(rgb);
  };
  const body = pick(o.body), second = pick(o.second), stitch = pick(o.stitch);
  if (body === undefined && second === undefined && stitch === undefined) return undefined;
  const angle = typeof o.angle === "number" && Number.isFinite(o.angle) ? Math.max(-360, Math.min(360, o.angle)) : 0;
  return { body, second, split: o.split === "half" ? "half" : "seam", angle, stitch };
}

/** The printing options that were given, copied (a hostile object is never held), or undefined when there are none. */
function printOf(o: PieceOptions | undefined): PrintOptions | undefined {
  if (o === undefined) return undefined;
  const p: PrintOptions = {};
  if (o.decal !== undefined) p.decal = o.decal;
  if (o.stamp !== undefined) p.stamp = o.stamp;
  if (o.script !== undefined) p.script = o.script;
  if (o.mark !== undefined) p.mark = o.mark;
  if (o.spots !== undefined) p.spots = o.spots;
  return Object.keys(p).length === 0 ? undefined : p;
}

/** What tells one face from another: its plain data (a renderer is a function, and only its name goes in). */
function faceKeyOf(face: unknown): string {
  if (typeof face !== "object" || face === null) return "";
  try {
    return JSON.stringify(face, (k, v: unknown) => (typeof v === "function" ? `fn:${v.name}` : v)) ?? "";
  } catch {
    return "?";
  }
}

/** Up to three colours from a list, any that is not a colour dropped and the rest repeated to make three; undefined when none is one. */
function coloursOf(list: unknown): readonly [string, string, string] | undefined {
  if (!Array.isArray(list)) return undefined;
  const ok = list.slice(0, 3).flatMap((c) => {
    const rgb = typeof c === "string" ? readColour(c) : undefined;
    return rgb === undefined ? [] : [hexOf(rgb)];
  });
  return ok.length === 0 ? undefined : [ok[0], ok[1 % ok.length], ok[2 % ok.length]];
}

export function resolveOptions(o: PieceOptions | undefined): ResolvedOptions {
  const size = typeof o?.size === "number" && Number.isFinite(o.size) && o.size > 0 ? Math.min(Math.round(o.size * 100) / 100, 4096) : 64;
  const theme = o?.theme === "auto" || o?.theme === "light" || o?.theme === "dark" ? o.theme : "inherit";
  const tint = readColour(o?.tint);
  const accent = readColour(o?.accent);
  return { style: o?.style === "line" ? "line" : "colour", size, theme, tint: tint === undefined ? undefined : hexOf(tint), accent: accent === undefined ? undefined : hexOf(accent), colors: coloursOf(o?.colors), grain: typeof o?.grain === "boolean" ? o.grain : undefined, face: typeof o?.face === "object" && o.face !== null ? o.face : undefined, flags: typeof o?.flags === "function" ? o.flags : undefined, faceKey: faceKeyOf(o?.face) + (typeof o?.flags === "function" ? `|fn:${o.flags.name}` : ""), paint: paintOf(o?.paint), print: printOf(o), printer: typeof o?.printer === "function" ? o.printer : undefined };
}

/** The ink of a drawing when a theme sets it, and the page it is made to read on. */
export const PIECE_INK = { light: "#20262d", dark: "#eef1f3" } as const;

/** A drawing wrapped into a document, in a 100 by 100 box: the title, the outline's colour for the theme, the definitions and the body. */
export function wrapPiece(o: { title: string; size: number; theme: PieceTheme; defs?: string; body: string; box?: string; desc?: string }): string {
  const colour = o.theme === "dark" ? PIECE_INK.dark : o.theme === "inherit" ? "" : PIECE_INK.light;
  const auto = o.theme === "auto" ? `<style>@media(prefers-color-scheme:dark){svg{color:${PIECE_INK.dark}}}</style>` : "";
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o.box ?? "0 0 100 100"}" width="${o.size}" height="${o.size}" role="img"${colour === "" ? "" : ` color="${colour}"`}>` +
    `<title>${escapeXml(o.title)}</title>${o.desc === undefined ? "" : `<desc>${escapeXml(o.desc)}</desc>`}${auto}${o.defs === undefined || o.defs === "" ? "" : `<defs>${o.defs}</defs>`}${o.body}</svg>`
  );
}

/** A piece's drawing function, with the `<title>` its options ask for: the Japanese or French name, a title of the caller's own, or none (the same rule as the emblems', in emblem.core.ts). */
export const labelled =
  <O extends PieceOptions>(en: string, ja: string, fr: string, draw: (options?: O) => string) =>
  (options?: O): string => {
    const svg = draw(options);
    const title = options?.title;
    const custom = typeof title === "string" && title.trim() !== "";
    if (title === false) return svg.replace(/<title>[^<]*<\/title>/, "").replace(' role="img"', ' aria-hidden="true"');
    const locale = options?.locale === "ja" || options?.locale === "fr" ? options.locale : "en";
    if (!custom && locale === "en") return svg;
    const text = custom ? title.trim().slice(0, 300) : locale === "ja" ? ja : fr;
    const titled = svg.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeXml(text)}</title>`);
    return custom ? titled : titled.replace(' role="img"', ` role="img" lang="${locale}"`);
  };

/** Degrees to radians, for a value that may be missing or not a number. */
export const radians = (degrees: number | undefined, fallback: number): number => ((typeof degrees === "number" && Number.isFinite(degrees) ? degrees : fallback) * Math.PI) / 180;

/** The definition of the grain filter: noise lit from the upper left and multiplied into what it is applied to. It works in the box's own units, so the grain stays where it is while a ball turns. */
export function grainDef(id: string, f: number, a: number, seed = 3): string {
  return `<filter id="${id}n" x="0" y="0" width="100" height="100" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="2" seed="${seed}" result="n"/><feDiffuseLighting in="n" lighting-color="#fff" surfaceScale="${a}" diffuseConstant="1.15" result="l"><feDistantLight azimuth="225" elevation="58"/></feDiffuseLighting><feBlend in="SourceGraphic" in2="l" mode="multiply"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
}
