// The kinds an emblem is, for browsing and searching: one vocabulary, and which of it each id carries, worked out from the id's group, the named trophies' own kinds and the short lists below. Nothing here imports a drawing.
import { EMBLEM_IDS, type EmblemId } from "./emblem.ids.ts";
import { NAMED_TROPHIES } from "./emblem.named.ts";

interface TagDefinition {
  readonly id: string;
  readonly en: string;
  readonly ja: string;
  /** `ja` in kana. */
  readonly reading: string;
  readonly fr: string;
  readonly parent?: string;
  readonly search: { readonly en: readonly string[]; readonly ja: readonly string[]; readonly fr: readonly string[] };
}

/**
 * The kinds of emblem, each with its name in English, Japanese and French, the Japanese name in kana, its broader kind if it has one, and the other words that find it.
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/dougu-sports/emblems";
 * console.log(TAGS.find((tag) => tag.id === "protective-gear")?.en);
 * // Protective gear
 * ```
 */
export const TAGS = [
  { id: "award", en: "Award", ja: "表彰", reading: "ひょうしょう", fr: "Récompense", search: { en: ["awards", "prize", "prizes"], ja: ["賞", "表彰品"], fr: ["récompenses", "prix"] } },
  { id: "trophy", en: "Trophy", ja: "トロフィー", reading: "とろふぃー", fr: "Trophée", parent: "award", search: { en: ["trophies"], ja: ["優勝杯", "ゆうしょうはい"], fr: ["trophées"] } },
  { id: "medal", en: "Medal", ja: "メダル", reading: "めだる", fr: "Médaille", parent: "award", search: { en: ["medals"], ja: ["入賞メダル"], fr: ["médailles"] } },
  { id: "team-award", en: "Team award", ja: "チーム表彰", reading: "ちーむひょうしょう", fr: "Récompense d'équipe", parent: "award", search: { en: ["team awards", "team trophy", "team trophies"], ja: ["チームの賞"], fr: ["récompenses d'équipe", "trophées d'équipe"] } },
  { id: "individual-award", en: "Individual award", ja: "個人賞", reading: "こじんしょう", fr: "Récompense individuelle", parent: "award", search: { en: ["individual awards", "player award", "player awards"], ja: ["個人表彰", "こじんひょうしょう"], fr: ["récompenses individuelles", "prix individuel"] } },
  { id: "ceremony", en: "Ceremony", ja: "式典", reading: "しきてん", fr: "Cérémonie", search: { en: ["ceremonies", "ceremonial"], ja: ["セレモニー"], fr: ["cérémonies"] } },
  { id: "crest", en: "Crest", ja: "エンブレム", reading: "えんぶれむ", fr: "Écusson", search: { en: ["crests"], ja: ["紋章", "もんしょう"], fr: ["écussons"] } },
  { id: "pennant", en: "Pennant", ja: "ペナント", reading: "ぺなんと", fr: "Fanion", search: { en: ["pennants"], ja: ["三角旗"], fr: ["fanions"] } },
  { id: "sport-icon", en: "Sport icon", ja: "競技アイコン", reading: "きょうぎあいこん", fr: "Icône de sport", search: { en: ["sport icons", "pictogram", "pictograms"], ja: ["ピクトグラム"], fr: ["icônes de sport", "pictogrammes"] } },
  { id: "playing-gear", en: "Playing equipment", ja: "競技用具", reading: "きょうぎようぐ", fr: "Équipement sportif", search: { en: ["equipment", "sports equipment", "gear", "playing gear"], ja: ["用具", "ようぐ", "道具", "どうぐ"], fr: ["équipement", "matériel"] } },
  { id: "ball", en: "Ball", ja: "ボール", reading: "ぼーる", fr: "Ballon", parent: "playing-gear", search: { en: ["balls"], ja: ["球"], fr: ["ballons", "balle", "balles"] } },
  { id: "puck", en: "Puck", ja: "パック", reading: "ぱっく", fr: "Rondelle", parent: "playing-gear", search: { en: ["pucks"], ja: ["アイスホッケーのパック"], fr: ["rondelles"] } },
  { id: "stick-and-bat", en: "Stick and bat", ja: "スティックとバット", reading: "すてぃっくとばっと", fr: "Bâtons et battes", parent: "playing-gear", search: { en: ["sticks and bats"], ja: ["打つ道具", "うつどうぐ"], fr: ["bâton et batte"] } },
  { id: "stick", en: "Stick", ja: "スティック", reading: "すてぃっく", fr: "Bâton", parent: "stick-and-bat", search: { en: ["sticks"], ja: ["競技用スティック"], fr: ["bâtons", "crosses"] } },
  { id: "bat", en: "Bat", ja: "バット", reading: "ばっと", fr: "Batte", parent: "stick-and-bat", search: { en: ["bats"], ja: ["打撃用バット"], fr: ["battes", "bâton de baseball"] } },
  { id: "racquet", en: "Racquet", ja: "ラケット", reading: "らけっと", fr: "Raquette", parent: "playing-gear", search: { en: ["racquets", "racket", "rackets", "paddle", "paddles"], ja: ["パドル"], fr: ["raquettes"] } },
  { id: "footwear", en: "Footwear", ja: "靴", reading: "くつ", fr: "Chaussures", parent: "playing-gear", search: { en: ["shoes", "skate", "skates"], ja: ["シューズ", "スケート靴", "すけーとぐつ"], fr: ["patins"] } },
  { id: "protective-gear", en: "Protective gear", ja: "防具", reading: "ぼうぐ", fr: "Équipement de protection", parent: "playing-gear", search: { en: ["protective equipment", "protection"], ja: ["プロテクター"], fr: ["protections"] } },
  { id: "net", en: "Net", ja: "ネット", reading: "ねっと", fr: "Filet", parent: "playing-gear", search: { en: ["nets"], ja: ["網", "あみ"], fr: ["filets"] } },
  { id: "goal", en: "Goal or target", ja: "ゴール", reading: "ごーる", fr: "But ou cible", parent: "playing-gear", search: { en: ["goal", "goals", "target", "targets"], ja: ["的", "まと"], fr: ["but", "buts", "cible", "cibles"] } },
  { id: "clothing", en: "Clothing", ja: "競技ウェア", reading: "きょうぎうぇあ", fr: "Tenue", parent: "playing-gear", search: { en: ["uniform", "uniforms", "sportswear", "apparel"], ja: ["ウェア", "道着", "どうぎ"], fr: ["tenues", "vêtements", "uniformes"] } },
] as const satisfies readonly TagDefinition[];

