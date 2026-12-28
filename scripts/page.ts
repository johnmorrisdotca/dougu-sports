// The demo's pages, made from demo/index.html and the family's shared head, header, footer and language chooser (kazoku-ui), and the gallery, made from the built package. The Pages build
// (site.ts) writes them into site/, and the dev server (dev.ts) serves the same text, so the tests play the page that is published.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { build, transformSync } from "esbuild";
import type { Plugin } from "esbuild";

import { pageCreditsHtml, pageHeadHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { FAMILY_SCRIPT, familyFooter, familyHead, familyHeader, familyUnreviewed, withFamilyTabs } from "@johnmorrisdotca/kazoku-ui/family-template";

import { WORDS as PLAYGROUND } from "../demo/words.ts";

const id = "dougu-sports";
const NOTICE = "https://github.com/johnmorrisdotca/dougu-sports/blob/main/NOTICE.md";

const NAME = "Dougu Sports 道具";
const NAME_JA = "道具 Dougu Sports";
const frameText = (what: string, description: string, whatJa: string, descriptionJa: string) => ({ en: { name: NAME, what, description }, ja: { name: NAME_JA, what: whatJa, description: descriptionJa } });

/** What each page says it is (kazoku-ui's page-frame): the header line, the title and the description are these same words. */
const FRAME_TEXTS = {
  index: frameText(
    "sports emblems as SVG",
    "Trophies, medals, crests, and the ball and gear of every sport as SVG strings, in metal, line or flat colour, light and dark, with optional 3D turning. Zero dependencies.",
    "SVGのスポーツエンブレム",
    "トロフィー、メダル、紋章、さまざまなスポーツのボールと用具をSVGで描きます。金属調、線画、単色を選べ、明るい配色と暗い配色があり、立体的に回すこともできます。依存パッケージはありません。",
  ),
  gallery: frameText("every emblem", "Every emblem of Dougu Sports in each style, and turned, with its id and a button that copies it.", "エンブレム一覧", "Dougu Sportsのすべてのエンブレムを、各スタイルと回した向きで表示します。IDと、それをコピーするボタンが付いています。"),
  compose: frameText("podium, award case and sprites", "A podium, an award case, sprite sheets, data addresses and a sport's equipment, drawn from Dougu Sports.", "表彰台、トロフィーケース、スプライト", "表彰台、トロフィーケース、スプライトシート、データURL、競技の用具をDougu Sportsで描きます。"),
  brands: frameText("made-up logos", "Twelve made-up maker marks and ten made-up team logos as SVG: each as a mark alone or with its name, in colour and in one colour, light and dark, on a ball and in a drawing.", "架空のロゴ", "架空のメーカーのマーク12種類と架空のチームのロゴ10種類をSVGで表示します。マークだけでも名前つきでも、カラーでも単色でも、明るい配色でも暗い配色でも描け、ボールや図の中にも入れられます。"),
  builder: frameText("build an emblem", "Choose a group and an emblem, its look, size, theme and tint, see it, and copy the code that puts it in a page: the tag, an iframe, a module, an image address or the SVG.", "エンブレムを作る", "分類とエンブレムを選び、見た目、大きさ、配色、色を決めて確かめ、ページに入れるコード（タグ、iframe、モジュール、画像のアドレス、SVG）をコピーできます。"),
};

const ART = {
  en: "Every emblem is drawn for this package (MIT). No league's, team's or maker's mark is in any emblem.",
  ja: "エンブレムはすべてこのパッケージで描いたものです（MIT）。リーグ、チーム、メーカーのマークは入っていません。",
};
const ART_AND_FLAGS = { en: `${ART.en} The demo's flags are from Hata (public domain).`, ja: `${ART.ja}デモの国旗はHataのものです（パブリックドメイン）。` };
const MADE_UP = {
  en: "Every mark and logo is made up for this package (MIT). None is a real company's or club's.",
  ja: "マークとロゴはすべてこのパッケージのために作った架空のものです（MIT）。実在の会社やクラブのものはありません。",
};

/** The words the header, the footer and the pages say through data-say, in both languages. */
const WORDS = {
  en: {
    ...PLAYGROUND.en,
    pitch: "Sports emblems as SVG: trophies, medals, crests, balls and gear.",
    name: "Dougu (道具, どうぐ) is Japanese for equipment: the things a task is done with.",
    nameLink: "The name",
    homePage: "Playground",
    pageDocs: "Docs",
    pageApi: "API",
    foot: "Sports emblems as SVG, with no dependencies.",
    play: "Auto-turn",
    stop: "Stop",
    hint: "Drag the emblem, or use the bar under it or the arrow keys, to turn it; the wheel and a pinch zoom. It also turns while the pointer is over it (tap it on a phone).",
    caseHeading: "A trophy case",
    caseNote: "Each one turns while the pointer is over it, or when you tap it. Press its button to keep it turning, or drag it.",
    picks: "Try one",
    embedHeading: "Put it in your page",
    embedNote: "The emblem you set up above, as code to paste: HTML, an ES module, React, Vue, Angular, Svelte, an iframe, an image address or the SVG itself. What is drawn beside the code is that code, running.",
    embedTurn: "Turning",
    embedTurnLabel: "Whether the embedded emblem turns",
    embedStill: "Still",
    embedHand: "By hand",
    embedSelf: "By itself",
    embedDownload: "Download the SVG",
  },
  ja: {
    ...PLAYGROUND.ja,
    pitch: "トロフィー、メダル、紋章、ボールや用具など、スポーツのエンブレムをSVGで描きます。",
    name: "道具（どうぐ）は、何かをするために使うものです。",
    nameLink: "名前について",
    homePage: "試してみる",
    pageDocs: "ドキュメント",
    pageApi: "API",
    foot: "スポーツのエンブレムをSVGで描きます。依存パッケージはありません。",
    play: "自動回転",
    stop: "停止",
    hint: "エンブレムは、ドラッグするか、下のバーや矢印キーで回せます。ホイールやピンチで拡大もできます。ポインターを重ねている間も回ります（スマートフォンではタップ）。",
    caseHeading: "トロフィーケース",
    caseNote: "それぞれ、ポインターを重ねている間か、タップすると回ります。ボタンで回し続けたり、ドラッグで回したりできます。",
    picks: "選んでみる",
    embedHeading: "ページに入れる",
    embedNote: "上で作ったエンブレムを、貼り付けるコードにします。HTML、ESモジュール、React、Vue、Angular、Svelte、iframe、画像のアドレス、SVGそのものから選べます。コードの横の絵は、そのコードを動かしたものです。",
    embedTurn: "回転",
    embedTurnLabel: "入れたエンブレムを回すかどうか",
    embedStill: "止める",
    embedHand: "手で回す",
    embedSelf: "自動で回す",
    embedDownload: "SVGを保存",
  },
};

/** A page's text with the family's blocks put in where its comments say. */
function withFamily(html: string, texts: (typeof FRAME_TEXTS)[keyof typeof FRAME_TEXTS], credits: { en: string; ja: string }) {
  const links = [
    ...(texts === FRAME_TEXTS.index ? [] : [{ href: "index.html", say: "homePage" }]),
    { href: "docs/index.html", say: "pageDocs" },
    { href: "api.html", say: "pageApi" },
  ];
  const header = familyHeader({ id, links });
  const footer = familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: NOTICE });
  const title = pageTitle(texts.en);
  const head = familyHead({ id, title, description: texts.en.description })
    .replace("<title>", `<title data-text-en="${title}" data-text-ja="${pageTitle(texts.ja, "ja")}">`);
  return html
    .replace("<!--family:head-->", head)
    .replace("<!--family:header-->", header)
    .replace("<!--family:unreviewed-->", familyUnreviewed({ id }))
    .replace("<!--family:footer-->", footer)
    .replace(
      /<!--family:scripts ([\w.-]+)-->/,
      (_: string, script: string) => `<script>${FAMILY_SCRIPT}</script>\n<script>var familyPage = familyLanguage({ id: ${JSON.stringify(id)}, words: ${JSON.stringify(WORDS)} });</script>\n<script type="module">import "./kazoku-ui/menu/define.js"; import "./kazoku-ui/language-picker/define.js"; import "./kazoku-ui/theme-switch/define.js"; import "./kazoku-ui/page-frame/define.js";</script>${script === "none" ? "" : `\n<script type="module" src="${script}"></script>`}`,
    );
}

