import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { createHash } from "node:crypto";

import {
  getAllResources,
  getFeaturedResource,
  getResourceBySlug,
  loadResourcesFromDirectory
} from "../lib/resources.ts";
import { availableFilters, filterResources, loadResourceTaxonomyFromFile } from "../lib/resource-taxonomy.ts";

const source = path.join(process.cwd(), "content", "resources");
const slugs = [
  "enterprise-understanding-beyond-artifacts",
  "the-bounded-ai-principle",
  "rag-retrieval-vs-answer-grounding",
  "investigations-in-context-drift"
];

function fixture(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "shiftby-resources-"));
  for (const slug of slugs) {
    fs.copyFileSync(path.join(source, `${slug}.md`), path.join(directory, `${slug}.md`));
  }
  t.after(() => fs.rmSync(directory, { recursive: true }));
  return directory;
}

test("all four slugs retain their order, dates, content, and featured placement", () => {
  const articles = getAllResources();
  const migrated = articles.filter((article) => slugs.includes(article.slug));
  assert.deepEqual(migrated.map((article) => article.slug), slugs);
  assert.deepEqual(migrated.map((article) => article.publishDate), [
    "October 2026", "November 2026", "November 2026", "October 2026"
  ]);
  assert.equal(getFeaturedResource()?.slug, slugs[0]);
  assert.deepEqual(migrated.map((article) => article.featured), [true, false, false, false]);
  const published = articles.find((article) => article.slug === "what-a-recovered-ai-recommendation-can-and-cannot-explain-about-a-decision");
  assert.equal(published?.title, "What a Recovered AI Recommendation Can—and Cannot—Explain About a Decision");
  assert.equal(published?.publishDate, "2026-12-12");
  assert.equal(published?.category, "Article");
  assert.equal(published?.author.name, "Ananda Krishna Marri");
  for (const article of migrated) {
    assert.equal(getResourceBySlug(article.slug)?.title, article.title);
    assert.match(article.markdown, /## Executive Takeaways/);
    assert.ok(article.markdown.length > 1000);
  }
  assert.equal(getResourceBySlug("unknown-article"), undefined);
});

test("published Article retains its ordered editorial context and exact body digest", () => {
  const article = getResourceBySlug("when-a-decision-record-survives-but-its-context-is-scattered");
  assert.ok(article);
  assert.equal(article.title, "When a decision record survives but its context is scattered");
  assert.equal(article.publishDate, "2026-12-13");
  assert.equal(article.author.name, "Ananda Krishna Marri");
  assert.equal(article.contentDigest, "456fd6f3c6fc2ee4fbcbcc38e09d128f16f64a022d75c3613ea22d1d49594286");
  assert.deepEqual(article.semanticPath, [
    { type: "Enterprise Capability", label: "Organizational Memory", relationshipToNext: "ADDRESSES", directionToNext: "outgoing" },
    { type: "Problem", label: "Decision Context Loss" }
  ]);
  assert.deepEqual(article.aiTopics, [
    { label: "Human–AI Accountability", role: "primary" },
    { label: "AI Output Authority", role: "supporting" }
  ]);
  assert.equal(article.purpose, "Explain");
  assert.deepEqual(article.audiences, {
    primary: "Knowledge Management Leader",
    supporting: ["Records Management Practitioner", "Governance Practitioner"]
  });
});

test("legacy Article has no editorial context fields", () => {
  const article = getResourceBySlug("enterprise-understanding-beyond-artifacts");
  assert.ok(article);
  assert.deepEqual(article.semanticPath, []);
  assert.deepEqual(article.aiTopics, []);
  assert.equal(article.purpose, undefined);
  assert.equal(article.audiences, undefined);
});

test("duplicate slugs fail before a filename mismatch", (t) => {
  const directory = fixture(t);
  const duplicate = fs.readFileSync(path.join(directory, `${slugs[0]}.md`), "utf8")
    .replace("order: 1", "order: 5")
    .replace("featured: true", "featured: false");
  fs.writeFileSync(path.join(directory, "duplicate.md"), duplicate);
  assert.throws(() => loadResourcesFromDirectory(directory), /Duplicate Article slug/);
});

test("missing and malformed frontmatter fail", (t) => {
  const directory = fixture(t);
  const file = path.join(directory, `${slugs[0]}.md`);
  const original = fs.readFileSync(file, "utf8");
  fs.writeFileSync(file, original.replace(/^title:.*$/m, "title:"));
  assert.throws(() => loadResourcesFromDirectory(directory), /title must be a non-empty string/);
  fs.writeFileSync(file, original.replace(/^slug:.*$/m, "slug: ["));
  assert.throws(() => loadResourcesFromDirectory(directory), /invalid frontmatter/);
  fs.writeFileSync(file, original.replace(/^publishDate:.*$/m, 'publishDate: "not-a-date"'));
  assert.throws(() => loadResourcesFromDirectory(directory), /publishDate must be Month YYYY or YYYY-MM-DD/);
  fs.writeFileSync(file, original.replace(/^publishDate:.*$/m, 'publishDate: "2026-02-30"'));
  assert.throws(() => loadResourcesFromDirectory(directory), /publishDate must be Month YYYY or YYYY-MM-DD/);
});

test("multiple non-featured Articles and optional display fields are supported", (t) => {
  const directory = fixture(t);
  const second = path.join(directory, `${slugs[1]}.md`);
  const original = fs.readFileSync(second, "utf8");
  fs.writeFileSync(second, original.replace("featured: false", "featured: true"));
  fs.writeFileSync(second, original.replace(/^subtitle:.*\n/m, "").replace(/^category:.*\n/m, "").replace(/^readingTime:.*\n/m, "").replace(/^featured: false\n/m, "").replace(/^order: 2\n/m, "").replace(/^  role:.*\n/m, "").replace(/^  credential:.*\n/m, ""));
  const article = loadResourcesFromDirectory(directory).find((item) => item.slug === slugs[1]);
  assert.equal(article?.category, "Article");
  assert.match(article?.readingTime || "", /min read/);
  assert.equal(article?.featured, false);
  assert.equal(article?.author.name, "Ananda Krishna Marri");
});

test("ContentStudio style Markdown is retained with inferred optional fields", (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "shiftby-contentstudio-"));
  t.after(() => fs.rmSync(directory, { recursive: true }));
  fs.writeFileSync(path.join(directory, "grounded-research.md"), `---
slug: grounded-research
title: "A Grounded Research Article"
publishDate: "2026-12-12"
---
# A Grounded Research Article

An Article with **emphasis**, [a source link](https://example.com), and a list:

- First point
- Second point
`);
  const [article] = loadResourcesFromDirectory(directory);
  assert.equal(article.slug, "grounded-research");
  assert.equal(article.featured, false);
  assert.equal(article.category, "Article");
  assert.match(article.markdown, /\*\*emphasis\*\*/);
  assert.match(article.markdown, /\[a source link\]/);
  assert.match(article.excerpt, /An Article with/);
});

