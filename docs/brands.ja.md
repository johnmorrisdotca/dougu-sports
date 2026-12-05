# 架空のメーカーとチームのロゴ

[README に戻る](../README.md) · 日本語 · [English](brands.md)

`@johnmorrisdotca/dougu-sports/brands` では、架空のメーカー12社とチーム10組のロゴを SVG で描けます。デザインは試験的なものです。`makerLogo` の既定はマークだけで、`layout` で名前も表示できます。`teamLogo` はチームのマークを描きます。

```js
import { makerLogo, teamLogo } from "@johnmorrisdotca/dougu-sports/brands";

console.log(makerLogo("arvane", { size: 48 }).includes("<title>Arvane</title>")); // true
console.log(teamLogo("larkmoor", { theme: "dark" }).includes("<title>Larkmoor Foxes</title>")); // true
```

| オプション | 働き |
| --- | --- |
| `layout` | メーカーのマークだけ、名前だけ、横並び、縦並びを `"mark"`、`"wordmark"`、`"horizontal"`、`"stacked"` で指定 |
| `color` | `"full"` は配色つき、`"mono"` は単色 |
| `theme` | `"light"` は明るい背景用、`"dark"` は暗い背景用 |
| `ink` | 単色の色。省略時は `currentColor` |
| `size` | 高さ。既定は64ピクセル、最大4096ピクセル |
| `title` | SVG の名前を指定。`false` で支援技術から隠す |

## 別の図やボールに入れる

`makerLogoGroup` と `teamLogoGroup` は、既存の SVG に入れられる `<g>` を返します。 `x`、`y`、`size` で位置と高さを設定します。`makerBall` は[カスタムボール](custom-balls.ja.md)用のオプションを返し、`renderMakerBall` はその場で球を描きます。

`MAKERS` と `TEAMS` には形状データ、配色、説明が入っています。id は `MAKER_IDS` と `TEAM_IDS` で確認できます。各ロゴのデザインについては[英語の一覧](brands.md#the-makers)をご覧ください。