/** demo/index.html, the playground. */
export function renderIndex() {
  const page = withFamily(readFileSync(new URL("../demo/index.html", import.meta.url), "utf8"), FRAME_TEXTS.index, ART_AND_FLAGS);
  return withFamilyTabs(page, {
    id, docs: "docs/index.html", api: "api.html",
    own: [{ id: "make", en: "Make", ja: "作る" }],
  });
}

/** demo/builder.html with its head, header line and credits. */
export function renderBuilder() {
  return readFileSync(new URL("../demo/builder.html", import.meta.url), "utf8")
    .replace("<!--frame:head-->", pageHeadHtml(FRAME_TEXTS.builder).replace("<title>", `<title data-text-en="${pageTitle(FRAME_TEXTS.builder.en)}" data-text-ja="${pageTitle(FRAME_TEXTS.builder.ja, "ja")}">`))
    .replace("<!--frame:header-->", familyHeader({ id, links: [{ href: "index.html", say: "homePage" }, { href: "docs/index.html", say: "pageDocs" }, { href: "api.html", say: "pageApi" }] }))
    .replace("<!--frame:credits-->", familyFooter({ id, credits: ART.en, creditsJa: ART.ja, creditsHref: NOTICE }))
    .replace("<!--family:language-->", `<script>${FAMILY_SCRIPT}</script>\n<script>var familyPage = familyLanguage({ id: ${JSON.stringify(id)}, words: ${JSON.stringify(WORDS)} });</script>\n<script type="module" src="kazoku-parts.js"></script>`);
}

