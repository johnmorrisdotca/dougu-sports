---
title: API、オプション、色とテーマ
section: how-to
order: 14
description: すべての関数、値、オプション、型と、色のつき方です。
---

## API

| 関数や値 | 働き |
| --- | --- |
| `renderEmblem(ref, options?)` | エンブレムを SVG にします。`ref` は id、スタイルつきの id（`"medal:gold/line"`）、またはエンブレムです |
| `emblemSvg` | `renderEmblem` と同じです |
| `crest(options?)` | 形、色、文字を指定した紋章 |
| `pennant(options?)` | 色、文字、年を指定した優勝ペナント |
| `medal(kind, options?)` | リボンつきの金、銀、銅のメダル |
| `sportIcon(sport, options?)` | `SPORT_NAMES` の名前で指定する競技のピクトグラム。知らない競技はエラーです |
| `lineup(ids, options?)` | 複数のボールを、実際の大きさの比で（またはすべて最大の大きさで）横に並べます |
| `emblemFrame(ref, options?)` | `yaw` と `pitch` の角度（ボールは `roll` も）で回したエンブレム |
| `bindTurn(element, ref, options?)` | エンブレム（そのもの、または id）を要素に描き、ドラッグ、矢印キー、スペースキー、時間で回せるようにします。`angles`、`playing`、`turnable`、`ready`、`setAngles`、`update`、`play`、`pause`、`togglePlay`、`destroy` を持つ操作用オブジェクトを返します |
| `turnDirection(value)` | 回る向きの指定を確かめます。`"clockwise"` 以外は `"counterclockwise"` です |
| `emblemDataUri(ref, options?)` | `<img>`、CSS の背景、キャンバス用の `data:image/svg+xml;utf8,…` アドレス。線の色は具体的な色（`color`、またはテーマの色）にします |
| `emblemSprite(ids, options?)` | 一意の id を持つ `<symbol>` をまとめた非表示のシートと、使うたびのマークアップを返す `use(id, { size, class, title })` |
| `sportEquipment(sport)` | 競技のボール、用具、トロフィー、メダルを、一覧の id で返します |
| `podium(places, options?)` | 段のある台に1位、2位、3位を、メダルかトロフィー、名前、旗、文章つきで1つの SVG にします |
| `awardCase(items, options?)` | チームのトロフィーを棚か列に並べ、`×N` の数のしるしをつけ、行に折り返して1つの SVG にします |
| `ballFrame(id, options?)` | 転がしたボール。ボールでない id はエラーです |
| `parseEmblem(value)` | 文字列が指す id とスタイル。なければ `undefined` |
| `isEmblemId(value)`, `isBallId(value)` | 値がエンブレムの id、またはボールの id かどうか |
| `emblemOf(ref)` | 指定が指すエンブレムのオブジェクト |
| `emblemInfo(id)`, `emblemName(id, language?)`, `emblemModel(id)` | エンブレムの情報。短い名前（読み上げ用の名前でもあります）、種類、描き手、あるものは長めの `description`、絵の元データ |
| `EMBLEMS` | すべてのエンブレムを、金属風、64ピクセルのマークアップにしたもの（id で引きます） |
| `EMBLEM_TABLE` | すべてのエンブレムのオブジェクト（id で引きます） |
| `TROPHY_HOCKEY_CUP`, `MEDAL_GOLD`, `CREST_SHIELD`, `SPORT_NHL`, `BALL_SOCCER`, `GEAR_HURLEY`... | エンブレムごとの定数。名前は id を大文字にしたものです（`trophy:hockey-cup`）。[docs/gallery.ja.md](../../gallery.ja.md) に全エンブレムと、定数の名前の決まり、1点だけを読み込むモジュールがあります |
| `EMBLEM_IDS`, `EMBLEM_GROUPS`, `EMBLEM_FOLDERS`, `EMBLEM_ALIASES`, `RENAMED_IDS` | すべての id、グループ、グループごとの絵のフォルダー、短い名前（`cup` は `trophy:cup`）、名前が変わっても使える古い id |
| `AWARD_IDS`, `TROPHY_IDS`, `MEDAL_IDS`, `CREST_IDS`, `BALL_IDS`, `PUCK_IDS`, `GEAR_IDS`, `SPORT_IDS`, `PENNANT_IDS` | グループごとの id |
| `MEDAL_KINDS`, `CREST_SHAPES` | メダルの種類と紋章の形 |
| `SPORT_NAMES` | 42の競技 |
| `JAPANESE_IDS` | 日本の競技と武道の id をまとめたもの。相撲、剣道、柔道、弓道、空手と、そのトロフィーと用具です（[docs/japanese-sports.ja.md](../../japanese-sports.ja.md)） |
| `OBI_RANKS`, `obi(rank, options?)` | `white` から `red` までの帯の色（級、黒帯、紅白帯、赤帯）と、段級の帯、または2つの段級の帯（2色の帯）の絵。`women: true` は女子の黒帯の白線です |
| `obiStep(step, options?)`, `GEAR_OBI_STEP_1` to `GEAR_OBI_STEP_6`, `ObiStep` | 柔道の帯の結び方の6つの手順（1〜6）。上着の拡大図に、その段階の帯と赤い手順番号を描きます（[docs/obi-steps.ja.md](../../obi-steps.ja.md)）。`tint` は上着の色、`accent` は帯の色です |
| `JUDOGI_WHITE`, `JUDOGI_BLUE` | IJF が柔道着に認めている2色（[docs/japanese-sports.ja.md](../../japanese-sports.ja.md)） |
| `findEmblems(query, options?)`, `emblemTags(id)`, `emblemTagCounts(ids?)`, `TAGS` | 種類や名前でのエンブレム検索、1点の種類、種類ごとの数、種類の一覧（[docs/tags.ja.md](../../tags.ja.md)） |
| `NAMED_TROPHIES`, `namedTrophy(id)` | 実在のトロフィーをもとにしたトロフィーの情報。何をたたえるか、最初に贈られた年、絵の寸法を測った資料です（[有名なトロフィー](../../famous-trophies.md)） |
| `emblemEmbedCode(ref, options?)` | エンブレムをページに置くためのコード。タグ、iframe、ES モジュール、画像アドレス、SVG です |
| `printed(ball)` | 単独のモジュールから読み込んだボールに、プリントできる機能を足します |
| `EMBLEM_DESCRIPTIONS` | エンブレムの長めの説明（英語、日本語、フランス語）。`emblemInfo(id).description` は、その id の説明です |
| `EMBLEM_STYLES`, `EMBLEM_INK`, `EMBLEM_PAGE`, `METALS` | スタイル、テーマが使う線の色とページの色、金属の色 |
| `VERSION` | パッケージのバージョン |

