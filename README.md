<p align="center"><a href="https://johnmorrisdotca.github.io/dougu-sports/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/thumbnail.png" alt="Dougu Sports: a soccer ball, a baseball glove, a gold cup with two handles, a basketball and a tennis racket, drawn as SVG." width="1200"></picture></a></p>

<h1 align="center">Dougu Sports <sub>道具</sub></h1>

<p align="center"><strong>Sports emblems as SVG strings, with optional 3D turning.</strong><br>
Trophies, medals, crests, sport icons, balls and gear, each one a function that returns SVG: in polished metal, in one line, or in flat colour, light and dark, any size, any tint. Turn one about its axis and it is another string. Each emblem is its own module, so a page that wants one trophy takes one trophy. MIT, with no dependencies.</p>

<p align="center" lang="ja"><strong>スポーツのエンブレムを SVG の文字列にします。立体的に回すこともできます。</strong><br>
トロフィー、メダル、紋章、競技のアイコン、ボール、用具があり、どれも SVG を返す関数です。磨いた金属風、線画、べた塗りがあり、明るい表示にも暗い表示にも使え、大きさも色も自由です。軸を中心に回すと、別の文字列になります。エンブレムは1点ずつ別のモジュールなので、トロフィーが1つだけ必要なページは、その1つだけを読み込みます。MIT ライセンスで、依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/dougu-sports/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/dougu-sports/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/dougu-sports"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/dougu-sports?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/dougu-sports/"><strong>Open the demo →</strong></a> · <a href="https://johnmorrisdotca.github.io/dougu-sports/embed.html?emblem=trophy:stanley-cup&size=120&turnable=1">Embed page</a> · <a href="https://johnmorrisdotca.github.io/dougu-sports/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/dougu-sports/gallery.html">Gallery</a> · <a href="./docs/gallery.md">Every id</a> · <a href="./docs/turning.md">Turning</a> · <a href="./docs/engraving.md">Engraving</a> · <a href="./docs/layout.md">Layout</a> · <a href="./docs/japanese-sports.md">Japanese sports</a></p>

<p align="center" lang="ja"><a href="https://johnmorrisdotca.github.io/dougu-sports/"><strong>デモを開く →</strong></a> · <a href="https://johnmorrisdotca.github.io/dougu-sports/embed.html?emblem=trophy:stanley-cup&size=120&turnable=1">埋め込みページ</a> · <a href="https://johnmorrisdotca.github.io/dougu-sports/docs/">ドキュメント</a> · <a href="https://johnmorrisdotca.github.io/dougu-sports/gallery.html">ギャラリー</a> · <a href="./docs/gallery.ja.md">すべての id</a> · <a href="./docs/turning.ja.md">回転</a> · <a href="./docs/engraving.ja.md">刻印</a> · <a href="./docs/layout.ja.md">置き場所</a> · <a href="./docs/japanese-sports.ja.md">日本の競技</a></p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/balls-desk-dark.webp">
<img alt="Thirty-six balls and pucks drawn in 3D under floodlights, in four rows of nine: soccer balls of several constructions and colours, then basketball, the 3x3 ball, baseball, softball, a football, a rugby ball, an Australian football and two volleyballs, then tennis, padel, pickleball with its holes, squash with its two dots, racquetball, golf, red and pink cricket and water polo, and last sepak takraw, a shuttlecock, a puck, a curling stone, lacrosse, handball, table tennis, a sliotar and a roundnet ball." src="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/balls-desk-light.webp" width="760">
</picture>
</p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/hero-desk-dark.webp">
<img alt="Trophies, medals and crests, in four rows of nine: nine famous cups, then a gilded cup, a phoenix-handle cup, a soccer ball trophy, a wreath, a rosette, a belt, a banner, a ring and a plaque, then three medals, three place badges and three crests, and last three cups each in metal, line and colour." src="https://raw.githubusercontent.com/johnmorrisdotca/dougu-sports/main/docs/images/hero-desk-light.webp" width="760">
</picture>
</p>

## Who it is for / こんな方に

- **Sports sites** that mark a champion, a result or a list with a trophy, a medal or a crest, without licensing a logo.
  <br>**スポーツのサイト**。優勝者、結果、一覧に、ロゴの使用許可を取らずにトロフィー、メダル、紋章をつけられます。
