import { expect, test } from "@playwright/test";

test("fixture Article displays reviewed metadata without changing its content", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/resources/fixture-context-article");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Fixture context Article");
  await expect(page.getByText("By Fixture Author")).toBeVisible();
  await expect(page.getByText("2026-12-13")).toBeVisible();
  await expect(page.getByTestId("article-body")).toContainText("A retained decision needs its context.");
  await expect(page.getByTestId("article-body")).toContainText("The record alone does not explain what was known.");
  const rail = page.getByRole("complementary", { name: "Article context" });
  await expect(rail).toContainText("Article typeExplainer");
  await expect(rail.locator("ol")).toHaveText(/Organizational Memory\s*\(Enterprise Capability\)\s*addresses\s*→\s*Decision Context Loss\s*\(Problem\)/);
  await expect(rail).toContainText("Human–AI Accountability(Primary)");
  await expect(rail).toContainText("AI Output Authority(Supporting)");
  await expect(rail).toContainText("PurposeExplain");
  await expect(rail).toContainText("Knowledge Management Leader(Primary)");
  await expect(rail).toContainText("Governance Practitioner(Supporting)");
  const bodyBox = await page.getByTestId("article-body").boundingBox();
  const railBox = await rail.boundingBox();
  expect(railBox!.x).toBeGreaterThan(bodyBox!.x + bodyBox!.width);
  expect(Math.abs(railBox!.y - bodyBox!.y)).toBeLessThanOrEqual(5);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  const mobileBody = await page.getByTestId("article-body").boundingBox();
  const mobileRail = await rail.boundingBox();
  expect(mobileRail!.y).toBeGreaterThan(mobileBody!.y + mobileBody!.height);
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBeLessThanOrEqual(390);
});

test("catalogue filters use refs and hide unknown refs", async ({ page }) => {
  await page.goto("/resources");
  await expect(page.getByRole("link", { name: /Fixture context Article/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Fixture legacy Article/ })).toBeVisible();
  await expect(page.locator("#resource-category option[value=explainer]")).toHaveText("Explainer");
  await expect(page.locator("#resource-enterprise option[value='TYPE-014:organizational-memory']")).toHaveText("Organizational Memory");
  await expect(page.locator("#resource-topic option[value='TYPE-017:human-ai-accountability']")).toHaveText("Human–AI Accountability");
  await expect(page.locator("#resource-topic option[value='TYPE-017:future-topic']")).toHaveCount(0);
  await page.locator("#resource-category").selectOption("explainer");
  await page.locator("#resource-enterprise").selectOption("TYPE-014:organizational-memory");
  await page.locator("#resource-topic").selectOption("TYPE-017:human-ai-accountability");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.locator("a:has(h3)")).toHaveCount(1);
  await expect(page.locator("a:has(h3)")).toContainText("Fixture context Article");
  await page.goto("/resources?category=unknown-ref");
  await expect(page.locator("a:has(h3)")).toHaveCount(2);
  await page.goto("/resources/fixture-legacy-article");
  await expect(page.getByRole("complementary", { name: "Article context" })).toHaveCount(0);
  await expect(page.getByTestId("article-body")).toContainText("An older Article without reviewed labels.");
});
