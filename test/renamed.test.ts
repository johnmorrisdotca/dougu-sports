// An emblem renamed after it was released keeps its old id: every call that takes an id gives the emblem it became.
import assert from "node:assert/strict";
import { test } from "node:test";

import { EMBLEM_ALIASES, EMBLEM_IDS, RENAMED_IDS, parseEmblem, renderEmblem } from "../src/emblems-entry.ts";

test("every renamed id is no emblem now, and names an emblem that is", () => {
  assert.ok(Object.keys(RENAMED_IDS).length > 0);
  for (const [old, now] of Object.entries(RENAMED_IDS)) {
    assert.ok(!(EMBLEM_IDS as readonly string[]).includes(old), `${old} is still an emblem`);
    assert.ok((EMBLEM_IDS as readonly string[]).includes(now), `${old} is renamed to ${now}, which is no emblem`);
  }
});

test("an old id reads as the emblem it became, and draws it", () => {
  for (const [old, now] of Object.entries(RENAMED_IDS)) {
    assert.equal(parseEmblem(old)?.id, now, old);
    assert.equal(parseEmblem(`${old}/line`)?.style, "line", old);
    assert.equal(renderEmblem(old), renderEmblem(now), old);
  }
});

test("the aliases hold every renamed id", () => {
  for (const [old, now] of Object.entries(RENAMED_IDS)) assert.equal(EMBLEM_ALIASES[old], now, old);
});
