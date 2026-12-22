# Trophy audit: every major award of the five leagues, the WNBA, the PWHL and the NWSL

[Back to the README](../README.md) · [日本語](trophy-audit.ja.md) · English

Made 2026-10-19 for [spxn.com](https://spxn.com), which holds 58 awards in its `api.awards` view (the award codes below are its own). For each award: the emblem that draws it, and what is missing. A named emblem is a close likeness drawn by the method in [likeness.md](likeness.md), with its references in [likeness-sources.md](likeness-sources.md) and its facts in `NAMED_TROPHIES`. **Photo** says whether a freely licensed photograph is on Wikimedia Commons (found by searching the trophy's name; the status of 2026-10-19). Where there is none the gap says what the owner must supply: a photograph of the whole trophy from the front, a little above its base, in even light, with a plain background, the whole object in the frame.

How to read **Emblem**: `trophy:x` is the named emblem; a generic emblem (`trophy:hockey-cup`) is what a site shows until the named one exists; "gap" has no named emblem yet.

## NHL

| Award code | Award | Emblem | Photo |
| --- | --- | --- | --- |
| `nhl_stanley_cup` | Stanley Cup | `trophy:stanley-cup` | yes |
| `nhl_hart` | Hart Memorial Trophy | `trophy:hart-trophy` | yes |
| `nhl_vezina` | Vezina Trophy | `trophy:vezina-trophy` | yes |
| `nhl_norris` | James Norris Memorial Trophy | `trophy:norris-trophy` | yes |
| `nhl_calder` | Calder Memorial Trophy | `trophy:calder-trophy` | yes |
| `nhl_art_ross` | Art Ross Trophy | `trophy:art-ross-trophy` | yes |
| `nhl_conn_smythe` | Conn Smythe Trophy | `trophy:conn-smythe-trophy` | yes |
| `nhl_lady_byng` | Lady Byng Memorial Trophy | `trophy:lady-byng-trophy` | yes |
| `nhl_selke` | Frank J. Selke Trophy | `trophy:selke-trophy` | yes |
| `nhl_jennings` | William M. Jennings Trophy | `trophy:jennings-trophy` | yes |
| `nhl_masterton` | Bill Masterton Memorial Trophy | `trophy:masterton-trophy` | yes |
| `nhl_king_clancy` | King Clancy Memorial Trophy | `trophy:king-clancy-trophy` | yes |
| `nhl_jack_adams` | Jack Adams Award | `trophy:jack-adams-trophy` | yes |
| `nhl_presidents_trophy` | Presidents' Trophy | `trophy:presidents-trophy` | yes |
| `nhl_rocket_richard` | Maurice "Rocket" Richard Trophy | `trophy:rocket-richard-trophy` | yes |
| `nhl_ted_lindsay` | Ted Lindsay Award | `trophy:ted-lindsay-award` | yes |
| `nhl_gm_of_the_year` | NHL General Manager of the Year Award (Jim Gregory Trophy) | gap (plain cup) | no on Commons; the package's author supplied five photographs (2026-10-30), looked at only. A drawing of the whole piece was made (fluted bowl, clear arc, tiled pedestal with a blank shield and plate, dark base with six blank shields) and the pedestal, base and bowl were close; the bronze group of three players was drawn as original silhouettes with the cut-out drawing and laid over the photograph at 1:1, and was rejected at 2.5 times (smooth, boneless shapes with none of the sculpture's helmets, faces, pads and folds), so nothing is shipped and the plain cup stays. What it needs: a small polygon-mesh part (a few hundred shaded triangles for each player, turning in true 3D with a side profile) or a posed rig of shaded limbs, either of which is more data than the 9 kB an emblem is held to, so it would be an opt-in module |
| not held | Prince of Wales Trophy, Clarence S. Campbell Bowl, Lester Patrick Trophy | `trophy:prince-of-wales-trophy`, `trophy:campbell-bowl`, `trophy:lester-patrick-trophy` | yes |
| not held | Mark Messier Leadership Award | `trophy:messier-leadership-award` | no on Commons; the package's author supplied five photographs (2026-10-30), looked at only |
| not held | Willie O'Ree Community Hero Award | `trophy:willie-oree-award` | no on Commons; the package's author supplied six photographs (2026-10-30), looked at only |
| not held | NHL Foundation Player Award | `trophy:foundation-player-award` | no on Commons; the package's author supplied three photographs (2026-10-30), looked at only |