/** demo/embed.html with its small credit line. */
export function renderEmbed() {
  return readFileSync(new URL("../demo/embed.html", import.meta.url), "utf8").replace("<!--frame:credits-->", pageCreditsHtml({ en: "Drawn by Dougu Sports (MIT)", ja: "描画：Dougu Sports（MIT）" }, { embed: true, href: NOTICE }));
}

/**
 * The gallery: every emblem with its id, in each style, turned, with buttons that copy its id and the call that draws it. The page is a shell: demo/gallery.ts draws the cards from the built package in the
 * browser, so the page stays light and cannot fall behind the package. A reader without script has docs/gallery.md, the same list as text. Needs `pnpm build` first, as the page imports ./dist.
 */
export async function renderGallery() {
  const D = (await import(new URL("../dist/index.js", import.meta.url).href)) as typeof import("../src/index.ts");
  const japan = new Set<string>(D.JAPANESE_IDS);
  const nav = [...Object.entries(D.EMBLEM_GROUPS).map(([group, ids]) => [group, group, ids.filter((id) => !japan.has(id)).length] as const), ["japan", "Japanese sports", D.JAPANESE_IDS.length] as const]
    .filter(([, , count]) => count > 0)
    .map(([key, title, count]) => `<a class="fam-chip" href="#g-${key}"><bdi data-group="${key}">${title}</bdi> <span>${count}</span></a>`)
    .join(" ");
  const body = `<main>
<!--family:header-->
<p class="note"><span data-say="galNote">Every emblem in the package, in each style and turned, with its id and a button that copies it. The pictures are drawn in your browser from</span> <code>dist/index.js</code><span data-say="galNoteList">; the same list as text is</span> <a href="https://github.com/johnmorrisdotca/dougu-sports/blob/main/docs/gallery.md">docs/gallery.md</a><span data-say="galNoteEnd">.</span></p>
<div class="finder">
  <label class="fam-label" for="find" data-say="find">Find</label>
  <input class="fam-field" id="find" type="search" placeholder="hockey, medal, crest:shield" data-say-placeholder="findHint" autocomplete="off" data-testid="find" />
  <p class="count" id="count" role="status" aria-live="polite"></p>
</div>
<nav class="chips" aria-label="Groups" data-say-label="groups">${nav}</nav>
<div id="sections"><noscript><p>The gallery is drawn by a script. The list of every id, as text, is <a href="https://github.com/johnmorrisdotca/dougu-sports/blob/main/docs/gallery.md">docs/gallery.md</a>.</p></noscript></div>
<!--family:unreviewed-->
<!--family:footer-->
</main>
<!--family:scripts gallery.js-->`;
  const html = `<!doctype html>\n<html lang="en">\n<head>\n  <!--family:head-->\n  <link rel="stylesheet" href="family.css" />\n  <link rel="stylesheet" href="demo.css" />\n</head>\n<body>\n${body}\n</body>\n</html>\n`;
  return withFamily(html, FRAME_TEXTS.gallery, ART);
}

