// Every emblem by id. A table keyed by the id union, so a missing or extra emblem is a type error. Importing this file pulls in every drawing; importing one drawing's module does not.
import type { Emblem } from "./emblem.core.ts";
import type { EmblemId } from "./emblem.ids.ts";
import { AWARD_MEDAL } from "./award/medal.ts";
import { AWARD_BADGE } from "./award/badge.ts";
import { AWARD_CROWN } from "./award/crown.ts";
import { AWARD_RIBBON } from "./award/ribbon.ts";
import { AWARD_STAR } from "./award/star.ts";
import { AWARD_SHIELD } from "./award/shield.ts";
import { TROPHY_CUP } from "./trophy/cup.ts";
import { TROPHY_LIDDED_CUP } from "./trophy/lidded-cup.ts";
import { TROPHY_BOWL } from "./trophy/bowl.ts";
import { TROPHY_SALVER } from "./trophy/salver.ts";
import { TROPHY_GLOBE } from "./trophy/globe.ts";
import { TROPHY_HOCKEY_CUP } from "./trophy/hockey-cup.ts";
import { TROPHY_BASKETBALL } from "./trophy/basketball.ts";
import { TROPHY_BASEBALL } from "./trophy/baseball.ts";
import { TROPHY_FOOTBALL } from "./trophy/football.ts";
import { TROPHY_CANADIAN_BOWL } from "./trophy/canadian-bowl.ts";
import { TROPHY_SOCCER_BALL } from "./trophy/soccer-ball.ts";
import { TROPHY_SOCCER_GLOBE } from "./trophy/soccer-globe.ts";
import { TROPHY_TENNIS_PLATE } from "./trophy/tennis-plate.ts";
import { TROPHY_TENNIS_CUP } from "./trophy/tennis-cup.ts";
import { TROPHY_CRICKET_URN } from "./trophy/cricket-urn.ts";
import { TROPHY_RUGBY_CUP } from "./trophy/rugby-cup.ts";
import { TROPHY_PLAQUE } from "./trophy/plaque.ts";
import { TROPHY_BELT } from "./trophy/belt.ts";
import { TROPHY_LAUREL } from "./trophy/laurel.ts";
import { TROPHY_ROSETTE } from "./trophy/rosette.ts";
import { TROPHY_SUMO_CUP } from "./trophy/sumo-cup.ts";
import { TROPHY_CHAMPIONSHIP_BANNER } from "./trophy/championship-banner.ts";
import { TROPHY_RING } from "./trophy/ring.ts";
import { TROPHY_BANNER } from "./trophy/banner.ts";
import { TROPHY_PATERSON_CUP } from "./trophy/paterson-cup.ts";
import { TROPHY_STANLEY_CUP } from "./trophy/stanley-cup.ts";
import { TROPHY_HART_TROPHY } from "./trophy/hart-trophy.ts";
import { TROPHY_VEZINA_TROPHY } from "./trophy/vezina-trophy.ts";
import { TROPHY_NORRIS_TROPHY } from "./trophy/norris-trophy.ts";
import { TROPHY_CALDER_TROPHY } from "./trophy/calder-trophy.ts";
import { TROPHY_PRESIDENTS_TROPHY } from "./trophy/presidents-trophy.ts";
import { TROPHY_ART_ROSS_TROPHY } from "./trophy/art-ross-trophy.ts";
import { TROPHY_LADY_BYNG_TROPHY } from "./trophy/lady-byng-trophy.ts";
import { TROPHY_JENNINGS_TROPHY } from "./trophy/jennings-trophy.ts";
import { TROPHY_SELKE_TROPHY } from "./trophy/selke-trophy.ts";
import { TROPHY_KING_CLANCY_TROPHY } from "./trophy/king-clancy-trophy.ts";
import { TROPHY_MASTERTON_TROPHY } from "./trophy/masterton-trophy.ts";
import { TROPHY_JACK_ADAMS_TROPHY } from "./trophy/jack-adams-trophy.ts";
import { TROPHY_PRINCE_OF_WALES_TROPHY } from "./trophy/prince-of-wales-trophy.ts";
import { TROPHY_CAMPBELL_BOWL } from "./trophy/campbell-bowl.ts";
import { TROPHY_ROCKET_RICHARD_TROPHY } from "./trophy/rocket-richard-trophy.ts";
import { TROPHY_CONN_SMYTHE_TROPHY } from "./trophy/conn-smythe-trophy.ts";
import { TROPHY_TED_LINDSAY_AWARD } from "./trophy/ted-lindsay-award.ts";
import { TROPHY_LESTER_PATRICK_TROPHY } from "./trophy/lester-patrick-trophy.ts";
import { TROPHY_LOMBARDI_TROPHY } from "./trophy/lombardi-trophy.ts";
import { TROPHY_LARRY_OBRIEN_TROPHY } from "./trophy/larry-obrien-trophy.ts";
import { TROPHY_COMMISSIONERS_TROPHY } from "./trophy/commissioners-trophy.ts";
import { TROPHY_GREY_CUP } from "./trophy/grey-cup.ts";
import { TROPHY_CY_YOUNG_AWARD } from "./trophy/cy-young-award.ts";
import { TROPHY_MLB_MVP_AWARD } from "./trophy/mlb-mvp-award.ts";
import { TROPHY_RELIEF_MAN_AWARD } from "./trophy/relief-man-award.ts";
import { TROPHY_HANK_AARON_AWARD } from "./trophy/hank-aaron-award.ts";
import { TROPHY_BILL_RUSSELL_TROPHY } from "./trophy/bill-russell-trophy.ts";
import { TROPHY_NBA_WESTERN_CONFERENCE_2001 } from "./trophy/nba-western-conference-2001.ts";
import { TROPHY_NBA_EASTERN_CONFERENCE_2001 } from "./trophy/nba-eastern-conference-2001.ts";
import { TROPHY_OSCAR_ROBERTSON_TROPHY } from "./trophy/oscar-robertson-trophy.ts";
import { TROPHY_BOB_COUSY_TROPHY } from "./trophy/bob-cousy-trophy.ts";
import { TROPHY_MAGIC_JOHNSON_TROPHY } from "./trophy/magic-johnson-trophy.ts";
import { TROPHY_LARRY_BIRD_TROPHY } from "./trophy/larry-bird-trophy.ts";
import { TROPHY_LARRY_OBRIEN_TROPHY_1977 } from "./trophy/larry-obrien-trophy-1977.ts";
import { TROPHY_WALTER_CUP } from "./trophy/walter-cup.ts";
import { TROPHY_WNBA_CHAMPIONSHIP_TROPHY } from "./trophy/wnba-championship-trophy.ts";
import { TROPHY_LAMAR_HUNT_TROPHY } from "./trophy/lamar-hunt-trophy.ts";
import { TROPHY_GEORGE_HALAS_TROPHY } from "./trophy/george-halas-trophy.ts";
import { TROPHY_SILVER_SLUGGER_AWARD } from "./trophy/silver-slugger-award.ts";
import { TROPHY_WORLD_SERIES_MVP_TROPHY } from "./trophy/world-series-mvp-trophy.ts";
import { TROPHY_AVCO_WORLD_TROPHY } from "./trophy/avco-world-trophy.ts";
import { TROPHY_OBRIEN_CUP } from "./trophy/obrien-cup.ts";
import { TROPHY_GOLD_GLOVE_AWARD } from "./trophy/gold-glove-award.ts";
import { TROPHY_FIFA_WORLD_CUP } from "./trophy/fifa-world-cup.ts";
import { TROPHY_WOODLAWN_VASE } from "./trophy/woodlawn-vase.ts";
import { TROPHY_DFB_POKAL } from "./trophy/dfb-pokal.ts";
import { TROPHY_RYDER_CUP } from "./trophy/ryder-cup.ts";
import { TROPHY_AFRICA_CUP_OF_NATIONS } from "./trophy/africa-cup-of-nations.ts";
import { TROPHY_NWSL_CHAMPIONSHIP_TROPHY } from "./trophy/nwsl-championship-trophy.ts";
import { TROPHY_WALTER_A_BROWN_TROPHY } from "./trophy/walter-a-brown-trophy.ts";
import { TROPHY_CHAMPIONS_LEAGUE_TROPHY } from "./trophy/champions-league-trophy.ts";
import { TROPHY_JACKIE_ROBINSON_AWARD } from "./trophy/jackie-robinson-award.ts";
import { TROPHY_CALDER_CUP } from "./trophy/calder-cup.ts";
import { TROPHY_KELLY_CUP } from "./trophy/kelly-cup.ts";
import { TROPHY_CFP_TROPHY } from "./trophy/cfp-trophy.ts";
import { TROPHY_MLS_CUP } from "./trophy/mls-cup.ts";
import { TROPHY_FOUNDATION_PLAYER_AWARD } from "./trophy/foundation-player-award.ts";
import { TROPHY_WILLIE_OREE_AWARD } from "./trophy/willie-oree-award.ts";
import { TROPHY_MESSIER_LEADERSHIP_AWARD } from "./trophy/messier-leadership-award.ts";
import { TROPHY_WEBB_ELLIS_CUP } from "./trophy/webb-ellis-cup.ts";
import { TROPHY_FA_CUP } from "./trophy/fa-cup.ts";
import { TROPHY_CRICKET_WORLD_CUP } from "./trophy/cricket-world-cup.ts";
import { TROPHY_WIMBLEDON_GENTLEMENS_TROPHY } from "./trophy/wimbledon-gentlemens-trophy.ts";
import { TROPHY_VENUS_ROSEWATER_DISH } from "./trophy/venus-rosewater-dish.ts";
import { TROPHY_BALLON_DOR } from "./trophy/ballon-dor.ts";
import { TROPHY_ASHES_URN } from "./trophy/ashes-urn.ts";
import { TROPHY_BORG_WARNER_TROPHY } from "./trophy/borg-warner-trophy.ts";
import { TROPHY_AMERICAS_CUP } from "./trophy/americas-cup.ts";
import { MEDAL_GOLD } from "./medal/gold.ts";
import { MEDAL_SILVER } from "./medal/silver.ts";
import { MEDAL_BRONZE } from "./medal/bronze.ts";
import { MEDAL_PLACE_1 } from "./medal/place-1.ts";
import { MEDAL_PLACE_2 } from "./medal/place-2.ts";
import { MEDAL_PLACE_3 } from "./medal/place-3.ts";
import { CREST_SHIELD } from "./crest/shield.ts";
import { CREST_ROUNDEL } from "./crest/roundel.ts";
import { CREST_DIAMOND } from "./crest/diamond.ts";
import { CREST_PENNANT } from "./crest/pennant.ts";
import { PENNANT_CHAMPIONSHIP } from "./pennant/championship.ts";
import { BALLS, PUCKS } from "./ball/ball.index.ts";
import { GEARS } from "./gear/gear.index.ts";
import { SPORT_NFL } from "./sport/nfl.ts";
import { SPORT_CFL } from "./sport/cfl.ts";
import { SPORT_IFAF } from "./sport/ifaf.ts";
import { SPORT_NHL } from "./sport/nhl.ts";
import { SPORT_NBA } from "./sport/nba.ts";
import { SPORT_MLB } from "./sport/mlb.ts";
import { SPORT_SOCCER } from "./sport/soccer.ts";
import { SPORT_CURLING } from "./sport/curling.ts";
import { SPORT_TENNIS } from "./sport/tennis.ts";
import { SPORT_VOLLEYBALL } from "./sport/volleyball.ts";
import { SPORT_BADMINTON } from "./sport/badminton.ts";
import { SPORT_PICKLEBALL } from "./sport/pickleball.ts";
import { SPORT_TABLETENNIS } from "./sport/tabletennis.ts";
import { SPORT_PADEL } from "./sport/padel.ts";
import { SPORT_SQUASH } from "./sport/squash.ts";
import { SPORT_RACQUETBALL } from "./sport/racquetball.ts";
import { SPORT_SEPAKTAKRAW } from "./sport/sepaktakraw.ts";
import { SPORT_TEQBALL } from "./sport/teqball.ts";
import { SPORT_ROUNDNET } from "./sport/roundnet.ts";
import { SPORT_NETBALL } from "./sport/netball.ts";
import { SPORT_SWIMMING } from "./sport/swimming.ts";
import { SPORT_WATERPOLO } from "./sport/waterpolo.ts";
import { SPORT_DIVING } from "./sport/diving.ts";
import { SPORT_ARTISTICSWIMMING } from "./sport/artisticswimming.ts";
import { SPORT_LACROSSE } from "./sport/lacrosse.ts";
import { SPORT_RUGBY } from "./sport/rugby.ts";
import { SPORT_AFL } from "./sport/afl.ts";
import { SPORT_GAELIC } from "./sport/gaelic.ts";
import { SPORT_CRICKET } from "./sport/cricket.ts";
import { SPORT_FIELDHOCKEY } from "./sport/fieldhockey.ts";
import { SPORT_HANDBALL } from "./sport/handball.ts";
import { SPORT_ATHLETICS } from "./sport/athletics.ts";
import { SPORT_SKATING } from "./sport/skating.ts";
import { SPORT_SUMO } from "./sport/sumo.ts";
import { SPORT_KENDO } from "./sport/kendo.ts";
import { SPORT_JUDO } from "./sport/judo.ts";
import { SPORT_KYUDO } from "./sport/kyudo.ts";
import { SPORT_KARATE } from "./sport/karate.ts";
import { SPORT_MMA } from "./sport/mma.ts";
import { SPORT_BOXING } from "./sport/boxing.ts";
import { SPORT_WRESTLING } from "./sport/wrestling.ts";
import { SPORT_PROWRESTLING } from "./sport/prowrestling.ts";

