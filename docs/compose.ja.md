# 画像、スプライト、表彰台、トロフィーケース

[README に戻る](../README.md) · 日本語 · [English](compose.md)

[使い方ガイド](guides/ja/compose.md)に実行例があります。以下の関数は SVG の文字列を返し、サーバーでもブラウザーでも使えます。

## 名前と読み上げ

`locale: "ja"` では日本語の名前が `<title>` に入り、SVG に `lang="ja"` が付きます。`locale: "fr"` ではフランス語の名前が入り、`lang="fr"` が付きます。`title` に文字列を渡すと、言語の既定名より優先して表示されます。エンブレムの横に同じ内容のテキストがあるときは `title: false` を渡すと、図は支援技術から隠れます。

## 画像とスプライト

- `emblemDataUri(ref, options)` は `<img>`、CSS の背景、キャンバスの画像に使えるデータ URL を返します。`color` が線の色を指定し、省略した場合は `theme` が決めます。
- `emblemSprite(ids, options)` は各 SVG をシンボルにまとめます。`sheet` をページ内に一度置き、各場所に `use(id, { size, class, title, locale })` の結果を置きます。`prefix` でシートの id の接頭辞を選べます。
- `sportEquipment(sport)` は競技、ボール、用具、トロフィー、メダルの id を返します。ボールやメダルのない競技ではその項目を省きます。

## 表彰台

`podium(places, options)` の `places` は1位、2位、3位の順です。順位を空ける場合は `null` を使えます。 `name` は名前、`label` は得点やタイム、`flag` は国旗の画像、`emblem` はメダルなどの id です。

| オプション | 値 |
| --- | --- |
| `width` | 幅。既定は320ピクセル |
| `style` | `"metal"`、`"line"`、`"color"` |
| `theme` | `"inherit"`、`"auto"`、`"light"`、`"dark"` |
| `locale` | タイトルと説明文の既定の言語。 `"en"`、`"ja"`、`"fr"` のどれか |
| `title`、`desc` | タイトルと説明文を個別に指定 |

`flag` は SVG の文字列、画像のデータ URL、同じサイトの相対パス、または認証情報のない HTTPS URL を受け取ります。SVG は画像として扱われます。

## トロフィーケース

`awardCase(items, options)` は棚にトロフィーを並べます。各項目に `emblem`、必要に応じて `count` と `label` を指定します。個数の既定値は1で、2個以上なら `×N` を表示します。最大60項目を描画します。

| オプション | 値 |
| --- | --- |
| `perRow` | 1行あたり1〜12点。既定は5点 |
| `size` | 1点の幅は24〜128。既定は56 |
| `layout` | 棚板付きの `"shelf"`、または横並びの `"row"` |
| `width`、`style`、`theme`、`locale`、`title`、`desc` | 表彰台と同じ指定方法 |

[合成のデモ](https://johnmorrisdotca.github.io/dougu-sports/compose.html)では実際の表示と呼び出し方を確認できます。
