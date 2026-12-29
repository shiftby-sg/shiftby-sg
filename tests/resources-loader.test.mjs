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

test("AI accountability Article links its one public passage to the selected Problem", () => {
  const article = getResourceBySlug("when-ai-enabled-work-goes-wrong-who-can-act-and-on-what-evidence");
  assert.ok(article?.lineage);
  assert.deepEqual(article.lineage.capabilityNames, [{
    id: "227EF766-E67D-4318-9BF6-04777A991059", name: "Human AI Accountability"
  }]);
  assert.deepEqual(article.lineage.passages, [{
    id: "6bf2e1ff45f9cbd74efddb1993a0d08207196d30cf1afe831306c6bd5a307f48",
    sourceID: "0DA89A90-E2A7-487A-BEE4-EE55563B109A",
    objectID: "A23BBF33-FAE7-4014-891E-0B698A2F6157",
    excerpt: "Who is responsible for the AI-enabled activity, decision, outcome, and remedy?"
  }]);
});

test("legacy Article has no editorial context fields", () => {
  const article = getResourceBySlug("enterprise-understanding-beyond-artifacts");
  assert.ok(article);
  assert.deepEqual(article.semanticPath, []);
  assert.deepEqual(article.aiTopics, []);
  assert.equal(article.purpose, undefined);
  assert.equal(article.audiences, undefined);
});

test("source provenance requires a complete public companion without changing legacy Articles", (t) => {
  const directory = fixture(t);
  const file = path.join(directory, `${slugs[0]}.md`);
  const original = fs.readFileSync(file, "utf8");
  fs.writeFileSync(file, original.replace(/^---\n/, `---\nsourceID: "source-1"\nsystemID: "system-1"\nsystemName: "Shiftby.sg"\nwebURL: "https://www.shiftby.sg/capabilities/organizational-memory"\n`));
  assert.throws(() => loadResourcesFromDirectory(directory), /public lineage requires/);
  assert.equal(getResourceBySlug(slugs[1])?.webURL, undefined);
  fs.writeFileSync(file, original.replace(/^---\n/, `---\nwebURL: "javascript:alert(1)"\n`));
  assert.throws(() => loadResourcesFromDirectory(directory), /webURL must be a canonical public http or https URL/);
  for (const url of ["http://127.0.0.1/source", "https://internal.local/source", "https://example.com/source?token=secret", "https://example.com/source#private"]) {
    fs.writeFileSync(file, original.replace(/^---\n/, `---\nwebURL: "${url}"\n`));
    assert.throws(() => loadResourcesFromDirectory(directory), /webURL must be a canonical public http or https URL/);
  }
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

test("Article lineage companion is loaded only when it matches the reviewed Article", (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "shiftby-lineage-"));
  t.after(() => fs.rmSync(directory, { recursive: true }));
  const slug = "fixture-context-article";
  const markdownFile = path.join(directory, `${slug}.md`);
  const file = path.join(directory, `${slug}.lineage.json`);
  const fixtureDirectory = path.join(process.cwd(), "tests", "fixtures", "resources");
  const markdown = fs.readFileSync(path.join(fixtureDirectory, `${slug}.md`), "utf8");
  const companion = JSON.parse(fs.readFileSync(path.join(fixtureDirectory, `${slug}.lineage.json`), "utf8"));
  fs.writeFileSync(markdownFile, markdown);
  fs.writeFileSync(file, JSON.stringify(companion));
  assert.equal(loadResourcesFromDirectory(directory)[0].lineage?.article.id, "article-fixture-1");
  fs.rmSync(file);
  assert.throws(() => loadResourcesFromDirectory(directory), /public lineage companion is required/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, article: { ...companion.article, contentDigest: "0".repeat(64) } }));
  assert.throws(() => loadResourcesFromDirectory(directory), /Article identity does not match/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, article: { ...companion.article, id: "another-article" } }));
  assert.throws(() => loadResourcesFromDirectory(directory), /Article identity does not match/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, article: { ...companion.article, version: "v2" } }));
  assert.throws(() => loadResourcesFromDirectory(directory), /Article identity does not match/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, article: { ...companion.article, slug: "another-slug" } }));
  assert.throws(() => loadResourcesFromDirectory(directory), /Article identity does not match/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, meaningObjects: [{ statement: "private" }] }));
  assert.throws(() => loadResourcesFromDirectory(directory), /unsupported public field meaningObjects/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, passages: [{ id: "passage-fixture-1", sourceID: "another-source" }] }));
  assert.throws(() => loadResourcesFromDirectory(directory), /passages must be unique and belong to the source/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, passages: [{ id: "passage-fixture-1", sourceID: "source-fixture-1", excerpt: "line one\nline two" }] }));
  assert.throws(() => loadResourcesFromDirectory(directory), /excerpt must be a short single-line source quotation/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, capabilityNames: [{ id: "other-capability", name: "Wrong" }] }));
  assert.throws(() => loadResourcesFromDirectory(directory), /capability names must match capability IDs exactly/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, passages: [{ id: "passage-fixture-1", sourceID: "source-fixture-1", objectID: "unrelated-object" }] }));
  assert.throws(() => loadResourcesFromDirectory(directory), /passage object ID must be a connected non-capability relationship endpoint/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, passages: [{ id: "passage-fixture-1", sourceID: "source-fixture-1", objectID: "capability-fixture-1" }] }));
  assert.throws(() => loadResourcesFromDirectory(directory), /passage object ID must be a connected non-capability relationship endpoint/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, passages: [
    { id: "passage-fixture-1", sourceID: "source-fixture-1", objectID: "problem-fixture-1" },
    { id: "passage-fixture-2", sourceID: "source-fixture-1" }
  ] }));
  assert.throws(() => loadResourcesFromDirectory(directory), /object-linked public extract must contain only its primary passage/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, cluster: { ...companion.cluster, selectedObjectIDs: ["capability-fixture-1"] } }));
  assert.throws(() => loadResourcesFromDirectory(directory), /unsupported public field selectedObjectIDs/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, capabilityIDs: ["unrelated-capability"] }));
  assert.throws(() => loadResourcesFromDirectory(directory), /capability ID has no listed relationship/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, relationships: [
    ...companion.relationships,
    { id: "unrelated-relationship", fromObjectID: "unrelated-a", predicate: "relates to", toObjectID: "unrelated-b" }
  ] }));
  assert.throws(() => loadResourcesFromDirectory(directory), /relationship is disconnected from the named capabilities/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, relationships: [] }));
  assert.throws(() => loadResourcesFromDirectory(directory), /must include a directed relationship/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, source: { ...companion.source, webURL: "https://example.com/source?token=secret" } }));
  assert.throws(() => loadResourcesFromDirectory(directory), /canonical public http or https URL/);
  fs.writeFileSync(file, JSON.stringify({ ...companion, source: { ...companion.source, name: null } }));
  assert.throws(() => loadResourcesFromDirectory(directory), /lineage.source.name must be a non-empty trimmed string/);
  fs.writeFileSync(file, JSON.stringify(companion));
  fs.writeFileSync(markdownFile, markdown.replace('articleVersion: "v1"', 'articleVersion: "v2"'));
  assert.throws(() => loadResourcesFromDirectory(directory), /Article identity does not match/);
  fs.writeFileSync(markdownFile, markdown);
  fs.writeFileSync(path.join(directory, "orphan.lineage.json"), JSON.stringify(companion));
  assert.throws(() => loadResourcesFromDirectory(directory), /has no matching Markdown Article/);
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
