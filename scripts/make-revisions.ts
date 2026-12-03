// Keeps the revision ledger, scripts/revisions.json (`pnpm revisions`, after `pnpm build`): each emblem's reference drawing (`renderEmblem` of its id) and each brand mark's is fingerprinted, and a drawing that changed
// is the id's next revision. `pnpm revisions --release`, run when a release is prepared and package.json has the new version, stamps the revisions still marked `next` with that version.
import { readFileSync } from "node:fs";
import process from "node:process";

import { hashOf, readLedger, referenceDrawings, updateLedger, writeLedger } from "./revisions.ts";

const dist = new URL("../dist/", import.meta.url).href;
const { RENAMED_IDS } = (await import(`${dist}emblems-entry.js`)) as { RENAMED_IDS: Record<string, string> };
const version = (JSON.parse(readFileSync("package.json", "utf8")) as { version: string }).version;

const drawings = await referenceDrawings(dist);
const hashes = Object.fromEntries(Object.entries(drawings).map(([id, svg]) => [id, hashOf(svg)]));
const ledger = updateLedger(readLedger(), hashes, { renamed: RENAMED_IDS, release: process.argv.includes("--release"), version });
writeLedger(ledger);
const waiting = Object.values(ledger).filter((entries) => entries.at(-1)?.version === "next").length;
console.log(`revisions: ${Object.keys(ledger).length} ids, ${waiting} marked next`);
