// Builds the static demo for GitHub Pages into ./site: the page (made by page.ts from the family's shared header and footer), its scripts and styles, the gallery, and the compiled library beside them.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import { buildFamilyParts, familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";

import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";
import { DEMO_SCRIPTS, backgroundsModule, demoScript, renderBrands, renderBuilder, renderCompose, renderEmbed, renderGallery, renderIndex } from "./page.ts";

/** What the family's card shows (scripts/screenshots.ts makes it): the words of og:image:alt and of the README's top picture. */
const ALT = "Dougu Sports: a soccer ball, a baseball glove, a gold cup with two handles, a basketball and a tennis racket, drawn as SVG.";

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
// The scripts are TypeScript: they are built below, and the sources stay out of the site.
cpSync("demo", "site", { recursive: true, filter: (from) => !/\.ts$/.test(from) });
// The declarations are for editors, not for a browser.
cpSync("dist", "site/dist", { recursive: true, filter: (from) => !/\.d\.ts$/.test(from) });
// The shared parts (a dev dependency, used only by the demo) are served beside the pages.
cpSync("node_modules/@johnmorrisdotca/kazoku-ui/dist", "site/kazoku-ui", { recursive: true, dereference: true, filter: (from) => !/\.d\.ts$/.test(from) });
// The family's stylesheet, and its header's parts as one small module for the documentation site's pages.
writeFileSync("site/family.css", readFileSync(familyCssPath()));
await buildFamilyParts("site");
// The demo's page carries the family's card in its <head> (og:image, twitter:image, the icon); the three pictures are published beside it.
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
writeFileSync("site/index.html", renderIndex().replace("</head>", `  ${thumbnailHead(pkg, { alt: ALT })}\n</head>`));
publishThumbnails(".", "site");
writeFileSync("site/builder.html", renderBuilder());
writeFileSync("site/embed.html", renderEmbed());
writeFileSync("site/gallery.html", await renderGallery());
writeFileSync("site/compose.html", renderCompose());
writeFileSync("site/brands.html", renderBrands());
writeFileSync("site/family-backgrounds.js", backgroundsModule());
for (const name of DEMO_SCRIPTS) writeFileSync(`site/${name}.js`, await demoScript(name));
console.log("site/ is ready");
