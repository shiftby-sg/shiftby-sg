import { expect, test } from "@playwright/test";

test("published Article shows its reviewed capability and one Problem passage", async ({ page }) => {
  await page.goto("/insights/who-can-act-when-ai-goes-wrong");
  await page.getByRole("complementary", { name: "Article context" }).getByRole("button", { name: "View source references" }).click();
  const dialog = page.getByRole("dialog", { name: "Source references" });
  await expect(dialog).toContainText("Original source · ShiftBy");
  await expect(dialog).toContainText("Recorded relationship");
  await expect(dialog).toContainText("These references show what informed this article version.");
  await dialog.getByText("Technical references").click();
  await expect(dialog).toContainText("227EF766-E67D-4318-9BF6-04777A991059");
  await expect(dialog).toContainText("6bf2e1ff45f9cbd74efddb1993a0d08207196d30cf1afe831306c6bd5a307f48");
});
