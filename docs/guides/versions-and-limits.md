---
title: Versions, limits and accessibility
section: explanation
order: 15
description: Version rules, limits, accessibility, browsers, languages, architecture and release notes.
---

## Versions

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

| Version | What changes in it |
| --- | --- |
| Patch (1.0.**1**) | Fixes that do not change any drawing. |
| Minor (1.**1**.0) | New emblems and options, and emblems redrawn. A redrawn emblem is always named in the [changelog](../../CHANGELOG.md) and its `revision` goes up in `revisions.json`. |
| Major (**2**.0.0) | Removing an emblem id or an export, or a breaking change to the API. |

An emblem id is a promise: it is never removed, and never renamed so that it stops working. If an emblem is renamed, the old id reads as the emblem it became everywhere an id is taken, and `RENAMED_IDS` lists them (the era balls that early versions published under their year are the ones so far).

Each emblem, and each fictional maker mark and team logo of `/brands`, has a `revision` (1, 2, 3 and on) that goes up when its drawing changes, and `revisedIn`, the version where the current drawing first shipped. `@johnmorrisdotca/dougu-sports/revisions.json` holds both for every id, with every revision before. A change to a renderer that moves many emblems gives each of them a new revision.

```js no-run
const address = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/dougu-sports@1/dist/revisions.json";
const file = await (await fetch(address)).json();
console.log(file.items["trophy:hockey-cup"].revision, file.items["trophy:hockey-cup"].revisedIn);
```

If your pages need an emblem to look exactly as it does today, pin an exact version (`"@johnmorrisdotca/dougu-sports": "1.0.0"`, or `dougu-sports@1.0.0` in a CDN address) rather than a range or `@1`. Old versions stay on npm and on the CDN. The package does not keep old drawings inside itself.

## Limits

- A turn is drawn in plain SVG, not in 3D: a cup keeps its silhouette and moves its light, handles and seams; a medal is squeezed; a ball is projected from its own geometry, panel by panel, and has no grain while it turns. Gear, icons and pictograms flip like a coin, with the back as a mirror of the front and a thin rim; a pennant's back is its own drawing; one turn (`src/emblems/emblem.flip.ts`) does it for all of them.
- A tint is one colour, the main one, and an accent a second. A golf ball and a baseball are white by the rules of their sports, so they ignore `tint` (a baseball takes `paint`, as the custom balls do); every other ball takes it. The pieces of a trophy that are another metal (the gilt of a plate, the green bands of a globe, the black foot of a cup) keep their own colour.
- Generic trophies use simplified shapes. Named trophies use proportions measured from reference photographs. The default trophy drawings omit lettering, marks and engravings.
- A trophy in the metal style is about 3 to 4.5 kB of markup, a medal or a crest about 1 to 2 kB, a line drawing about 1 to 2.5 kB; a ball in 3D is 5 to 13 kB, and a piece of gear is 1 to 4 kB, drawn in layers.
- The size is a number of pixels up to 4096; the drawing is a vector at any size.
- No emblem carries a real league's, team's or federation's mark.
- No jerseys: a jersey, a cap or a kit is drawn by [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys), its own package (a `jersey()` made here in 0.2.0's draft was taken out and moved there). The pennant, the ring, the banner and the made-up maker and team logos stay here.

## Accessibility

- Every emblem is `role="img"` with a `<title>` that names it in English ("Gold medal", "Soccer ball"). `emblemName(id, "ja")` and `emblemName(id, "fr")` give the Japanese and French names for a caller that writes its own label.
- Where an emblem is only decoration next to text that says the same, pass `title: false`: the drawing has no `<title>` and is `aria-hidden="true"`. `locale: "ja"` or `locale: "fr"` writes the Japanese or French name, with `lang="ja"` or `lang="fr"` on the drawing.
- A podium and an award case are `role="img"` with a `<title>` and a `<desc>` that says who stands where, or what is in the case, with the counts; the emblems inside carry no titles of their own, so nothing is read twice.
- `bindTurn` gives its element a tab stop, a role description and a description that names the arrow keys and Space, and `touch-action: none` so that a drag turns the emblem instead of scrolling. Nothing turns until the reader asks, and under `prefers-reduced-motion` an auto-turn only starts when the caller forces it.
- Colour is never the only carrier of meaning: the `line` style has no colour at all.
- The ink reads at 4.5 to 1 against the page the `light` and `dark` themes name, and a crest's letters read at 4.5 to 1 on the crest's colour, whatever the colour; the tests hold both.
- Nothing moves by itself: turning happens when the caller asks for a frame, and the demo's sliders are 44 pixels tall.

## Browser and runtime support

Any current browser, and Node 22 or later. The package is plain strings, so it also runs in Deno, Bun, a worker and an edge function. CI tests Node 22 and 24 on Linux, macOS and Windows, and the demo in Chromium and WebKit at a phone's width and a desk's.

## Languages

The package's own words are the emblems' names, in English (`en`), Japanese (`ja`) and Canadian French (`fr`), read with `emblemName(id, language)`. The `<title>` inside a drawing is English unless you pass `locale: "ja"`, `locale: "fr"` or a `title` of your own; a podium's and an award case's default title and description, and `bindTurn`'s description for a screen reader, come in all three languages the same way. The demo's header and footer come in English and Japanese.

## Roadmap

- Native review of the Japanese names, and more pictograms and gear where a sport has none yet.
- Deliberately not: logos of real leagues and teams, a canvas or WebGL renderer, and a runtime dependency.

## Architecture

The code is `src/emblems/`: the core (options, colours, gradients, the wrapper), the id lists, the registry, the renderers (the body of revolution, the flat object and icon, and the ball and gear engines) and one module per emblem, or per family of balls and gear, in a folder for its group; [docs/layout.md](../layout.md) has the folders and how to add one, and the [architecture guide](architecture.md) follows one call through them. [Podiums, sprites and data addresses](compose.md) is the guide to the composing functions. The package has no state and no clock: every function is a pure function of its arguments.

## Release notes

0.33.0 puts the family's embed panel in the demo's "Put it in your page", with React, Vue, Angular and Svelte tabs, and keeps everything the old panel had. 0.32.0 puts the family's speed buttons (0.5×, 1×, 2×) on the playground's bar and over the trophy case, on kazoku-ui 0.14. 0.31.0 puts the playground's zoom on kazoku-ui 0.12's slider. 0.30.0 makes the three practice baseballs' slots fewer, larger and rounder, like the real ball, and takes kazoku-ui 0.11 in the playground. 0.29.0 adds `<dougu-emblem>` and the embed page, three practice baseballs with slots on both halves, and the documentation site. 0.28.0 adds the Jackie Robinson Rookie of the Year plaque (`trophy:jackie-robinson-award`) and the Halas, Messier, O'Ree and NBA postseason trophies (346 emblems). Later releases are in the [changelog](../../CHANGELOG.md).
