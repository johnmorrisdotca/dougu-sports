// Every word a reader sees or hears on the Japanese page of each demo page is in Japanese.
import { expect, test } from "@playwright/test";

import { MAKERS, TEAMS } from "../src/brands-entry.ts";

/** Names, formats and code that are written in Latin letters in Japanese too. */
const NAMES = ["Dougu Sports", "MIT", "MVP", "FIFA", "GitHub", "npm", "CSS", "HTML", "React", "Vue", "Angular", "Svelte", "iframe", "SVG", "ES", "ID", "URL", "API", "JA", "English", "Français", "Shift", "Ctrl", "Command", "Alt", "Home", "Space", "kB"];
/** What the package itself prints on a ball, shown as the hint of the field that replaces it. */
const PRINTED = ["UNOFFICIAL", "DIGITAL BASEBALL", "DIGITAL SOFTBALL", "DIGITAL SOCCER", "Baseball", "Softball", "Soccer"];
const PRODUCTS = [...Object.values(MAKERS).map((maker) => maker.name), ...Object.values(TEAMS).flatMap((team) => [`${team.city} ${team.nickname}`, team.city, team.nickname])];

const pages = [
  { path: "/?id=trophy:tennis-cup&lang=ja", ready: "#stage-view > svg" },
  { path: "/gallery.html?lang=ja", ready: ".cards svg" },
  { path: "/builder.html?lang=ja", ready: "#stage svg" },
  { path: "/compose.html?lang=ja", ready: '[data-testid="podium"] svg' },
  { path: "/brands.html?lang=ja", ready: "#makers svg" },
  { path: "/embed.html?id=medal:gold&autoplay=1&lang=ja", ready: "#frame svg" },
];

for (const { path, ready } of pages) {
  test(`${path} is in Japanese`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator(ready).first()).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    const opener = page.locator(".call-panel, button.show-call").first();
    if (await opener.count()) await opener.click();
    const found = await page.evaluate(() => {
      const out: string[] = [];
      const skipped = "code, pre, script, style, noscript, footer, .fam-foot, kazoku-family-footer";
      const walk = (node: Node) => {
        if (node instanceof Element) {
          if (node.matches(skipped)) return;
          const style = getComputedStyle(node);
          if (node.localName !== "option" && node.localName !== "optgroup" && (style.display === "none" || style.visibility === "hidden")) return;
          for (const name of ["aria-label", "placeholder", "alt", "title", "label"]) out.push(node.getAttribute(name) ?? "");
          if (node.localName === "title") out.push(node.textContent ?? "");
          // What is shown is the shadow tree and what its slots take, not the fallback text written inside the tag.
          const shown = node.shadowRoot ?? (node instanceof HTMLSlotElement && node.assignedNodes().length > 0 ? null : node);
          if (shown !== node) {
            for (const child of shown ? shown.childNodes : (node as HTMLSlotElement).assignedNodes()) walk(child);
            return;
          }
        }
        if (node.nodeType === Node.TEXT_NODE) out.push(node.textContent ?? "");
        for (const child of node.childNodes) walk(child);
      };
      walk(document.body);
      return out;
    });
    const allowed = [...PRINTED, ...PRODUCTS, ...NAMES].sort((a, b) => b.length - a.length);
    const english = found
      .map((text) => text.trim())
      // The shared language picker names itself in English on every page.
      .filter((text) => text !== "JA, Language")
      .filter((text) => !/[぀-ヿ一-鿿]/.test(text))
      .filter((text) => !/^([a-z]+:[a-z0-9-]+|(dist|docs)\/[\w./-]+)$/.test(text))
      .filter((text) => /[A-Za-z]{2}/.test(allowed.reduce((rest, name) => rest.replaceAll(name, " "), text)));
    expect([...new Set(english)]).toEqual([]);
  });
}
