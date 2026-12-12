import { expect, test } from "@playwright/test";

const articles = [
  ["enterprise-understanding-beyond-artifacts", "Enterprise Understanding: Why Preserving Artifacts Fails to Preserve Confidence"],
  ["the-bounded-ai-principle", "The Bounded AI Principle: Why Agentic Discretion Requires Explicit Boundaries"],
  ["rag-retrieval-vs-answer-grounding", "Retrieval Quality vs. Answer Grounding in Enterprise RAG Systems"],
  ["investigations-in-context-drift", "Investigations in Context Drift: Lessons from UnifyPlane, CanonLens, and Inspiral"],
  ["what-a-recovered-ai-recommendation-can-and-cannot-explain-about-a-decision", "What a Recovered AI Recommendation Can—and Cannot—Explain About a Decision"]
] as const;

test("the hub keeps one featured Article and four ordered cards", async ({ page }) => {
  await page.goto("/resources");
  await expect(page.locator("article").first()).toContainText(articles[0][1]);
  const cards = page.locator("a:has(h3)");
  await expect(cards).toHaveCount(4);
  for (const [index, [slug, title]] of articles.slice(1).entries()) {
    await expect(cards.nth(index)).toHaveAttribute("href", `/resources/${slug}`);
    await expect(cards.nth(index)).toContainText(title);
  }
});

test("all five Article routes render on desktop and mobile", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [slug, title] of articles) {
      const response = await page.goto(`/resources/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      if (slug !== articles[4][0]) {
        await expect(page.getByRole("heading", { name: "Executive Takeaways" })).toBeVisible();
      }
      await expect(page.getByRole("heading", { name: "About the Author" })).toBeVisible();
    }
  }
});

test("ContentStudio Article is visible with its verified content digest", async ({ page }) => {
  const [slug, title] = articles[4];
  const response = await page.goto(`/resources/${slug}`);
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  await expect(page.locator("main")).toContainText("A recovered AI recommendation can help explain the circumstances of a past decision");
  await expect(page.locator('meta[name="content-digest"]')).toHaveAttribute("content", /^[a-f0-9]{64}$/);
});

test("unknown Article slug remains a 404", async ({ page }) => {
  const response = await page.goto("/resources/unknown-article");
  expect(response?.status()).toBe(404);
});

test("sitemap and About page keep all existing Article URLs", async ({ page, request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBeTruthy();
  const sitemap = await response.text();
  for (const [slug] of articles) {
    expect(sitemap).toContain(`/resources/${slug}</loc>`);
  }
  await page.goto("/about");
  await expect(page.locator('a[href="/resources/investigations-in-context-drift"]')).toBeVisible();
});