## NBA

| Award code | Award | Emblem | Photo |
| --- | --- | --- | --- |
| `nba_larry_obrien` | NBA Finals championship trophy | `trophy:larry-obrien-trophy` for the 2022 redesign, `trophy:larry-obrien-trophy-1977` for 1977-78 to 2020-21 and `trophy:walter-a-brown-trophy` for 1946-47 to 1976-77. Choose by season. | The [Hall of Fame display](https://commons.wikimedia.org/wiki/File:Walter_A_Brown_Trophy.jpg) shows the Walter A. Brown Trophy (CC BY 3.0). The original Larry O'Brien design was drawn from a small press photograph and the package's author's before-and-after graphic. The package's author provided photographs of the 2022 trophy. |
| `nba_mvp` | Michael Jordan Trophy (Most Valuable Player; the old Maurice Podoloff trophy is now the best-record award) | gap (plain cup) | no on Commons; looked at in press photographs (2026-10-27): a sculpted gold figure, which the lathe cannot draw as a likeness, so it stays the plain cup |
| `nba_finals_mvp` | Bill Russell NBA Finals Most Valuable Player Award | `trophy:bill-russell-trophy` (the 2022 design, redrawn 2026-10-30 from a clean press photograph and the package's author's lineup; the award's trophy before 2022 was a different design and is not drawn) | no on Commons; measured on press photographs (looked at only) |
| `nba_defensive_player` | Hakeem Olajuwon Trophy (Defensive Player of the Year) | gap (plain cup) | no on Commons; looked at in press photographs (2026-10-27): a cut-crystal vessel holding a small gold figure, which identifies it and which the lathe cannot draw, so it stays the plain cup |
| `nba_rookie_of_the_year` | Wilt Chamberlain Trophy (Rookie of the Year) | gap (plain cup) | no on Commons; looked at in press photographs (2026-10-27): a cut-crystal vessel holding a small gold figure, which identifies it and which the lathe cannot draw, so it stays the plain cup |
| `nba_sixth_man` | John Havlicek Trophy (Sixth Man of the Year) | gap (plain cup) | no on Commons; looked at in press photographs (2026-10-27): a cut-crystal vessel holding a small gold figure, which identifies it and which the lathe cannot draw, so it stays the plain cup |
| `nba_coach_of_the_year` | Red Auerbach Trophy (Coach of the Year) | gap (plain cup) | no: a seated-coach sculpture; no photograph found; stays the plain cup |
| `nba_most_improved` | George Mikan Trophy (Most Improved Player) | gap (plain cup) | no on Commons; looked at in press photographs (2026-10-27): a cut-crystal vessel holding a small gold figure, which identifies it and which the lathe cannot draw, so it stays the plain cup |
| not held | Western Conference champions' trophy | `trophy:oscar-robertson-trophy` from the 2021-22 playoffs on (named in 2022); `trophy:nba-western-conference-2001` for 2001 to 2021 (the unnamed trophy, a grained ball and a black and polished silver base) | the package's author's photographs of the 2022 pair (2026-10-30); the earlier design from a description (approximate) |
| not held | Eastern Conference champions' trophy | `trophy:bob-cousy-trophy` from the 2021-22 playoffs on (named in 2022); `trophy:nba-eastern-conference-2001` for 2001 to 2021 (a frosted grained ball on three posts, a black and polished silver base) | the package's author's photographs of the 2022 pair (2026-10-30); the earlier design from a description (approximate) |
| not held | Conference finals MVP awards (given from 2022 only) | `trophy:magic-johnson-trophy` (Western), `trophy:larry-bird-trophy` (Eastern) | the package's author's photographs (2026-10-30) |
| not held | NBA Cup | gap | The [NBA's original announcement](https://www.nba.com/news/nba-unveils-trophies-in-season-tournament) records a 23-inch trophy with eight prongs and 30 openings on the base. The 2025 tournament and 2026 New York parade collections did not yield clear measuring views of the whole trophy with a verified licence. |

The [NBA's 2022 release](https://pr.nba.com/nba-introduces-new-lineup-of-postseason-hardware-featuring-an-evolution-of-the-larry-obrien-trophy/) dates the start of the conference trophies to 2001 and Tiffany's manufacture of the Finals MVP trophy to 2005. A [2021 White House photograph](https://commons.wikimedia.org/wiki/File:P20211108AS-1503_(51846495221).jpg) shows the outgoing Larry O'Brien design. The older conference and Finals MVP designs still need clear views.

## MLB

| Award code | Award | Emblem | Photo |
| --- | --- | --- | --- |
| `mlb_world_series` | Commissioner's Trophy | `trophy:commissioners-trophy` | yes |
| `mlb_mvp` | Kenesaw Mountain Landis Memorial Baseball Award (Most Valuable Player) | `trophy:mlb-mvp-award` | yes |
| `mlb_cy_young` | Cy Young Award | `trophy:cy-young-award` | yes |
| `mlb_gold_glove` | Rawlings Gold Glove Award | `trophy:gold-glove-award` | yes |
| `mlb_silver_slugger` | Silver Slugger Award | `trophy:silver-slugger-award` | yes |
| `mlb_world_series_mvp` | World Series Most Valuable Player Award | `trophy:world-series-mvp-trophy` (approximate) | yes, at a distance |
| `mlb_rookie_of_the_year` | Jackie Robinson Rookie of the Year Award | `trophy:jackie-robinson-award` (the plaque used since at least 1989; the 1940s shield-shaped plaque is not drawn) | no on Commons; drawn from photographs the package's author supplied (looked at only) |
| `mlb_hank_aaron` | Hank Aaron Award | `trophy:hank-aaron-award` | yes (CC BY 2.0, ceremony photograph) |
| `mlb_manager_of_the_year` | Manager of the Year Award | gap (plain cup) | no photograph found; a drawing from a description was rejected (2026-10-27) |
| `mlb_rolaids_relief_man` | Rolaids Relief Man Award (now the Reliever of the Year awards) | `trophy:relief-man-award` (approximate) | no on Commons; measured on an auction photograph (looked at only) |

## NFL

| Award code | Award | Emblem | Photo |
| --- | --- | --- | --- |
| `nfl_super_bowl` | Vince Lombardi Trophy | `trophy:lombardi-trophy` | yes |
| `nfl_super_bowl_mvp` | Pete Rozelle Trophy (Super Bowl MVP) | gap (plain cup) | only a flat illustration on Commons (a silver football lying on its side with a cut base): the lathe stands a body on its axis and cannot lay a football down, so it stays the plain cup |
| `nfl_ap_mvp`, `nfl_ap_offensive_player`, `nfl_ap_defensive_player` | The Associated Press NFL awards | gap (the AP gives no single famous trophy; a generic plaque stands for them) | no |
| not held | Lamar Hunt Trophy (AFC champion) and George Halas Trophy (NFC champion) | `trophy:lamar-hunt-trophy`, `trophy:george-halas-trophy` (one drawing: the two trophies are one design) | yes, supplied by the package's author (2026-10-30); no freely licensed photograph on Commons |
| `afl_championship`, `aafc_championship` | The AFL and AAFC championships | generic `trophy:football` | no |

## CFL

| Award code | Award | Emblem | Photo |
| --- | --- | --- | --- |
| `cfl_grey_cup` | Grey Cup | `trophy:grey-cup` | yes |
| `cfl_most_outstanding_player`, `cfl_most_outstanding_defensive`, `cfl_most_outstanding_canadian`, `cfl_most_outstanding_lineman`, `cfl_most_outstanding_rookie`, `cfl_coach_of_the_year`, `cfl_special_teams`, `cfl_grey_cup_mvp` | The CFL's individual awards (the Schenley Awards, the Annis Stukus, the John Agro and the rest) | gap | The [CFL media guide](https://static.cfl.ca/wp-content/uploads/sites/4/2026_CS_Media_Guide.pdf#page=154) and [Canadian Football Hall of Fame](https://cfhof.ca/members/annis-stukus/) document the awards. The media guide, hall catalogue and Commons did not yield a set of usable trophy views with verified licences. |

## The women's leagues

| Award code | Award | Emblem | Photo |
| --- | --- | --- | --- |
| `wnba_championship` | WNBA Championship Trophy | `trophy:wnba-championship-trophy` (the 2023 design: a sphere on three leaning rods over a triangular plinth, drawn in 3D parts) | yes, carried and tilted; the package's author sent a description from his photographs (2026-10-30) |
| `pwhl_walter_cup` | Walter Cup | `trophy:walter-cup` (approximate) | yes, at a distance |
| `nwsl_championship` | NWSL Championship trophy | gap (plain cup) | The [league confirms the redesign for 2023](https://www.nwslsoccer.com/news/nwsl-tiffany-co-expand-collaboration-with-refreshed-trophies-for-2024). The [2022 ceremony photograph](https://commons.wikimedia.org/wiki/File:2022_NWSL_Championship_77_-_trophy.jpg) is CC BY-SA 4.0 and shows the earlier design. The later design still needs a clear front and side view of the whole trophy. |

## The leagues added since the audit (the big-game cards, 2026-10-30)

| Award code | Award | Emblem | Photo |
| --- | --- | --- | --- |
| `ahl_calder_cup` | Calder Cup (AHL) | `trophy:calder-cup` | yes (CC BY 2.0, a studio photograph) |
| `echl_kelly_cup` | Kelly Cup (ECHL; the Riley Cup before 1996-97 has no emblem) | `trophy:kelly-cup` | yes (CC BY-SA 3.0) |
| `ncaaf_championship` | College Football Playoff national championship trophy (from 2014; the older trophies of the poll and the BCS are not drawn) | `trophy:cfp-trophy` (approximate) | one photograph at a distance (CC BY-SA 4.0) |
| MLS (`soccer_awards`) | MLS Cup (Philip F. Anschutz Trophy) | `trophy:mls-cup` (approximate) | yes (CC BY 2.0); the earlier trophy is not drawn |
| `mlb_pennant_*`, `mlb_early_championship` | The pennants of the National Association, the American Association, the Union Association, the Players' League, the Federal League and the early National and American Leagues | gap (generic `trophy:baseball`; no single trophy has been identified) | no |

## The earlier hockey leagues

| Award code | Award | Emblem | Photo |
| --- | --- | --- | --- |
| `pcha_championship` | Paterson Cup (PCHA, 1912 to 1924) | `trophy:paterson-cup` | one photograph, not freely licensed (looked at only) |
| `nha_championship` | O'Brien Cup (NHA, then the early NHL) | `trophy:obrien-cup` | yes |
| `wha_championship` | Avco World Trophy | `trophy:avco-world-trophy` | yes |
| `wchl_championship` | WCHL championship (no single trophy has been identified) | generic `trophy:hockey-cup` | no |

## The world's most famous trophies (ticket of 2026-10-17)

| Trophy | Emblem | Photo |
| --- | --- | --- |
| FIFA World Cup | `trophy:fifa-world-cup` | yes |
| Woodlawn Vase (Preakness Stakes) | `trophy:woodlawn-vase` (approximate) | yes |
| Borg-Warner Trophy (Indianapolis 500) | `trophy:borg-warner-trophy` | yes |
| FA Cup | `trophy:fa-cup` | yes |
| America's Cup | `trophy:americas-cup` | one old black-and-white photograph |
| ICC Cricket World Cup | `trophy:cricket-world-cup` (top of the photograph cut off) | yes |
| Wimbledon Gentlemen's Singles Trophy | `trophy:wimbledon-gentlemens-trophy` | yes |
| Venus Rosewater Dish | `trophy:venus-rosewater-dish` | yes |
| Ballon d'Or | `trophy:ballon-dor` | yes, the 1998 trophy |
| DFB-Pokal | `trophy:dfb-pokal` (from a clear rendering) | yes |
| The Ashes urn | `trophy:ashes-urn` | yes |
| Webb Ellis Cup | `trophy:webb-ellis-cup` | yes |
| UEFA Champions League trophy | `trophy:champions-league-trophy` | yes |
| Stanley Cup, Lombardi Trophy, Commissioner's Trophy, Larry O'Brien Trophy | already named (see the tables above) | yes |
| Africa Cup of Nations trophy | `trophy:africa-cup-of-nations` for the design introduced in 2002 | [Display and presentation photographs](likeness-sources.md) from the 2021 final (CC BY-SA 4.0). |
| Ryder Cup | `trophy:ryder-cup` | A display photograph (CC BY-SA 4.0) and a second view of the trophy held by the 2014 European captain (CC BY 2.0) |
