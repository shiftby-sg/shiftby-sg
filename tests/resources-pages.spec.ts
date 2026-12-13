import { expect, test } from "@playwright/test";

const articles = [
  ["enterprise-understanding-beyond-artifacts", "Enterprise Understanding: Why Preserving Artifacts Fails to Preserve Confidence"],
  ["the-bounded-ai-principle", "The Bounded AI Principle: Why Agentic Discretion Requires Explicit Boundaries"],
  ["rag-retrieval-vs-answer-grounding", "Retrieval Quality vs. Answer Grounding in Enterprise RAG Systems"],
  ["investigations-in-context-drift", "Investigations in Context Drift: Lessons from UnifyPlane, CanonLens, and Inspiral"],
  ["what-a-recovered-ai-recommendation-can-and-cannot-explain-about-a-decision", "What a Recovered AI Recommendation Can—and Cannot—Explain About a Decision"],
  ["when-a-decision-record-survives-but-its-context-is-scattered", "When a decision record survives but its context is scattered"]
] as const;

test("the hub keeps one featured Article and five ordered cards", async ({ page }) => {
  await page.goto("/resources");
  await expect(page.locator("article").first()).toContainText(articles[0][1]);
  const cards = page.locator("a:has(h3)");
  await expect(cards).toHaveCount(5);
  for (const [index, [slug, title]] of articles.slice(1).entries()) {
    await expect(cards.nth(index)).toHaveAttribute("href", `/resources/${slug}`);
    await expect(cards.nth(index)).toContainText(title);
  }
  await expect(cards.nth(3).locator("p")).toHaveText(
    "A recovered AI recommendation can help explain the circumstances of a past decision: the conditions at the time, assumptions reflected in the recommendation, or an option it proposed."
  );
});

test("all six Article routes render on desktop and mobile", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [index, [slug, title]] of articles.entries()) {
      const response = await page.goto(`/resources/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      if (index < 4) {
        await expect(page.getByRole("heading", { name: "Executive Takeaways" })).toBeVisible();
      }
      await expect(page.getByRole("heading", { name: "About the Author" })).toBeVisible();
    }
  }
});

test("published Article shows the exact editorial rail beside unchanged body", async ({ page }) => {
  const [slug, title] = articles[5];
  await page.setViewportSize({ width: 1440, height: 900 });
  const response = await page.goto(`/resources/${slug}`);
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  await expect(page.locator('meta[name="content-digest"]')).toHaveAttribute(
    "content", "456fd6f3c6fc2ee4fbcbcc38e09d128f16f64a022d75c3613ea22d1d49594286"
  );
  const body = page.getByTestId("article-body");
  await expect(body.locator("p").first()).toContainText(
    "A consequential decision can remain on record even after the context needed to interpret it has become hard to recover."
  );
  await expect(body.getByRole("heading", { name: "Organizational Memory: What gives the record meaning?" })).toBeVisible();

  const rail = page.getByRole("complementary", { name: "Article context" });
  await expect(rail.getByRole("heading", { name: "Article context" })).toBeVisible();
  await expect(rail.locator("ol")).toHaveText(
    /Organizational Memory\s*\(Enterprise Capability\)\s*addresses\s*→\s*Decision Context Loss\s*\(Problem\)/
  );
  await expect(rail).toContainText("Human–AI Accountability");
  await expect(rail).toContainText("AI Output Authority");
  await expect(rail).toContainText("Explain");
  await expect(rail).toContainText("Knowledge Management Leader");
  await expect(rail).toContainText("Records Management Practitioner");
  await expect(rail).toContainText("Governance Practitioner");
  const topics = rail.locator("ul").first().locator("li");
  await expect(topics.nth(0)).toHaveText(/Human–AI Accountability\s*\(Primary\)/);
  await expect(topics.nth(1)).toHaveText(/AI Output Authority\s*\(Supporting\)/);
  const readers = rail.locator("ul").last().locator("li");
  await expect(readers.nth(0)).toHaveText(/Knowledge Management Leader\s*\(Primary\)/);
  await expect(readers.nth(1)).toHaveText(/Records Management Practitioner\s*\(Supporting\)/);
  await expect(readers.nth(2)).toHaveText(/Governance Practitioner\s*\(Supporting\)/);
  await expect(rail.locator("a")).toHaveCount(0);

  const bodyBox = await body.boundingBox();
  const railBox = await rail.boundingBox();
  expect(bodyBox).not.toBeNull();
  expect(railBox).not.toBeNull();
  expect(bodyBox!.width).toBeGreaterThanOrEqual(720);
  expect(bodyBox!.width).toBeLessThanOrEqual(900);
  expect(railBox!.width).toBeGreaterThanOrEqual(340);
  expect(railBox!.width).toBeLessThanOrEqual(400);
  expect(railBox!.x - bodyBox!.x - bodyBox!.width).toBeGreaterThanOrEqual(48);
  expect(railBox!.x - bodyBox!.x - bodyBox!.width).toBeLessThanOrEqual(64);
  expect(Math.abs(railBox!.y - bodyBox!.y)).toBeLessThanOrEqual(5);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  const mobileBody = await page.getByTestId("article-body").boundingBox();
  const mobileRail = await rail.boundingBox();
  expect(mobileRail!.y).toBeGreaterThan(mobileBody!.y + mobileBody!.height);
  expect(await page.locator("body").evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(390);
});

test("legacy Article omits the rail", async ({ page }) => {
  await page.goto("/resources/enterprise-understanding-beyond-artifacts");
  await expect(page.getByRole("complementary", { name: "Article context" })).toHaveCount(0);
  await expect(page.getByTestId("article-body")).toContainText("The Common Enterprise Observation");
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
