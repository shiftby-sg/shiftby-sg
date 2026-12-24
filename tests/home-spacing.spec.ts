import { expect, test } from "@playwright/test";

test.describe("homepage story and responsive navigation", () => {
  test("renders the approved eight-beat narrative and preserves the first viewport CTA", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Build further value from your enterprise knowledge.");
    await expect(page.getByRole("link", { name: "Explore our approach" })).toBeVisible();
    await expect(page.getByText("Execution changes. Understanding preserves confidence.", { exact: true }).first()).toBeVisible();

    const headings = [
      "An existing knowledge problem. A new urgency.",
      "Preserve existing value. Develop further value.",
      "Sustain understanding as execution changes.",
      "Beyond retrieval and generation.",
      "Not just an approach. A working architecture.",
      "Architecture advisory for your business requirement.",
      "Start with your business requirement."
    ];
    for (const heading of headings) await expect(page.getByRole("heading", { level: 2, name: heading })).toBeVisible();

    const cta = await page.getByRole("link", { name: "Explore our approach" }).boundingBox();
    expect(cta).not.toBeNull();
    expect(cta!.y + cta!.height).toBeLessThan(844);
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

  test("uses published article destinations and current service wording", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /When a decision record survives/ })).toHaveAttribute("href", "/resources/when-a-decision-record-survives-but-its-context-is-scattered");
    await expect(page.getByRole("link", { name: /Why a Record’s Status/ })).toHaveAttribute("href", "/resources/why-a-record-s-status-matters-after-you-find-it");
    await expect(page.getByRole("heading", { name: "Enterprise Knowledge & Context Architecture" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "AI & Agentic Solution Architecture" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "AI Governance & Quality Architecture" })).toBeVisible();
    await expect(page.getByText("7 structured, fixed-boundary services")).toHaveCount(0);
    await expect(page.getByText("Within 48 hours")).toHaveCount(0);
  });

  test("keeps claims and illustration accessibility aligned", async ({ page }) => {
    await page.goto("/");
    const body = await page.locator("body").innerText();
    const html = await page.content();
    const metadata = await page.locator("head").evaluate((head) => Array.from(head.querySelectorAll("meta, link, title")).map((node) => node.outerHTML).join("\n"));
    const schema = await page.locator('script[type="application/ld+json"]').textContent();
    const publicSurfaces = `${body}\n${html}\n${metadata}\n${schema ?? ""}`.toLowerCase();
    for (const retiredClaim of [
      "models cannot drift",
      "eliminate hallucination",
      "guaranteed legitimate authority",
      "AI cannot infer what humans lost",
      "30-minute diagnostic",
      "Within 48 hours",
      "seven standalone services"
    ]) {
      expect(publicSurfaces).not.toContain(retiredClaim.toLowerCase());
    }

    const illustrations = page.locator("svg.knowledge-illustration");
    await expect(illustrations).toHaveCount(1);
    const accessibility = await illustrations.evaluateAll((items) => items.map((svg) => ({
      role: svg.getAttribute("role"),
      labelledBy: svg.getAttribute("aria-labelledby"),
      title: svg.querySelector("title")?.textContent,
      description: svg.querySelector("desc")?.textContent
    })));
    for (const item of accessibility) {
      expect(item.role).toBe("img");
      expect(item.labelledBy).toBeTruthy();
      expect(item.title).toBeTruthy();
      expect(item.description).toBeTruthy();
      expect(item.title).not.toBe(item.description);
    }
    await expect(page.locator("svg.knowledge-illustration title")).toHaveCount(1);
    await expect(page.locator("svg.knowledge-illustration[aria-hidden='true']")).toHaveCount(0);
    await expect(page.getByRole("img", { name: /Research, operations and decisions represent years of enterprise investment/ })).toBeVisible();
    await expect(page.getByRole("img", { name: /Research, operations and decisions represent prior enterprise investment/ })).toBeVisible();
    await expect(page.getByText("The enterprise reality", { exact: true })).toBeVisible();
    await expect(page.getByText("The business opportunity", { exact: true })).toBeVisible();
    await expect(page.getByText("Potential business contributions, not guaranteed outcomes.", { exact: true })).toBeVisible();
    const governance = page.locator("#governance");
    await expect(governance.getByText("Capabilities in Practice", { exact: true })).toBeVisible();
    await expect(governance.getByRole("heading", { name: "Beyond retrieval and generation." })).toBeVisible();
    await expect(governance.getByRole("heading", { level: 3, name: "Governance by Design" })).toBeVisible();
    await expect(governance.getByText("Qualified knowledge, bounded AI execution and accountable decisions.", { exact: true })).toBeVisible();
    await expect(governance.getByRole("img", { name: /Capabilities in practice: Organizational Memory develops qualified knowledge/ })).toBeVisible();
    await expect(governance.getByRole("link")).toHaveCount(0);
    const inspiral = page.locator("#inspiral-in-practice");
    await expect(inspiral.getByText("From capabilities to implementation", { exact: true })).toBeVisible();
    await expect(inspiral.getByRole("heading", { name: "Not just an approach. A working architecture." })).toBeVisible();
    await expect(inspiral.getByRole("heading", { level: 3, name: "Introducing Inspiral" })).toBeVisible();
    await expect(inspiral.getByText("Developed by ShiftBy, Inspiral applies selected aspects of our three organizational capabilities in a working architecture.", { exact: true })).toBeVisible();
    await expect(inspiral.getByText("It serves as our technology backbone for knowledge development and reuse, and a working reference for our enterprise architecture advisory.", { exact: true })).toBeVisible();
    await expect(inspiral.getByRole("img", { name: /Inspiral's Organizational Memory illustration shows sources/ })).toBeVisible();
    await expect(inspiral.getByRole("link", { name: /Explore Inspiral/ })).toHaveAttribute("href", "https://inspiral.dev/");
    await expect(inspiral.getByRole("link", { name: /Explore ContentStudio/ })).toHaveCount(0);
    const order = await page.locator("main section").evaluateAll((sections) => sections.map((section) => section.id));
    expect(order.indexOf("governance")).toBeLessThan(order.indexOf("inspiral-in-practice"));
    expect(order.indexOf("inspiral-in-practice")).toBeLessThan(order.indexOf("services"));
    const capabilities = page.locator("#capabilities");
    await expect(capabilities.getByText("Our approach", { exact: true })).toBeVisible();
    await expect(capabilities.getByText("Three complementary organizational capabilities help enterprises preserve understanding, establish boundaries for AI work and sustain accountability.", { exact: true })).toBeVisible();
    await expect(capabilities.getByRole("link", { name: "Explore our capabilities" })).toHaveAttribute("href", "/capabilities");
    await expect(capabilities.getByRole("img", { name: /Three complementary organizational capabilities support Enterprise Understanding/ })).toBeVisible();
    await expect(capabilities.getByText("Organizational capabilities", { exact: true })).toHaveCount(0);
    await expect(capabilities.getByText("Three capabilities. One enterprise outcome.", { exact: true })).toHaveCount(0);
    await expect(capabilities.locator(".capability")).toHaveCount(0);
    await expect(capabilities.locator("svg.knowledge-illustration")).toHaveCount(0);
    await expect(page.getByText(/earlier formulation research/i)).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Explore how capabilities support this work/ })).toHaveCount(0);
    await expect(page.getByText("Knowledge exists. Understanding is scattered.", { exact: true })).toHaveCount(0);
  });

  test("moves focus into the mobile navigation and keeps it contained", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile Navigation" });
    await expect(mobileNav.getByRole("link", { name: "Capabilities" })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(mobileNav.getByRole("link", { name: "Let's Talk" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeFocused();
  });

  test("publishes the approved metadata and three-service schema", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /https:\/\/shiftby\.sg\/?$/);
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
