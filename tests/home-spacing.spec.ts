import { expect, test } from "@playwright/test";

test.describe("homepage story and responsive navigation", () => {
  test("keeps the doctrine and contact action together", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Execution changes. Understanding preserves confidence.");
    await expect(page.locator("main h2")).toHaveText([
      "Records can survive while context fades.",
      "Unlock further value from existing knowledge.",
      "Three capabilities for Enterprise Understanding.",
      "Governance by Design.",
      "Architecture advisory for your business.",
      "How ShiftBy uses Inspiral.",
      "Talk with our founder."
    ]);
    for (const [width, height] of [[390, 844], [440, 956]]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => document.fonts.ready);
      const primary = page.getByRole("link", { name: "Discuss your requirement" });
      await expect(primary).toHaveAttribute("href", "/contact");
      await expect(primary).toBeInViewport({ ratio: 1 });
      await expect(page.locator("header a[href='/contact']")).toBeVisible();
      await expect(page.locator("#capabilities h3")).toHaveText([
        "Organizational Memory", "Bounded AI", "Human–AI Accountability"
      ]);
    }
    await page.getByRole("link", { name: "Explore our approach" }).click();
    await expect(page).toHaveURL(/#enterprise-challenge$/);
  });

  test("keeps the layout within narrow and approved viewports", async ({ page }) => {
    for (const width of [320, 375, 390, 440, 768, 1440, 1920]) {
      await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
      await page.goto("/");
      const dimensions = await page.evaluate(() => ({
        body: document.body.scrollWidth,
        viewport: document.documentElement.clientWidth
      }));
      expect(dimensions.body, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    }
  });

  test("dismisses the desktop disclosure with Escape, pointer and keyboard navigation", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const menu = page.locator("header details");
    const trigger = menu.locator("summary");
    const link = menu.getByRole("link", { name: "All capabilities" });
    await trigger.click();
    await link.focus();
    await page.keyboard.press("Escape");
    await expect(link).toBeHidden();
    await expect(trigger).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(link).toBeVisible();
    await page.locator("h1").click();
    await expect(link).toBeHidden();
    await trigger.click();
    await page.locator("header").getByRole("link", { name: "Services" }).focus();
    await expect(link).toBeHidden();
    await trigger.click();
    await link.click();
    await expect(page).toHaveURL(/\/capabilities$/);
    await expect(link).toBeHidden();
  });

  test("keeps narrow contact and capability content inside its container", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    for (const route of ["/contact", "/capabilities"]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      for (const selector of ["main", "h1"]) {
        const overflow = await page.locator(selector).evaluate(el => el.scrollWidth - el.clientWidth);
        expect(overflow, route + " " + selector).toBeLessThanOrEqual(1);
      }
    }
  });

  test("provides the mobile route hierarchy and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open navigation menu" });
    await toggle.click();
    await expect(page.getByRole("navigation", { name: "Mobile Navigation" })).toBeVisible();
    const mobileNav = page.getByRole("navigation", { name: "Mobile Navigation" });
    await expect(mobileNav.getByRole("link", { name: "Organizational Memory" })).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: "Governance" })).toHaveAttribute("href", "/#governance");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("navigation", { name: "Mobile Navigation" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeFocused();
  });

  test("links evidence and services to the content readers expect", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#governance strong")).toHaveText(["3", "5", "9"]);
    await expect(page.locator("#governance")).toContainText("Further improvements remain outstanding.");
    await expect(page.locator("main")).not.toContainText(/under an hour/i);
    await expect(page.locator("#engagement")).toContainText("More than 20 years in technology, including enterprise architecture and technology leadership.");
    await expect(page.locator("main img, main picture")).toHaveCount(0);
    await expect(page.getByRole("img", { name: /highlighted passages/i })).toBeVisible();
    await expect(page.locator("main a[href^='/insights/']")).toHaveCount(1);
    await page.getByRole("link", { name: "View published Article" }).click();
    await page.getByRole("complementary", { name: "Article context" }).getByRole("button", { name: "View source references" }).click();
    await expect(page.getByRole("dialog")).toContainText("Original source · ShiftBy");
    await page.goto("/");
    const families = await page.locator("#services h3").allTextContents();
    expect(families).toHaveLength(3);
    await page.getByRole("link", { name: "Explore services" }).click();
    for (const name of families) await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    await page.locator("footer").getByRole("link", { name: "Governance", exact: true }).click();
    await expect(page.locator("#governance h2")).toBeInViewport();
  });

  test("moves focus into the mobile navigation and keeps it contained", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile Navigation" });
    await expect(mobileNav.getByRole("link", { name: "Capabilities" })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(mobileNav.getByRole("link", { name: "Let's Talk" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(mobileNav.getByRole("link", { name: "Capabilities" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeFocused();
  });

  test("publishes the approved metadata and three-service schema", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /https:\/\/www\.shiftby\.sg\/?$/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/);
    const schema = await page.locator('script[type="application/ld+json"]').textContent();
    const parsed = JSON.parse(schema ?? "{}");
    const serviceNames = parsed["@graph"].filter((item: { [key: string]: unknown }) => item["@type"] === "Service").map((item: { name: string }) => item.name);
    expect(serviceNames).toEqual([
      "Enterprise Knowledge & Context Architecture",
      "AI & Agentic Solution Architecture",
      "AI Governance & Quality Architecture"
    ]);
  });

  test("keeps local and preview surfaces out of search indexing", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
    const robotsText = await robots.text();
    expect(robotsText).toContain("Disallow: /");
    expect(robotsText).not.toContain("Sitemap:");
  });
});
