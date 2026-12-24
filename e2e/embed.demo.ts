// <dougu-emblem> and the embed page, in a real browser: the address says what is drawn, a change of attribute draws again, a drag turns it with a real pointer
// the way the pointer goes, and the page that is put in an iframe fetches nothing but its own files.
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import type { DouguEmblem } from "../src/element.ts";

const html = (page: Page) => page.locator("dougu-emblem").evaluate((el) => el.shadowRoot?.innerHTML ?? "");
const angles = (page: Page) => page.locator("dougu-emblem").evaluate((el) => (el as unknown as { turner: { angles: { yaw: number; pitch: number } } }).turner.angles);

test("the embed page draws the emblem the address asks for, and fetches nothing else", async ({ page }) => {
  const asked: string[] = [];
  page.on("request", (request) => asked.push(new URL(request.url()).pathname));
  await page.goto("/embed.html?emblem=trophy:cup&variant=line&size=120");
  await expect(page.locator("dougu-emblem svg")).toBeVisible();
  await expect(page.locator("dougu-emblem")).toHaveAttribute("variant", "line");
  expect(await page.locator("dougu-emblem svg").getAttribute("width")).toBe("120");
  expect(asked.every((path) => /^\/(embed\.(html|js)|(dist|kazoku-ui)\/.*\.js)$/.test(path) || path === "/favicon.ico")).toBe(true);
});

test("by default it is still, with no controls", async ({ page }) => {
  await page.goto("/embed.html?id=ball:soccer");
  await expect(page.locator("dougu-emblem svg")).toBeVisible();
  expect(await page.locator("button:visible, input, select").count()).toBe(0);
  const before = await html(page);
  await page.waitForTimeout(1200);
  expect(await html(page)).toBe(before);
});

test("a changed attribute draws again, and a name that is no emblem draws nothing", async ({ page }) => {
  await page.goto("/embed.html?emblem=medal:gold&size=80");
  await expect(page.locator("dougu-emblem svg")).toBeVisible();
  const before = await html(page);
  await page.locator("dougu-emblem").evaluate((el) => el.setAttribute("variant", "line"));
  await expect.poll(() => html(page)).not.toBe(before);
  await page.locator("dougu-emblem").evaluate((el) => el.setAttribute("emblem", "no:such-thing"));
  await expect(page.locator("dougu-emblem")).toHaveAttribute("data-state", "error");
  expect(await html(page)).not.toContain("<svg");
});

test("the angle in the address is the angle it is drawn at", async ({ page }) => {
  await page.goto("/embed.html?emblem=ball:soccer&size=100");
  await expect(page.locator("dougu-emblem svg")).toBeVisible();
  const flat = await html(page);
  await page.goto("/embed.html?emblem=ball:soccer&size=100&yaw=70&pitch=20");
  await expect(page.locator("dougu-emblem svg")).toBeVisible();
  expect(await html(page)).not.toBe(flat);
});

test("a drag turns it the way the pointer goes: right turns right, up lifts the front", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "a pointer drag on WebKit is played by the playground's own tests");
  await page.goto("/embed.html?emblem=ball:soccer&turnable=1&size=200");
  await expect(page.locator("dougu-emblem[data-state=live] svg")).toBeVisible();
  const box = (await page.locator("dougu-emblem svg").boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 20, y, { steps: 4 });
  await page.mouse.move(x + 40, y, { steps: 4 });
  await page.mouse.up();
  expect((await angles(page)).yaw).toBeGreaterThan(20);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y - 20, { steps: 4 });
  await page.mouse.up();
  // Up lifts the front toward the eye: the package's pitch goes down.
  expect((await angles(page)).pitch).toBeLessThan(-10);
});

test("changing an autoplay emblem keeps it still under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/embed.html?emblem=ball:soccer&autoplay=1&size=160");
  const emblem = page.locator("dougu-emblem");
  const playing = () => emblem.evaluate((el) => (el as DouguEmblem).turner?.playing);
  await expect(emblem.locator("svg")).toHaveAttribute("width", "160");
  expect(await playing()).toBe(false);
  await emblem.evaluate((el) => el.setAttribute("size", "120"));
  await expect(emblem.locator("svg")).toHaveAttribute("width", "120");
  expect(await playing()).toBe(false);
});