/** The balls and the gear are drawn by families, each family in a module of its own, and listed in order by their own indexes. */
const PIECES: Readonly<Record<string, Emblem>> = Object.fromEntries([...BALLS, ...PUCKS, ...GEARS].map((piece) => [piece.id, piece]));

/** The emblems drawn one to a module: every id but the balls and the gear. A missing or extra entry is a type error. */
const OWN: Readonly<Record<Exclude<EmblemId, `ball:${string}` | `puck:${string}` | `gear:${string}`>, Emblem>> = {
  "award:medal": AWARD_MEDAL,
  "award:badge": AWARD_BADGE,
  "award:crown": AWARD_CROWN,
  "award:star": AWARD_STAR,
  "award:shield": AWARD_SHIELD,
  "award:ribbon": AWARD_RIBBON,
  "trophy:cup": TROPHY_CUP,
  "trophy:lidded-cup": TROPHY_LIDDED_CUP,
  "trophy:bowl": TROPHY_BOWL,
  "trophy:salver": TROPHY_SALVER,
  "trophy:globe": TROPHY_GLOBE,
  "trophy:hockey-cup": TROPHY_HOCKEY_CUP,
  "trophy:basketball": TROPHY_BASKETBALL,
  "trophy:baseball": TROPHY_BASEBALL,
  "trophy:football": TROPHY_FOOTBALL,
  "trophy:canadian-bowl": TROPHY_CANADIAN_BOWL,
  "trophy:soccer-ball": TROPHY_SOCCER_BALL,
  "trophy:soccer-globe": TROPHY_SOCCER_GLOBE,
  "trophy:tennis-plate": TROPHY_TENNIS_PLATE,
  "trophy:tennis-cup": TROPHY_TENNIS_CUP,
  "trophy:cricket-urn": TROPHY_CRICKET_URN,
  "trophy:rugby-cup": TROPHY_RUGBY_CUP,
  "trophy:plaque": TROPHY_PLAQUE,
  "trophy:belt": TROPHY_BELT,
  "trophy:laurel": TROPHY_LAUREL,
  "trophy:rosette": TROPHY_ROSETTE,
  "trophy:sumo-cup": TROPHY_SUMO_CUP,
  "trophy:championship-banner": TROPHY_CHAMPIONSHIP_BANNER,
  "trophy:ring": TROPHY_RING,
  "trophy:banner": TROPHY_BANNER,
  "trophy:americas-cup": TROPHY_AMERICAS_CUP,
  "trophy:borg-warner-trophy": TROPHY_BORG_WARNER_TROPHY,
  "trophy:ashes-urn": TROPHY_ASHES_URN,
  "trophy:ballon-dor": TROPHY_BALLON_DOR,
  "trophy:venus-rosewater-dish": TROPHY_VENUS_ROSEWATER_DISH,
  "trophy:wimbledon-gentlemens-trophy": TROPHY_WIMBLEDON_GENTLEMENS_TROPHY,
  "trophy:cricket-world-cup": TROPHY_CRICKET_WORLD_CUP,
  "trophy:fa-cup": TROPHY_FA_CUP,
  "trophy:webb-ellis-cup": TROPHY_WEBB_ELLIS_CUP,
  "trophy:ryder-cup": TROPHY_RYDER_CUP,
  "trophy:africa-cup-of-nations": TROPHY_AFRICA_CUP_OF_NATIONS,
  "trophy:nwsl-championship-trophy": TROPHY_NWSL_CHAMPIONSHIP_TROPHY,
  "trophy:walter-a-brown-trophy": TROPHY_WALTER_A_BROWN_TROPHY,
  "trophy:champions-league-trophy": TROPHY_CHAMPIONS_LEAGUE_TROPHY,
  "trophy:calder-cup": TROPHY_CALDER_CUP,
  "trophy:jackie-robinson-award": TROPHY_JACKIE_ROBINSON_AWARD,
  "trophy:kelly-cup": TROPHY_KELLY_CUP,
  "trophy:cfp-trophy": TROPHY_CFP_TROPHY,
  "trophy:mls-cup": TROPHY_MLS_CUP,
  "trophy:foundation-player-award": TROPHY_FOUNDATION_PLAYER_AWARD,
  "trophy:willie-oree-award": TROPHY_WILLIE_OREE_AWARD,
  "trophy:messier-leadership-award": TROPHY_MESSIER_LEADERSHIP_AWARD,
  "trophy:dfb-pokal": TROPHY_DFB_POKAL,
  "trophy:woodlawn-vase": TROPHY_WOODLAWN_VASE,
  "trophy:fifa-world-cup": TROPHY_FIFA_WORLD_CUP,
  "trophy:gold-glove-award": TROPHY_GOLD_GLOVE_AWARD,
  "trophy:obrien-cup": TROPHY_OBRIEN_CUP,
  "trophy:avco-world-trophy": TROPHY_AVCO_WORLD_TROPHY,
  "trophy:world-series-mvp-trophy": TROPHY_WORLD_SERIES_MVP_TROPHY,
  "trophy:silver-slugger-award": TROPHY_SILVER_SLUGGER_AWARD,
  "trophy:lamar-hunt-trophy": TROPHY_LAMAR_HUNT_TROPHY,
  "trophy:george-halas-trophy": TROPHY_GEORGE_HALAS_TROPHY,
  "trophy:wnba-championship-trophy": TROPHY_WNBA_CHAMPIONSHIP_TROPHY,
  "trophy:walter-cup": TROPHY_WALTER_CUP,
  "trophy:mlb-mvp-award": TROPHY_MLB_MVP_AWARD,
  "trophy:cy-young-award": TROPHY_CY_YOUNG_AWARD,
  "trophy:relief-man-award": TROPHY_RELIEF_MAN_AWARD,
  "trophy:hank-aaron-award": TROPHY_HANK_AARON_AWARD,
  "trophy:bill-russell-trophy": TROPHY_BILL_RUSSELL_TROPHY,
  "trophy:nba-western-conference-2001": TROPHY_NBA_WESTERN_CONFERENCE_2001,
  "trophy:nba-eastern-conference-2001": TROPHY_NBA_EASTERN_CONFERENCE_2001,
  "trophy:oscar-robertson-trophy": TROPHY_OSCAR_ROBERTSON_TROPHY,
  "trophy:bob-cousy-trophy": TROPHY_BOB_COUSY_TROPHY,
  "trophy:magic-johnson-trophy": TROPHY_MAGIC_JOHNSON_TROPHY,
  "trophy:larry-bird-trophy": TROPHY_LARRY_BIRD_TROPHY,
  "trophy:larry-obrien-trophy-1977": TROPHY_LARRY_OBRIEN_TROPHY_1977,
  "trophy:grey-cup": TROPHY_GREY_CUP,
  "trophy:commissioners-trophy": TROPHY_COMMISSIONERS_TROPHY,
  "trophy:larry-obrien-trophy": TROPHY_LARRY_OBRIEN_TROPHY,
  "trophy:lombardi-trophy": TROPHY_LOMBARDI_TROPHY,
  "trophy:lester-patrick-trophy": TROPHY_LESTER_PATRICK_TROPHY,
  "trophy:ted-lindsay-award": TROPHY_TED_LINDSAY_AWARD,
  "trophy:conn-smythe-trophy": TROPHY_CONN_SMYTHE_TROPHY,
  "trophy:rocket-richard-trophy": TROPHY_ROCKET_RICHARD_TROPHY,
  "trophy:campbell-bowl": TROPHY_CAMPBELL_BOWL,
  "trophy:prince-of-wales-trophy": TROPHY_PRINCE_OF_WALES_TROPHY,
  "trophy:jack-adams-trophy": TROPHY_JACK_ADAMS_TROPHY,
  "trophy:masterton-trophy": TROPHY_MASTERTON_TROPHY,
  "trophy:king-clancy-trophy": TROPHY_KING_CLANCY_TROPHY,
  "trophy:selke-trophy": TROPHY_SELKE_TROPHY,
  "trophy:jennings-trophy": TROPHY_JENNINGS_TROPHY,
  "trophy:lady-byng-trophy": TROPHY_LADY_BYNG_TROPHY,
  "trophy:art-ross-trophy": TROPHY_ART_ROSS_TROPHY,
  "trophy:presidents-trophy": TROPHY_PRESIDENTS_TROPHY,
  "trophy:calder-trophy": TROPHY_CALDER_TROPHY,
  "trophy:norris-trophy": TROPHY_NORRIS_TROPHY,
  "trophy:vezina-trophy": TROPHY_VEZINA_TROPHY,
  "trophy:hart-trophy": TROPHY_HART_TROPHY,
  "trophy:stanley-cup": TROPHY_STANLEY_CUP,
  "trophy:paterson-cup": TROPHY_PATERSON_CUP,
  "medal:gold": MEDAL_GOLD,
  "medal:silver": MEDAL_SILVER,
  "medal:bronze": MEDAL_BRONZE,
  "medal:place-1": MEDAL_PLACE_1,
  "medal:place-2": MEDAL_PLACE_2,
  "medal:place-3": MEDAL_PLACE_3,
  "crest:shield": CREST_SHIELD,
  "crest:roundel": CREST_ROUNDEL,
  "crest:diamond": CREST_DIAMOND,
  "crest:pennant": CREST_PENNANT,
  "pennant:championship": PENNANT_CHAMPIONSHIP,
  "sport:nfl": SPORT_NFL,
  "sport:cfl": SPORT_CFL,
  "sport:ifaf": SPORT_IFAF,
  "sport:nhl": SPORT_NHL,
  "sport:nba": SPORT_NBA,
  "sport:mlb": SPORT_MLB,
  "sport:soccer": SPORT_SOCCER,
  "sport:curling": SPORT_CURLING,
  "sport:tennis": SPORT_TENNIS,
  "sport:volleyball": SPORT_VOLLEYBALL,
  "sport:badminton": SPORT_BADMINTON,
  "sport:pickleball": SPORT_PICKLEBALL,
  "sport:tabletennis": SPORT_TABLETENNIS,
  "sport:padel": SPORT_PADEL,
  "sport:squash": SPORT_SQUASH,
  "sport:racquetball": SPORT_RACQUETBALL,
  "sport:sepaktakraw": SPORT_SEPAKTAKRAW,
  "sport:teqball": SPORT_TEQBALL,
  "sport:roundnet": SPORT_ROUNDNET,
  "sport:netball": SPORT_NETBALL,
  "sport:swimming": SPORT_SWIMMING,
  "sport:waterpolo": SPORT_WATERPOLO,
  "sport:diving": SPORT_DIVING,
  "sport:artisticswimming": SPORT_ARTISTICSWIMMING,
  "sport:lacrosse": SPORT_LACROSSE,
  "sport:rugby": SPORT_RUGBY,
  "sport:afl": SPORT_AFL,
  "sport:gaelic": SPORT_GAELIC,
  "sport:cricket": SPORT_CRICKET,
  "sport:fieldhockey": SPORT_FIELDHOCKEY,
  "sport:handball": SPORT_HANDBALL,
  "sport:athletics": SPORT_ATHLETICS,
  "sport:skating": SPORT_SKATING,
  "sport:sumo": SPORT_SUMO,
  "sport:kendo": SPORT_KENDO,
  "sport:judo": SPORT_JUDO,
  "sport:kyudo": SPORT_KYUDO,
  "sport:karate": SPORT_KARATE,
  "sport:mma": SPORT_MMA,
  "sport:boxing": SPORT_BOXING,
  "sport:wrestling": SPORT_WRESTLING,
  "sport:prowrestling": SPORT_PROWRESTLING,
};

/**
 * Every emblem, by id.
 * @example
 * ```ts
 * import { EMBLEM_TABLE } from "@johnmorrisdotca/dougu-sports";
 * console.log(Object.keys(EMBLEM_TABLE).length);
 * ```
 */
export const EMBLEM_TABLE: Readonly<Record<EmblemId, Emblem>> = { ...OWN, ...PIECES } as Readonly<Record<EmblemId, Emblem>>;
