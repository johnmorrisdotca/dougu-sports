# 有名なトロフィー

[README に戻る](../README.md) · 日本語 · [English](famous-trophies.md)

スタンレー・カップの縦溝入りのボウルと帯、サッカーのワールドカップ優勝杯の地球を支える像、コミッショナーズ・トロフィーの旗の列など、実物を見分ける特徴を描いています。写真を見て比率を測り、パッケージ独自のベクター図にしています。[作画方法](likeness.md)と[参照資料一覧](likeness-sources.md)に、測り方と使った資料を記録しています。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="images/famous-desk-dark.webp">
<img alt="サッカーのワールドカップ優勝杯、スタンレー・カップ、ロンバルディ・トロフィー、ライダーカップなど、名前付きのトロフィーが紫色の背景に並ぶ。" src="images/famous-desk-light.webp">
</picture>

## 描画と詳細の取得

有名なトロフィーも、ほかのエンブレムと同じように、id を指定して大きさ、色、スタイル、回転を選べます。図には文字やロゴを入れず、トロフィー名は id とタイトルに入れます。`namedTrophy(id)` で実物についての情報を取得できます。

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports";
import { namedTrophy } from "@johnmorrisdotca/dougu-sports/emblems";

const svg = renderEmblem("trophy:stanley-cup", { size: 160 });
console.log(svg.includes("<title>Stanley Cup</title>")); // true

const facts = namedTrophy("trophy:stanley-cup");
console.log(facts.name, facts.sport, facts.first); // Stanley Cup hockey 1893
```

`NAMED_TROPHIES` には競技、大会、何をたたえる賞かなどが入っています。収録項目は[日本語のギャラリー](gallery.ja.md#trophy)、未収録の賞と資料の状況は[トロフィー調査](trophy-audit.md)で確認できます。

## 優勝トロフィー

2002年型のアフリカネイションズカップは `trophy:africa-cup-of-nations`、2023年型のNWSL優勝トロフィーは `trophy:nwsl-championship-trophy` です。1976–77シーズンまでNBAの優勝チームに贈られたウォルター・A・ブラウン・トロフィーは `trophy:walter-a-brown-trophy` です。3点とも回転でき、台座に文字を刻めます。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="images/championship-trophies-dark.webp">
<img alt="アフリカネイションズカップ、NWSL優勝トロフィー、ウォルター・A・ブラウン・トロフィーを、それぞれ2方向から見た図。" src="images/championship-trophies-light.webp">
</picture>
