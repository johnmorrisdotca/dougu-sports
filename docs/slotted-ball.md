# The slotted practice baseball

[Back to the README](../README.md) · [日本語](slotted-ball.ja.md) · English

`ball:plastic-baseball-slotted` ("Plastic baseball, slotted") is the hollow white plastic practice baseball with oblong slots on one half and the other half solid. It is drawn with the same real holes as the pickleballs ([pickleball.md](pickleball.md)): each near slot is cut out of the shell and shows the dark inside of the ball, and where a near slot and a far one line up, the page shows through. The package names no maker for it: it is a generic ball, and no brand is in its id, its names, its documents or its pictures.

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/slotted-dark.webp">
<img alt="The white slotted plastic ball four times: at rest with its ring of eight oblong slots, from the side with the background showing through two slots where a near slot lines up with a far one, from its pole with all eight slots round the middle, and from the solid half with no slot at all." src="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/slotted-light.webp" width="760">
</picture>
</p>

## What it is

| | |
| --- | --- |
| Id | `ball:plastic-baseball-slotted` |
| Names | "Plastic baseball, slotted" (English); the Japanese name is in `emblemInfo` |
| Size | the size of a regulation baseball: 73.8 mm across (Official Baseball Rules, Rule 3.01, the middle of the circumference range) |
| Holes | eight oblong slots on one half, in a ring round its pole. The drawing uses 19 mm slots, each pointing towards the pole. |
| Shell | hollow plastic. The drawing uses a wall 5 percent of the radius. |

The [inventor's family history](https://wiffle.com/history) identifies eight oblong slots on one hemisphere. The original [United States patent 2,776,139](https://patents.google.com/patent/US2776139A/en) describes a hollow shell about the size of a baseball and illustrates a different arrangement of openings. In this drawing, the ring sits at 36 degrees from the pole. Each slot is a third as wide as it is long, with round ends. These are drawing dimensions.

## Seen from every side

- From its pole you see all eight slots, a ring round a solid middle.
- Turned a little, the slots on the near side foreshorten to thin ellipses and the wall of each slot shows as a crescent, lit or shaded by which way it faces.
- Seen from the side, with the pole across your line of sight, a slot on the near side lies exactly over one on the far side, and the page shows through both. This is real transparency: the pixel is the page's own on any background.
- Seen from the solid half, nothing is cut out, and the ball is a plain white sphere.

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports";
import { ballFrame } from "@johnmorrisdotca/dougu-sports/turn";

// A ball with slots has them cut out of its shell by a mask.
console.log(renderEmblem("ball:plastic-baseball-slotted", { size: 128 }).includes("<mask")); // true
// Seen from the solid half, nothing is cut.
console.log(ballFrame("ball:plastic-baseball-slotted", { yaw: 202, pitch: -22 }).includes("<g mask=")); // false
```

## The practice ball with slots all over

The other common hollow plastic practice baseball has slots on **both** halves, and is often two-tone. It is three more emblems, drawn with the same see-through holes:

| Id | Name | Colours |
| --- | --- | --- |
| `ball:plastic-baseball-practice` | Practice ball, two-tone | high-visibility yellow and black, split along the seam between the two halves |
| `ball:plastic-baseball-practice-white` | Practice ball, white | white |
| `ball:plastic-baseball-practice-orange` | Practice ball, orange | orange |

The drawing places a ring of six large oval slots on each half, with each slot pointing toward its pole. The rings are staggered by half a slot spacing. The slots are drawn about 22 mm long and 14 mm wide on a ball 73.8 mm across.

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/practice-dark.webp">
<img alt="The three practice baseballs with slots on both halves, in rows: yellow and black two-tone, white and orange, each at rest and from three other sides, with six large oval slots to a half." src="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/practice-light.webp" width="760">
</picture>
</p>

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports";
import { ballFrame } from "@johnmorrisdotca/dougu-sports/turn";

// Slots on both halves: from either pole the near slots are cut out of the shell.
console.log(ballFrame("ball:plastic-baseball-practice", { yaw: 0, pitch: 0 }).includes("<mask")); // true
console.log(ballFrame("ball:plastic-baseball-practice", { yaw: 180, pitch: 0 }).includes("<mask")); // true
// The two-tone ball takes a tint for its second half; the white ball is one colour.
console.log(renderEmblem("ball:plastic-baseball-practice", { size: 128, tint: "#2040c0" }).includes("#2040c0")); // true
```

## Try it

[The slotted ball in the demo](https://johnmorrisdotca.github.io/dougu-sports/?id=ball:plastic-baseball-slotted&turn=1): move the pointer over it to turn it.

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/slotted-turn-dark.webp">
<img alt="Three slotted plastic balls: the one on the left stands still showing its ring of slots, the one on the right stands still seen from the side, and only the one in the centre rolls, so that the ring of slots comes round, the page shows through as two slots line up, and the solid half goes by." src="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/slotted-turn-light.webp" width="760">
</picture>
</p>