- **Scoreboards and brackets** that want a generic emblem for a team that has no logo, tinted in the team's colour.
  <br>**スコアボードやトーナメント表**。ロゴのないチームに、チームの色をつけた汎用のエンブレムを置けます。
- **Anyone building a game or a card** who needs a ball or a piece of gear for a sport, in one style that matches the rest.
  <br>**ゲームやカードを作る方**。競技のボールや用具を、ほかと同じ画風でそろえられます。
- **Pages that care about weight**: one emblem is one module, 2 to 7 kB gzipped with the renderer for its kind (a medal about 4.5, a turning cup about 7, an icon 2 to 3.6), and the package declares a side effect only for the element registration.
  <br>**ページの軽さを大事にする方**。エンブレム1点が1モジュールです。種類ごとの描画処理を含めて gzip で 2〜7 kB です（メダルは約 4.5、回るカップは約 7、アイコンは 2〜3.6）。副作用があると宣言しているのは、要素の登録だけです。

## In 30 seconds / 30秒で使う

```sh
npm install @johnmorrisdotca/dougu-sports
```

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = renderEmblem("trophy:hockey-cup", { size: 48 });

console.log(svg.startsWith("<svg")); // true
console.log(svg.includes("<title>Banded silver cup</title>")); // true
```

Put the string in a page (`element.innerHTML = svg`), write it to a file, or send it from a server: it is plain SVG, with no script, no font and no network. The outline takes the page's text colour, so an emblem follows light and dark mode as the text does.

文字列はページに入れる（`element.innerHTML = svg`）ことも、ファイルに書き出すことも、サーバーから送ることもできます。ふつうの SVG で、スクリプトもフォントもネットワークも使いません。輪郭はページの文字色になるので、文字と同じように明るい表示と暗い表示に合わせて変わります。

## Use it in your project / プロジェクトで使う

### Install / インストール

```sh
npm install @johnmorrisdotca/dougu-sports
# or: pnpm add @johnmorrisdotca/dougu-sports
# or: yarn add @johnmorrisdotca/dougu-sports
```

It is ESM, and `require` works on Node 22.12 and later. It needs no DOM: the functions return strings.

ESM で、Node 22.12 以降では `require` も使えます。DOM は必要ありません。関数は文字列を返します。

### Put it in your page / ページに置く

One script tag and the tag `<dougu-emblem>` (from jsDelivr, as in [plain HTML](./docs/guides/html-and-cdn.md)):

スクリプトタグ1つと `<dougu-emblem>` タグで置けます（jsDelivr から読み込みます。[ふつうの HTML](./docs/guides/ja/html-and-cdn.md) と同じです）。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Dougu Sports from jsDelivr</title>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/dougu-sports/element/+esm"></script>
  </head>
  <body>
    <dougu-emblem emblem="trophy:stanley-cup" size="200" turnable></dougu-emblem>
  </body>
</html>
```

Or one iframe of the embed page, with no script on your page ([iframe guide](./docs/guides/embed-in-an-iframe.md)):

または、埋め込みページを iframe 1つで置けます。自分のページにスクリプトは要りません（[iframe のガイド](./docs/guides/ja/embed-in-an-iframe.md)）。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Dougu Sports in an iframe</title>
  </head>
  <body>
    <iframe
      src="https://johnmorrisdotca.github.io/dougu-sports/embed.html?emblem=trophy:stanley-cup&size=200&turnable=1"
      title="The Stanley Cup"
      width="216"
      height="216"
      loading="lazy"
      style="border: 0"
    ></iframe>
  </body>
</html>
```

In React (Vue, Svelte, Angular and Vite or webpack are in the [guides](./docs/guides/frameworks.md)); the element is imported where a browser is, so a server render still works:

React の例です（Vue、Svelte、Angular、Vite や webpack は[ガイド](./docs/guides/ja/frameworks.md)にあります）。要素はブラウザーのある場所で読み込むので、サーバーでの描画も動きます。

```tsx
import { useEffect } from "react";

