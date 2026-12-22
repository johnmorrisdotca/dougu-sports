---
title: The emblems
section: explanation
order: 6
description: The kinds of emblem, the nine groups, the forty-two sports and finding emblems by kind.
---

## The emblems

An emblem is a small object: `id`, `en` and `ja` names, a `source` (who drew it), a `kind`, the `model` it is drawn from, and two functions, `svg(options)` and `frame(options)`. A ball or an implement also has a `size`, its official dimensions and the rule they are from.

| Kind | What it is | A turn |
| --- | --- | --- |
| `lathe` | A body of revolution: a cup, a bowl, an urn, a column with a ball or a globe on it, a stand with flat faces | Keeps its outline, and moves its light, its handles, its seams and its grooves |
| `flat` | A front and a back drawn from shapes: a medal, a crest, a plaque, a rosette, a ring, a banner, a pennant | Flips like a coin, thick at the rim as it goes edge on |
| `ball` | A ball or an implement drawn in true 3D, with its panels, seams and marks on the surface | Rolls |
| `icon` | One drawing: an award, a plain cup or a sport's pictogram | Flips like a coin: its front, its back mirrored and a little darker, and a thin rim |
| `gear` | A piece of equipment, a flat drawing in layers | Flips like a coin, as an icon does |

### The groups

| Group | What it holds | Folder |
| --- | --- | --- |
| `award` | Six awards including a medal, a badge, a crown, a star, a shield and a ribbon | `src/emblems/award/` |
| `trophy` | 93 trophies, including 70 [named trophies](../famous-trophies.md) and ten that stand for a league's cup in a generic form (a tall banded cup, a ring of pennants round a baseball, a football on a stand, a ball over a net, a wide two-handled bowl, a globe held up by spiral figures, a gilt dish, a lidded cup with a pineapple, an urn, a gilded cup), plain cups, bowls and dishes, a plaque, a belt, a wreath, a rosette, a championship ring, a rafter banner, a phoenix-handled sumo cup and a championship banner | `src/emblems/trophy/` |
| `medal` | Gold, silver and bronze medals on a ribbon of five stripes, and a badge for each of the first three places | `src/emblems/medal/` |
| `crest` | Four generic crests, tinted by a team's colours, with its letters | `src/emblems/crest/` |
| `ball` | 121 balls and implements in 3D, each with a size reference: soccer (in 32, 26, 18, 14, 12 and 6 panels, in three colourways, with futsal and beach soccer; [docs/soccer-balls.md](../soccer-balls.md); and vintage leather, era-style and patterned balls, [docs/vintage-balls.md](../vintage-balls.md)), basketball, baseball, tennis, rugby, the footballs, golf, the puck, the curling stone and the rest | `src/emblems/ball/` |
| `puck` | 8 printed pucks: the same puck with a print on its top face that turns with it (a flag and CANADA, a red leaf, stars and stripes, a player's name and number, a made-up signature, a souvenir), and a `face` option for any picture, emblem or flag code; [docs/pucks.md](../pucks.md) | `src/emblems/ball/ball.puck.print.ts` |
| `gear` | 75 pieces of equipment: sticks, rackets, skates, a glove, a helmet, nets and posts, a javelin, starting blocks, and for the Japanese sports a war fan, a sumo belt, a bamboo sword, a kendo helmet, the judo suit (white and blue, laid flat and folded, and from behind with its back number), the belts of every grade (white to red, the red-and-white belt, the women's black belt and the two-colour belts) and the six steps of tying one, a long bow, an arrow and a karate suit | `src/emblems/gear/` |
| `sport` | One pictogram for each of the forty-two sports | `src/emblems/sport/` |
| `pennant` | A felt championship pennant on a dowel, with a stitched edge, lettered with its words and its year | `src/emblems/pennant/` |

The forty-two sports the ball, gear and sport emblems are made for are `SPORT_NAMES` (the five Japanese ones, sumo, kendo, judo, kyudo and karate, have a pictogram and their gear, and no ball; the four combat sports, MMA, boxing, wrestling and professional wrestling, have a pictogram and a piece of gear): NFL, CFL, IFAF, NHL, NBA, MLB, soccer, curling, tennis, volleyball, badminton, pickleball, table tennis, padel, squash, racquetball, sepak takraw, teqball, roundnet, netball, swimming, water polo, diving, artistic swimming, lacrosse, rugby, Australian football, Gaelic games, cricket, field hockey, handball, athletics, skating, sumo, kendo, judo, kyudo, karate, MMA, boxing, wrestling and professional wrestling. How the trophies are drawn, and what each stands for, is in [docs/emblems.md](../emblems.md); the balls and the gear are described in [src/emblems/README.md](../../src/emblems/README.md).

## Find by kind

`findEmblems("protective gear")` finds emblems by kind or name, in English, Japanese or French. `TAGS`, `emblemTags` and `emblemTagCounts` give the kinds: [docs/tags.md](../tags.md) ([日本語](../tags.ja.md)).
