---
title: API, options and theming
section: how-to
order: 14
description: Every function, value, option and type, and how emblems take colours.
---

## API

| Function or value | What it does |
| --- | --- |
| `renderEmblem(ref, options?)` | An emblem as SVG. `ref` is an id, an id with a style (`"medal:gold/line"`), or an emblem |
| `emblemSvg` | The same as `renderEmblem` |
| `crest(options?)` | A crest by shape, colours and letters |
| `pennant(options?)` | A championship pennant by colours, words and year |
| `medal(kind, options?)` | A gold, silver or bronze medal on its ribbon |
| `sportIcon(sport, options?)` | The pictogram of a sport, by the names of `SPORT_NAMES`; an unknown sport is an error |
| `lineup(ids, options?)` | Several balls side by side, at their true relative sizes (or all as large as the largest) |
| `emblemFrame(ref, options?)` | An emblem turned by `yaw` and `pitch` degrees (and `roll` for a ball) |
| `bindTurn(element, ref, options?)` | Draws an emblem (the emblem itself, or its id) into an element and lets a drag, the arrow keys, Space or a clock turn it; returns a controller with `angles`, `playing`, `turnable`, `ready`, `setAngles`, `update`, `play`, `pause`, `togglePlay` and `destroy` |
| `turnDirection(value)` | The check the turning direction goes through: anything but `"clockwise"` is `"counterclockwise"` |
| `emblemDataUri(ref, options?)` | An emblem as a `data:image/svg+xml;utf8,…` address for an `<img>`, a CSS background or a canvas, with the ink made a colour (`color`, or the theme's) |
| `emblemSprite(ids, options?)` | A hidden sheet of `<symbol>`s with unique ids, and `use(id, { size, class, title })` for the markup of each use |
| `sportEquipment(sport)` | The ball, gear, trophy and medal of a sport, as ids of the registry |
| `podium(places, options?)` | First, second and third on tiered steps, with medals or trophies, names, flags and lines of text, as one SVG |
| `awardCase(items, options?)` | A team's trophies on a shelf or in a row, with `×N` count badges, wrapping into rows, as one SVG |
| `ballFrame(id, options?)` | A ball rolled; an id that is not a ball is an error |
| `parseEmblem(value)` | The id and style a string names, or `undefined` |
| `isEmblemId(value)`, `isBallId(value)` | Whether a value is the id of an emblem, or of a ball |
| `emblemOf(ref)` | The emblem object a reference names |
| `emblemInfo(id)`, `emblemName(id, language?)`, `emblemModel(id)` | What an emblem is: its short names (which are its accessible names), kind and source, a longer `description` where it has one, and the data it is drawn from |
| `EMBLEMS` | Every emblem as markup in the metal style at 64 pixels, by id |
| `EMBLEM_TABLE` | Every emblem object, by id |
| `TROPHY_HOCKEY_CUP`, `MEDAL_GOLD`, `CREST_SHIELD`, `SPORT_NHL`, `BALL_SOCCER`, `GEAR_HURLEY`... | Each emblem as a constant, named by its id in capitals (`trophy:hockey-cup`); [docs/gallery.md](../gallery.md) ([日本語](../gallery.ja.md)) lists every emblem and states the rule for its constant and the module that takes it alone |
| `EMBLEM_IDS`, `EMBLEM_GROUPS`, `EMBLEM_FOLDERS`, `EMBLEM_ALIASES`, `RENAMED_IDS` | Every id, the groups, the folder of each group's art, the short names (`cup` for `trophy:cup`), and the ids that were renamed and still work |
| `AWARD_IDS`, `TROPHY_IDS`, `MEDAL_IDS`, `CREST_IDS`, `BALL_IDS`, `PUCK_IDS`, `GEAR_IDS`, `SPORT_IDS`, `PENNANT_IDS` | The ids of each group |
| `MEDAL_KINDS`, `CREST_SHAPES` | The kinds of medal, and the shapes of crest |
| `SPORT_NAMES` | The forty-two sports |
| `JAPANESE_IDS` | The ids of the Japanese sports and budo, together: sumo, kendo, judo, kyudo and karate, with their trophies and gear ([docs/japanese-sports.md](../japanese-sports.md)) |
| `OBI_RANKS`, `obi(rank, options?)` | The colours of a belt from `white` to `red` (the kyu, black, the red-and-white belt, red), and the belt of a rank, or of a pair of ranks (a two-colour belt), drawn; `women: true` is the white stripe of the women's black belt |
| `obiStep(step, options?)`, `GEAR_OBI_STEP_1` to `GEAR_OBI_STEP_6`, `ObiStep` | One of the six steps of tying the judo belt, 1 to 6: the jacket in close-up with the belt at that stage and a red step number ([docs/obi-steps.md](../obi-steps.md), [日本語](../obi-steps.ja.md)); `tint` is the jacket and `accent` the belt |
| `JUDOGI_WHITE`, `JUDOGI_BLUE` | The two colours the IJF allows a judogi to be ([docs/japanese-sports.md](../japanese-sports.md)) |
| `findEmblems(query, options?)`, `emblemTags(id)`, `emblemTagCounts(ids?)`, `TAGS` | Emblems by kind or name, the kinds of one, how many there are of each, and the kinds themselves ([docs/tags.md](../tags.md), [日本語](../tags.ja.md)) |
| `NAMED_TROPHIES`, `namedTrophy(id)` | The trophies that stand for one real trophy: what each honours, when it was first given and what the drawing was measured on ([famous trophies](../famous-trophies.md)) |
| `emblemEmbedCode(ref, options?)` | The text that puts an emblem in a page: tag, iframe, ES module, image address and SVG |
| `printed(ball)` | A ball taken from its own module, made able to take a print |
| `EMBLEM_DESCRIPTIONS` | The longer description of an emblem, in English, Japanese and French; `emblemInfo(id).description` is the one of an id |
| `EMBLEM_STYLES`, `EMBLEM_INK`, `EMBLEM_PAGE`, `METALS` | The styles, the ink and page colours the themes use, and the metals |
| `VERSION` | The package's version |

### Options

| Option | Values | Default |
| --- | --- | --- |
| `style` | `"metal"`, `"line"`, `"color"` | `"metal"` |
| `size` | A number of pixels, 4096 at most | `64` |
| `tint` | `#rgb`, `#rrggbb` or `rgb(r, g, b)` | the emblem's own colour |
| `accent` | `#rgb`, `#rrggbb` or `rgb(r, g, b)` | the emblem's second colour (a ribbon, a band, pennants) |
| `colors` | Three colours, each `#rgb`, `#rrggbb` or `rgb(r, g, b)` (a volleyball in national colours: [docs/vintage-balls.md](../vintage-balls.md#volleyballs-in-national-colours-11)); fewer are repeated, and what is not a colour is dropped | the ball's own three |
| `initials` | Up to three letters (a crest, or the championship banner) | none: the crest has a star, the banner a ring and a star |
| `theme` | `"inherit"`, `"auto"`, `"light"`, `"dark"` | `"inherit"` |
| `grain` | `true` or `false` (a ball only) | on for a ball of 48 pixels or more that is not turning |
| `engrave` | Any text, up to three lines of 24 letters, Japanese included: cut into the face (see [engraving](../engraving.md)) | none |
| `label`, `year`, `rank` | The words, the year (smaller, under them) and the number (the biggest line) to engrave when `engrave` is not given | none (a place badge's rank is its place) |
| `engraveBack` | The text of a medal's, ring's or banner's back, shown when it is turned over | a plain back |
| `backnumber` | `{ name, code, band }` for `gear:judogi-back` and `gear:judogi-blue-back`: the family name in capitals, the three letters of the National Olympic Committee, and `"blue"`, `"gold"` or `"red"` for the band ([docs/judogi-back.md](../judogi-back.md)) | `TANAKA`, `JPN`, blue |
| `numberColor` | The colour of a pennant's lettering | the stitching's colour |
| `view` | `"front"` or `"back"`: which side of a pennant is drawn at rest | `"front"` |
| `locale` | `"en"`, `"ja"`, `"fr"`: the language of the `<title>` | `"en"` |
| `title` | A string (written, escaped, as the `<title>`) or `false` (no `<title>`, and `aria-hidden="true"`) | the emblem's name |
| `yaw`, `pitch`, `roll` (turning only; `roll` for a ball) | Degrees from the resting view | `0` |

`podium` and `awardCase` take their own options too (`width`, `style`, `theme`, `locale`, `title`, `desc`, and for the case `perRow`, `size` and `layout`), and `emblemDataUri`, `emblemSprite` and `bindTurn` theirs: see [docs/compose.md](../compose.md) and [docs/turning.md](../turning.md).

The types are `EmblemId`, `EmblemRef`, `EmblemOptions`, `EmblemLocale`, `FrameOptions`, `DataUriOptions`, `Sprite`, `SpriteOptions`, `UseOptions`, `SportEquipment`, `PodiumPlace`, `PodiumOptions`, `AwardItem`, `AwardCaseOptions`, `DisplayOptions`, `TurnControlOptions`, `TurnController`, `TurnAngles`, `TurnContainer`, `TurnEvent`, `EmblemStyle`, `EmblemTheme`, `Emblem`, `EmblemInfo`, `EmblemKind`, `EmblemSource`, `EmblemGroup`, `CrestOptions`, `CrestShape`, `PennantOptions`, `PennantId`, `MedalKind`, `LineupOptions`, `PieceSize`, `Backnumber`, `EmblemDescription`, `ObiRank`, `SportName`, the id types of each group (and `JapaneseId`), and the types of the models the emblems are drawn from (`LatheModel`, `FlatModel` and their parts).

## Theming

In the `metal` and `color` styles a trophy, a medal or a crest is edged by a darker tone of its own metal, so it needs nothing from the page and looks the same on a light page and on a dark one. In the `line` style (and in a pictogram, which is a drawing in ink) the drawing is `currentColor`, so it takes the colour of the text around it. The `theme` option changes that when the SVG is used where it cannot inherit (an `<img>`, a data address):

| `theme` | The ink |
| --- | --- |
| `inherit` | The page's text colour (`currentColor`): the default for markup put in a page |
| `auto` | Dark ink on a light device and pale ink on a dark one, by `prefers-color-scheme` |
| `light` | `#20262d`, made to read on `#ffffff` |
| `dark` | `#eef1f3`, made to read on `#14181c` |

The metals are `METALS` (gold `#d9a620`, silver `#aeb6c0`, bronze `#b8733a`); each is shaded with a dark edge, a bright band, the metal, a darker side and a faint light from the rim, which holds on both pages. The `line` style has no fill, so it takes only the ink. For a ball and a piece of gear, `color` is the same shaded drawing as `metal`.