/** The page for the composing functions: the podium, the award case, a sprite sheet, a data address and a sport's equipment, drawn in the browser from the built package. */
export function renderCompose() {
  const body = `<main>
<!--family:header-->
<p class="note"><span data-say="composeNote">The podium, the award case, sprite sheets, data addresses and a sport's equipment, each drawn in your browser from</span> <code>dist/index.js</code><span data-say="composeNoteEnd">, with the call that made it and a button that copies it.</span></p>
<div class="fam-panel controls">
  <div class="fam-row"><span class="fam-label" data-say="look">Look</span>
    <div class="fam-seg" role="group" aria-label="Look" data-say-label="look" id="look" data-testid="look"><button type="button" data-value="inherit" data-say="lookPage">Page</button><button type="button" data-value="light" data-say="light">Light</button><button type="button" data-value="dark" data-say="dark">Dark</button></div></div>
  <div class="fam-row"><span class="fam-label" data-say="words">Words</span>
    <div class="fam-seg" role="group" aria-label="Language of the titles" data-say-label="titlesLanguage" id="locale" data-testid="locale"><button type="button" data-value="en">English</button><button type="button" data-value="ja">日本語</button><button type="button" data-value="fr">Français</button></div></div>
</div>
<div class="compose-grid" id="cards"></div>
<!--family:unreviewed-->
<!--family:footer-->
</main>
<!--family:scripts compose.js-->`;
  const html = `<!doctype html>\n<html lang="en">\n<head>\n  <!--family:head-->\n  <link rel="stylesheet" href="family.css" />\n  <link rel="stylesheet" href="demo.css" />\n</head>\n<body>\n${body}\n</body>\n</html>\n`;
  return withFamily(html, FRAME_TEXTS.compose, ART_AND_FLAGS);
}

/** The contact sheet of the fictional maker marks and team logos: every one in its colours, in one colour, small, with its note, on a ball and on a shirt, drawn in the browser from the built package. */
export function renderBrands() {
  const body = `<main>
<!--family:header-->
<p class="note"><strong data-testid="draft" data-say="draft">Draft designs</strong><span data-say="draftNote">: experimental and temporary, the logos will change. Twelve made-up makers of balls and gear and ten made-up teams, as SVG. Each mark stands alone; the name is optional. Every one is drawn here from</span> <code>dist/brands-entry.js</code><span data-say="draftNoteEnd">, with the call that made it. Nothing on this page is a real company's or club's mark.</span></p>
<div class="fam-panel controls" id="brand-controls">
  <div class="fam-row"><span class="fam-label" data-say="look">Look</span>
    <div class="fam-seg" role="group" aria-label="Look" data-say-label="look" id="look" data-testid="look"><button type="button" data-value="light" data-say="light">Light</button><button type="button" data-value="dark" data-say="dark">Dark</button></div></div>
  <div class="fam-row"><span class="fam-label" data-say="nameRow">Name</span>
    <div class="fam-seg" role="group" aria-label="Which parts of a maker's logo to draw" data-say-label="layoutLabel" id="layout" data-testid="layout"><button type="button" data-value="mark" data-say="markOnly">Mark only</button><button type="button" data-value="horizontal" data-say="markAndName">Mark and name</button><button type="button" data-value="stacked" data-say="stacked">Stacked</button><button type="button" data-value="wordmark" data-say="nameOnly">Name only</button></div></div>
</div>
<h2 id="makers-h" data-say="makers">Makers</h2>
<div class="brand-grid" id="makers" data-testid="makers"></div>
<h2 id="teams-h" data-say="teams">Teams</h2>
<div class="brand-grid" id="teams" data-testid="teams"></div>
<h2 id="balls-h" data-say="onABall">On a ball</h2>
<p class="fam-fine" data-say="onABallNote">A maker's mark is printed on the ball and wrapped onto it, so it curves and turns with the ball. Pick a maker and a ball.</p>
<div class="fam-panel controls">
  <div class="fam-row"><label class="fam-label" for="ball-maker" data-say="maker">Maker</label><select class="fam-field" id="ball-maker" data-testid="ball-maker"></select></div>
  <div class="fam-row"><label class="fam-label" for="ball-kind" data-say="ball">Ball</label><select class="fam-field" id="ball-kind" data-testid="ball-kind"><option value="ball:baseball" data-say="baseball">Baseball</option><option value="ball:softball" data-say="softball">Softball</option><option value="ball:soccer" data-say="soccerBall">Soccer ball</option></select></div>
</div>
<div class="brand-balls" id="balls" data-testid="balls"></div>
<h2 id="shirts-h" data-say="ownDrawing">In your own drawing</h2>
<p class="fam-fine" data-say="ownDrawingNote">The logo as a group to place inside another SVG: here a plain T-shirt shape, drawn by this page, with a maker on the chest and a team on the sleeve.</p>
<div class="brand-shirts" id="shirts" data-testid="shirts"></div>
<!--family:unreviewed-->
<!--family:footer-->
</main>
<!--family:scripts brands.js-->`;
  const html = `<!doctype html>\n<html lang="en">\n<head>\n  <!--family:head-->\n  <link rel="stylesheet" href="family.css" />\n  <link rel="stylesheet" href="demo.css" />\n</head>\n<body>\n${body}\n</body>\n</html>\n`;
  return withFamily(html, FRAME_TEXTS.brands, MADE_UP);
}

