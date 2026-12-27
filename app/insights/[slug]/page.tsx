import Link from "next/link";
import { storedSlug, insightHref } from "@/lib/insight-slugs";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { fallbackSiteUrl } from "@/content/discoverability";
import {
  type ResourceArticle,
  getResourceBySlug
} from "@/lib/resources";
import { getResourceSummaries } from "@/lib/resource-index";
import type { PublicArticleLineage } from "@/lib/public-article-lineage";

import styles from "./article.module.css";
import ArticleLineageView from "./article-lineage-view";
import ArticleBackLink from "./article-back-link";
import ArticleSourceEnd from "./article-source-end";
import ContextDetails from "./context-details";
import SourceFallback from "./source-fallback";

function markdownText(node: ReactNode): string {
  return Children.toArray(node).map((child) => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    if (isValidElement(child)) return markdownText((child as ReactElement<{ children?: ReactNode }>).props.children);
    return "";
  }).join("").trim();
}

function MarkdownTable({ children }: { children?: ReactNode }) {
  const sections = Children.toArray(children);
  const head = sections.find((section) => isValidElement(section) && section.type === "thead") as ReactElement<{ children?: ReactNode }> | undefined;
  const firstHeaderRow = head ? Children.toArray(head.props.children)[0] : undefined;
  const labels = isValidElement(firstHeaderRow)
    ? Children.toArray((firstHeaderRow as ReactElement<{ children?: ReactNode }>).props.children).map((cell) => markdownText(cell))
    : [];
  const enhancedSections = sections.map((section) => {
    if (!isValidElement(section) || section.type !== "tbody") return section;
    const rows = Children.toArray((section as ReactElement<{ children?: ReactNode }>).props.children).map((row) => {
      if (!isValidElement(row)) return row;
      const cells = Children.toArray((row as ReactElement<{ children?: ReactNode }>).props.children).map((cell, index) => {
        if (!isValidElement(cell)) return cell;
        return cloneElement(cell as ReactElement<Record<string, unknown>>, {
          "data-label": labels[index] ?? `Column ${index + 1}`
        });
      });
      return cloneElement(row, undefined, cells);
    });
    return cloneElement(section, undefined, rows);
  });
  return (
    <div className={styles.tableScroll} role="region" aria-label="Article table" tabIndex={0}>
      <table>{enhancedSections}</table>
    </div>
  );
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

function ArticleContextRail({ article, lineage }: { article: ResourceArticle; lineage?: PublicArticleLineage }) {
  return (
    <aside aria-label="Article context" className={styles.contextRail}>
      {lineage ? <ArticleLineageView lineage={lineage} semanticPath={article.semanticPath} /> : null}
      <ContextDetails>
      {article.hasEditorialCategory ? (
        <section className={styles.contextGroup}>
          <h3 className={styles.contextLabel}>Article type</h3>
          <p className={styles.contextValue}>{article.category}</p>
        </section>
      ) : null}
      {article.semanticPath.some((node) => node.label.trim().toLowerCase() !== "other") ? (
        <section className={styles.contextGroup}>
          <h3 className={styles.contextLabel}>Enterprise context</h3>
          <ol className={styles.semanticPath}>
            {article.semanticPath.filter((node) => node.label.trim().toLowerCase() !== "other").map((node, index) => (
              <li className={styles.pathStep} key={`${node.label}-${index}`}>
                <strong className={styles.contextValue}>{node.label}</strong>
                <span className={styles.semanticType}>({node.type})</span>
                {node.relationshipToNext ? (
                  <span className={styles.pathRelationship}>
                    {node.relationshipToNext.replaceAll("_", " ").toLowerCase()}
                    <span aria-label={node.directionToNext === "incoming" ? "incoming" : "outgoing"}>
                      {node.directionToNext === "incoming" ? " ←" : " →"}
                    </span>
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      {article.aiTopics.length > 0 ? (
        <section className={styles.contextGroup}>
          <h3 className={styles.contextLabel}>AI topics</h3>
          <ul className={styles.contextList}>
            {article.aiTopics.map((topic, index) => (
              <li key={`${topic.label}-${index}`}>
                <strong className={styles.contextValue}>{topic.label}</strong>
                <span className={styles.contextRole}>({topic.role === "primary" ? "Primary" : "Supporting"})</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {article.purpose ? (
        <section className={styles.contextGroup}>
          <h3 className={styles.contextLabel}>Purpose</h3>
          <p className={styles.contextValue}>{article.purpose}</p>
        </section>
      ) : null}
      {article.audiences ? (
        <section className={styles.contextGroup}>
          <h3 className={styles.contextLabel}>For readers</h3>
          <ul className={styles.contextList}>
            <li>
              <span className={styles.contextValue}>{article.audiences.primary}</span>
              <span className={styles.contextRole}>(Primary)</span>
            </li>
            {article.audiences.supporting.map((reader) => (
              <li key={reader}>
                <span className={styles.contextValue}>{reader}</span>
                <span className={styles.contextRole}>(Supporting)</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {article.systemName && article.webURL ? (
        <section className={styles.contextGroup}>
          <h3 className={styles.contextLabel}>Original source</h3>
          <a className={styles.sourceLink} href={article.webURL} target="_blank" rel="noopener noreferrer">{article.systemName} ↗</a>
        </section>
      ) : null}
      </ContextDetails>
    </aside>
  );
}

export async function generateStaticParams() {
  const articles = getResourceSummaries();
  return articles.map((article) => ({
    slug: insightHref(article.slug).split("/").pop()!
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getResourceBySlug(storedSlug(slug) ?? "");

  if (!article) {
    return {
      title: "Article Not Found | ShiftBy"
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
  const pageUrl = `${siteUrl}${insightHref(article.slug)}`;
  const hasExactPublishDate = /^\d{4}-\d{2}-\d{2}$/.test(article.publishDate);

  return {
    title: {
      absolute: `${article.title} | ShiftBy`
    },
    description: article.excerpt,
    alternates: {
      canonical: pageUrl
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      title: article.title,
      description: article.excerpt,
      siteName: "ShiftBy",
      ...(hasExactPublishDate ? { publishedTime: article.publishDate } : {}),
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ShiftBy — Enterprise Knowledge & AI Architecture Advisory" }],
      authors: [article.author.name]
    },
    twitter: {
      card: "summary",
      title: article.title,
      description: article.excerpt,
      images: ["/opengraph-image"]
    },
    other: {
      "content-digest": article.contentDigest ?? ""
    }
  };
}

export default async function ResourceArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getResourceBySlug(storedSlug(slug) ?? "");

  if (!article) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
  const pageUrl = `${siteUrl}${insightHref(article.slug)}`;
  const hasExactPublishDate = /^\d{4}-\d{2}-\d{2}$/.test(article.publishDate);

  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    ...(hasExactPublishDate ? { datePublished: article.publishDate } : {}),
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role
    },
    publisher: {
      "@type": "Organization",
      name: "ShiftBy",
      url: siteUrl
    },
    mainEntityOfPage: pageUrl
  };
  const publicLineage = article.lineage;
  const hasContext = Boolean(article.categoryRef && article.hasEditorialCategory) || article.semanticPath.length > 0 || article.aiTopics.length > 0
    || Boolean(article.purpose) || Boolean(article.audiences) || Boolean(article.systemName && article.webURL) || Boolean(publicLineage);

  return (
    <div className={styles.articleWrapper} data-article-context={hasContext ? "" : undefined}>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData)
        }}
        type="application/ld+json"
      />
      <article className={`${styles.container} ${hasContext ? styles.contextPage : ""}`}>
        {/* Back Link */}
        <ArticleBackLink />

        {/* Header */}
        <header className={styles.articleHeader}>
          <div className={styles.metaRow}>
            <span className={styles.categoryBadge}>{article.category}</span>
            <span className={styles.metaItem}>{article.publishDate}</span>
            <span className={styles.metaItem}>•</span>
            <span className={styles.metaItem}>{article.readingTime}</span>
          </div>

          <h1 className={styles.title} tabIndex={-1}>{article.title}</h1>
          {article.subtitle ? <p className={styles.subtitle}>{article.subtitle}</p> : null}

          <div className={styles.authorRow}>
            <span className={styles.authorName}>By {article.author.name}</span>
            {article.author.credential ? <><span>•</span><span className={styles.authorCredential}>{article.author.credential}</span></> : null}
          </div>
        </header>

        <div className={hasContext ? styles.contentLayout : undefined}>
          {hasContext ? <ArticleContextRail article={article} lineage={publicLineage} /> : null}
          <div className={styles.readingColumn}>
            {!publicLineage ? <SourceFallback /> : null}
            {/* Executive Summary Box */}
            {(() => {
              const summary = article.markdown.match(/^## Executive Takeaways\s*\n([\s\S]*?)(?=\n## |$)/);
              if (!summary) return null;
              return <div className={styles.summaryBox}>
                <h2 className={styles.summaryTitle}>Executive Takeaways</h2>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{summary[1]}</ReactMarkdown>
              </div>;
            })()}

            {/* Article Body */}
            <div className={styles.articleBody} data-testid="article-body">
              <ReactMarkdown
                components={{
                  table: ({ node, children }) => {
                    void node;
                    return <MarkdownTable>{children}</MarkdownTable>;
                  }
                }}
                remarkPlugins={[remarkGfm]}
              >{article.markdown.replace(/^## Executive Takeaways\s*\n[\s\S]*?(?=\n## |$)/, "").trim()}</ReactMarkdown>
            </div>
            {publicLineage ? <ArticleSourceEnd /> : null}
          </div>
        </div>

        <div className={styles.articleEnd}>
          {/* Author Bio Footer */}
          <footer className={styles.authorFooter}>
            <h3 className={styles.authorBioTitle}>About the Author</h3>
            <p className={styles.authorBioText}><strong>{article.author.name}</strong>{article.author.role ? ` · ${article.author.role}` : ""}</p>
          </footer>

          {/* Action Callout */}
          <div className={styles.ctaBox}>
            <h3 className={styles.ctaTitle}>Discuss this perspective with ShiftBy</h3>
            <p className={styles.ctaSubtitle}>
              Explore how these principles apply to your systems, transitions, or AI initiatives.
            </p>
            <Link
              className={styles.buttonPrimary}
              href={`/contact?topic=${encodeURIComponent(article.title)}`}
            >
              Start a conversation →
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
