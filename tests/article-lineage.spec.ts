import { expect, test } from "@playwright/test";

test("published Article shows its reviewed capability and one Problem passage", async ({ page }) => {
  await page.goto("/resources/when-ai-enabled-work-goes-wrong-who-can-act-and-on-what-evidence");
  await page.getByRole("button", { name: "View source references" }).click();
  const dialog = page.getByRole("dialog", { name: "Source references" });
  await expect(dialog).toContainText("Enterprise Capability → addresses → Problem");
  await expect(dialog).toContainText("Human AI Accountability");
  await expect(dialog).toContainText("227EF766-E67D-4318-9BF6-04777A991059");
  await expect(dialog).toContainText("Who is responsible for the AI-enabled activity, decision, outcome, and remedy?");
  await dialog.getByText("Show passage IDs").click();
  await expect(dialog).toContainText("6bf2e1ff45f9cbd74efddb1993a0d08207196d30cf1afe831306c6bd5a307f48");
  await expect(dialog).not.toContainText("77b2c65d9c4b23c58ff0ae9d6263c98045a1cc123859591ae33be30935af8348");
});
