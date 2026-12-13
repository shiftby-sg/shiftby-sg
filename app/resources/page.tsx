import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";
import { getResourceSummaries } from "@/lib/resource-index";
import { newestFirst, paginateResources, parseResourcePage, RESOURCE_PAGE_SIZE } from "@/lib/resource-pagination";
import { availableFilters, filterResources, getResourceTaxonomy } from "@/lib/resource-taxonomy";
import { resourcesHref } from "@/lib/resource-urls";

import styles from "./resources.module.css";
import ResourceFilterControls from "./resource-filters";
import ResourcePagination from "./resource-pagination";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.resources);

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function ResourcesHubPage({ searchParams }: { searchParams: SearchParams }) {
  const allArticles = getResourceSummaries();
  const featured = allArticles.find((article) => article.featured);
  const options = availableFilters(allArticles, getResourceTaxonomy());
  const query = await searchParams;
  const selected = {
    category: typeof query.category === "string" && options.categories.some((item) => item.ref === query.category) ? query.category : undefined,
    enterprise: typeof query.enterprise === "string" && options.enterprise.some((item) => item.ref === query.enterprise) ? query.enterprise : undefined,
    topic: typeof query.topic === "string" && options.topics.some((item) => item.ref === query.topic) ? query.topic : undefined
  };
  const isFiltered = Boolean(selected.category || selected.enterprise || selected.topic);
  const matchingArticles = isFiltered
    ? filterResources(allArticles, selected)
    : allArticles.filter((article) => article.slug !== featured?.slug);
  const sortedArticles = newestFirst(matchingArticles);
  const totalPages = Math.max(1, Math.ceil(sortedArticles.length / RESOURCE_PAGE_SIZE));
  const page = parseResourcePage(query.page, totalPages);
  if (page === null || (query.page !== undefined && page === 1)) redirect(resourcesHref(selected));
  const { items: visibleArticles, total, start, end } = paginateResources(sortedArticles, page);
  const hasFilterChoices = options.categories.length + options.enterprise.length + options.topics.length > 0;

  return (
    <div className={styles.page}>
      <section aria-labelledby="resources-title" className={`${styles.section} ${styles.hero}`}>
        <span className={styles.kicker}>Publications & Insights</span>
        <h1 className={styles.heroTitle} id="resources-title">
          Resources, Doctrine & Investigations
        </h1>
        <p className={styles.heroSubtitle}>
          Essays, executive briefs, and technical guidance from ShiftBy exploring
          how organizations preserve understanding, reduce AI execution drift,
          and sustain human accountability through change.
        </p>
      </section>

      <section aria-labelledby="publications-heading" className={styles.quietBand}>
        <div className={styles.section}>
          {featured && !isFiltered && page === 1 ? (
            <article className={styles.featuredCard}>
              <div className={styles.featuredMeta}>
                <span className={styles.categoryBadge}>{featured.category}</span>
              </div>
              <h2 className={styles.featuredTitle}>
                <Link href={`/resources/${featured.slug}`}>{featured.title}</Link>
              </h2>
            </article>
          ) : null}

          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle} id="publications-heading">
              Recent Publications & Research
            </h2>
          </div>

          {hasFilterChoices ? (
            <ResourceFilterControls options={options} selected={selected} />
          ) : null}

          <p aria-live="polite" className={styles.resultsCount}>
            {total === 0 ? "0 Articles" : `Showing ${start}–${end} of ${total} ${total === 1 ? "Article" : "Articles"}`}
          </p>

          <div className={styles.resourcesList}>
            {visibleArticles.map((article) => (
              <article className={styles.resourceRow} key={article.slug}>
                <div className={styles.rowCategory}>
                  {article.categoryRef && options.categories.some((item) => item.ref === article.categoryRef) ? (
                    <Link className={styles.categoryBadge} href={resourcesHref({ category: article.categoryRef })}>
                      {article.category}
                    </Link>
                  ) : <span className={styles.categoryBadge}>{article.category}</span>}
                </div>
                <div className={styles.rowContent}>
                  <h3 className={styles.cardTitle}><Link href={`/resources/${article.slug}`}>{article.title}</Link></h3>
                  <p className={styles.cardExcerpt}>{article.excerpt}</p>
                  <span className={styles.metaItem}>{article.readingTime}</span>
                </div>
                <Link className={styles.readLink} href={`/resources/${article.slug}`} aria-label={`Read ${article.title}`}>
                  Read article →
                </Link>
              </article>
            ))}
          </div>
          {isFiltered && visibleArticles.length === 0 ? <p className={styles.emptyState}>No Articles match these filters.</p> : null}
          {totalPages > 1 ? <ResourcePagination current={page} filters={selected} totalPages={totalPages} /> : null}
        </div>
      </section>

      <section aria-labelledby="resources-cta-title" className={styles.ctaSection}>
        <h2 className={styles.ctaTitle} id="resources-cta-title">
          Apply these principles to your operational challenges
        </h2>
        <p className={styles.ctaSubtitle}>
          We advise organizations on AI readiness, semantic context architecture,
          and governance boundaries.
        </p>
        <Link className={styles.buttonPrimary} href="/contact">
          Start a conversation →
        </Link>
      </section>
    </div>
  );
}
