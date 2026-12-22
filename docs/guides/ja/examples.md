---
title: 使用例
section: how-to
order: 13
description: エンブレムを描き、色や刻印やタイトルをつけ、組み合わせて回します。
---

## 使用例

### id でエンブレムを描く

id は `<group>:<name>` の形です。`renderEmblem` には id か、id の後ろに斜線とスタイルをつけたものを渡します。

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(renderEmblem("medal:gold/line") === renderEmblem("medal:gold", { style: "line" })); // true
console.log(renderEmblem("medal:gold") === renderEmblem("medal:gold", { style: "metal" })); // true
console.log(renderEmblem("cup") === renderEmblem("trophy:cup")); // true
console.log(renderEmblem("gear:hurley").includes("<title>Hurley</title>")); // true
```

トロフィーと表彰のエンブレムは、グループを省いても書けます。`"cup"` は `"trophy:cup"`、`"crown"` は `"award:crown"` です（一覧は `EMBLEM_ALIASES` にあります）。

### チームの色をつける

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = renderEmblem("ball:soccer", { style: "color", tint: "#0b6e4f" });
console.log(svg.includes('fill="#0b6e4f"')); // true
console.log(renderEmblem("ball:soccer", { tint: "not a colour" }) === renderEmblem("ball:soccer")); // true
```

`tint` は `#rgb`、`#rrggbb`、`rgb(r, g, b)` のどれかです。ほかの値は無視するので、外から来た色がマークアップに入り込むことはありません。`accent` は同じ形式の2つ目の色です（メダルのリボン、紋章の帯、ロゼットの垂れ）。

### ロゴのない国やチームの紋章を描く

```js
import { crest } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = crest({ shape: "roundel", colors: ["#d52b1e", "#ffffff"], initials: "can" });
console.log(svg.includes(">CAN<")); // true
console.log(svg.includes("#d52b1e") && svg.includes("#ffffff")); // true
```

紋章には国やチームの色と2つ目の色、3文字までを指定します。文字は、その色の上で読める色になります。文字がないときは星が入ります。`medal("gold")` と `sportIcon("nhl")` も、同じような短い書き方です。

### ボールを実際の大きさの比で描く

```js
import { emblemInfo, lineup } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(emblemInfo("ball:golf").size.diameterMm); // 42.67
const svg = lineup(["ball:golf", "ball:tennis", "ball:soccer", "ball:puck"], { height: 80 });
console.log(svg.includes("<title>Balls at their true relative sizes")); // true
```

どのボールにも、ルールブックの公式の大きさがあります（ルールと一緒に `emblemInfo(id).size` にあります）。`lineup` は、ルール上の大きさの比で複数のボールを横に並べます。

### テーマに合わせて輪郭の色を選ぶ

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(renderEmblem("medal:gold", { theme: "dark" }).includes('color="#eef1f3"')); // true
console.log(renderEmblem("medal:gold", { theme: "light" }).includes('color="#20262d"')); // true
console.log(renderEmblem("medal:gold").includes(" color=")); // false
```

### エンブレムを回す

```js
import { ballFrame, emblemFrame } from "@johnmorrisdotca/dougu-sports/turn";
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(emblemFrame("trophy:hockey-cup", { yaw: 0 }) === renderEmblem("trophy:hockey-cup", { turnBox: true })); // true
console.log(emblemFrame("trophy:tennis-cup", { yaw: 90 }) === renderEmblem("trophy:tennis-cup")); // false
console.log(ballFrame("ball:soccer", { yaw: 90 }) === ballFrame("ball:soccer", { yaw: 450 })); // true
```

くわしくは [docs/turning.ja.md](../../turning.ja.md) にあります。

### 刻印する

`engrave`（1つの文字列。日本語を含むどんな文字でも使えます）、または `label`、`year`、`rank` で、メダル、順位バッジ、盾、ベルト、指輪、バナー、ペナント、台座のあるすべてのカップに文字を刻めます。金属の上で読める色になり、エンブレムと一緒に回ります。すべてのオプション、メダルの裏面（`engraveBack`）、例は[刻印](../../engraving.ja.md)にあります。

### 優勝ペナントを描く

```js
import { pennant } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = pennant({ colors: ["#1f4e8c", "#f2c230"], text: "Champions", year: 2026 });
console.log(svg.includes(">CHAMPIONS<") && svg.includes(">2026<")); // true
console.log(pennant({ text: "Champions", view: "back" }).includes("CHAMPIONS")); // false
```

縫い目のある縁と木の棒がついた、細長い三角形のフェルトです。文字と年は、三角形に収まるいちばん大きな大きさで入ります。色はフェルト、縫い目、文字の順です（3色目がなければ、文字は縫い目の色です）。裏は無地のフェルトで、棒が反対側になります。

### エンブレムの情報を読む

```js
import { emblemInfo, emblemName } from "@johnmorrisdotca/dougu-sports";

console.log(emblemInfo("medal:gold").kind); // flat
console.log(emblemInfo("trophy:hockey-cup").kind); // lathe
console.log(emblemName("medal:gold", "ja")); // 金メダル
```

### エンブレムの一覧を得る

```js
import { EMBLEM_GROUPS, EMBLEM_IDS, SPORT_NAMES } from "@johnmorrisdotca/dougu-sports";

