---
title: Examples
section: how-to
order: 13
description: Draw, tint, engrave, title, compose and turn emblems.
---

## Examples

### Draw an emblem by its id

An id is `<group>:<name>`. `renderEmblem` takes an id, or an id with a style after a slash.

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(renderEmblem("medal:gold/line") === renderEmblem("medal:gold", { style: "line" })); // true
console.log(renderEmblem("medal:gold") === renderEmblem("medal:gold", { style: "metal" })); // true
console.log(renderEmblem("cup") === renderEmblem("trophy:cup")); // true
console.log(renderEmblem("gear:hurley").includes("<title>Hurley</title>")); // true
```

A trophy or an award can also be written without its group: `"cup"` is `"trophy:cup"` and `"crown"` is `"award:crown"` (`EMBLEM_ALIASES` lists them).

### Tint an emblem in a team's colour

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = renderEmblem("ball:soccer", { style: "color", tint: "#0b6e4f" });
console.log(svg.includes('fill="#0b6e4f"')); // true
console.log(renderEmblem("ball:soccer", { tint: "not a colour" }) === renderEmblem("ball:soccer")); // true
```

A tint is `#rgb`, `#rrggbb` or `rgb(r, g, b)`; anything else is ignored, so a colour that comes from outside cannot reach the markup. The `accent` option is a second colour in the same form: a medal's ribbon, a crest's band, a rosette's tails.

### Draw a crest for a country or a team with no logo

```js
import { crest } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = crest({ shape: "roundel", colors: ["#d52b1e", "#ffffff"], initials: "can" });
console.log(svg.includes(">CAN<")); // true
console.log(svg.includes("#d52b1e") && svg.includes("#ffffff")); // true
```

A crest takes the country's or team's colour and a second colour, and up to three letters, in the ink that reads on the colour; with no letters it has a star. `medal("gold")` and `sportIcon("nhl")` are the same kind of shortcut.

### Draw balls at their true sizes

```js
import { emblemInfo, lineup } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(emblemInfo("ball:golf").size.diameterMm); // 42.67
const svg = lineup(["ball:golf", "ball:tennis", "ball:soccer", "ball:puck"], { height: 80 });
console.log(svg.includes("<title>Balls at their true relative sizes")); // true
```

Each ball carries the official size of the rulebook it is from (`emblemInfo(id).size`, with the rule), and `lineup` draws several side by side at the rules' relative sizes.

### Choose the outline for a theme

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(renderEmblem("medal:gold", { theme: "dark" }).includes('color="#eef1f3"')); // true
console.log(renderEmblem("medal:gold", { theme: "light" }).includes('color="#20262d"')); // true
console.log(renderEmblem("medal:gold").includes(" color=")); // false
```

### Turn an emblem

```js
import { ballFrame, emblemFrame } from "@johnmorrisdotca/dougu-sports/turn";
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(emblemFrame("trophy:hockey-cup", { yaw: 0 }) === renderEmblem("trophy:hockey-cup", { turnBox: true })); // true
console.log(emblemFrame("trophy:tennis-cup", { yaw: 90 }) === renderEmblem("trophy:tennis-cup")); // false
console.log(ballFrame("ball:soccer", { yaw: 90 }) === ballFrame("ball:soccer", { yaw: 450 })); // true
```

More in [docs/turning.md](../turning.md).

### Engrave an emblem

`engrave` (one string, any text, Japanese included), or `label`, `year` and `rank`, cuts text into a medal, a place badge, the plaque, the belt, a ring, a banner, a pennant and the plinth of every cup that stands on one, in the ink that reads on the metal, and it turns with the emblem. Every option, the back of a medal (`engraveBack`) and every example: [engraving](../engraving.md).

### Draw a championship pennant

```js
import { pennant } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = pennant({ colors: ["#1f4e8c", "#f2c230"], text: "Champions", year: 2026 });
console.log(svg.includes(">CHAMPIONS<") && svg.includes(">2026<")); // true
console.log(pennant({ text: "Champions", view: "back" }).includes("CHAMPIONS")); // false
```

A long triangle of felt on a dowel with a stitched edge, lettered with its words and its year as large as the triangle lets them be. The colours are the felt, the stitching and the lettering (which takes the stitching's colour unless a third is given); the back is plain felt with the dowel on the other side.

### Read what an emblem is

```js
import { emblemInfo, emblemName } from "@johnmorrisdotca/dougu-sports";

console.log(emblemInfo("medal:gold").kind); // flat
console.log(emblemInfo("trophy:hockey-cup").kind); // lathe
console.log(emblemName("medal:gold", "ja")); // 金メダル
```

### List the emblems

```js
import { EMBLEM_GROUPS, EMBLEM_IDS, SPORT_NAMES } from "@johnmorrisdotca/dougu-sports";

