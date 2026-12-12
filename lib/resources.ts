import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

import matter from "gray-matter";

export interface ResourceArticle {
  slug: string;
  title: string;
  subtitle?: string;
  publishDate: string;
  category?: string;
  readingTime: string;
  featured: boolean;
  order: number;
  author: { name: string; role?: string; credential?: string };
  excerpt: string;
  markdown: string;
  contentDigest?: string;
}

const directory = path.join(process.cwd(), "content", "resources");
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
  return {
    slug, title, publishDate, markdown, excerpt,
    contentDigest: contentDigest ?? computedDigest,
    subtitle: optionalString(data, "subtitle", file),
    category: optionalString(data, "category", file) ?? "Article",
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
  const files = fs.readdirSync(sourceDirectory).filter((file) => file.endsWith(".md")).sort();
  if (!files.length) throw new Error(`${sourceDirectory}: no Article Markdown files found`);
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
export function getResourceBySlug(slug: string): ResourceArticle | undefined { return getAllResources().find((article) => article.slug === slug); }
export function getResourcesByCategory(category: string): ResourceArticle[] { return getAllResources().filter((article) => article.category === category); }
export function getAllCategories(): string[] { return Array.from(new Set(getAllResources().map((article) => article.category || "Article"))); }
