# エンブレムに刻印する

[README に戻る](../README.md) · 日本語 · [English](engraving.md)

```js
import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";

const medal = renderEmblem("medal:gold", { engrave: "MVP 2026" });
console.log(medal.includes(">MVP<") && medal.includes(">2026<")); // true
const plaque = renderEmblem("trophy:plaque", { label: "Champions", year: 2026 });
console.log(plaque.includes(">Champions<") && plaque.includes(">2026<")); // true
const cup = renderEmblem("trophy:hockey-cup", { engrave: "優勝 2026" });
console.log(cup.includes(">優<")); // true
console.log(renderEmblem("medal:gold").includes("<text")); // false
```

メダル、順位章、盾形のプレート、ベルト、リング、バナー、ペナント、台座付きのカップに文字を入れられます。リングでは名前と年が左右に分かれます。

`engrave` に文字列を渡すと、日本語を含め、1行24文字で3行まで入ります。`label`、`year`、`rank` を個別に指定することもできます。順位が一番大きく、年が一番小さく表示されます。文字をエスケープして面に収め、必要に応じて文字を小さくしたり、空白で改行したりします。金属とのコントラスト比が4.5対1になる色を選び、線のスタイルではページの文字色を使います。

```js
import { emblemFrame } from "@johnmorrisdotca/dougu-sports/turn";

const at = (yaw) => emblemFrame("medal:gold", { engrave: "MVP", engraveBack: "2026", yaw });
console.log(at(0).includes(">MVP<"), at(180).includes(">MVP<"), at(180).includes(">2026<")); // true false true
```

刻印は面と一緒に回ります。メダルの表面の刻印は裏を向くと隠れ、`engraveBack` を指定すると裏面に別の文字が出ます。カップの台座では1文字ずつ回り込むように配置します。刻印が星や既定の数字と重なる場合は、刻印を表示します。