type Definition = (typeof TAGS)[number];

/**
 * The id of a kind of emblem.
 * @example
 * ```ts
 * import type { EmblemTag } from "@johnmorrisdotca/dougu-sports/emblems";
 * const tag: EmblemTag = "racquet";
 * console.log(tag);
 * ```
 */
export type EmblemTag = Definition["id"];

const byId: ReadonlyMap<string, Definition> = new Map(TAGS.map((tag) => [tag.id, tag]));

const gear = (...names: string[]): string[] => names.map((name) => `gear:${name}`);

/** The kinds an id has beyond what its group says. */
const LISTED: Partial<Record<EmblemTag, readonly string[]>> = {
  "team-award": ["trophy:ring", "trophy:banner", "trophy:championship-banner", "pennant:championship"],
  ceremony: ["award:ribbon", "trophy:laurel", "trophy:rosette", "trophy:banner", "trophy:championship-banner", "pennant:championship"],
  puck: ["ball:puck"],
  stick: gear("hockey-stick", "goalie-stick", "field-hockey-stick", "lacrosse-stick", "hurley"),
  bat: gear("cricket-bat", "baseball-bat"),
  racquet: gear("table-tennis-paddle", "badminton-racket", "tennis-racket", "squash-racket", "racquetball-racket", "padel-racket", "pickleball-paddle"),
  footwear: gear("hockey-skate", "figure-skate", "speed-skate"),
  "protective-gear": gear("goalie-mask", "football-helmet", "kendo-men", "boxing-glove", "mma-glove", "baseball-glove", "swim-goggles"),
  net: gear("goal-net", "volleyball-net", "takraw-net", "roundnet-set"),
  goal: gear("goal-net", "goalposts", "basketball-hoop", "netball-post", "wicket"),
  clothing: gear("baseball-cap", "mawashi", "karate-gi"),
};

