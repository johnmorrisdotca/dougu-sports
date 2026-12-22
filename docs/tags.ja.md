# 種類からエンブレムを探す

[README に戻る](../README.md) · 日本語 · [English](tags.md)

どのエンブレムにも、何の種類かを表すタグが付いています。`findEmblems` では、種類の名前（「防具」「スティックとバット」「チーム表彰」など）や、名前の一部で探せます。日本語、英語、フランス語で使えます。

```js
import { findEmblems, emblemTags } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(findEmblems("防具").includes("gear:kendo-men")); // true
console.log(findEmblems("チーム表彰").includes("trophy:stanley-cup")); // true
console.log(findEmblems("トロフィー", { tag: "individual-award", limit: 3 }).length); // 3
console.log(emblemTags("gear:hurley").join(" ")); // playing-gear stick stick-and-bat
```

- 種類の名前、読み、別の言い方をそのまま入れると、その種類がすべて見つかります。それ以外の言葉は、id と名前から探します。
- `tag` で種類を一つ、または複数指定して絞り込めます。`limit` で件数の上限を決められます。
- タグには、より広い種類も含まれます。バットは「スティックとバット」と「競技用具」にも入ります。
- チームの賞か個人の賞かは、実在のトロフィーの情報から決めています。一般的なカップやメダルは、どちらにも入りません。

`/brands` のメーカーのマークとチームのロゴには、タグはありません。