### オプション

| オプション | 値 | 既定 |
| --- | --- | --- |
| `style` | `"metal"`, `"line"`, `"color"` | `"metal"` |
| `size` | ピクセル数。4096まで | `64` |
| `tint` | `#rgb`、`#rrggbb`、`rgb(r, g, b)` | エンブレム本来の色 |
| `accent` | `#rgb`、`#rrggbb`、`rgb(r, g, b)` | エンブレムの2つ目の色（リボン、帯、ペナント） |
| `colors` | 3色。それぞれ `#rgb`、`#rrggbb`、`rgb(r, g, b)`（各国の色のバレーボール。[docs/vintage-balls.ja.md](../../vintage-balls.ja.md)）。少なければ繰り返し、色でない値は捨てます | ボール本来の3色 |
| `initials` | 3文字まで（紋章、または優勝旗） | なし。紋章には星、旗には輪と星が入ります |
| `theme` | `"inherit"`, `"auto"`, `"light"`, `"dark"` | `"inherit"` |
| `grain` | `true` か `false`（ボールのみ） | 48ピクセル以上で、回していないボールはオン |
| `engrave` | 24文字まで、3行までの文字。日本語も使えます。表面に刻みます（[刻印](../../engraving.ja.md)） | なし |
| `label`, `year`, `rank` | `engrave` がないときに刻む言葉、年（下に小さく）、順位の数字（いちばん大きい行） | なし（順位バッジの順位は、その順位です） |
| `engraveBack` | メダル、指輪、バナーの裏に刻む文字。裏返すと見えます | 無地の裏面 |
| `backnumber` | `gear:judogi-back` と `gear:judogi-blue-back` の `{ name, code, band }`。大文字の姓、国内オリンピック委員会の3文字、帯の色 `"blue"`、`"gold"`、`"red"`（[docs/judogi-back.ja.md](../../judogi-back.ja.md)） | `TANAKA`、`JPN`、青 |
| `numberColor` | ペナントの文字の色 | 縫い目の色 |
| `view` | `"front"` か `"back"`。静止時に描くペナントの面 | `"front"` |
| `locale` | `"en"`, `"ja"`, `"fr"`。`<title>` の言語 | `"en"` |
| `title` | 文字列（エスケープして `<title>` にします）、または `false`（`<title>` なしで `aria-hidden="true"`） | エンブレムの名前 |
| `yaw`, `pitch`, `roll`（回すときだけ。`roll` はボール） | 静止時からの角度（度） | `0` |

