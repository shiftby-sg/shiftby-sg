import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { buildResourceIndex } from "../lib/resource-index-generator.ts";
import { newestFirst, paginateResources, pageNumbers, parseResourcePage, RESOURCE_PAGE_SIZE } from "../lib/resource-pagination.ts";
import { resourcesHref } from "../lib/resource-urls.ts";
import { loadResourceBySlugFromDirectory } from "../lib/resources.ts";

function summary(slug, publishDate, order = Number.MAX_SAFE_INTEGER) {
  return { slug, title: slug, publishDate, category: "Article", readingTime: "1 min read", featured: false, order, excerpt: slug, semanticPath: [], aiTopics: [] };
}

test("newest-first ordering preserves month precision and legacy ties", () => {
  const articles = [
    summary("october", "October 2026"),
    summary("november-late", "November 2026", 3),
    summary("december-early", "2026-12-12"),
    summary("november-early", "November 2026", 2),
    summary("december-late", "2026-12-13"),
    summary("december-month-only", "December 2026")
  ];
  assert.deepEqual(newestFirst(articles).map((article) => article.slug), [
    "december-late", "december-early", "december-month-only", "november-early", "november-late", "october"
  ]);
});

test("a large catalogue is sliced into bounded, linked pages", () => {
  const articles = Array.from({ length: 1000 }, (_, index) => summary(`article-${String(index).padStart(4, "0")}`, "2026-12-13", index));
  const first = paginateResources(articles, 1);
  const last = paginateResources(articles, 84);
  assert.equal(RESOURCE_PAGE_SIZE, 12);
  assert.deepEqual([first.items.length, first.start, first.end, first.total, first.totalPages], [12, 1, 12, 1000, 84]);
  assert.deepEqual([last.items.length, last.start, last.end], [4, 997, 1000]);
  assert.deepEqual(pageNumbers(3, 84), [1, 2, 3, 4, "ellipsis", 84]);
  assert.equal(parseResourcePage("84", 84), 84);
  for (const invalid of ["0", "01", "85", "-1", "1.5", "not-a-page", ["2", "3"]]) {
    assert.equal(parseResourcePage(invalid, 84), null);
  }
  assert.equal(parseResourcePage(undefined, 84), 1);
  assert.equal(resourcesHref({ category: "explainer", topic: "TYPE-017:temporal-context" }, 2), "/resources?category=explainer&topic=TYPE-017%3Atemporal-context&page=2");
  assert.equal(resourcesHref({}, 1), "/resources");
});

test("the generated listing index omits bodies and validates source Markdown", (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "shiftby-pagination-"));
  t.after(() => fs.rmSync(directory, { recursive: true }));
  for (let day = 1; day <= 25; day++) {
    const slug = `article-${String(day).padStart(2, "0")}`;
    fs.writeFileSync(path.join(directory, `${slug}.md`), `---\nslug: ${slug}\ntitle: Article ${day}\npublishDate: "2026-12-${String(day).padStart(2, "0")}"\n---\nBody ${day}.\n`);
  }
  const summaries = newestFirst(buildResourceIndex(directory));
  assert.equal(summaries.length, 25);
  assert.equal(summaries[0].slug, "article-25");
  assert.equal(paginateResources(summaries, 3).items.length, 1);
  assert.equal("markdown" in summaries[0], false);
  assert.equal(loadResourceBySlugFromDirectory(directory, "article-01")?.markdown, "Body 1.");
  assert.equal(loadResourceBySlugFromDirectory(directory, "../article-01"), undefined);
  fs.writeFileSync(path.join(directory, "article-26.md"), "---\nslug: article-26\n---\nBody.\n");
  assert.throws(() => buildResourceIndex(directory), /title must be a non-empty string/);
  assert.equal(loadResourceBySlugFromDirectory(directory, "article-01")?.title, "Article 1");
});
