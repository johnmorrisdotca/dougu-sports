# 穴あき野球練習球

[README に戻る](../README.md) · 日本語 · [English](slotted-ball.md)

`ball:plastic-baseball-slotted` は、片側に細長い穴が並ぶ中空の白いプラスチック球です。[ピックルボール](pickleball.ja.md)と同じ方法で、穴から内壁が見え、手前の穴と奥の穴が重なると背景が透けます。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="images/slotted-dark.webp">
<img alt="白い練習球を4方向から見た図。8つの穴が並ぶ側、横から見て穴が透ける側、穴のある側の真上、穴のない側。" src="images/slotted-light.webp">
</picture>

## 片側に穴がある球

直径は73.8 mmで、公認野球規則3.01が定める周囲の長さの範囲の中間値から求めています。片側に細長い穴を8つ置く配置を確認できる一次資料はありません。絵では穴の長さを19 mm、幅をその3分の1とし、端を丸め、殻の厚さを半径の5％にしています。出典と作画上の寸法は[英語版](slotted-ball.md#what-it-is)に記載しています。

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports";
import { ballFrame } from "@johnmorrisdotca/dougu-sports/turn";

// A ball with slots has them cut out of its shell by a mask.
console.log(renderEmblem("ball:plastic-baseball-slotted", { size: 128 }).includes("<mask")); // true
// Seen from the solid half, nothing is cut.
console.log(ballFrame("ball:plastic-baseball-slotted", { yaw: 202, pitch: -22 }).includes("<g mask=")); // false
```

## 両側に穴がある球

| id | 色 |
| --- | --- |
| `ball:plastic-baseball-practice` | 視認性の高い黄色と黒のツートンカラー |
| `ball:plastic-baseball-practice-white` | 白 |
| `ball:plastic-baseball-practice-orange` | オレンジ |

各半球に大きな楕円形の穴が6つあり、2つの列は半間隔ずれています。直径73.8 mmの球に対し、穴は絵の中で長さ約22 mm、幅約14 mmです。ツートンカラーの球では `tint` で片側の色を変えられます。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="images/practice-dark.webp">
<img alt="両側に穴のある練習球。黄色と黒、白、オレンジの3種類を、それぞれ4方向から見た図。" src="images/practice-light.webp">
</picture>

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports";
import { ballFrame } from "@johnmorrisdotca/dougu-sports/turn";

// Slots on both halves: from either pole the near slots are cut out of the shell.
console.log(ballFrame("ball:plastic-baseball-practice", { yaw: 0, pitch: 0 }).includes("<mask")); // true
console.log(ballFrame("ball:plastic-baseball-practice", { yaw: 180, pitch: 0 }).includes("<mask")); // true
// The two-tone ball takes a tint for its second half; the white ball is one colour.
console.log(renderEmblem("ball:plastic-baseball-practice", { size: 128, tint: "#2040c0" }).includes("#2040c0")); // true
```

[デモで穴あき球を回す](https://johnmorrisdotca.github.io/dougu-sports/?id=ball:plastic-baseball-slotted&turn=1)
