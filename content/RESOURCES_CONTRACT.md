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

For a newly sourced Article, ContentStudio must package the Markdown and `content/resources/<slug>.lineage.json` together. Its frontmatter must contain `articleID`, `articleVersion`, `contentDigest`, `sourceID`, `systemID`, `systemName`, and `webURL`. If any of these fields is present, all are required and the companion is required. `webURL` is the original source page, separate from this Article's `/resources/<slug>` URL. Use a reviewed canonical public link: an http or https URL with a DNS hostname, without credentials, query parameters, or a fragment. Local hostnames and IP addresses are rejected. This syntax check cannot establish that the page is reachable or free of sensitive data; check that before publication. Existing Articles with none of these fields remain valid without a companion.

The companion is a **public reference extract**, not ContentStudio's full internal lineage export. The only accepted schema is `shiftby-public-article-lineage-v1`:

```json
{
  "schemaVersion": "shiftby-public-article-lineage-v1",
  "article": { "id": "article-1", "version": "v1", "slug": "grounded-research", "title": "A Grounded Research Article", "contentDigest": "<64 lowercase SHA-256 hex characters>" },
  "system": { "id": "system-1", "name": "Public source system name" },
  "source": { "id": "source-1", "name": "Public source record name", "systemID": "system-1", "webURL": "https://example.com/source" },
  "capabilityIDs": ["capability-1"],
  "capabilityNames": [{ "id": "capability-1", "name": "Reviewed capability name" }],
  "cluster": { "id": "cluster-1" },
  "relationships": [{ "id": "relationship-1", "fromObjectID": "capability-1", "predicate": "addresses", "toObjectID": "problem-1" }],
  "passages": [{ "id": "passage-1", "sourceID": "source-1", "objectID": "problem-1", "excerpt": "A short exact quotation from the selected source passage." }]
}
```

The original keys are required; `capabilityNames` and passage `objectID` are optional for older companions. If supplied, capability names must cover exactly the listed capability IDs. A passage `objectID` must be a connected non-capability endpoint in the listed relationships. An object-linked public extract must contain exactly that one passage. It identifies that object's selected source passage, not support for every Article claim. For the current AI accountability Article, the public extract includes only the passage linked to the selected Problem; other interpretation-support passages remain in Inspiral. Capabilities, relationships, and passages must be nonempty. IDs must be unique within their lists. Each capability must participate in a listed relationship, and every listed relationship must connect through the relationship graph to a named capability. Every passage must belong to the named source. ContentStudio/Inspiral must verify that capability and relationship IDs belong to the selected cluster before packaging; the public extract does not expose the cluster's full object list, so ShiftBy cannot independently verify that membership. Article ID, version, slug, title, digest, system identity, and source identity must match the Markdown. Unknown fields are rejected at every level. Publish each relationship's reader-facing predicate verbatim, in its actual direction from `fromObjectID` to `toObjectID`; ShiftBy does not reinterpret it. The Article page shows only these reference fields, with the source link and the existing editorial context. The companion does **not** assert that each passage defines a meaning object or that an individual claim is supported by a particular passage.

Do not commit the full `contentstudio-article-lineage-v1` export. Meaning statements, conditions, internal proposal/opportunity/brief records, grounding assessments, and review statuses must stay outside this public repository. ContentStudio/Inspiral must select and review every public value before packaging; ShiftBy cannot verify that editorial review from this reference extract. Passage IDs are Article-level references, not claim-level proof. The digest is a body integrity check, not an Inspiral signature or provenance seal. Every newly added Article Markdown file must arrive with a reviewed companion in the same PR. The PR check runs `npm run validate:resources -- <slug>` for each new Article, then runs the collection tests and site build. The slug argument confirms that the new Article has a valid companion; running the command without it checks the existing collection, including older Articles without companions.

An optional passage `excerpt` displays a short verbatim quotation above its ID. It must be a reviewed, single-line selection of at most 240 characters from that exact passage. ShiftBy validates the shape but cannot verify the quotation against Inspiral's private source record; ContentStudio/Inspiral must check its wording and public suitability before packaging. Older companions without excerpts still render.

## Article body

Use standard Markdown headings, paragraphs, ordered or unordered lists, emphasis, links, and blockquotes. A leading H1 that repeats the frontmatter title is removed from the body display. An optional `## Executive Takeaways` section is displayed as a highlighted summary; it is not required. Raw HTML is not enabled in Markdown rendering.

The Article route is `/resources/<slug>`. The loader supplies the Resources hub, static Article routes, metadata, and sitemap. A duplicate slug, filename mismatch, malformed frontmatter, or missing title/date/body fails the build rather than silently dropping an Article.

Existing Article URLs and editorial content must remain unchanged during storage or loader migrations. Do not invent credentials, summaries, or metadata to fill optional fields.