/** The things in the ball group that are thrown, pushed or struck and are no ball. */
const NOT_A_BALL = new Set(["ball:puck", "ball:curling-stone", "ball:shot", "ball:discus", "ball:hammer", "ball:shuttlecock-feather", "ball:shuttlecock-nylon"]);

function groupTags(id: EmblemId): EmblemTag[] {
  const group = id.slice(0, id.indexOf(":"));
  if (group === "award") return ["award"];
  // A banner is a flag hung for a win, and no trophy.
  if (group === "trophy") return id === "trophy:banner" || id === "trophy:championship-banner" ? ["award"] : ["trophy"];
  if (group === "medal") return ["medal"];
  if (group === "crest") return ["crest"];
  if (group === "pennant") return ["pennant"];
  if (group === "sport") return ["sport-icon"];
  if (group === "puck") return ["puck"];
  if (group === "ball") return [NOT_A_BALL.has(id) ? "playing-gear" : "ball"];
  return /^gear:(judogi|obi)/.test(id) ? ["playing-gear", "clothing"] : ["playing-gear"];
}

function tagsFor(id: EmblemId): readonly EmblemTag[] {
  const found = new Set<EmblemTag>();
  const add = (tag: EmblemTag): void => {
    found.add(tag);
    const definition = byId.get(tag);
    if (definition !== undefined && "parent" in definition) add(definition.parent);
  };
  groupTags(id).forEach(add);
  for (const [tag, ids] of Object.entries(LISTED) as [EmblemTag, readonly string[]][]) if (ids.includes(id)) add(tag);
  const kind = NAMED_TROPHIES.find((trophy) => trophy.id === id)?.kind;
  if (kind === "champion" || kind === "team") add("team-award");
  else if (kind === "player" || kind === "coach" || kind === "executive") add("individual-award");
  return Object.freeze([...found].sort());
}

const BY_EMBLEM: ReadonlyMap<EmblemId, readonly EmblemTag[]> = new Map(EMBLEM_IDS.map((id) => [id, tagsFor(id)]));

/**
 * The kinds an emblem is, broader kinds included, in alphabetical order.
 * @param id - An emblem id, such as `gear:hurley`.
 * @returns The ids of its kinds, or an empty list for a value that is no emblem id.
 * @example
 * ```ts
 * import { emblemTags } from "@johnmorrisdotca/dougu-sports/emblems";
 * console.log(emblemTags("gear:hurley").join(" "));
 * // playing-gear stick stick-and-bat
 * ```
 */
export function emblemTags(id: EmblemId): readonly EmblemTag[] {
  return BY_EMBLEM.get(id) ?? [];
}

/**
 * How many of the emblems are of each kind, each emblem counted once for a kind.
 * @param ids - The emblems to count: every emblem when left out.
 * @returns The number for every kind, zero where there is none.
 * @example
 * ```ts
 * import { emblemTagCounts } from "@johnmorrisdotca/dougu-sports/emblems";
 * console.log(emblemTagCounts(["gear:hurley", "gear:hurley", "gear:cricket-bat"])["stick-and-bat"]);
 * // 2
 * ```
 */
export function emblemTagCounts(ids: readonly EmblemId[] = EMBLEM_IDS): Record<EmblemTag, number> {
  const counts = Object.fromEntries(TAGS.map((tag) => [tag.id, 0])) as Record<EmblemTag, number>;
  for (const id of new Set(ids)) for (const tag of emblemTags(id)) counts[tag] += 1;
  return counts;
}

