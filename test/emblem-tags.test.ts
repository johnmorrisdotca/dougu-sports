// The kinds of emblem: the vocabulary, which ids carry what, and the searches they are for.
import assert from "node:assert/strict";
import { test } from "vitest";

import { EMBLEM_IDS, TAGS, emblemInfo, emblemTagCounts, emblemTags, findEmblems } from "../src/emblems-entry.ts";
import type { EmblemTag } from "../src/emblems-entry.ts";

test("every tag has its names in every language, a reading in kana, a parent that exists and at least one emblem", () => {
  const ids = new Set<string>(TAGS.map((tag) => tag.id));
  assert.equal(ids.size, TAGS.length);
  const counts = emblemTagCounts();
  for (const tag of TAGS) {
    assert.match(tag.id, /^[a-z]+(-[a-z]+)*$/);
    assert.ok(tag.en && tag.ja && tag.fr && tag.search.en.length && tag.search.ja.length && tag.search.fr.length, tag.id);
    assert.match(tag.reading, /^[ぁ-ゖー]+$/);
    if ("parent" in tag) assert.ok(ids.has(tag.parent) && tag.parent !== tag.id, tag.id);
    assert.ok(counts[tag.id] > 0, tag.id);
  }
});

test("every emblem has a kind, sorted and with the broader kinds", () => {
  for (const id of EMBLEM_IDS) {
    const tags = emblemTags(id);
    assert.ok(tags.length > 0, id);
    assert.deepEqual(tags, [...new Set(tags)].sort(), id);
    for (const one of tags) {
      const definition = TAGS.find((tag) => tag.id === one);
      if (definition !== undefined && "parent" in definition) assert.ok(tags.includes(definition.parent), `${id} ${one}`);
    }
    assert.deepEqual(emblemInfo(id).tags, tags);
  }
});

test("every name, reading and search word of a tag finds all its emblems", () => {
  for (const tag of TAGS) {
    for (const term of [tag.id, tag.en, tag.ja, tag.fr, tag.reading, ...tag.search.en, ...tag.search.ja, ...tag.search.fr]) {
      const found = findEmblems(term);
      for (const id of EMBLEM_IDS) if (emblemTags(id).includes(tag.id)) assert.ok(found.includes(id), `${term}: ${id}`);
    }
  }
});

test("the searches by kind find emblems across sports", () => {
  const has = (query: string, ...ids: string[]): void => {
    const found: string[] = findEmblems(query);
    for (const id of ids) assert.ok(found.includes(id), `${query}: ${id}`);
  };
  has("protective gear", "gear:goalie-mask", "gear:football-helmet", "gear:boxing-glove", "gear:kendo-men");
  has("防具", "gear:goalie-mask", "gear:kendo-men");
  has("équipement de protection", "gear:goalie-mask");
  has("ecusson", "crest:shield");
  has("bâton de baseball", "gear:baseball-bat");
  has("stick and bat", "gear:hockey-stick", "gear:hurley", "gear:cricket-bat", "gear:baseball-bat");
  has("team awards", "trophy:stanley-cup", "trophy:lombardi-trophy", "pennant:championship");
  assert.ok(!findEmblems("team awards").includes("trophy:hart-trophy"));
  assert.ok(findEmblems("個人賞").includes("trophy:hart-trophy"));
});

test("a broad or short word keeps to what it names", () => {
  const ball = findEmblems("ball");
  for (const id of ["ball:shot", "ball:discus", "ball:shuttlecock-nylon", "ball:curling-stone", "ball:puck"] as const) assert.ok(!ball.includes(id), id);
  assert.ok(!findEmblems("bat").includes("gear:relay-baton"));
  assert.ok(!findEmblems("net").includes("ball:netball"));
  assert.ok(findEmblems("gloves").includes("gear:boxing-glove"));
  assert.ok(findEmblems("shoe").includes("gear:speed-skate"));
  assert.ok(!findEmblems("どうぎ").includes("gear:baseball-cap"));
  assert.deepEqual(findEmblems("zzzx-no-such-kind"), []);
});

test("an exact name comes first, and the tag option and the limit narrow the answer", () => {
  assert.equal(findEmblems("gear:hurley")[0], "gear:hurley");
  assert.equal(findEmblems("Golf ball")[0], "ball:golf");
  assert.deepEqual(findEmblems(""), [...EMBLEM_IDS]);
  assert.deepEqual(findEmblems("", { tag: [] }), [...EMBLEM_IDS]);
  assert.deepEqual(findEmblems("goalie", { tag: "protective-gear" }), ["gear:goalie-mask"]);
  const either: EmblemTag[] = ["bat", "footwear"];
  assert.equal(findEmblems("", { tag: either }).length, 5);
  assert.equal(findEmblems("", { tag: either, limit: 2 }).length, 2);
  assert.equal(emblemTagCounts(findEmblems("", { tag: either }))["playing-gear"], 5);
});