/** The scripts of the demo's pages: demo/<name>.ts, served and published as <name>.js. */
export const DEMO_SCRIPTS = ["demo", "compose", "gallery", "brands", "embed", "embed-code", "words"];

/**
 * The files a demo script imports for their types, and the files the browser loads in their place: the script imports ../src/index.ts, so that the editor and `pnpm typecheck` see the package's types,
 * and the page imports ./dist/index.js, the package as it is built and published. esbuild leaves the import in place and only changes its address.
 */
const AS_BUILT: Record<string, string> = { "src/index.ts": "./dist/index.js", "src/brands-entry.ts": "./dist/brands-entry.js", "src/element.ts": "./dist/element.js", "scripts/family-backgrounds.ts": "./family-backgrounds.js" };
const asBuilt: Plugin = {
  name: "as-built",
  setup(b) {
    b.onResolve({ filter: /^\.\.\/(src|scripts)\// }, (args) => {
      const target = AS_BUILT[args.path.slice(3)];
      return target === undefined ? undefined : { path: target, external: true };
    });
    // The shared parts (a dev dependency, used only by the demo) are served beside the pages, so the header's parts and the page share one copy of each.
    b.onResolve({ filter: /^@johnmorrisdotca\/kazoku-ui\// }, (args) => {
      const sub = args.path.slice("@johnmorrisdotca/kazoku-ui/".length);
      // A `define` module is a file beside its folder's index (view-controls/define.js); every other part is its folder's index.js.
      return { path: sub.endsWith("/define") ? `./kazoku-ui/${sub}.js` : `./kazoku-ui/${sub}/index.js`, external: true };
    });
  },
};

/** One of the demo's scripts (demo/<name>.ts) as the JavaScript a browser runs. */
export async function demoScript(name: string): Promise<string> {
  const built = await build({ entryPoints: [fileURLToPath(new URL(`../demo/${name}.ts`, import.meta.url))], bundle: true, write: false, format: "esm", target: "es2022", plugins: [asBuilt], logLevel: "silent" });
  return built.outputFiles[0].text;
}

/** The family's background module as the plain JavaScript the demo's preview imports when a background is chosen (the module is TypeScript, copied from taisen-brackets into scripts/; the demo is the only thing that loads it). */
export function backgroundsModule() {
  return transformSync(readFileSync(new URL("family-backgrounds.ts", import.meta.url), "utf8"), { loader: "ts", format: "esm" }).code;
}