export function DouguEmblem({ emblem = "trophy:stanley-cup", size = 200 }: { emblem?: string; size?: number }) {
  useEffect(() => {
    // The element needs a browser, so it is imported here, never at the top of the file: a server render never reaches an effect.
    void import("@johnmorrisdotca/dougu-sports/element");
  }, []);
  return <dougu-emblem emblem={emblem} size={size} turnable />;
}
```

## Examples / 使用例

### Draw an emblem by its id / id でエンブレムを描く

An id is `<group>:<name>`. `renderEmblem` takes an id, or an id with a style after a slash.

id は `<group>:<name>` の形です。`renderEmblem` には id か、id の後ろに斜線とスタイルをつけたものを渡します。

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(renderEmblem("medal:gold/line") === renderEmblem("medal:gold", { style: "line" })); // true
console.log(renderEmblem("medal:gold") === renderEmblem("medal:gold", { style: "metal" })); // true
console.log(renderEmblem("cup") === renderEmblem("trophy:cup")); // true
console.log(renderEmblem("gear:hurley").includes("<title>Hurley</title>")); // true
```

A trophy or an award can also be written without its group: `"cup"` is `"trophy:cup"` and `"crown"` is `"award:crown"` (`EMBLEM_ALIASES` lists them).

トロフィーと表彰のエンブレムは、グループを省いても書けます。`"cup"` は `"trophy:cup"`、`"crown"` は `"award:crown"` です（一覧は `EMBLEM_ALIASES` にあります）。

### Tint an emblem in a team's colour / チームの色をつける

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = renderEmblem("ball:soccer", { style: "color", tint: "#0b6e4f" });
console.log(svg.includes('fill="#0b6e4f"')); // true
console.log(renderEmblem("ball:soccer", { tint: "not a colour" }) === renderEmblem("ball:soccer")); // true
```

A tint is `#rgb`, `#rrggbb` or `rgb(r, g, b)`; anything else is ignored, so a colour that comes from outside cannot reach the markup. The `accent` option is a second colour in the same form: a medal's ribbon, a crest's band, a rosette's tails.

`tint` は `#rgb`、`#rrggbb`、`rgb(r, g, b)` のどれかです。ほかの値は無視するので、外から来た色がマークアップに入り込むことはありません。`accent` は同じ形式の2つ目の色です（メダルのリボン、紋章の帯、ロゼットの垂れ）。

### Turn an emblem / エンブレムを回す

```js
import { ballFrame, emblemFrame } from "@johnmorrisdotca/dougu-sports/turn";
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(emblemFrame("trophy:hockey-cup", { yaw: 0 }) === renderEmblem("trophy:hockey-cup", { turnBox: true })); // true
console.log(emblemFrame("trophy:tennis-cup", { yaw: 90 }) === renderEmblem("trophy:tennis-cup")); // false
console.log(ballFrame("ball:soccer", { yaw: 90 }) === ballFrame("ball:soccer", { yaw: 450 })); // true
```

More in [docs/turning.md](./docs/turning.md).

くわしくは [docs/turning.ja.md](./docs/turning.ja.md) にあります。

## Find by kind / 種類から探す

`findEmblems("protective gear")` finds emblems by kind or name, in English, Japanese or French. `TAGS`, `emblemTags` and `emblemTagCounts` give the kinds: [docs/tags.md](./docs/tags.md) ([日本語](./docs/tags.ja.md)).

`findEmblems("防具")` のように、種類や名前でエンブレムを探せます。英語、日本語、フランス語が使えます。種類は `TAGS`、`emblemTags`、`emblemTagCounts` で分かります。[docs/tags.ja.md](./docs/tags.ja.md)をご覧ください。

## Guides / ガイド

