# エンブレムを回す

[README に戻る](../README.md) · 日本語 · [English](turning.md)

`emblemFrame(ref, options)` は指定した角度の SVG を返します。`yaw` は縦軸まわりの角度、`pitch` は傾き、ボールの `roll` は視線方向の軸まわりの角度で、いずれも静止時を基準にした度数です。

<img alt="両手付きのカップ、メダル、サッカーボール、優勝バナーをそれぞれ7つの角度から見た図。" src="images/turn-desk.webp" width="640">

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";
import { emblemFrame } from "@johnmorrisdotca/dougu-sports/turn";

console.log(emblemFrame("medal:gold", { yaw: 0 }) === renderEmblem("medal:gold")); // true
console.log(emblemFrame("medal:gold", { yaw: 180 }) === renderEmblem("medal:gold")); // false
```

| 種類 | 回転中の見え方 |
| --- | --- |
| `lathe` | カップや鉢の輪郭に沿って光や取っ手が動き、傾けると縁や台座の見える範囲が変わります。 |
| `flat` | メダル、紋章、ペナントがコインのように裏返り、縁と裏面が見えます。刻印も面と一緒に回ります。 |
| `ball` | 球面のパネル、縫い目、マークも一緒に回ります。回転中は表面の粒状の質感を省きます。 |
| `icon`、`gear` | ピクトグラムや用具が裏返り、反転した裏面と厚みのある縁が見えます。 |

回転用の表示枠はすべての角度で同じです。静止画にも同じ枠を使うときは `renderEmblem` に `turnBox: true` を渡します。回転中に静止用の枠を使うときは `emblemFrame` に `turnBox: false` を渡します。

## ページで回せるようにする

```js no-run
import { bindTurn } from "@johnmorrisdotca/dougu-sports/turn";
import { TROPHY_HOCKEY_CUP } from "@johnmorrisdotca/dougu-sports/trophy/hockey-cup";

const turner = bindTurn(document.getElementById("cup"), TROPHY_HOCKEY_CUP, { size: 160, locale: "ja" });
document.getElementById("spin").onclick = () => turner.togglePlay();
```

エンブレムの定数を渡すと、その場で描画します。id を `/turn` の `bindTurn` に渡すと、一覧を読み込んでから描画します。`await turner.ready` で完了を待てます。メインエントリーの `bindTurn` は一覧を読み込み済みです。

- ドラッグと矢印キーで回転・傾きを操作します。ボールは Shift を押しながら左右にドラッグすると視線方向の軸で回ります。
- Home または 0 キーで静止時の角度に戻ります。スペースキーで自動回転を開始・停止します。
- 別の操作部品で角度を変える場合は `hands: false` を渡し、`setAngles` を使います。
- `autoPlay` の既定値は `false` です。動きを減らす設定では `autoPlay: true` でも停止した状態から始まります。

| オプション | 既定値と働き |
| --- | --- |
| `sensitivity` | ドラッグ1ピクセルにつき1.5度 |
| `pitchRange` | 傾きの範囲は `[-60, 60]` 度 |
| `keyStep` | 矢印キー1回につき5度、Shift を押すと3倍 |
| `speed`、`direction` | 毎秒36度、上から見て反時計回り |
| `pauseOnInteract` | 既定では操作中に自動回転を停止 |
| `onTurn`、`onPlayChange` | 角度の変化、自動回転の開始・停止を通知する関数 |

`update(ref, options)` で角度を保って別のエンブレムを描けます。`setDirection` で自動回転の向きを変え、`destroy()` でイベントや属性を片付けます。最後に描いた SVG は要素に残ります。
