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

test("lineage references open without exposing internal review details", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/resources/fixture-context-article");
  const trigger = page.getByRole("button", { name: "View source references" });
  await expect(trigger).toBeVisible();
  const rail = page.getByRole("complementary", { name: "Article context" });
  await expect(rail.locator("h3").first()).toHaveText("Article sources");
  await expect(rail.locator("h3").nth(1)).toHaveText("Article type");
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Source references" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("article-fixture-1 · v1");
  await expect(dialog).toContainText("capability-fixture-1");
  await expect(dialog).toContainText("cluster-fixture-1");
  await expect(dialog).toContainText("relationship-fixture-1");
  await expect(dialog).toContainText("capability-fixture-1 → addresses → problem-fixture-1");
  await expect(dialog).toContainText("passage-fixture-1");
  await expect(dialog).toContainText("Fixture Source System");
  await expect(dialog).toContainText("Fixture Source Record");
  await expect(dialog.getByRole("link", { name: /example.com\/fixture-source/ })).toHaveAttribute("href", "https://example.com/fixture-source");
  await expect(dialog).not.toContainText("Fixture Proposal");
  await expect(dialog).not.toContainText("Fixture capability statement.");
  await expect(dialog).not.toContainText("passed");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.setViewportSize({ width: 390, height: 844 });
  await trigger.click();
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((element) => Math.round(element.getBoundingClientRect().width))).toBe(390);
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBeLessThanOrEqual(390);
  await dialog.getByRole("button", { name: "Close lineage references" }).click();
  await expect(dialog).toBeHidden();

  await page.goto("/resources/fixture-legacy-article");
  await expect(page.getByRole("button", { name: "View source references" })).toHaveCount(0);
});

test("catalogue filters use refs and hide unknown refs", async ({ page }) => {
  await page.goto("/resources");
  const rows = page.locator("article:has(h3)");
  await expect(rows).toHaveCount(2);
  await expect(page.locator("#resource-category option[value=explainer]")).toHaveText("Explainer");
  await expect(page.locator("#resource-enterprise option[value='TYPE-014:organizational-memory']")).toHaveText("Organizational Memory");
  await expect(page.locator("#resource-topic option[value='TYPE-017:human-ai-accountability']")).toHaveText("Human–AI Accountability");
  await expect(page.locator("#resource-topic option[value='TYPE-017:future-topic']")).toHaveCount(0);
  await page.locator("#resource-category").selectOption("explainer");
  await expect(page).toHaveURL(/category=explainer/);
  await expect(rows).toHaveCount(1);
  await page.locator("#resource-enterprise").selectOption("TYPE-014:organizational-memory");
  await page.locator("#resource-topic").selectOption("TYPE-017:human-ai-accountability");
  await expect(page).toHaveURL(/topic=TYPE-017%3Ahuman-ai-accountability/);
  await expect(rows).toHaveCount(1);
  await expect(rows).toContainText("Fixture context Article");
  await page.getByRole("button", { name: "Clear all" }).click();
  await expect(page).toHaveURL(/\/resources$/);
  await expect(rows).toHaveCount(2);
  await page.goBack();
  await expect(page.locator("#resource-topic")).toHaveValue("TYPE-017:human-ai-accountability");
  await page.goto("/resources?category=unknown-ref");
  await expect(rows).toHaveCount(2);
  await expect(page.locator("#resource-category")).toHaveValue("");
  await page.goto("/resources");
  await rows.nth(0).getByRole("link", { name: "Explainer" }).click();
  await expect(page).toHaveURL(/category=explainer/);
  await expect(rows).toHaveCount(1);
  await page.goto("/resources/fixture-legacy-article");
  await expect(page.getByRole("complementary", { name: "Article context" })).toHaveCount(0);
  await expect(page.getByTestId("article-body")).toContainText("An older Article without reviewed labels.");
});

test("mobile filters disclose advanced choices without overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/resources?enterprise=TYPE-014%3Aorganizational-memory");
  const more = page.getByRole("button", { name: "Fewer filters" });
  await expect(more).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#resource-enterprise")).toBeVisible();
  await more.click();
  await expect(page.locator("#resource-enterprise")).toBeHidden();
  await expect(page.locator("#resource-category")).toBeVisible();
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBeLessThanOrEqual(390);
});
