# ソースの構成

[README に戻る](../README.md) · 日本語 · [English](layout.md)

`src/emblems/` にエンブレムの図と描画処理があります。id は `emblem.ids.ts`、id と本体の対応は `emblem.registry.ts`、描画の入口は `emblem.api.ts` です。描画に共通する色、オプション、SVG の外枠は `emblem.core.ts` にあります。

| フォルダー | 内容 |
| --- | --- |
| `award/`、`medal/` | 表彰用の図とメダル・順位章 |
| `trophy/` | 汎用および特定のトロフィー |
| `crest/`、`pennant/` | 紋章と優勝ペナント |
| `sport/` | 競技のピクトグラム |
| `ball/` | ボール、印刷パック、球体の描画処理 |
| `gear/` | 用具とその描画処理 |

通常は1点につき1ファイルです。たとえば `trophy:hockey-cup` は `trophy/hockey-cup.ts` の `TROPHY_HOCKEY_CUP` で、`@johnmorrisdotca/dougu-sports/trophy/hockey-cup` からインポートできます。ボールと用具は種類ごとのモジュールです。たとえば `GEAR_HURLEY` は `@johnmorrisdotca/dougu-sports/gear/gear.sticks` からインポートできます。

## エンブレムを追加する

1. グループのフォルダーに図を追加します。ボールや用具は、該当する種類のモジュールとインデックスを更新します。
2. `emblem.ids.ts` に id を追加し、一覧とメインエントリーから使えるようにします。
3. 短い英語名、日本語名、フランス語名を付けます。名前だけでは伝わらない特徴は `emblem.descriptions.ts` に書きます。
4. `scripts/emblem-sheet.ts` で大きさ、明暗、回転を確認します。特定のトロフィーの場合は、[作画手順](likeness.md)に沿って実物の資料と比べます。
5. その図の特徴を検証するテストを用意し、`pnpm build` と `pnpm revisions` で改訂履歴を更新します。
6. `pnpm gallery` で英語と日本語の一覧を作り直します。`pnpm check`、`pnpm test:readme`、`pnpm test:demo` を実行します。

金属の光沢は `metal`、ページの文字色を使う線は `line`、べた塗りは `color` です。回転体には `emblem.lathe.ts`、平らな図とピクトグラムには `emblem.shapes.ts` と `emblem.flip.ts` を使います。
