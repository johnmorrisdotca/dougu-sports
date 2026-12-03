// Every id has a revision, counted by `pnpm revisions` from the fingerprint of its reference drawing: it moves when the drawing does, and for nothing else.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { MAKER_IDS, TEAM_IDS, makerLogo, teamLogo } from "../src/brands-entry.ts";
import { EMBLEM_IDS, RENAMED_IDS, renderEmblem } from "../src/emblems-entry.ts";
import { VERSION } from "../src/version.ts";
import { LEDGER, NEXT, currentOf, hashOf, readLedger, shippedText, updateLedger } from "../scripts/revisions.ts";
import type { Ledger } from "../scripts/revisions.ts";

const entry = (revision: number, version: string, hash: string) => ({ revision, version, hash });
const released: Ledger = { "ball:a": [entry(1, "1.0.0", "aaaa")], "ball:b": [entry(1, "1.0.0", "bbbb"), entry(2, "1.2.0", "cccc")] };

test("the ledger leaves every id as it was when no drawing changed", () => {
  assert.deepEqual(updateLedger(released, { "ball:a": "aaaa", "ball:b": "cccc" }), released);
});

test("a new id comes in at revision 1, marked next until a release stamps it", () => {
  const next = updateLedger(released, { "ball:a": "aaaa", "ball:b": "cccc", "ball:c": "dddd" });
  assert.deepEqual(next["ball:c"], [entry(1, NEXT, "dddd")]);
  assert.deepEqual(updateLedger(next, { "ball:a": "aaaa", "ball:b": "cccc", "ball:c": "dddd" }, { release: true, version: "1.1.0" })["ball:c"], [entry(1, "1.1.0", "dddd")]);
});

test("an id whose drawing changed takes its next revision, and no other id does", () => {
  const next = updateLedger(released, { "ball:a": "eeee", "ball:b": "cccc" });
  assert.deepEqual(next["ball:a"], [entry(1, "1.0.0", "aaaa"), entry(2, NEXT, "eeee")]);
  assert.deepEqual(next["ball:b"], released["ball:b"]);
  assert.deepEqual(currentOf(next["ball:a"] as never), { revision: 2, revisedIn: NEXT });
});

test("a drawing changed twice before a release is one revision, and one changed back is none", () => {
  const once = updateLedger(released, { "ball:a": "eeee", "ball:b": "cccc" });
  const twice = updateLedger(once, { "ball:a": "ffff", "ball:b": "cccc" });
  assert.deepEqual(twice["ball:a"], [entry(1, "1.0.0", "aaaa"), entry(2, NEXT, "ffff")]);
  assert.deepEqual(updateLedger(twice, { "ball:a": "aaaa", "ball:b": "cccc" })["ball:a"], released["ball:a"]);
});

test("a release stamps the revisions marked next with its version, and no others", () => {
  const changed = updateLedger(released, { "ball:a": "eeee", "ball:b": "cccc" });
  const stamped = updateLedger(changed, { "ball:a": "eeee", "ball:b": "cccc" }, { release: true, version: "1.1.0" });
  assert.deepEqual(stamped["ball:a"], [entry(1, "1.0.0", "aaaa"), entry(2, "1.1.0", "eeee")]);
  assert.deepEqual(stamped["ball:b"], released["ball:b"]);
});

test("updating does not change the ledger it was given", () => {
  const before = JSON.parse(JSON.stringify(released)) as Ledger;
  updateLedger(released, { "ball:a": "eeee", "ball:b": "zzzz", "ball:c": "dddd" }, { release: true, version: "1.1.0" });
  assert.deepEqual(released, before);
});

test("a released id that is neither an id nor renamed is refused: an id is never removed", () => {
  assert.throws(() => updateLedger(released, { "ball:a": "aaaa" }), /ball:b/);
  assert.deepEqual(updateLedger(released, { "ball:a": "aaaa", "ball:b-new": "cccc" }, { renamed: { "ball:b": "ball:b-new" } })["ball:b-new"], released["ball:b"]);
});

test("the fingerprint is of the drawing alone, the same each time", () => {
  assert.equal(hashOf("<svg/>"), hashOf("<svg/>"));
  assert.notEqual(hashOf("<svg/>"), hashOf("<svg />"));
  assert.match(hashOf("<svg/>"), /^[0-9a-f]{16}$/);
});

const drawings: Record<string, string> = {
  ...Object.fromEntries(EMBLEM_IDS.map((id) => [id, renderEmblem(id)])),
  ...Object.fromEntries(MAKER_IDS.map((id) => [`maker:${id}`, makerLogo(id)])),
  ...Object.fromEntries(TEAM_IDS.map((id) => [`team:${id}`, teamLogo(id)])),
};

test("a drawing is the same each time and carries no version, so a release that changes only the version changes no revision", () => {
  for (const id of EMBLEM_IDS) {
    assert.equal(drawings[id], renderEmblem(id), id);
    assert.ok(!(drawings[id] as string).includes(VERSION), `${id} names the version`);
  }
});

const ledger = readLedger();

test("the ledger holds every emblem and brand mark, at the fingerprint of the drawing it has now (if not: pnpm build, then pnpm revisions)", () => {
  for (const [id, svg] of Object.entries(drawings)) {
    assert.ok(ledger[id], `${id} is not in ${LEDGER}: run pnpm revisions`);
    assert.equal(ledger[id]?.at(-1)?.hash, hashOf(svg), `${id} is drawn differently from its last revision: run pnpm build, then pnpm revisions`);
  }
});

test("the ledger holds no id that is neither an emblem nor a brand mark: ids are never removed or renamed away", () => {
  for (const id of Object.keys(ledger)) assert.ok(drawings[id] !== undefined, `${id} is in ${LEDGER} but is nothing the package draws`);
  for (const [old, now] of Object.entries(RENAMED_IDS)) {
    assert.ok(!(EMBLEM_IDS as readonly string[]).includes(old), `${old} is renamed, so it is no emblem`);
    assert.ok((EMBLEM_IDS as readonly string[]).includes(now), `${old} is renamed to ${now}, which is no emblem`);
  }
});

test("each id's revisions are numbered 1, 2, 3 in order, with a version that never goes back", () => {
  for (const [id, entries] of Object.entries(ledger)) {
    assert.deepEqual(entries.map((one) => one.revision), entries.map((_, at) => at + 1), id);
    for (const one of entries.slice(0, -1)) assert.notEqual(one.version, NEXT, `${id}: only the latest revision can be marked ${NEXT}`);
  }
});

test("the shipped file lists every id's current revision, the version it first shipped in, and its history", () => {
  const file = JSON.parse(shippedText(ledger, "1.0.0")) as { version: string; items: Record<string, unknown> };
  assert.equal(file.version, "1.0.0");
  assert.deepEqual(Object.keys(file.items).sort(), Object.keys(drawings).sort());
  for (const id of Object.keys(drawings)) assert.deepEqual(file.items[id], { ...currentOf(ledger[id] as never), history: ledger[id] }, id);
});

test("no revision is marked next once the changelog's Unreleased is empty (a release: run pnpm revisions --release)", () => {
  const log = readFileSync("CHANGELOG.md", "utf8").replace(/\r\n/g, "\n");
  const unreleased = log.split(/^## \[Unreleased\]\n/m)[1]?.split(/^## \[/m)[0]?.trim() ?? "";
  const waiting = Object.entries(ledger).filter(([, entries]) => entries.some((one) => one.version === NEXT)).map(([id]) => id);
  if (unreleased === "") assert.deepEqual(waiting, [], "a release has revisions not yet stamped with its version: run pnpm revisions --release");
});
