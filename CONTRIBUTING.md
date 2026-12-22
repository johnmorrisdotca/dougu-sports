# Contributing

Thank you for helping. Bug reports, ideas and pull requests are all welcome.
Bug reports and ideas go in the
[issues](https://github.com/johnmorrisdotca/dougu-sports/issues).

## The rules

- **No runtime dependencies.** The package is a few modules of plain TypeScript that return strings; a dependency is not
  added for convenience.
- **The core is pure.** Every function returns new values and never changes what it was given.
- **A drawing is a pure function of its options.** No clock, no random number, no counter: the same id and options give the
  same string, and a test holds it. A gradient's id comes from the colour it paints.
- **Anything from outside is made safe.** A colour is read as `#rgb`, `#rrggbb` or `rgb()` and anything else is ignored; text is
  escaped. A new option that reaches the markup has a test with a hostile value.
- **One module per item.** An emblem is one file, `src/emblems/<group>/<name>.ts`, made with `/* @__PURE__ */` and exported by
  its id in capitals, so that one import takes one emblem (the balls and the gear are one module per family). [docs/layout.md](docs/layout.md)
  says where each group goes and how to add one; `test/size.test.ts` holds a single item to a limit for its kind (a medal 5.8 KiB,
  a cup 7.5 KiB or a ball 7.6 KiB gzipped, most of it the renderer; `bindTurn` and a cup 10 KiB).
- **A named trophy is a very close likeness, drawn and never traced** ([docs/likeness.md](docs/likeness.md)). Where a trophy stands for one real trophy (a cup, a bowl, an award with a name), the drawing is a very, very close likeness of the original: the photographs of
  the real object are the reference, the proportions of each part are measured on them, and the drawing is checked against the photograph at the same height until someone who knows the trophy knows it at once. The drawing is our own vector, made in the lathe's
  numbers: never the photograph, never a copy of anyone's drawing, never an automatic trace. The id, the title and the docs may carry the trophy's own name (`trophy:stanley-cup`, "Stanley Cup"), because the name is what it is; the drawing carries no lettering, no logo,
  no league, team or sponsor mark, and no real engraving (a band that holds an engraving is left plain, for the `engrave` option). A trophy that stands for no real one stays generic and is named for what it is (`trophy:hockey-cup`: a tall banded silver cup). The
  photograph looked at, and its licence, go in `docs/likeness-sources.md`. Look at a contact sheet (`node scripts/emblem-sheet.ts sheet.png trophy/<name>`) at 256, 64 and 16 pixels, light and dark, and at the comparison (`node scripts/likeness.ts compare`).
- **Japanese names are read** by someone who reads Japanese before they ship.
- **Test what you change.** Tests sit in `test/`. A rule you change has a test that would have caught it.
- **Art is drawn for this package, never copied.** No icon set, emoji, clip art or photograph goes in, so `LICENSES/` holds the MIT text and nothing
  else, and `NOTICE.md` has no sources to list (it keeps the rulebooks the balls' sizes are read from: facts, not art). No logo or mark of a league,
  team or federation: every emblem is generic.
- **Names are short.** An emblem's `en`, `ja` and `fr` are its accessible name (the `<title>` a screen reader reads): about 26 characters at most in English
  and 12 in Japanese. What does not fit goes in `src/emblems/emblem.descriptions.ts`, for the docs and the gallery.
- **`docs/gallery.md` (English) and `docs/gallery.ja.md` (Japanese) are made from the package**: `pnpm gallery` rewrites them, and `pnpm test:readme` checks them.
- **Docs pages are single-language, except the README.** The README is in English and in Japanese in one file: every heading is `English / 日本語`, and every paragraph is in English and then in plain Japanese. Every page of `docs/` is in one language: one page per language, made from one source where that is practical, the Japanese one named `<name>.ja.md`, and the two linked at the top with a line such as `日本語 · English`. No page mixes English and Japanese in a table or in its prose, and a demo switches language with a control. Proper nouns and code identifiers (an id such as `gear:judogi`, a constant) stay as they are on both pages, and a Japanese term that is itself the subject (the package's own name, a knot) may appear once on an English page as a quoted name. The exception is a page about the translations themselves (`docs/strings-ja.md`, a terminology reference), which may show both languages side by side. A test, `docs-language.test`, holds the docs to this and lists each exception with its reason.
- **A README table, example or count that a test holds to the code** changes together with the code: `pnpm test:readme` runs
  the runnable JavaScript examples in the README, the top-level `docs/` pages and the guides. It also checks that the README, the API guide or the gallery names every runtime export of the main entry. `pnpm test:usage` checks the guide examples in `examples/`.
- **Option values and names are kebab case where they are words** (`"metal"`, `"line"`, `"color"`).
- **Needs Node 22 or later** to use the package, and **22.18 or later** to work on it: the tests, the scripts (`scripts/*.ts`) and the demo's server run TypeScript directly with Node's own type stripping, with no `tsx` and no build step. So the TypeScript in `scripts/`, `test/`, `e2e/` and `demo/` uses only syntax that can be erased: no `enum`, no `namespace`, no constructor parameter properties (`erasableSyntaxOnly` rejects them), `import type` for types, and a `.ts` extension on every relative import. `pnpm typecheck` checks all of it. The demo's scripts (`demo/*.ts`) run in a browser, so `scripts/page.ts` builds them with esbuild into `.js`.
- **Ports.** This package owns local ports 7200 to 7224 and nothing outside them. The demo's server is on 7200 (`scripts/dev.ts`),
  the tests' on 7201 (`playwright.config.ts`; `TEST_PORT` names another, so that two worktrees do not meet), the picture script's on 7202, and any other server or worktree takes 7203 and up.
  Check with `lsof -iTCP:<port> -sTCP:LISTEN` first, and stop a server by its process id, never by name.

## Pull requests

One change per pull request. Say what changed and how you checked it, and add a line to `CHANGELOG.md` under **Unreleased**:
for a change a user would notice, and for one to the repository alone.

## Commands

```sh
pnpm check          # Biome, strict TypeScript, build, Vitest coverage and the packed package
pnpm test --coverage # verify the coverage floor for src/
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry, bundle one item
TEST_PORT=7201 pnpm test:demo # Playwright at phone and desk widths, with axe and screenshots
pnpm test:readme    # run the examples of the README and of docs/ against the built package
pnpm revisions      # after pnpm build: keep the revision ledger (scripts/revisions.json) from each id's reference drawing
pnpm revisions --release   # at a release only: as pnpm revisions, and stamps the revisions marked next with package.json's new version
pnpm gallery        # rewrite docs/gallery.md and docs/gallery.ja.md from the built package
pnpm screenshots    # the README's pictures, into docs/images
pnpm dev            # the demo on http://127.0.0.1:7200/ (and /gallery.html)
```

Install the local browsers with `pnpm exec playwright install chromium webkit`. To update the screenshots, run
`TEST_PORT=7201 pnpm test:demo e2e/quality.demo.ts --project=chromium-desk --update-snapshots` in the Linux Playwright image pinned in CI.

## Versions, revisions and ids

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

- **Patch**: fixes that do not change any drawing.
- **Minor**: new emblems and options, and emblems redrawn (always listed in `CHANGELOG.md` and in `revisions.json`).
- **Major**: removing an emblem id or an export, or a breaking change to the API.

Anyone who needs a frozen look pins an exact version. Old versions stay on npm and on the CDN, and old drawings are not kept inside the package.

- **An emblem id is permanent.** Never remove one or rename one away. To rename an emblem, change its id and add the old id to `RENAMED_IDS` in `src/emblems/emblem.ids.ts` (old id, then new id): `parseEmblem` and so every call that takes an id then give the emblem it became, and `test/renamed.test.ts` holds it. The revisions move to the new id. `pnpm revisions` refuses a released id that is neither an emblem nor in that map. The same holds for the maker marks and team logos of `/brands`.
- **Revisions are counted, not typed.** `pnpm revisions` draws each id's reference drawing from the built package (`renderEmblem` of the id with no options, and `makerLogo` or `teamLogo` for a brand mark, as `maker:<id>` and `team:<id>`) and fingerprints it: the first 16 digits of the SHA-256 of the text. A drawing carries no version, so a release that changes only the version changes no fingerprint. `scripts/revisions.json` is the ledger: for each id, a list of `{ revision, version, hash }`. When a fingerprint changes, `pnpm revisions` adds a revision marked `next`, and a drawing changed again before the release is still the one revision. Run `pnpm build` first, commit the ledger with the change, never edit it by hand, and list the redrawn emblems in the changelog. A change that leaves the reference drawing as it was (a doc, a word, an option's other values, the turn) changes no revision.
- **At a release**, after the version is bumped and *Unreleased* is moved in `CHANGELOG.md`, run `pnpm build` and `pnpm revisions --release`: it stamps each revision marked `next` with the new version, and a test fails until it is done. `pnpm build` writes the ledger into the package as `revisions.json`, with each id's current revision, the version it first shipped in, and its history.

## A release that adds something to look at

New visual feature (a trophy, a ball series, a uniform or gear, a style)? Update the README images (`pnpm screenshots`, or `ONLY=<name> node scripts/screenshots.ts` for one) and add a showcase section to the docs if the current examples do not show it well, linked from the README. A small fix or an internal change needs neither.

## Releasing

Maintainers update `package.json` and `src/version.ts`, move *Unreleased* under the dated version in `CHANGELOG.md`, and
stamp the revision ledger as described above. After the release commit is on `main` and CI passes, the owner starts **Release**
from the repository's Actions tab. The workflow checks and builds the package, creates the matching `vX.Y.Z` tag,
attaches the tarball to the GitHub release and publishes to npm through trusted publishing. It skips versions already on npm.