`podium` と `awardCase` には専用のオプションもあります（`width`、`style`、`theme`、`locale`、`title`、`desc`、ケースには `perRow`、`size`、`layout`）。`emblemDataUri`、`emblemSprite`、`bindTurn` も同じです。[docs/compose.ja.md](../../compose.ja.md) と [docs/turning.ja.md](../../turning.ja.md) をご覧ください。

型は次のとおりです。`EmblemId`、`EmblemRef`、`EmblemOptions`、`EmblemLocale`、`FrameOptions`、`DataUriOptions`、`Sprite`、`SpriteOptions`、`UseOptions`、`SportEquipment`、`PodiumPlace`、`PodiumOptions`、`AwardItem`、`AwardCaseOptions`、`DisplayOptions`、`TurnControlOptions`、`TurnController`、`TurnAngles`、`TurnContainer`、`TurnEvent`、`EmblemStyle`、`EmblemTheme`、`Emblem`、`EmblemInfo`、`EmblemKind`、`EmblemSource`、`EmblemGroup`、`CrestOptions`、`CrestShape`、`PennantOptions`、`PennantId`、`MedalKind`、`LineupOptions`、`PieceSize`、`Backnumber`、`EmblemDescription`、`ObiRank`、`SportName`、各グループの id の型（と `JapaneseId`）、エンブレムの元データの型（`LatheModel`、`FlatModel` とその部品）。

## 色とテーマ

`metal` と `color` のスタイルでは、トロフィー、メダル、紋章は同じ金属の濃い色で縁取るので、ページ側の設定は要らず、明るいページでも暗いページでも同じに見えます。`line` のスタイル（と、線で描くピクトグラム）は `currentColor` なので、周りの文字の色になります。引き継げない場所（`<img>` やデータアドレス）で SVG を使うときは、`theme` オプションで変えます。

| `theme` | 線の色 |
| --- | --- |
| `inherit` | ページの文字色（`currentColor`）。ページに入れるマークアップの既定です |
| `auto` | `prefers-color-scheme` に合わせて、明るい端末では暗い色、暗い端末では明るい色 |
| `light` | `#20262d`。`#ffffff` の上で読める色です |
| `dark` | `#eef1f3`。`#14181c` の上で読める色です |

金属の色は `METALS`（金 `#d9a620`、銀 `#aeb6c0`、銅 `#b8733a`）です。暗い縁、明るい帯、地の色、少し暗い側面、縁からのかすかな光で陰影をつけるので、どちらのページでも見えます。`line` のスタイルは塗りがないので、線の色だけを使います。ボールと用具の `color` は、`metal` と同じ陰影のある絵です。
