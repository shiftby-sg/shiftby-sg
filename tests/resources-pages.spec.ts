import { expect, test } from "@playwright/test";

const articles = [
  ["enterprise-understanding-beyond-artifacts", "Enterprise Understanding: Why Preserving Artifacts Fails to Preserve Confidence"],
  ["the-bounded-ai-principle", "The Bounded AI Principle: Why Agentic Discretion Requires Explicit Boundaries"],
  ["rag-retrieval-vs-answer-grounding", "Retrieval Quality vs. Answer Grounding in Enterprise RAG Systems"],
  ["investigations-in-context-drift", "Investigations in Context Drift: Lessons from UnifyPlane, CanonLens, and Inspiral"],
  ["what-a-recovered-ai-recommendation-can-and-cannot-explain-about-a-decision", "What a Recovered AI Recommendation Can—and Cannot—Explain About a Decision"],
  ["when-a-decision-record-survives-but-its-context-is-scattered", "When a decision record survives but its context is scattered"],
  ["why-a-record-s-status-matters-after-you-find-it", "Why a Record’s Status Matters After You Find It"]
] as const;

test("the hub keeps one featured Article and ordered editorial rows", async ({ page }) => {
  await page.goto("/resources");
  await expect(page.locator("article").first()).toContainText(articles[0][1]);
  const rows = page.locator("article:has(h3)");
  await expect(page.getByText(/Showing 1–\d+ of \d+ Articles/)).toBeVisible();
  const results: { href: string; title: string; summary: string }[] = [];
  while (true) {
    results.push(...await rows.evaluateAll(items => items.map(item => ({
      href: item.querySelector("h3 a")!.getAttribute("href")!,
      title: item.querySelector("h3 a")!.textContent!,
      summary: item.querySelector("p")!.textContent!
    }))));
    const next = page.getByRole("navigation", { name: "Article result pages" }).getByRole("link", { name: /Next/ });
    if (!await next.count()) break;
    await page.goto((await next.getAttribute("href"))!);
    await expect(page.locator("article:not(:has(h3))")).toHaveCount(0);
  }
  const hrefs = results.map(item => item.href);
  expect(new Set(hrefs).size).toBe(hrefs.length);
  const recentOrder = [articles[5], articles[6], articles[4], articles[1], articles[2], articles[3]];
  const knownPositions = recentOrder.map(([slug]) => hrefs.indexOf(`/resources/${slug}`));
  expect(knownPositions.every((index) => index >= 0)).toBe(true);
  expect(knownPositions).toEqual([...knownPositions].sort((a, b) => a - b));
  for (const [slug, title] of articles.slice(1)) {
    expect(results.find(item => item.href === `/resources/${slug}`)?.title).toBe(title);
  }
  expect(results.find(item => item.href === `/resources/${articles[4][0]}`)?.summary).toBe(
    "A recovered AI recommendation can help explain the circumstances of a past decision: the conditions at the time, assumptions reflected in the recommendation, or an option it proposed."
  );
});

test("invalid or unnecessary page numbers return to the canonical first page", async ({ page }) => {
  for (const query of ["page=1", "page=0", "page=999999", "page=invalid"]) {
    await page.goto(`/resources?${query}`);
    await expect(page).toHaveURL(/\/resources$/);
    await expect(page.getByText(/Showing 1–\d+ of \d+ Articles/)).toBeVisible();
  }
});

test("published filters update immediately and match by refs", async ({ page }) => {
  await page.goto("/resources");
  const rows = page.locator("article:has(h3)");
  const initialCount = await rows.count();
  expect(initialCount).toBeGreaterThanOrEqual(articles.length - 1);
  await expect(page.locator("#resource-category option[value='explainer']")).toHaveText("Explainer");
  await expect(page.locator("#resource-category option[value='article']")).toHaveCount(0);
  await page.locator("#resource-enterprise").selectOption("TYPE-003:knowledge-fragmentation");
  await expect(page.getByRole("heading", { name: "Why a Record’s Status Matters After You Find It" })).toBeVisible();
  await expect(page.getByRole("heading", { name: articles[1][1] })).toHaveCount(0);
  await page.locator("#resource-topic").selectOption("TYPE-017:temporal-context");
  await expect(page).toHaveURL(/enterprise=TYPE-003%3Aknowledge-fragmentation.*topic=TYPE-017%3Atemporal-context/);
  await expect(page.getByRole("heading", { name: "Why a Record’s Status Matters After You Find It" })).toBeVisible();
  await page.locator("#resource-category").selectOption("explainer");
  await expect(page).toHaveURL(/category=explainer/);
  await expect(page.getByRole("heading", { name: "Why a Record’s Status Matters After You Find It" })).toBeVisible();
  await expect(rows.locator('a[href="/resources?category=explainer"]')).toHaveCount(await rows.count());
  await expect(page.locator("article:not(:has(h3))")).toHaveCount(0);
  await page.getByRole("button", { name: "Clear all" }).click();
  await expect(rows).toHaveCount(initialCount);
});

test("mobile featured title and advanced filters stay readable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/resources");
  const title = page.locator("article").first().getByRole("heading");
  expect((await title.boundingBox())!.width).toBeGreaterThan(250);
  await expect(page.locator("#resource-enterprise")).toBeHidden();
  await page.getByRole("button", { name: "More filters" }).click();
  await expect(page.locator("#resource-enterprise")).toBeVisible();
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBeLessThanOrEqual(390);
});

test("an advanced selection stays visible after narrowing the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/resources");
  await page.locator("#resource-enterprise").selectOption("TYPE-014:organizational-memory");
  await expect(page).toHaveURL(/enterprise=TYPE-014%3Aorganizational-memory/);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator("#resource-enterprise")).toBeVisible();
  await expect(page.getByRole("button", { name: "Fewer filters" })).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Clear all" }).click();
  await expect(page).toHaveURL(/\/resources$/);
  await page.goBack();
  await expect(page.locator("#resource-enterprise")).toBeVisible();
  await expect(page.locator("#resource-enterprise")).toHaveValue("TYPE-014:organizational-memory");
});

for (const width of [1440, 390]) {
  test(`original Article routes render at ${width}px`, async ({ page }) => {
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
  });
}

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
