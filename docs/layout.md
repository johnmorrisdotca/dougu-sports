# Layout: where the art goes

[Back to the README](../README.md) · [日本語](layout.ja.md) · English

This page says where each kind of emblem lives in the source, how one is added, and what the tests hold it to.

## The folders

```text
src/
  index.ts                   the full registry (every emblem, the functions, each emblem as a constant)
  emblems-entry.ts           ./emblems: renderEmblem, the helpers and the ids, with no single drawing imported by name
  turn-entry.ts              ./turn: emblemFrame, ballFrame and bindTurn
  turn-control.ts            bindTurn, which takes an emblem object and imports no drawing and not the registry (a module of its own, so importing an emblem never pulls it in)
  turn-registry.ts           what bindTurn loads, with a dynamic import, when it is given an id
  turn-full.ts               the main entry's bindTurn: the same, with the registry in hand, so an id is drawn at once
  brands-entry.ts            ./brands: the made-up maker marks and team logos (src/brands/: the data, the stroke alphabet of the wordmarks, the drawing, and the printing on a ball)
  emblems/
    emblem.core.ts           options, colours, gradients, the wrapper, the Emblem type (imports nothing)
    emblem.ids.ts            the ids, the groups, the sports, the short names, and the folder of each group
    emblem.registry.ts       every emblem by id (a table keyed by the id union)
    emblem.api.ts            renderEmblem, emblemFrame, ballFrame, crest, medal, sportIcon, parseEmblem and the rest
    emblem.lathe.ts          the renderer for a body of revolution (a cup, an urn, a column with a ball on it)
    emblem.shapes.ts         the renderer for a flat object (a medal, a crest: a front and a back, to flip) and for an icon
    emblem.descriptions.ts   the longer description of an emblem, for the docs and the gallery (the names are short)
    emblem.medal.ts          the builders the medals and place badges share
    emblem.compose.ts        an emblem taken apart and put into another document with unique ids (sprite, podium, award case)
    emblem.uri.ts            emblemDataUri
    emblem.sprite.ts         emblemSprite
    emblem.equipment.ts      sportEquipment
    emblem.display.ts        podium and awardCase
    emblem.engrave.ts        engraving: the lines of a text fitted to a plate or set round a plinth, and the ink that reads on the metal
    emblem.flip.ts           the one coin-flip turn of every flat drawing (gear, icons), with its mirrored back and its rim
    emblem.pennant.ts        the renderer for the pennant
    award/                   six awards
    trophy/                  the trophies, generic and named
    medal/                   gold, silver and bronze, and the badges for the first three places
    crest/                   the four generic crests
    sport/                   one pictogram for each of the forty-two sports
    pennant/                 the championship pennant
    ball/                    the balls, drawn in 3D by their own engine (ball.engine.ts), one module per family (the vintage, era-style and patterned soccer balls are ball.soccer.vintage.ts, ball.soccer.era.ts and ball.soccer.store.ts, the baseballs of other threads ball.baseball.vintage.ts, the national volleyballs ball.volleyball.flag.ts, and what they are decorated with ball.decal.ts); also the printed pucks (ball.puck.print.ts, their face in ball.face.ts, the lettering in ball.letters.ts); and what paints and prints a baseball, a softball and a classic soccer ball (ball.print.ts: the options, the label and `printed()`; ball.warp.ts: a logo carried onto the sphere; ball.script.ts: our cursive script; ball.region.ts and ball.contrast.ts: a two-tone fill and the thread that shows; ball.printable.ts: the printed balls the registry takes)
    gear/                    the gear, one module per piece or family
```

Each group has a folder of its own (`EMBLEM_FOLDERS` in `src/emblems/emblem.ids.ts`), so no two ids share a file name: `crest:shield` and `award:shield` are `crest/shield.ts` and `award/shield.ts`.

## One module per item

An item is one file named by the last part of its id, which exports one constant named by the whole id in capitals:

| Id | File | Export | Import one alone |
| --- | --- | --- | --- |
| `trophy:hockey-cup` | `src/emblems/trophy/hockey-cup.ts` | `TROPHY_HOCKEY_CUP` | `@johnmorrisdotca/dougu-sports/trophy/hockey-cup` |
| `medal:gold` | `src/emblems/medal/gold.ts` | `MEDAL_GOLD` | `@johnmorrisdotca/dougu-sports/medal/gold` |
| `crest:shield` | `src/emblems/crest/shield.ts` | `CREST_SHIELD` | `@johnmorrisdotca/dougu-sports/crest/shield` |
| `sport:nhl` | `src/emblems/sport/nhl.ts` | `SPORT_NHL` | `@johnmorrisdotca/dougu-sports/sport/nhl` |
| `award:crown` | `src/emblems/award/crown.ts` | `AWARD_CROWN` | `@johnmorrisdotca/dougu-sports/award/crown` |

The balls and the gear are drawn in families by engines of their own, so a family is one module, named `ball.<family>.ts` or `gear.<family>.ts`, that exports a constant for each member: `ball:squash`, `ball:squash-yellow` and the other squash balls are in `ball/ball.squash.ts` (`BALL_SQUASH_DOUBLE_YELLOW`, `BALL_SQUASH_YELLOW`...), and `gear:hurley` is `GEAR_HURLEY` in `gear/gear.sticks.ts`. The folders also hold the engines (`ball.engine.ts`, `ball.math.ts`, `gear.core.ts`...) and an index of each (`ball.index.ts`, `gear.index.ts`), which the registry reads.

The `exports` map in `package.json` has one wildcard for each folder (`./award/*`, `./trophy/*`, `./medal/*`, `./crest/*`, `./sport/*`, `./ball/*`, `./gear/*`, `./pennant/*`), so a new file needs no change there. The constant is made with `/* @__PURE__ */ defineLathe(…)`, `defineFlat(…)`, `defineIcon(…)`, `defineMaterial(…)` or `defineBall(…)`, and the package declares a side effect only for `./dist/element.js`, so a bundler that imports one module takes that item and the renderer it uses, and nothing else. `test/size.test.ts` bundles one item of each kind with esbuild and holds it to a limit for its kind.

## Adding an emblem

1. Write `src/emblems/<folder>/<name>.ts` (for a ball or a piece of gear, add it to a family module or write one, and list it in the folder's index).
2. Add the id to its list in `src/emblems/emblem.ids.ts` (`TROPHY_IDS`, `MEDAL_IDS`, …); the `EmblemId` union follows.
3. Add the constant to `OWN` in `src/emblems/emblem.registry.ts` (a missing or extra entry is a type error; balls and gear come from their indexes) and an export to `src/index.ts`.
4. Name it in English, Japanese and French, short, because the name is the accessible name (the English is the drawing's `<title>`: about 26 characters at most in English and 12 in Japanese), and put what does not fit in `src/emblems/emblem.descriptions.ts`. Have the Japanese and the French read by someone who reads them.
5. Look at it: `node scripts/emblem-sheet.ts sheet.png trophy/<name>` draws a contact sheet at 256, 64 and 16 pixels in light and dark, and with `--turn` five yaws. Compare it with what it stands for (for a named trophy, side by side with the photograph: `node scripts/likeness.ts compare`, see [likeness.md](likeness.md)), and keep every drawing free of lettering, logos and marks.
6. Write its test, in `test/`. Every emblem is already drawn in all three styles and every theme and checked for well-formed, safe SVG, a size limit and a turn at every angle by `test/emblem.test.ts` and `test/turn.test.ts`; a test of its own says what is particular to it.
7. Draw it yourself: nothing is copied from another project, so there is no source to add to `NOTICE.md` and no licence text for `LICENSES/`.
8. `pnpm gallery` rewrites [gallery.md](gallery.md) and [gallery.ja.md](gallery.ja.md); `pnpm check` runs the core gate. Run `pnpm test:readme` and `pnpm test:demo` for the examples and browser checks.

## The three styles

`metal` is polished metal: a gradient across each round part (a dark edge, a bright band, the metal, a darker side and a faint light from the rim), a highlight, and an edge that is a darker tone of the metal itself. `line` is one clean outline in `currentColor`, with the small details left out so that it reads at 14 pixels. `color` is flat fills of the same tones, with no gradient. A tint recolours the main part, and the `theme` sets the ink of the line style and of a pictogram for light, dark or either.
