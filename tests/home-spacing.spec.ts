import { expect, test } from "@playwright/test";

test.describe("homepage story and responsive navigation", () => {
  test("renders the approved eight-beat narrative and preserves the first viewport CTA", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Build further value from your enterprise knowledge.");
    await expect(page.getByRole("link", { name: "Explore our approach" })).toBeVisible();
    await expect(page.getByText("Execution changes. Understanding preserves confidence.", { exact: true }).first()).toBeVisible();

    const headings = [
      "Knowledge exists. Understanding is scattered.",
      "Make more of the knowledge you already have.",
      "Three capabilities. One enterprise outcome.",
      "Design for opportunity. Build in responsibility.",
      "Architecture advisory for your business requirement.",
      "We use the knowledge architecture we advise on.",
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
});
