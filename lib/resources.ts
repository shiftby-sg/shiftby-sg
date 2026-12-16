import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

import matter from "gray-matter";
import { loadArticleLineage } from "./article-lineage";
import type { PublicArticleLineage } from "./public-article-lineage";
import { isPublicSourceURL } from "./public-source-url";

export interface ResourceArticle {
  slug: string;
  title: string;
  subtitle?: string;
  publishDate: string;
  category?: string;
  categoryRef?: string;
  editorialCategoryVersion?: string;
  labelTaxonomyVersion?: string;
  hasEditorialCategory: boolean;
  readingTime: string;
  featured: boolean;
  order: number;
  author: { name: string; role?: string; credential?: string };
  excerpt: string;
  markdown: string;
  contentDigest?: string;
  lineage?: PublicArticleLineage;
  sourceID?: string;
  systemID?: string;
  systemName?: string;
  webURL?: string;
  semanticPath: {
    type: string;
    typeRef?: string;
    label: string;
    labelRef?: string;
    relationshipToNext?: string;
    directionToNext?: "incoming" | "outgoing";
  }[];
  aiTopics: { label: string; labelRef?: string; role: "primary" | "supporting" }[];
  purpose?: string;
  audiences?: { primary: string; supporting: string[] };
}

export interface ResourceSummary {
  slug: string;
  title: string;
  publishDate: string;
  category: string;
  categoryRef?: string;
  readingTime: string;
  featured: boolean;
  order: number;
  excerpt: string;
  semanticPath: { labelRef?: string }[];
  aiTopics: { labelRef?: string }[];
}

const directory = process.env.SHIFTBY_TEST_RESOURCES_DIRECTORY ?? path.join(process.cwd(), "content", "resources");
const monthYear = /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/;
const isoDate = /^\d{4}-\d{2}-\d{2}$/;

function string(data: Record<string, unknown>, key: string, file: string, fallback?: string): string {
  const value = data[key];
  if (value === undefined && fallback !== undefined) return fallback;
  if (typeof value !== "string" || !value.trim()) throw new Error(`${file}: ${key} must be a non-empty string`);
  return value.trim();
}

function optionalString(data: Record<string, unknown>, key: string, file: string): string | undefined {
  if (data[key] === undefined || data[key] === null || data[key] === "") return undefined;
  return string(data, key, file);
}

function optionalSourceURL(data: Record<string, unknown>, file: string): string | undefined {
  const value = optionalString(data, "webURL", file);
  if (!value) return undefined;
  if (!isPublicSourceURL(value)) throw new Error(`${file}: webURL must be a canonical public http or https URL without credentials, query, or fragment`);
  return value;
}

function optionalContext(data: Record<string, unknown>, file: string): Pick<ResourceArticle, "semanticPath" | "aiTopics" | "purpose" | "audiences"> {
  const rawPath = data.semanticPath;
  if (rawPath !== undefined && !Array.isArray(rawPath)) {
    throw new Error(`${file}: semanticPath must be an ordered list`);
  }
  const semanticPath = (rawPath ?? []).map((value: unknown, index: number, values: unknown[]) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error(`${file}: semanticPath nodes must be objects`);
    }
    const node = value as Record<string, unknown>;
    const type = string(node, "type", file);
    const label = string(node, "label", file);
    const typeRef = optionalString(node, "typeRef", file);
    const labelRef = optionalString(node, "labelRef", file);
    const hasNext = index < values.length - 1;
    if (hasNext && (typeof node.relationshipToNext !== "string" || !node.relationshipToNext.trim()
      || !["incoming", "outgoing"].includes(String(node.directionToNext)))) {
      throw new Error(`${file}: each semanticPath link needs a relationship and direction`);
    }
    if (!hasNext && (node.relationshipToNext !== undefined || node.directionToNext !== undefined)) {
      throw new Error(`${file}: the final semanticPath node cannot link forward`);
    }
    return {
      type,
      ...(typeRef ? { typeRef } : {}),
      label,
      ...(labelRef ? { labelRef } : {}),
      ...(hasNext ? {
        relationshipToNext: (node.relationshipToNext as string).trim(),
        directionToNext: node.directionToNext as "incoming" | "outgoing"
      } : {})
    };
  });
  const rawTopics = data.aiTopics;
  if (rawTopics !== undefined && !Array.isArray(rawTopics)) {
    throw new Error(`${file}: aiTopics must be a list`);
  }
  const aiTopics = (rawTopics ?? []).map((value: unknown) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error(`${file}: aiTopics entries must be objects`);
    }
    const topic = value as Record<string, unknown>;
    const role = string(topic, "role", file);
    if (role !== "primary" && role !== "supporting") {
      throw new Error(`${file}: aiTopics role must be primary or supporting`);
    }
    const labelRef = optionalString(topic, "labelRef", file);
    return {
      label: string(topic, "label", file),
      ...(labelRef ? { labelRef } : {}),
      role: role as "primary" | "supporting"
    };
  });
  const rawAudiences = data.audiences;
  let audiences: ResourceArticle["audiences"];
  if (rawAudiences !== undefined) {
    if (!rawAudiences || typeof rawAudiences !== "object" || Array.isArray(rawAudiences)) {
      throw new Error(`${file}: audiences must be an object`);
    }
    const audience = rawAudiences as Record<string, unknown>;
    const supporting = audience.supporting ?? [];
    if (!Array.isArray(supporting) || supporting.some((value) => typeof value !== "string" || !value.trim())) {
      throw new Error(`${file}: audiences.supporting must be a list of names`);
    }
    audiences = {
      primary: string(audience, "primary", file),
      supporting: supporting.map((value: string) => value.trim())
    };
  }
  return { semanticPath, aiTopics, purpose: optionalString(data, "purpose", file), audiences };
}

