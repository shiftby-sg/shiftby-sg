import { expect, test } from "@playwright/test";

test("AI Policy displays its approved publication record", async ({ page }) => {
  await page.goto("/ai-policy");
  await expect(page.locator(".policy-meta")).toContainText("Owner · Ananda Krishna Marri");
  await expect(page.locator(".policy-meta")).toContainText("Version · 2.0");
  await expect(page.locator(".policy-meta")).toContainText("Effective date · 24-Dec-2026");
  await expect(page.locator(".policy-meta")).toContainText("Last updated · 24-Dec-2026");
  await expect(page.locator("main")).not.toContainText("To be confirmed");
});

test("About and Doctrine use the current Doctrine destination", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("link", { name: /Read ShiftBy’s doctrine/ })).toHaveAttribute("href", "/doctrine");
  await page.getByRole("link", { name: /Read ShiftBy’s doctrine/ }).click();
  await expect(page).toHaveURL(/\/doctrine$/);
  await expect(page.locator("main a[href='/perspective']")).toHaveCount(0);
  await page.goto("/perspective");
  await expect(page).toHaveURL(/\/doctrine$/);
});
