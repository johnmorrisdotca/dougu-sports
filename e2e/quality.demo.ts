import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { name: "playground", path: "/?id=trophy:tennis-cup&size=256", ready: "#stage-view > svg", screenshot: "playground.png" },
  { name: "gallery", path: "/gallery.html", ready: ".cards svg", screenshot: "gallery.png" },
  { name: "builder", path: "/builder.html", ready: "#stage svg" },
  { name: "composition", path: "/compose.html", ready: '[data-testid="podium"] svg' },
  { name: "fictional logos", path: "/brands.html", ready: "#makers svg" },
  { name: "embed", path: "/embed.html?id=medal:gold", ready: "#frame svg" },
  { name: "documentation", path: "/docs/", ready: "main h1", screenshot: "documentation.png" },
];

test.use({ colorScheme: "light" });
test.skip(({ browserName, isMobile }) => browserName !== "chromium" || isMobile, "Run these checks in desktop Chromium.");

for (const { name, path, ready, screenshot } of pages) {
  test.describe(name, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
      await expect(page.locator(ready).first()).toBeVisible();
      if (name === "gallery") {
        const search = page.getByRole("searchbox", { name: "Find" });
        await search.fill("tennis");
        await expect(page.locator("#trophy-tennis-cup")).toBeVisible();
        await search.blur();
      }
      await page.evaluate(async () => { await document.fonts.ready; });
    });

    test("passes automated WCAG A and AA checks", async ({ page }, testInfo) => {
      // A control still fading to its chosen colour would be measured halfway.
      await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)));
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const untracked = violations.flatMap(({ id, nodes }) => nodes.flatMap(({ target, any, failureSummary }) => {
        // KAZOKU-UI-180: the shared light palette's muted text falls just below 4.5:1.
        const sharedContrast = id === "color-contrast" && any.some(({ data }) => {
          const colors = data as { fgColor?: string; bgColor?: string } | undefined;
          return colors?.fgColor === "#6b6f68" && colors.bgColor === "#f4efe4";
        });
        return sharedContrast ? [] : [{ id, target, failureSummary }];
      }));
      if (violations.length > 0) {
        await testInfo.attach("axe violations", { body: JSON.stringify(violations, null, 2), contentType: "application/json" });
      }
      expect(untracked).toEqual([]);
    });

    if (screenshot !== undefined) {
      test("matches its screenshot", async ({ page }) => {
        test.skip(process.platform !== "linux", "Baselines use the Linux CI browser and fonts.");
        await expect(page).toHaveScreenshot(screenshot, { animations: "disabled" });
      });
    }
  });
}
