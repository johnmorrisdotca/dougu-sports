# 穴の開いたピックルボール

[README に戻る](../README.md) · 日本語 · [English](pickleball.md)

屋外用の黄色い球 `ball:pickleball-outdoor` には小さな穴が40個、屋内用の白い球 `ball:pickleball-indoor` には大きな穴が26個あります。穴からは内壁が見え、手前と奥の穴が重なる位置ではページの背景が透けます。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="images/pickleball-dark.webp">
<img alt="上に屋外用の黄色い球、下に屋内用の白い球。それぞれ静止時と回転時の姿が並び、穴から暗い内壁と背景が見える。" src="images/pickleball-light.webp">
</picture>

## 穴の見え方

球の縁に近い穴は細い楕円に見えます。殻は半径の5％の厚さで、穴の側面が三日月形に見えます。`ballFrame`、`emblemFrame`、`bindTurn` では、回転に伴って穴の位置と重なりが変わります。線のスタイルでは、穴の位置をページの文字色で示します。

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports";
import { ballFrame } from "@johnmorrisdotca/dougu-sports/turn";

const still = renderEmblem("ball:pickleball-outdoor", { size: 128 });
// The near holes are cut out of the shell by a mask.
console.log(still.includes("<mask")); // true
console.log(ballFrame("ball:pickleball-indoor", { yaw: 45 }).includes("<mask")); // true
// The line style draws a mark for each hole instead.
console.log(renderEmblem("ball:pickleball-outdoor", { style: "line" }).includes("<mask")); // false
```

## 穴の位置と描き方

穴の中心をフィボナッチらせんに沿って球面に配置します。競技規則では穴は26個から40個で、屋内用と屋外用は区別されていません。この絵は、小さな穴が40個の型と大きな穴が26個の型を描いています。

`src/emblems/ball/ball.holes.ts` では、奥の穴を抜いた内壁、手前の穴の側面、手前の穴をマスクした殻の順で描きます。同じ描画方法は[穴あき野球練習球](slotted-ball.ja.md)にも使われています。

[屋外用をデモで回す](https://johnmorrisdotca.github.io/dougu-sports/?id=ball:pickleball-outdoor&turn=1) · [屋内用をデモで回す](https://johnmorrisdotca.github.io/dougu-sports/?id=ball:pickleball-indoor&turn=1)
