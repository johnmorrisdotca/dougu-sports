// The gallery: every emblem of the built package, by group, with its id, its three styles, five turns, and buttons that copy its id and the call that draws it. A filter narrows the list by id or name.
// The package is imported from ../src here so that the editor and `pnpm typecheck` see its types; the build of the demo (scripts/page.ts) turns the import into ./dist/index.js, the built package.
import * as D from "../src/index.ts";
import { fill, groupName, onLanguage, pageLang, words } from "./words.ts";

const $ = <T extends HTMLElement = HTMLElement>(id: string): T => document.getElementById(id) as T;
const esc = (text: unknown) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const TURNS = [-120, -60, 0, 60, 120];

function card(id: D.EmblemId) {
  const info = D.emblemInfo(id);
  const ja = pageLang() === "ja";
  const name = ja ? info.ja : info.en;
  const styles = D.EMBLEM_STYLES.map((style) => `<figure>${D.renderEmblem(id, { style, size: 72, grain: false, locale: pageLang() })}<figcaption>${ja ? words()[style] : style}</figcaption></figure>`).join("");
  const turns = `<div class="turns" role="group" aria-label="${esc(fill(words().turned, { name }))}">${TURNS.map((yaw) => D.emblemFrame(id, { yaw, size: 48, locale: pageLang() })).join("")}</div>`;
  // An emblem that takes an engraving shows one: the front, then turned a third of a turn, then its back.
  const takes = D.renderEmblem(id, { engrave: "MVP" }) !== D.renderEmblem(id) || D.renderEmblem(id, { year: 2026 }) !== D.renderEmblem(id);
  const cut = { engrave: "MVP 2026", engraveBack: "2026", size: 72, locale: pageLang() };
  const engraved = takes ? `<div class="turns engraved" role="group" aria-label="${esc(fill(words().engraved, { name }))}">${[0, 50, 180].map((yaw) => D.emblemFrame(id, { ...cut, yaw })).join("")}<small>${words().engraveShown}</small></div>` : "";
  const call = `renderEmblem("${id}")`;
  const anchor = esc(id.replace(":", "-"));
  const text = `${id} ${info.en} ${info.ja} ${info.kind} ${info.source} ${info.description?.en ?? ""} ${info.description?.ja ?? ""}`.toLowerCase();
  const heading = ja ? esc(info.ja) : `${esc(info.en)} <span lang="ja">${esc(info.ja)}</span>`;
  const about = info.description === undefined ? "" : ja ? `<p class="about">${esc(info.description.ja)}</p>` : `<p class="about">${esc(info.description.en)}<br><span lang="ja">${esc(info.description.ja)}</span></p>`;
  return `<li id="${anchor}" data-text="${esc(text)}"><h3>${heading}</h3><p><code id="${anchor}-id">${esc(id)}</code></p>${about}<div class="styles">${styles}</div>${turns}${engraved}<p class="copies"><button type="button" class="fam-button copy" data-code="${esc(id)}" aria-describedby="${anchor}-id">${words().copyId}</button> <button type="button" class="fam-button copy" data-code="${esc(call)}" aria-describedby="${anchor}-id">${words().copyCallShort}</button></p></li>`;
}

// The Japanese sports and budo are shown together, after the groups, each emblem once.
const JAPAN = new Set<string>(D.JAPANESE_IDS);
const sections: [string, readonly D.EmblemId[]][] = Object.entries(D.EMBLEM_GROUPS).map(([group, ids]) => [group, ids.filter((id) => !JAPAN.has(id))]);
sections.push(["japan", D.JAPANESE_IDS]);
const title = (key: string) => (key !== "japan" ? groupName(key) : pageLang() === "ja" ? words().japanese : `${words().japanese} <span lang="ja">日本の競技</span>`);
function draw() {
  $("sections").innerHTML = sections
    .filter(([, ids]) => ids.length > 0)
    .map(([key, ids]) => `<section class="more" id="g-${key}" aria-labelledby="h-${key}"><h2 id="h-${key}">${title(key)}</h2><ul class="cards">${ids.map(card).join("")}</ul></section>`)
    .join("");
  for (const chip of document.querySelectorAll<HTMLElement>("[data-group]")) chip.textContent = chip.dataset.group === "japan" ? words().japanese : groupName(chip.dataset.group!);
}

function filter() {
  const asked = $<HTMLInputElement>("find").value.toLowerCase().split(/\s+/).filter(Boolean);
  // Beside the words on the card: the names of the kinds, in either language.
  const found = new Set<string>(asked.length === 0 ? [] : D.findEmblems(asked.join(" ")));
  let shown = 0;
  for (const li of document.querySelectorAll<HTMLElement>(".cards li")) {
    const match = found.has(li.dataset.id ?? "") || asked.every((w) => (li.dataset.text ?? "").includes(w));
    li.hidden = !match;
    if (match) shown++;
  }
  for (const section of document.querySelectorAll<HTMLElement>("#sections section")) section.hidden = section.querySelectorAll("li:not([hidden])").length === 0;
  $("count").textContent = fill(words().count, { shown, total: D.EMBLEM_IDS.length });
}
$("find").addEventListener("input", filter);
onLanguage(() => { draw(); filter(); });
draw();
filter();

/** Copies text with the clipboard, or with a hidden field where the page may not use it. */
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {
    /* fall through to the field */
  }
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  try {
    document.execCommand("copy");
  } finally {
    field.remove();
  }
}

document.addEventListener("click", async (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>("button.copy");
  if (!button) return;
  const label = button.textContent;
  await copy(button.dataset.code ?? "");
  button.textContent = words().copied;
  setTimeout(() => { button.textContent = label; }, 1400);
});