Everything else is in the guides, each in English and in Japanese. The [documentation site](https://johnmorrisdotca.github.io/dougu-sports/docs/) has them too, with a page for every export.

そのほかのことはガイドにあり、どれも英語版と日本語版があります。[ドキュメントサイト](https://johnmorrisdotca.github.io/dougu-sports/docs/)でも読めます。エクスポートごとのページもあります。

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Highlights and features](./docs/guides/features.md) / [見どころと特長](./docs/guides/ja/features.md) | What is in the package, with pictures<br>パッケージの中身を画像つきで紹介します |
| [Entry points and ways to install](./docs/guides/installing.md) / [エントリーポイントと入れ方](./docs/guides/ja/installing.md) | Another name, every entry point, one emblem alone, a server, a framework<br>別名、すべての読み込み先、1点だけの読み込み、サーバー、フレームワーク |
| [Examples](./docs/guides/examples.md) / [使用例](./docs/guides/ja/examples.md) | Tinting, crests, true sizes, engraving, titles, images, sprites, podiums, turning<br>色、紋章、実寸の比、刻印、タイトル、画像、スプライト、表彰台、回転 |
| [The emblems](./docs/guides/emblem-groups.md) / [エンブレムの一覧](./docs/guides/ja/emblem-groups.md) | The kinds, the nine groups, the sports, finding by kind<br>種類、9つのグループ、競技、種類からの検索 |
| [API, options and theming](./docs/guides/api-and-theming.md) / [API、オプション、色とテーマ](./docs/guides/ja/api-and-theming.md) | Every function and option, the types, the colours<br>すべての関数とオプション、型、色 |
| [Versions, limits and accessibility](./docs/guides/versions-and-limits.md) / [バージョン、制限、アクセシビリティ](./docs/guides/ja/versions-and-limits.md) | Version rules, limits, browsers, languages, architecture, release notes<br>バージョンの決まり、制限、ブラウザー、言語、構成、リリースの内容 |
| [Getting started](./docs/guides/getting-started.md) / [はじめに](./docs/guides/ja/getting-started.md) | Install, draw, put it in a page<br>入れて、描いて、ページに置きます |
| [Plain HTML from a CDN](./docs/guides/html-and-cdn.md) / [CDN から HTML で使う](./docs/guides/ja/html-and-cdn.md) | The tag with no build step<br>ビルドなしでタグを使います |
| [In frameworks](./docs/guides/frameworks.md) / [フレームワークで使う](./docs/guides/ja/frameworks.md) | React, Vue, Svelte, Angular<br>React、Vue、Svelte、Angular |
| [With a bundler](./docs/guides/bundlers.md) / [バンドラーで使う](./docs/guides/ja/bundlers.md) | Vite and webpack<br>Vite と webpack |
| [In an iframe](./docs/guides/embed-in-an-iframe.md) / [iframe で埋め込む](./docs/guides/ja/embed-in-an-iframe.md) | The embed page<br>埋め込みページ |
| [TypeScript and Node](./docs/guides/typescript-and-node.md) / [TypeScript と Node](./docs/guides/ja/typescript-and-node.md) | Types and drawing on a server<br>型と、サーバーでの描画 |
| [Podiums, sprites and data addresses](./docs/guides/compose.md) / [表彰台、スプライト、データ URL](./docs/guides/ja/compose.md) | The composing functions<br>組み合わせの関数 |
| [Architecture](./docs/guides/architecture.md) / [構成](./docs/guides/ja/architecture.md) | One call through the code<br>1回の呼び出しの流れ |
| [How it stays light](./docs/guides/how-it-works.md) / [軽さのしくみ](./docs/guides/ja/how-it-works.md) | Why one emblem is small<br>1点が小さい理由 |
| [Troubleshooting](./docs/guides/troubleshooting.md) / [困ったとき](./docs/guides/ja/troubleshooting.md) | Common errors<br>よくあるエラー |
| [Upgrading](./docs/guides/upgrading.md) / [アップグレード](./docs/guides/ja/upgrading.md) | Moving between versions<br>バージョンを上げるとき |

More pages: [turning](./docs/turning.md), [engraving](./docs/engraving.md), [layout](./docs/layout.md), [famous trophies](./docs/famous-trophies.md), [Japanese sports](./docs/japanese-sports.md), [every id](./docs/gallery.md).

ほかのページ：[回転](./docs/turning.ja.md)、[刻印](./docs/engraving.ja.md)、[置き場所](./docs/layout.ja.md)、[有名なトロフィー](./docs/famous-trophies.ja.md)、[日本の競技](./docs/japanese-sports.ja.md)、[すべての id](./docs/gallery.ja.md)。

<a name="the-name"></a>

## The name / 名前の由来

Dougu (道具, *dōgu*, どうぐ) is Japanese for a tool or a piece of equipment: the things a task is done with. The package is the equipment of sport, as pictures.

道具（どうぐ）は、ある作業に使う物を表す日本語です。このパッケージは、スポーツの道具を絵にしたものです。

## Where it comes from, and where it is used / 出どころと使われている場所

Every emblem is drawn for this package, and nothing is copied from another project: no icon set, no emoji and no clip art ([NOTICE.md](./NOTICE.md) says so, and keeps the rulebooks the balls' sizes were read from, listed in [docs/references.md](./docs/references.md)). It is made for [spxn.com](https://spxn.com), the historical record of the NHL, NBA, MLB, NFL and CFL, and for the other packages of the family that draw sport.

どのエンブレムもこのパッケージのために描いたもので、ほかのプロジェクトから写したものはありません。アイコン集も、絵文字も、クリップアートも使っていません（[NOTICE.md](./NOTICE.md) にそう記し、ボールの大きさを調べたルールブックも残しています。一覧は [docs/references.ja.md](./docs/references.ja.md) にあります）。NHL、NBA、MLB、NFL、CFL の歴史記録サイト [spxn.com](https://spxn.com) と、同じ仲間でスポーツを描くほかのパッケージのために作っています。

### Used by / 使っているもの

[Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) drew the same kind of emblems inside itself; they moved here, redrawn, and Kyogijo then imports them.

[Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) は、同じ種類のエンブレムを自分の中で描いていました。それを描き直してここへ移し、Kyogijo はここから読み込みます。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Dougu Sports is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Dougu Sports は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Dougu Sports.** All the demos share one header and footer and link to each other.

**このパッケージは Dougu Sports です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

```sh
pnpm install
pnpm check          # Biome, strict TypeScript, build, Vitest coverage and the packed package
pnpm test --coverage # run Vitest with the coverage floor for src/
pnpm dev            # the demo on http://127.0.0.1:7200/
TEST_PORT=7201 pnpm test:demo # Playwright, including screenshot comparisons and axe accessibility checks
pnpm test:readme    # the README's and the docs' examples, and docs/gallery.md and docs/gallery.ja.md
pnpm screenshots    # retake the README's pictures
```

This package owns local ports 7200 to 7224 (see [CONTRIBUTING.md](./CONTRIBUTING.md)).
The screenshot baselines use the Linux Playwright image pinned in CI. Run comparisons or update them in that image with the same Chromium version and fonts.

このパッケージはローカルのポート 7200〜7224 を使います（[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください）。
スクリーンショットの基準画像は、CI で固定した Linux の Playwright イメージで作ります。比較や更新は、そのイメージで、同じ Chromium のバージョンとフォントを使って行ってください。

## Contributing / 開発に参加する

Bug reports and ideas go in the [issues](https://github.com/johnmorrisdotca/dougu-sports/issues); read [CONTRIBUTING.md](./CONTRIBUTING.md) first, and [docs/layout.md](./docs/layout.md) before adding an emblem.

不具合の報告やアイデアは [issues](https://github.com/johnmorrisdotca/dougu-sports/issues) へお願いします。先に [CONTRIBUTING.md](./CONTRIBUTING.md) を読んでください。エンブレムを追加する前には [docs/layout.ja.md](./docs/layout.ja.md) もご覧ください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md), which has every release from 0.0.1 with its date and what it added.

[CHANGELOG.md](./CHANGELOG.md) に、0.0.1 からのすべてのリリースの日付と追加内容があります。

## Credits / クレジット

The artwork is drawn for this package. [NOTICE.md](./NOTICE.md) lists the sources for dimensions and other facts, and [the trophy source table](./docs/likeness-sources.md) records visual references.

絵はこのパッケージのために描いたものです。寸法などの事実の出典は [NOTICE.md](./NOTICE.md) に、見た目の参考資料は[トロフィーの出典表](./docs/likeness-sources.ja.md)にあります。

## Licence / ライセンス

The code and artwork are [MIT](./LICENSE).

コードと絵は [MIT](./LICENSE) です。
