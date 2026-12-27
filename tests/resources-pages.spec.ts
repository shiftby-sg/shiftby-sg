import { expect, test } from "@playwright/test";

const sourceSlug = "who-can-act-when-ai-goes-wrong";

test("Insights presents all 23 articles with canonical links", async ({ page }) => {
  await page.goto("/insights");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Insights");
  await expect(page.getByText(/Showing 1–\d+ of 23 Articles/)).toBeVisible();
  const hrefs = new Set<string>();
  while (true) {
    for (const href of await page.locator("article h3 a").evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""))) {
      expect(href).toMatch(/^\/insights\//);
      expect(hrefs.has(href)).toBe(false);
      hrefs.add(href);
    }
    const next = page.getByRole("navigation", { name: "Article result pages" }).getByRole("link", { name: /Next/ });
    if (!await next.count()) break;
    const nextHref = await next.getAttribute("href");
    await next.click();
    await expect(page).toHaveURL(new RegExp(`${nextHref?.replaceAll("?", "\\?")}$`));
  }
  expect(hrefs.size).toBe(23);
  expect(hrefs.has(`/insights/${sourceSlug}`)).toBe(true);
});

test("source filter and expanded filters remain usable on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/insights");
  await page.getByRole("checkbox", { name: /With source references/ }).check();
  await expect(page).toHaveURL(/sources=1/);
  await expect(page.getByText(/of 16 Articles/)).toBeVisible();
  await page.getByRole("button", { name: /Filters \+/ }).click();
  await expect(page.locator("#resource-enterprise")).toBeVisible();
  const dimensions = await page.evaluate(() => ({ body: document.body.scrollWidth, viewport: document.documentElement.clientWidth }));
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
  await page.getByRole("button", { name: "Clear all" }).click();
  await expect(page).toHaveURL(/\/insights$/);
});

test("a source entry opens its references and returns to the filtered list", async ({ page }) => {
  await page.goto("/insights?q=When+AI-enabled+work+goes+wrong&sources=1");
  await page.locator(`#source-when-ai-enabled-work-goes-wrong-who-can-act-and-on-what-evidence`).click();
  await expect(page).toHaveURL(new RegExp(`/insights/${sourceSlug}#sources$`));
  const dialog = page.getByRole("dialog", { name: "Source references" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("Original source · ShiftBy");
  await dialog.getByRole("button", { name: "Close lineage references" }).click();
  await expect(page).toHaveURL(/\/insights\?q=When\+AI-enabled\+work\+goes\+wrong&sources=1$/);
});

test("article context, source details and article return remain accessible", async ({ page }) => {
  await page.goto(`/insights/${sourceSlug}`);
  await expect(page.getByTestId("article-body")).toBeVisible();
  const context = page.getByRole("complementary", { name: "Article context" });
  await context.getByRole("button", { name: "View source references" }).click();
  const dialog = page.getByRole("dialog", { name: "Source references" });
  await expect(dialog).toContainText("What this means");
  await dialog.getByText("Technical references").click();
  await expect(dialog).toContainText("Knowledge path");
  await dialog.getByRole("button", { name: /Read article/ }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
});

test("legacy routes redirect and unknown articles remain absent", async ({ page }) => {
  await page.goto("/resources");
  await expect(page).toHaveURL(/\/insights$/);
  await page.goto("/resources/when-ai-enabled-work-goes-wrong-who-can-act-and-on-what-evidence");
  await expect(page).toHaveURL(new RegExp(`/insights/${sourceSlug}$`));
  const response = await page.goto("/insights/unknown-article");
  expect(response?.status()).toBe(404);
});

test("sitemap publishes the canonical Insights routes", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBeTruthy();
  const sitemap = await response.text();
  expect(sitemap).toContain(`/insights/${sourceSlug}</loc>`);
  expect(sitemap).not.toContain("/resources/");
  expect(sitemap).not.toContain("/perspective</loc>");
  expect((sitemap.match(/\/insights\/[^<]+<\/loc>/g) ?? []).length).toBe(23);
});