console.log(Object.keys(EMBLEM_GROUPS).join(" ")); // award trophy medal crest ball puck gear sport pennant
console.log(EMBLEM_IDS.includes("ball:soccer")); // true
console.log(SPORT_NAMES.length); // 42
```

### Check a string from outside

```js
import { isEmblemId, parseEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(isEmblemId("ball:soccer")); // true
console.log(parseEmblem("ball:soccer/line")?.style); // line
console.log(parseEmblem("ball:nonesuch")); // undefined
```

### Write the title in Japanese or French, in your own words, or not at all

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(renderEmblem("medal:gold", { locale: "ja" }).includes("<title>金メダル</title>")); // true
console.log(renderEmblem("medal:gold", { locale: "fr" }).includes("<title>Médaille d'or</title>")); // true
console.log(renderEmblem("medal:gold", { title: "Champions <2026>" }).includes("<title>Champions &lt;2026&gt;</title>")); // true
console.log(renderEmblem("medal:gold", { title: false }).includes('aria-hidden="true"')); // true
```

`locale` is `"en"` (the default), `"ja"` or `"fr"`. A `title` string is escaped and wins over the locale; `false` drops the `<title>` and marks the drawing `aria-hidden="true"`, for an emblem beside text that says the same.

### Use an emblem as an image

```js
import { emblemDataUri } from "@johnmorrisdotca/dougu-sports/emblems";

const src = emblemDataUri("sport:nhl", { size: 48, color: "#c8102e" });
console.log(src.startsWith("data:image/svg+xml;utf8,%3Csvg")); // true
console.log(decodeURIComponent(src).includes("currentColor")); // false
```

`currentColor` does not cross an `<img>` boundary, so the ink is made a colour for you: `color` for the line, otherwise the theme's (`"dark"` is pale ink; `"light"` and the default are dark ink). Every character that could end an attribute or a CSS `url()` is percent-encoded, so the string goes in `img.src`, `background-image: url("…")` and `new Image()` for a canvas. More in [docs/compose.md](../compose.md).

### Draw one emblem many times

```js
import { emblemSprite } from "@johnmorrisdotca/dougu-sports/emblems";

const sprite = emblemSprite(["ball:soccer", "medal:gold"]);
const cell = sprite.use("ball:soccer", { size: 24, title: false });
console.log(cell.startsWith('<svg width="24" height="24" aria-hidden="true"><use href="#')); // true
console.log(sprite.sheet.includes("<symbol")); // true
```

Put `sprite.sheet` in the page once, then `sprite.use(id, { size, class, title })` for each cell. Sixty-four soccer balls are 2,304 nodes and 530 kB drawn inline and 228 nodes and 15 kB from a sheet; see [docs/compose.md](../compose.md).

### What a sport is played with

```js
import { sportEquipment } from "@johnmorrisdotca/dougu-sports/emblems";

const nhl = sportEquipment("nhl");
console.log(nhl.ball, nhl.trophy); // ball:puck trophy:hockey-cup
console.log(nhl.gear.join(" ")); // gear:hockey-stick gear:hockey-skate gear:goalie-mask gear:goal-net
```

Each of the 42 sports has a trophy, most have a ball and gear, and a sport in the Games has a medal; every id is one `renderEmblem` draws.

### A podium and an award case

```js
import { awardCase, podium } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = podium([{ name: "Aoki", label: "9.80 s" }, { name: "Dupont" }, { name: "Rossi" }]);
console.log(svg.includes("<desc>1st: Aoki (9.80 s); 2nd: Dupont; 3rd: Rossi</desc>")); // true
const shelf = awardCase([{ emblem: "trophy:hockey-cup", count: 3 }, { emblem: "medal:gold" }]);
console.log(shelf.includes("×3")); // true
```

Both are one SVG string in the page's text colour, with a title and a description. A podium takes a flag as SVG markup or a URL, drawn as an image so that it cannot run anything; see [docs/compose.md](../compose.md).

### Let a drag, the keys or a clock turn it

```js no-run
import { bindTurn } from "@johnmorrisdotca/dougu-sports/turn";
import { TROPHY_TENNIS_CUP } from "@johnmorrisdotca/dougu-sports/trophy/tennis-cup";

const turner = bindTurn(document.getElementById("cup"), TROPHY_TENNIS_CUP, { size: 160, speed: 36 });
document.getElementById("spin").onclick = () => turner.togglePlay();
turner.setDirection("clockwise"); // seen from above: the other way (the default, `"counterclockwise"`, swings the front to the viewer's right)
```

`direction` is `"counterclockwise"` (how it has always turned) or `"clockwise"`, and `turnDirection(value)` is the check it goes through (anything but `"clockwise"` is counterclockwise). A drag turns it, the arrow keys turn it, Space starts and stops an auto-turn, and nothing moves until you ask. Pass the emblem itself and the page carries the turning and that one emblem and nothing else (a cup and the turning are about 9 kB gzipped); pass an id, `"trophy:tennis-cup"`, and the registry is loaded when it is needed. See [docs/turning.md](../turning.md).