console.log(Object.keys(EMBLEM_GROUPS).join(" ")); // award trophy medal crest ball puck gear sport pennant
console.log(EMBLEM_IDS.includes("ball:soccer")); // true
console.log(SPORT_NAMES.length); // 42
```

### 外から来た文字列を確かめる

```js
import { isEmblemId, parseEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(isEmblemId("ball:soccer")); // true
console.log(parseEmblem("ball:soccer/line")?.style); // line
console.log(parseEmblem("ball:nonesuch")); // undefined
```

### タイトルを日本語やフランス語、好きな言葉にする、または省く

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(renderEmblem("medal:gold", { locale: "ja" }).includes("<title>金メダル</title>")); // true
console.log(renderEmblem("medal:gold", { locale: "fr" }).includes("<title>Médaille d'or</title>")); // true
console.log(renderEmblem("medal:gold", { title: "Champions <2026>" }).includes("<title>Champions &lt;2026&gt;</title>")); // true
console.log(renderEmblem("medal:gold", { title: false }).includes('aria-hidden="true"')); // true
```

`locale` は `"en"`（既定）、`"ja"`、`"fr"` のどれかです。`title` の文字列はエスケープされ、`locale` より優先されます。`false` にすると `<title>` がなくなり、絵に `aria-hidden="true"` がつきます。同じ内容の文章の横に置くエンブレム向けです。

### エンブレムを画像として使う

```js
import { emblemDataUri } from "@johnmorrisdotca/dougu-sports/emblems";

const src = emblemDataUri("sport:nhl", { size: 48, color: "#c8102e" });
console.log(src.startsWith("data:image/svg+xml;utf8,%3Csvg")); // true
console.log(decodeURIComponent(src).includes("currentColor")); // false
```

`currentColor` は `<img>` の中には引き継がれないため、線の色は具体的な色にして返します。`line` には `color` の色、それ以外はテーマの色です（`"dark"` は明るい色、`"light"` と既定は暗い色）。属性や CSS の `url()` を閉じてしまう可能性のある文字はすべてパーセントエンコードするので、返った文字列は `img.src`、`background-image: url("…")`、キャンバス用の `new Image()` にそのまま使えます。くわしくは [docs/compose.ja.md](../../compose.ja.md) にあります。

### 同じエンブレムを何度も描く

```js
import { emblemSprite } from "@johnmorrisdotca/dougu-sports/emblems";

const sprite = emblemSprite(["ball:soccer", "medal:gold"]);
const cell = sprite.use("ball:soccer", { size: 24, title: false });
console.log(cell.startsWith('<svg width="24" height="24" aria-hidden="true"><use href="#')); // true
console.log(sprite.sheet.includes("<symbol")); // true
```

`sprite.sheet` をページに1回置き、ますごとに `sprite.use(id, { size, class, title })` を使います。サッカーボール64個は、そのまま描くと 2,304 ノード、530 kB ですが、シートを使うと 228 ノード、15 kB です。[docs/compose.ja.md](../../compose.ja.md) をご覧ください。

### 競技で使う道具を調べる

```js
import { sportEquipment } from "@johnmorrisdotca/dougu-sports/emblems";

const nhl = sportEquipment("nhl");
console.log(nhl.ball, nhl.trophy); // ball:puck trophy:hockey-cup
console.log(nhl.gear.join(" ")); // gear:hockey-stick gear:hockey-skate gear:goalie-mask gear:goal-net
```

42の競技にはそれぞれトロフィーがあり、多くにはボールと用具があります。オリンピックなどの大会で行う競技にはメダルもあります。どの id も `renderEmblem` で描けます。

### 表彰台とトロフィーケース

```js
import { awardCase, podium } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = podium([{ name: "Aoki", label: "9.80 s" }, { name: "Dupont" }, { name: "Rossi" }]);
console.log(svg.includes("<desc>1st: Aoki (9.80 s); 2nd: Dupont; 3rd: Rossi</desc>")); // true
const shelf = awardCase([{ emblem: "trophy:hockey-cup", count: 3 }, { emblem: "medal:gold" }]);
console.log(shelf.includes("×3")); // true
```

どちらも、ページの文字色を使う1つの SVG 文字列で、タイトルと説明がつきます。表彰台の旗には SVG のマークアップか URL を渡せます。旗は画像として描くので、何かを実行することはありません。[docs/compose.ja.md](../../compose.ja.md) をご覧ください。

### ドラッグ、キー、時間で回す

```js no-run
import { bindTurn } from "@johnmorrisdotca/dougu-sports/turn";
import { TROPHY_TENNIS_CUP } from "@johnmorrisdotca/dougu-sports/trophy/tennis-cup";

const turner = bindTurn(document.getElementById("cup"), TROPHY_TENNIS_CUP, { size: 160, speed: 36 });
document.getElementById("spin").onclick = () => turner.togglePlay();
turner.setDirection("clockwise"); // seen from above: the other way (the default, `"counterclockwise"`, swings the front to the viewer's right)
```

`direction` は `"counterclockwise"`（これまでどおりの向き）か `"clockwise"` で、`turnDirection(value)` で確かめます（`"clockwise"` 以外は反時計回りになります）。ドラッグと矢印キーで回り、スペースキーで自動回転を始めたり止めたりします。操作するまで何も動きません。エンブレムそのものを渡せば、ページに入るのは回転の処理とその1点だけです（カップと回転で gzip 約 9 kB）。id の `"trophy:tennis-cup"` を渡すと、必要になったときに一覧を読み込みます。[docs/turning.ja.md](../../turning.ja.md) をご覧ください。
