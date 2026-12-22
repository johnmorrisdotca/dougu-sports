// The search of the emblems by name and by kind, in English, Japanese and French. It reads the names from the registry, so it takes every drawing with it.
import { EMBLEM_IDS, type EmblemId } from "./emblem.ids.ts";
import { NAMED_TROPHIES } from "./emblem.named.ts";
import { EMBLEM_TABLE } from "./emblem.registry.ts";
import { TAGS, emblemTags, type EmblemTag } from "./emblem.tags.ts";

/**
 * What `findEmblems` narrows its answer by.
 * @example
 * ```ts
 * import { findEmblems } from "@johnmorrisdotca/dougu-sports/emblems";
 * import type { FindOptions } from "@johnmorrisdotca/dougu-sports/emblems";
 * const options: FindOptions = { tag: ["stick", "bat"], limit: 3 };
 * console.log(findEmblems("", options).length);
 * // 3
 * ```
 */
export interface FindOptions {
  /** One kind, or several: an emblem of any one of them is kept. */
  tag?: EmblemTag | readonly EmblemTag[];
  /** The most ids to return. */
  limit?: number;
}

// Accents are dropped from Latin letters only: the marks of kana are other code points and stay.
const fold = (text: string): string => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFKC").toLowerCase().replace(/[’']/g, "").replace(/[\s,()/_-]+/g, " ").trim();
const JAPANESE = /[\u3040-\u30ff\u3400-\u9fff]/;

const TERMS: ReadonlyMap<string, readonly EmblemTag[]> = (() => {
  const terms = new Map<string, EmblemTag[]>();
  for (const tag of TAGS) {
    for (const term of new Set([tag.id, tag.en, tag.ja, tag.fr, tag.reading, ...tag.search.en, ...tag.search.ja, ...tag.search.fr].map(fold))) terms.set(term, [...(terms.get(term) ?? []), tag.id]);
  }
  return terms;
})();

/** An emblem's own words: the part of its id after the group (the group is a folder, not a description), its names, and a named trophy's full name and sport. */
function wordsOf(id: EmblemId): { names: readonly string[]; text: string } {
  const emblem = EMBLEM_TABLE[id];
  const trophy = NAMED_TROPHIES.find((one) => one.id === id);
  const names = [id, emblem.en, emblem.ja, emblem.fr, ...(trophy === undefined ? [] : [trophy.name])].map(fold);
  return { names, text: fold([id.slice(id.indexOf(":") + 1), emblem.en, emblem.ja, emblem.fr, trophy?.name ?? "", trophy?.sport ?? ""].join(" ")) };
}

/** Japanese is found inside a word, having no spaces. A short Latin word is a whole word or its plural, so that "bat" is no "baton"; a longer one may be the start of a word, or the plural of one ("gloves" finds a glove). */
function inText(text: string, word: string): boolean {
  if (JAPANESE.test(word)) return text.includes(word);
  return text.split(" ").some((one) => (word.length > 3 ? one.startsWith(word) || word === `${one}s` : one === word || one === `${word}s`));
}

/** The query as kinds and plain words: the longest run of words that names a kind is that kind, and each word left over is looked for in the emblem's own words. */
function read(query: string): { kinds: (readonly EmblemTag[])[]; words: string[] } {
  const parts = fold(query).split(" ").filter(Boolean);
  const kinds: (readonly EmblemTag[])[] = [];
  const words: string[] = [];
  for (let from = 0; from < parts.length; ) {
    let to = parts.length;
    while (to > from && !TERMS.has(parts.slice(from, to).join(" "))) to -= 1;
    const kind = TERMS.get(parts.slice(from, to).join(" "));
    if (to === from || kind === undefined) {
      words.push(...parts.slice(from, from + 1));
      from += 1;
    } else {
      kinds.push(kind);
      from = to;
    }
  }
  return { kinds, words };
}

/**
 * The emblems a search finds, by name or by kind, in English, Japanese or French. The name of a kind ("protective gear", `防具`) finds every emblem of it; other words are looked for in the id and the names; every part of the query must fit. An emblem whose id or name is the whole query comes first, and the rest keep the order of `EMBLEM_IDS`.
 * @param query - The words to look for. An empty query finds every emblem.
 * @param options - `tag` keeps the emblems of one kind or of any of several; `limit` caps how many are returned.
 * @returns The ids found, a new array on each call.
 * @example
 * ```ts
 * import { findEmblems } from "@johnmorrisdotca/dougu-sports/emblems";
 * console.log(findEmblems("stick and bat").includes("gear:cricket-bat"), findEmblems("goalie protective gear"));
 * // true [ 'gear:goalie-mask' ]
 * ```
 */
export function findEmblems(query: string, options: FindOptions = {}): EmblemId[] {
  const { kinds, words } = read(query);
  const only = typeof options.tag === "string" ? [options.tag] : (options.tag ?? []);
  const whole = fold(query);
  const first: EmblemId[] = [];
  const rest: EmblemId[] = [];
  for (const id of EMBLEM_IDS) {
    const tags = emblemTags(id);
    if (only.length > 0 && !only.some((tag) => tags.includes(tag))) continue;
    const { names, text } = wordsOf(id);
    if (names.includes(whole)) first.push(id);
    else if (kinds.every((any) => any.some((tag) => tags.includes(tag))) && words.every((word) => inText(text, word))) rest.push(id);
  }
  return [...first, ...rest].slice(0, options.limit);
}
