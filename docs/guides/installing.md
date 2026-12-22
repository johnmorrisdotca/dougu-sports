---
title: Entry points and ways to install
section: how-to
order: 12
description: Install under another name, pick an entry point or one emblem, and use it in a page, on a server or in a framework.
---

## Install under another name

```sh
npm install emblems@npm:@johnmorrisdotca/dougu-sports
```

```ts no-check
import { renderEmblem } from "emblems/emblems";
```

The alias is a name in your `package.json` only: the same package, the same code.

## Entry points

| Import | What it holds |
| --- | --- |
| `@johnmorrisdotca/dougu-sports` | The full registry: every emblem by id, the functions, and each emblem as a constant |
| `@johnmorrisdotca/dougu-sports/emblems` | `renderEmblem`, the ids and the types, with no single drawing imported by name |
| `@johnmorrisdotca/dougu-sports/brands` | Experimental, designs will change: twelve made-up maker marks and ten made-up team logos as SVG (`makerLogo`, `teamLogo`, `makerBall`, `renderMakerBall`, the groups to place in a drawing and the data); see [docs/brands.md](../brands.md) |
| `@johnmorrisdotca/dougu-sports/element` | `<dougu-emblem>`, the tag that draws an emblem in any page, still or turning (the only entry with a side effect: it registers the tag) |
| `@johnmorrisdotca/dougu-sports/turn` | `emblemFrame`, `ballFrame` and `bindTurn`; `bindTurn` with an emblem object takes nothing else with it |
| `@johnmorrisdotca/dougu-sports/revisions.json` | Drawing revisions and release history by id |
| `@johnmorrisdotca/dougu-sports/<group>/<name>` | One emblem, such as `trophy/hockey-cup`, `medal/gold`, `crest/shield`, `sport/nhl`, `award/crown` or `pennant/championship` |
| `@johnmorrisdotca/dougu-sports/ball/ball.<family>`, `@johnmorrisdotca/dougu-sports/gear/gear.<family>` | Balls and gear by family, such as `ball/ball.soccer` and `gear/gear.sticks` |

## One emblem and nothing else

```js
import { TROPHY_HOCKEY_CUP } from "@johnmorrisdotca/dougu-sports/trophy/hockey-cup";

console.log(TROPHY_HOCKEY_CUP.id); // trophy:hockey-cup
console.log(TROPHY_HOCKEY_CUP.svg({ size: 24 }).includes('width="24"')); // true
```

A bundler that imports this module takes the cup and the renderer for a body of revolution, and no other emblem: the package's `sideEffects` names only `./dist/element.js`, and each constant is marked pure. `test/size.test.ts` bundles one item with esbuild and holds it to a limit for its kind (a ball 7.6 KiB, a medal or a crest 5.8 KiB, a cup 7.5 KiB gzipped, most of that the renderer); `pnpm test:package` does the same from the packed tarball.

For balls and gear, use the family module and import the constant you want.

```js
import { BALL_SOCCER } from "@johnmorrisdotca/dougu-sports/ball/ball.soccer";
import { GEAR_HURLEY } from "@johnmorrisdotca/dougu-sports/gear/gear.sticks";

console.log(BALL_SOCCER.id, GEAR_HURLEY.id); // ball:soccer gear:hurley
```

`emblemEmbedCode(ref, options)` writes all of these (the tag, an iframe, an ES module, an `<img>` with a data address, and the raw SVG) for the emblem you have set up; the demo's "Put it in your page" panel (kazoku-ui's `<kazoku-embed-panel>`, on the playground and the builder) is that function with buttons: tabs for HTML, ES module, React, Vue, Angular, Svelte, iframe, image and SVG, the size, Turning, the code running beside the code, Copy, Open the embed page, Read the docs and Download the SVG. The four framework tabs put the same `<dougu-emblem>` tag in a component. Every example in the guides is a file in `examples/` that `pnpm test:usage` builds, type-checks or runs against the package as npm packs it. The [documentation site](https://johnmorrisdotca.github.io/dougu-sports/docs/) has a page for every export, guides in English and in Japanese, and a Vite, webpack, TypeScript and Node example each.

## In a page, as a string

```html
<span id="trophy"></span>
<script type="module">
  import { renderEmblem } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/dougu-sports@1/emblems";
  document.getElementById("trophy").innerHTML = renderEmblem("trophy:hockey-cup", { size: 40 });
</script>
```

## On a server

```js no-run
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";
import { writeFileSync } from "node:fs";

writeFileSync("cup.svg", renderEmblem("trophy:hockey-cup", { size: 256, theme: "light" }));
```

## In React, Vue and the rest

The functions return strings, so a framework puts them where it puts any markup: `dangerouslySetInnerHTML={{ __html: renderEmblem("medal:gold") }}` in React, `v-html` in Vue, `{@html …}` in Svelte. The string holds no script and no external reference.

```ts no-check
const Cup = () => <span dangerouslySetInnerHTML={{ __html: renderEmblem("trophy:hockey-cup", { size: 32 }) }} />;
```
