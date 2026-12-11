// The revision ledger: for each id, the list of its drawings as released, each with the package version it first shipped in and a fingerprint of the finished drawing.
// `pnpm revisions` keeps scripts/revisions.json by it: a drawing that changes gets the next revision, and one that does not change keeps its own. Nothing here is typed by hand.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

export interface LedgerEntry {
  revision: number;
  version: string;
  hash: string;
}

export type Ledger = Record<string, LedgerEntry[]>;

export const LEDGER = "scripts/revisions.json";

/** The version a revision carries until a release stamps it. */
export const NEXT = "next";

/** A fingerprint of one drawing, the reference drawing of an id (`renderEmblem` of an emblem's id, `makerLogo` or `teamLogo` of a brand's): the first 16 hex digits of the SHA-256 of the text. A drawing carries no version, so a release that changes only the version changes no fingerprint. */
export const hashOf = (svg: string): string => createHash("sha256").update(svg).digest("hex").slice(0, 16);

export const readLedger = (): Ledger => JSON.parse(readFileSync(LEDGER, "utf8")) as Ledger;

/** One id to a line, in id order, so a changed drawing is a one-line change in the ledger. */
export const ledgerText = (ledger: Ledger): string => `{\n${Object.keys(ledger).sort().map((id) => `  ${JSON.stringify(id)}: ${JSON.stringify(ledger[id])}`).join(",\n")}\n}\n`;

export const writeLedger = (ledger: Ledger): void => writeFileSync(LEDGER, ledgerText(ledger));

/**
 * The ledger after a run of `pnpm revisions`. `hashes` is each current id's fingerprint; `renamed` maps an old id to the id it became.
 * A new id starts at revision 1, and a changed drawing takes the next revision, both marked `next` until a release stamps them with `version` (`release`).
 * A drawing that changes again before that release stays the one revision, and one changed back to what was released is no revision at all.
 * A released id that is neither an id nor renamed is an error: ids are never removed.
 */
export function updateLedger(ledger: Ledger, hashes: Record<string, string>, { renamed = {}, release = false, version = "" }: { renamed?: Record<string, string>; release?: boolean; version?: string } = {}): Ledger {
  const next: Ledger = {};
  for (const [id, entries] of Object.entries(ledger)) next[id] = entries.map((entry) => ({ ...entry }));
  for (const [old, now] of Object.entries(renamed)) {
    if (next[old] !== undefined && next[now] === undefined) next[now] = next[old];
    delete next[old];
  }
  const gone = Object.keys(next).filter((id) => hashes[id] === undefined);
  if (gone.length > 0) throw new Error(`a released id was removed: ${gone.join(", ")}. An id is never removed; rename it in RENAMED_IDS (src/emblems/emblem.ids.ts), or release a major version`);
  for (const [id, hash] of Object.entries(hashes)) {
    next[id] ??= [];
    const entries = next[id];
    const last = entries.at(-1);
    if (last === undefined) entries.push({ revision: 1, version: NEXT, hash });
    else if (last.hash !== hash) {
      if (last.version !== NEXT) entries.push({ revision: last.revision + 1, version: NEXT, hash });
      else if (entries.length > 1 && entries.at(-2)?.hash === hash) entries.pop();
      else last.hash = hash;
    }
  }
  if (release) for (const entries of Object.values(next)) for (const entry of entries) if (entry.version === NEXT) entry.version = version;

  return next;
}

/** What the ledger says of an id: its current revision and the package version that revision first shipped in. */
export const currentOf = (entries: LedgerEntry[]): { revision: number; revisedIn: string } => ({ revision: entries.at(-1)?.revision ?? 0, revisedIn: entries.at(-1)?.version ?? NEXT });

/** The file shipped as `revisions.json`: for each id its current revision, the version it first shipped in, and every revision it has had. */
export const shippedText = (ledger: Ledger, version: string): string =>
  `${JSON.stringify({ version, items: Object.fromEntries(Object.keys(ledger).sort().map((id) => [id, { ...currentOf(ledger[id] as LedgerEntry[]), history: ledger[id] }])) })}\n`;

/**
 * The id and the reference drawing of everything the package draws by id, from the built package: every emblem by `renderEmblem` (its id), and the fictional maker marks and team logos of `/brands`
 * as `maker:<id>` and `team:<id>`.
 */
export async function referenceDrawings(dist = new URL("../dist/", import.meta.url).href): Promise<Record<string, string>> {
  const { EMBLEM_IDS, renderEmblem } = await import(`${dist}emblems-entry.js`);
  const { MAKER_IDS, TEAM_IDS, makerLogo, teamLogo } = await import(`${dist}brands-entry.js`);
  return {
    ...Object.fromEntries((EMBLEM_IDS as string[]).map((id) => [id, renderEmblem(id) as string])),
    ...Object.fromEntries((MAKER_IDS as string[]).map((id) => [`maker:${id}`, makerLogo(id) as string])),
    ...Object.fromEntries((TEAM_IDS as string[]).map((id) => [`team:${id}`, teamLogo(id) as string])),
  };
}