function loadFile(filePath: string): ResourceArticle {
  const file = path.basename(filePath);
  const raw = fs.readFileSync(filePath, "utf8");
  if (!raw.startsWith("---\n")) throw new Error(`${file}: YAML frontmatter is required`);
  let parsed: ReturnType<typeof matter>;
  try { parsed = matter(raw); } catch (error) { throw new Error(`${file}: invalid frontmatter: ${String(error)}`); }
  const data = parsed.data as Record<string, unknown>;
  const slug = string(data, "slug", file);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`${file}: invalid slug`);
  const title = string(data, "title", file);
  const publishDate = string(data, "publishDate", file);
  const validIsoDate = isoDate.test(publishDate) &&
    new Date(`${publishDate}T00:00:00.000Z`).toISOString().slice(0, 10) === publishDate;
  if (!monthYear.test(publishDate) && !validIsoDate) {
    throw new Error(`${file}: publishDate must be Month YYYY or YYYY-MM-DD`);
  }
  let markdown = parsed.content.trim();
  const firstHeading = markdown.match(/^#\s+(.+?)\s*(?:\n+|$)/);
  if (firstHeading && firstHeading[1].trim() === title.trim()) markdown = markdown.slice(firstHeading[0].length).trimStart();
  if (!markdown) throw new Error(`${file}: Article body is required`);
  const computedDigest = createHash("sha256").update(markdown).digest("hex");
  const contentDigest = optionalString(data, "contentDigest", file);
  if (contentDigest && contentDigest !== computedDigest) throw new Error(`${file}: contentDigest does not match the Markdown body`);
  const authorData = data.author && typeof data.author === "object" && !Array.isArray(data.author)
    ? data.author as Record<string, unknown> : {};
  const firstParagraph = markdown.split(/\n\s*\n/).find((part) => part.trim() && !part.trim().startsWith("#"));
  const excerpt = optionalString(data, "excerpt", file) ??
    firstParagraph?.replace(/^[-*+]\s+/, "").replace(/[*_\[\]()>#`]/g, "").trim().slice(0, 240) ??
    title;
  const editorialCategory = optionalString(data, "category", file);
  const provenance = {
    sourceID: optionalString(data, "sourceID", file),
    systemID: optionalString(data, "systemID", file),
    systemName: optionalString(data, "systemName", file),
    webURL: optionalSourceURL(data, file),
  };
  const articleID = optionalString(data, "articleID", file);
  const articleVersion = optionalString(data, "articleVersion", file);
  const hasLineageIdentity = Boolean(articleID || articleVersion || provenance.sourceID || provenance.systemID || provenance.systemName || provenance.webURL);
  if (hasLineageIdentity && (!articleID || !articleVersion || !contentDigest || !provenance.sourceID ||
      !provenance.systemID || !provenance.systemName || !provenance.webURL)) {
    throw new Error(`${file}: public lineage requires articleID, articleVersion, contentDigest, sourceID, systemID, systemName, and webURL`);
  }
  const lineage = loadArticleLineage(path.dirname(filePath), slug, {
    id: articleID, version: articleVersion, title, contentDigest, ...provenance
  });
  if (hasLineageIdentity && !lineage) throw new Error(`${file}: public lineage companion is required`);
  return {
    slug, title, publishDate, markdown, excerpt,
    ...optionalContext(data, file),
    ...provenance,
    lineage,
    contentDigest: contentDigest ?? computedDigest,
    subtitle: optionalString(data, "subtitle", file),
    category: editorialCategory ?? "Article",
    hasEditorialCategory: Boolean(editorialCategory),
    categoryRef: optionalString(data, "categoryRef", file),
    editorialCategoryVersion: optionalString(data, "editorialCategoryVersion", file),
    labelTaxonomyVersion: optionalString(data, "labelTaxonomyVersion", file),
    readingTime: optionalString(data, "readingTime", file) ?? `${Math.max(1, Math.ceil(markdown.split(/\s+/).length / 220))} min read`,
    featured: data.featured === true,
    order: Number.isInteger(data.order) && Number(data.order) > 0 ? Number(data.order) : Number.MAX_SAFE_INTEGER,
    author: {
      name: optionalString(authorData, "name", file) ?? "Ananda Krishna Marri",
      role: optionalString(authorData, "role", file),
      credential: optionalString(authorData, "credential", file)
    }
  };
}

export function loadResourcesFromDirectory(sourceDirectory: string): ResourceArticle[] {
  const entries = fs.readdirSync(sourceDirectory);
  const files = entries.filter((file) => file.endsWith(".md")).sort();
  if (!files.length) throw new Error(`${sourceDirectory}: no Article Markdown files found`);
  for (const companion of entries.filter((file) => file.endsWith(".lineage.json"))) {
    if (!files.includes(companion.slice(0, -".lineage.json".length) + ".md")) {
      throw new Error(`${companion}: public lineage companion has no matching Markdown Article`);
    }
  }
  const articles = files.map((file) => loadFile(path.join(sourceDirectory, file)));
  const slugs = new Set<string>();
  for (const article of articles) {
    if (slugs.has(article.slug)) throw new Error(`Duplicate Article slug: ${article.slug}`);
    slugs.add(article.slug);
  }
  for (const [index, article] of articles.entries()) {
    if (files[index] !== `${article.slug}.md`) throw new Error(`${files[index]}: slug must match the Markdown filename`);
  }
  if (articles.filter((article) => article.featured).length > 1) throw new Error("At most one Article may be featured");
  return articles.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export function getAllResources(): ResourceArticle[] { return loadResourcesFromDirectory(directory); }
export function getFeaturedResource(): ResourceArticle | undefined { return getAllResources().find((article) => article.featured); }
export function toResourceSummary(article: ResourceArticle): ResourceSummary {
  return {
    slug: article.slug,
    title: article.title,
    publishDate: article.publishDate,
    category: article.category ?? "Article",
    categoryRef: article.categoryRef,
    readingTime: article.readingTime,
    featured: article.featured,
    order: article.order,
    excerpt: article.excerpt,
    semanticPath: article.semanticPath.map((node) => ({ labelRef: node.labelRef })),
    aiTopics: article.aiTopics.map((topic) => ({ labelRef: topic.labelRef }))
  };
}
export function loadResourceBySlugFromDirectory(sourceDirectory: string, slug: string): ResourceArticle | undefined {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return undefined;
  const filePath = path.join(sourceDirectory, `${slug}.md`);
  if (!fs.existsSync(filePath)) return undefined;
  const article = loadFile(filePath);
  if (article.slug !== slug) throw new Error(`${slug}.md: slug must match the Markdown filename`);
  return article;
}
export function getResourceBySlug(slug: string): ResourceArticle | undefined { return loadResourceBySlugFromDirectory(directory, slug); }
export function getResourcesByCategory(category: string): ResourceArticle[] { return getAllResources().filter((article) => article.category === category); }
export function getAllCategories(): string[] { return Array.from(new Set(getAllResources().map((article) => article.category || "Article"))); }
