# ShiftBy Resource Article Markdown contract

Place one UTF-8 file at `content/resources/<slug>.md`. The filename and frontmatter `slug` must match. Slugs are lowercase words and numbers separated by hyphens and must be unique.

## Required frontmatter

```yaml
---
slug: grounded-research
title: A Grounded Research Article
publishDate: "2026-12-12"
author:
  name: Ananda Krishna Marri
excerpt: A short description for the Resources hub.
---
```

`publishDate` accepts `YYYY-MM-DD` or the existing `Month YYYY` form. The following fields are optional: `subtitle`, `category`, `readingTime`, `featured`, `order`, and author `role` and `credential`. Missing category displays as “Article”; reading time is estimated from the body; featured defaults to false; order defaults to slug order. At most one Article may be featured. If `excerpt` is omitted, the loader derives a short excerpt from the first body paragraph.

ContentStudio packages may include `contentDigest`, the SHA-256 hex digest of the Markdown body after removing a duplicated leading H1. The loader verifies it and exposes it as page metadata for deployment read-back.

## Article body

Use standard Markdown headings, paragraphs, ordered or unordered lists, emphasis, links, and blockquotes. A leading H1 that repeats the frontmatter title is removed from the body display. An optional `## Executive Takeaways` section is displayed as a highlighted summary; it is not required. Raw HTML is not enabled in Markdown rendering.

The Article route is `/resources/<slug>`. The loader supplies the Resources hub, static Article routes, metadata, and sitemap. A duplicate slug, filename mismatch, malformed frontmatter, or missing title/date/body fails the build rather than silently dropping an Article.

Existing Article URLs and editorial content must remain unchanged during storage or loader migrations. Do not invent credentials, summaries, or metadata to fill optional fields.
