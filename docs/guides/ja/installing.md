---
title: エントリーポイントと入れ方
section: how-to
order: 12
description: 別の名前で入れる、読み込み先や1点だけを選ぶ、ページ、サーバー、フレームワークで使う方法です。
---

## 別の名前でインストールする

```sh
npm install emblems@npm:@johnmorrisdotca/dougu-sports
```

```ts no-check
import { renderEmblem } from "emblems/emblems";
```

別名は `package.json` の中の名前だけです。パッケージもコードも同じです。

## エントリーポイント

| 読み込み先 | 中身 |
| --- | --- |
| `@johnmorrisdotca/dougu-sports` | 全体の一覧。id で引けるすべてのエンブレム、関数、エンブレムごとの定数 |
| `@johnmorrisdotca/dougu-sports/emblems` | `renderEmblem`、id、型。個々の絵は名前で読み込みません |
| `@johnmorrisdotca/dougu-sports/brands` | 試験的で、デザインは変わります。架空のメーカーのマーク12点とチームのロゴ10点の SVG（`makerLogo`、`teamLogo`、`makerBall`、`renderMakerBall`、絵の中に置くグループとデータ）。[docs/brands.ja.md](../../brands.ja.md) をご覧ください |
| `@johnmorrisdotca/dougu-sports/element` | `<dougu-emblem>`。どのページでもエンブレムを、止めたまま、または回して描くタグ（副作用があるのはこのエントリーだけで、タグを登録します） |
| `@johnmorrisdotca/dougu-sports/turn` | `emblemFrame`、`ballFrame`、`bindTurn`。エンブレムのオブジェクトを渡した `bindTurn` は、ほかに何も取り込みません |
| `@johnmorrisdotca/dougu-sports/revisions.json` | id ごとの絵の改訂番号とリリースの履歴 |
| `@johnmorrisdotca/dougu-sports/<group>/<name>` | エンブレム1点。`trophy/hockey-cup`、`medal/gold`、`crest/shield`、`sport/nhl`、`award/crown`、`pennant/championship` など |
| `@johnmorrisdotca/dougu-sports/ball/ball.<family>`, `@johnmorrisdotca/dougu-sports/gear/gear.<family>` | 仲間ごとにまとめたボールと用具。`ball/ball.soccer` や `gear/gear.sticks` など |

## エンブレム1点だけを読み込む

```js
import { TROPHY_HOCKEY_CUP } from "@johnmorrisdotca/dougu-sports/trophy/hockey-cup";

console.log(TROPHY_HOCKEY_CUP.id); // trophy:hockey-cup
console.log(TROPHY_HOCKEY_CUP.svg({ size: 24 }).includes('width="24"')); // true
```

このモジュールを読み込むと、バンドラーが取り込むのはカップと回転体の描画処理だけで、ほかのエンブレムは入りません。パッケージの `sideEffects` に書いているのは `./dist/element.js` だけで、各定数には pure の印がついています。`test/size.test.ts` は esbuild で1点だけをまとめ、種類ごとの上限内に収まることを確かめます（gzip でボールは 7.6 KiB、メダルと紋章は 5.8 KiB、カップは 7.5 KiB。大部分は描画処理です）。`pnpm test:package` は、パックした tarball で同じことを確かめます。

ボールと用具は、仲間ごとのモジュールから使いたい定数を読み込みます。

```js
import { BALL_SOCCER } from "@johnmorrisdotca/dougu-sports/ball/ball.soccer";
import { GEAR_HURLEY } from "@johnmorrisdotca/dougu-sports/gear/gear.sticks";

console.log(BALL_SOCCER.id, GEAR_HURLEY.id); // ball:soccer gear:hurley
```

`emblemEmbedCode(ref, options)` は、設定したエンブレムのコードをすべての形で書き出します（タグ、iframe、ES モジュール、データアドレスを使う `<img>`、SVG そのもの）。デモの「ページに置く」欄（プレイグラウンドとビルダーにある、kazoku-ui の `<kazoku-embed-panel>`）は、この関数にボタンをつけたものです。HTML、ES モジュール、React、Vue、Angular、Svelte、iframe、画像、SVG のタブ、大きさ、回転、コードの横で動く見本、コピー、埋め込みページを開く、ドキュメントを読む、SVG のダウンロードがあります。フレームワークの4つのタブは、同じ `<dougu-emblem>` タグをコンポーネントに入れます。ガイドの例はすべて `examples/` のファイルで、`pnpm test:usage` が npm でパックした形のパッケージに対して、ビルド、型の確認、または実行をします。[ドキュメントサイト](https://johnmorrisdotca.github.io/dougu-sports/docs/)には、エクスポートごとのページ、英語と日本語のガイド、Vite、webpack、TypeScript、Node の例があります。

## ページで文字列として使う

```html
<span id="trophy"></span>
<script type="module">
  import { renderEmblem } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/dougu-sports@1/emblems";
  document.getElementById("trophy").innerHTML = renderEmblem("trophy:hockey-cup", { size: 40 });
</script>
```

## サーバーで使う

```js no-run
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";
import { writeFileSync } from "node:fs";

writeFileSync("cup.svg", renderEmblem("trophy:hockey-cup", { size: 256, theme: "light" }));
```

## React や Vue などで使う

関数は文字列を返すので、フレームワークではマークアップを入れる場所に置きます。React では `dangerouslySetInnerHTML={{ __html: renderEmblem("medal:gold") }}`、Vue では `v-html`、Svelte では `{@html …}` です。文字列には、スクリプトも外部の参照も入っていません。

```ts no-check
const Cup = () => <span dangerouslySetInnerHTML={{ __html: renderEmblem("trophy:hockey-cup", { size: 32 }) }} />;
```
