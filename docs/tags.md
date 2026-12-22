# Find emblems by kind

[Back to the README](../README.md) · [日本語](tags.ja.md) · English

Every emblem has tags that say what kind of thing it is. `findEmblems` takes a kind ("protective gear", "stick and bat", "team awards") or words from a name, in English, Japanese or French.

```js
import { findEmblems, emblemTags, emblemTagCounts, TAGS } from "@johnmorrisdotca/dougu-sports/emblems";

console.log(findEmblems("protective gear").includes("gear:kendo-men")); // true
console.log(findEmblems("stick and bat").includes("gear:hurley")); // true
console.log(findEmblems("team awards").includes("trophy:stanley-cup")); // true
console.log(findEmblems("trophy", { tag: "individual-award", limit: 3 }).length); // 3
console.log(emblemTags("gear:hurley").join(" ")); // playing-gear stick stick-and-bat
console.log(emblemTagCounts()["racquet"]); // 7
console.log(TAGS.length > 0); // true
```

- A whole kind, by its id, name or another word for it, finds every emblem of that kind. Other words are looked for in the id, the names and a named trophy's sport, and every part of the query must fit. A Latin word of three letters or fewer has to be a whole word.
- `tag` keeps one kind, or any of several. `limit` caps the answer. An emblem whose id or name is the whole query comes first.
- An emblem has its broader kinds too: a bat is also under stick and bat, and under playing equipment. `emblemInfo(id).tags` is the same list as `emblemTags(id)`.
- The awards of a team and of a single person come from each named trophy's `kind`. A generic cup or medal is neither.

The maker marks and team logos of `/brands` have no tags.
