import { expect, test } from "@playwright/test";

test("page links preserve position, ordering, and the featured strip", async ({ page }) => {
  await page.goto("/resources");
  const rows = page.locator("article:has(h3)");
  await expect(rows).toHaveCount(2);
  await expect(rows.first()).toContainText("When a decision record survives but its context is scattered");
  await expect(page.getByText("Showing 1–2 of 6 Articles")).toBeVisible();
  await expect(page.locator("article").first()).toContainText("Enterprise Understanding");
  const navigation = page.getByRole("navigation", { name: "Article result pages" });
  await navigation.getByRole("link", { name: "2", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/resources\?page=2$/);
  await expect(page.getByText("Showing 3–4 of 6 Articles")).toBeVisible();
  await expect(rows).toHaveCount(2);
  await expect(page.locator("article:not(:has(h3))")).toHaveCount(0);
  await page.goBack();
  await expect(page).toHaveURL(/\/resources$/);
  await expect(page.getByText("Showing 1–2 of 6 Articles")).toBeVisible();
});

test("filters reset pagination and direct page links normalize invalid numbers", async ({ page }) => {
  await page.goto("/resources?page=2");
  await page.locator("#resource-category").selectOption("explainer");
  await expect(page).toHaveURL(/\/resources\?category=explainer$/);
  await expect(page.getByText("Showing 1–1 of 1 Article")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Article result pages" })).toHaveCount(0);
  await page.goto("/resources?category=explainer&page=99");
  await expect(page).toHaveURL(/\/resources\?category=explainer$/);
  await page.goto("/resources?page=3");
  await expect(page.getByText("Showing 5–6 of 6 Articles")).toBeVisible();
  await expect(page.getByRole("link", { name: "3", exact: true })).toHaveAttribute("aria-current", "page");
});

test("mobile pagination keeps controls and results inside the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/resources?page=2");
  const navigation = page.getByRole("navigation", { name: "Article result pages" });
  await expect(navigation).toContainText("Page 2 of 3");
  await expect(navigation.getByRole("link", { name: /Previous/ })).toBeVisible();
  await expect(navigation.getByRole("link", { name: /Next/ })).toBeVisible();
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBeLessThanOrEqual(390);
});