test.describe("turning by itself", () => {
  test.use({ reducedMotion: "no-preference" });

  test("autoplay turns it, and the small Pause button holds it and sets it going again", async ({ page }) => {
    await page.goto("/embed.html?emblem=ball:soccer&autoplay=1&speed=120&size=160");
    await expect(page.locator("dougu-emblem[data-state=live] svg")).toBeVisible();
    const pause = page.getByTestId("pause");
    await expect(pause).toBeVisible();
    const box = (await pause.boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(48);
    const before = await html(page);
    await expect.poll(() => html(page), { timeout: 5000 }).not.toBe(before);
    await pause.click();
    await expect(pause).toHaveAttribute("aria-pressed", "true");
    const held = await html(page);
    await page.waitForTimeout(700);
    expect(await html(page)).toBe(held);
    await pause.click();
    await expect.poll(() => html(page), { timeout: 5000 }).not.toBe(held);
  });

  test("it waits while it is scrolled out of sight", async ({ page }) => {
    await page.setViewportSize({ width: 400, height: 300 });
    await page.goto("/embed.html?emblem=ball:soccer&autoplay=1&speed=120&size=160");
    await expect(page.locator("dougu-emblem[data-state=live] svg")).toBeVisible();
    await page.locator("dougu-emblem").evaluate((el) => {
      (el as HTMLElement).style.position = "fixed";
      (el as HTMLElement).style.top = "3000px";
    });
    await page.waitForTimeout(300);
    await page.locator("dougu-emblem").evaluate((el) => el.setAttribute("size", "120"));
    await expect(page.locator("dougu-emblem svg")).toHaveAttribute("width", "120");
    const away = await html(page);
    await page.waitForTimeout(800);
    expect(await html(page)).toBe(away);
  });
});

test.describe("Put it in your page", () => {
  const PANEL = "#embed-panel";
  const tab = (page: Page, kind: string) => page.locator(`${PANEL} button[data-kind="${kind}"]`);
  test("the panel gives the code for the emblem on the stage, in every way, and runs it beside the code", async ({ page }) => {
    await page.goto("/?id=trophy:cup&style=line&size=64");
    const code = page.locator(`${PANEL} [part="code"]`);
    await expect(code).toContainText('<dougu-emblem emblem="trophy:cup" variant="line" size="64"');
    await expect(code).toContainText("cdn.jsdelivr.net/npm/@johnmorrisdotca/dougu-sports/element/+esm");
    await expect(page.locator(`${PANEL} [part="preview"] dougu-emblem svg`)).toBeVisible();
    await tab(page, "iframe").click();
    await expect(code).toContainText("https://johnmorrisdotca.github.io/dougu-sports/embed.html?emblem=trophy%3Acup");
    await expect(page.locator(`${PANEL} [part="preview"] iframe`)).toBeVisible();
    await expect(page.frameLocator(`${PANEL} [part="preview"] iframe`).locator("dougu-emblem svg")).toBeVisible();
    await tab(page, "module").click();
    await expect(code).toContainText('import "@johnmorrisdotca/dougu-sports/element";');
    await tab(page, "image").click();
    await expect(code).toContainText('<img src="data:image/svg+xml;utf8,');
    await expect(page.locator(`${PANEL} [part="preview"] img`)).toBeVisible();
    await tab(page, "svg").click();
    await expect(code).toContainText("<svg");
    await expect.poll(() => page.url()).toContain("embed=svg");
  });

  test("a choice of turning goes into the code, and a style chosen above changes it", async ({ page }) => {
    await page.goto("/?id=ball:soccer&size=64");
    const code = page.locator(`${PANEL} [part="code"]`);
    await page.getByTestId("embed-turn").getByRole("button", { name: "By hand" }).click();
    await expect(code).toContainText(" turnable></dougu-emblem>");
    await page.getByTestId("embed-turn").getByRole("button", { name: "By itself" }).click();
    await expect(code).toContainText(" turnable autoplay></dougu-emblem>");
    await page.getByRole("group", { name: "Style" }).getByRole("button", { name: "Color" }).click();
    await expect(code).toContainText('variant="color"');
  });

  test("it is kept in the address and comes back, in Japanese too", async ({ page }) => {
    await page.goto("/?id=medal:gold&embed=iframe&eturn=turnable");
    await expect(page.locator(`${PANEL} [part="code"]`)).toContainText("turnable=1");
    await expect(tab(page, "iframe")).toHaveAttribute("aria-selected", "true");
    await page.locator("kazoku-language-picker .opener").click();
    await page.locator('kazoku-language-picker [data-v="ja"]').click();
    await expect(page.locator("#embed-h")).toHaveText("ページに入れる");
    await page.goto("/?id=medal:gold&embed=img");
    await expect(tab(page, "image")).toHaveAttribute("aria-selected", "true");
  });

  test("every control of the panel is in the demo's own style", async ({ page }) => {
    await page.goto("/");
    // 44 pixels for a finger; with a mouse the family's controls are 36, and 30 for a choice inside a row.
    const touch = test.info().project.use.hasTouch === true;
    const bad = await page.locator("#embed-turn button, #embed-download").evaluateAll((els, touch) => els.filter((el) => el.getBoundingClientRect().height < (touch ? 44 : el.closest(".fam-seg") ? 30 : 36) || getComputedStyle(el).borderRadius === "0px").map((el) => el.textContent), touch);
    expect(bad).toEqual([]);
  });
});