test("contentDigest verifies the exact rendered Markdown body", (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "shiftby-digest-"));
  t.after(() => fs.rmSync(directory, { recursive: true }));
  const body = "# Digest Article\n\nA body paragraph.";
  const digest = createHash("sha256").update("A body paragraph.").digest("hex");
  const file = path.join(directory, "digest-article.md");
  fs.writeFileSync(file, `---
slug: digest-article
title: Digest Article
publishDate: "2026-12-12"
contentDigest: ${digest}
---
${body}
`);
  const [article] = loadResourcesFromDirectory(directory);
  assert.equal(article.contentDigest, digest);
  assert.equal(article.markdown, "A body paragraph.");
  fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace(digest, `"${"0".repeat(64)}"`));
  assert.throws(() => loadResourcesFromDirectory(directory), /contentDigest does not match/);
});

test("reviewed frontmatter and catalogue use ordered paths and stable refs", () => {
  const articles = loadResourcesFromDirectory(path.join(process.cwd(), "tests", "fixtures", "resources"));
  const catalogue = loadResourceTaxonomyFromFile(path.join(process.cwd(), "tests", "fixtures", "article-labels.json"));
  assert.ok(catalogue);
  const populated = articles.find((article) => article.slug === "fixture-context-article");
  const legacy = articles.find((article) => article.slug === "fixture-legacy-article");
  assert.ok(populated && legacy);
  assert.equal(populated.category, "Explainer");
  assert.equal(populated.categoryRef, "explainer");
  assert.equal(populated.editorialCategoryVersion, "article-editorial-categories-v1");
  assert.equal(populated.labelTaxonomyVersion, "article-label-taxonomy-v1");
  assert.deepEqual(populated.semanticPath.map((node) => [node.typeRef, node.labelRef]), [
    ["TYPE-014", "TYPE-014:organizational-memory"],
    ["TYPE-003", "TYPE-003:decision-context-loss"]
  ]);
  assert.equal(populated.semanticPath[0].relationshipToNext, "ADDRESSES");
  assert.equal(populated.semanticPath[0].directionToNext, "outgoing");
  assert.deepEqual(populated.aiTopics.map((topic) => [topic.labelRef, topic.role]), [
    ["TYPE-017:human-ai-accountability", "primary"],
    ["TYPE-017:ai-output-authority", "supporting"],
    ["TYPE-017:future-topic", "supporting"]
  ]);
  assert.equal(legacy.categoryRef, undefined);
  assert.deepEqual(legacy.semanticPath, []);
  const options = availableFilters(articles, catalogue);
  assert.deepEqual(options.categories.map((item) => item.ref), ["explainer"]);
  assert.deepEqual(options.enterprise.map((item) => item.ref), [
    "TYPE-014:organizational-memory", "TYPE-003:decision-context-loss"
  ]);
  assert.deepEqual(options.topics.map((item) => item.ref), [
    "TYPE-017:human-ai-accountability", "TYPE-017:ai-output-authority"
  ]);
  assert.deepEqual(filterResources(articles, { category: "explainer", enterprise: "TYPE-014:organizational-memory", topic: "TYPE-017:ai-output-authority" }).map((article) => article.slug), ["fixture-context-article"]);
  assert.deepEqual(filterResources(articles, { category: "Explainer" }), []);
  assert.deepEqual(filterResources(articles, { category: "article" }), []);
  assert.deepEqual(filterResources(articles, {}).map((article) => article.slug), ["fixture-context-article", "fixture-legacy-article"]);
});

test("missing catalogue hides filter choices without affecting Articles", () => {
  const articles = loadResourcesFromDirectory(path.join(process.cwd(), "tests", "fixtures", "resources"));
  const catalogue = loadResourceTaxonomyFromFile(path.join(process.cwd(), "tests", "fixtures", "missing.json"));
  assert.equal(catalogue, null);
  assert.deepEqual(availableFilters(articles, catalogue), { categories: [], enterprise: [], topics: [] });
  assert.equal(articles.length, 2);
});
