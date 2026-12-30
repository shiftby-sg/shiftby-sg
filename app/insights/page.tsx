import Link from "next/link";
import { wrapHeading } from "@/lib/heading-wrap";
import { insightHref } from "@/lib/insight-slugs";
import { redirect } from "next/navigation";

import { getResourceSummaries } from "@/lib/resource-index";
import { newestFirst, paginateResources, parseResourcePage, RESOURCE_PAGE_SIZE } from "@/lib/resource-pagination";
import { availableFilters, filterResources, getResourceTaxonomy } from "@/lib/resource-taxonomy";
import { resourcesHref } from "@/lib/resource-urls";

import styles from "./resources.module.css";
import ResourceFilterControls from "./resource-filters";
import ResourcePagination from "./resource-pagination";
import sourceNames from "@/lib/insight-sources.json";
import { InsightsArticleLink, RestoreSourceFocus, SourceEntryLink } from "./source-entry-link";

const insightsDescription = "Essays, executive briefs, and technical guidance on preserving understanding, reducing AI drift, and sustaining human accountability across distributed execution.";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function ResourcesHubPage({ searchParams }: { searchParams: SearchParams }) {
  const allArticles = getResourceSummaries();
  const sourceSlugs: Record<string,string> = sourceNames;
  const featured = allArticles.find((article) => article.slug === "when-ai-enabled-work-goes-wrong-who-can-act-and-on-what-evidence");
  const options = availableFilters(allArticles, getResourceTaxonomy());
  const query = await searchParams;
  const selected = {
    category: typeof query.category === "string" && options.categories.some((item) => item.ref === query.category) ? query.category : undefined,
    enterprise: typeof query.enterprise === "string" && options.enterprise.some((item) => item.ref === query.enterprise) ? query.enterprise : undefined,
    topic: typeof query.topic === "string" && options.topics.some((item) => item.ref === query.topic) ? query.topic : undefined
  };
  const q = typeof query.q === "string" ? query.q.trim().slice(0, 120) : "";
  const sources = query.sources === "1";
  const isFiltered = Boolean(selected.category || selected.enterprise || selected.topic || q || sources);
  const matchingBeforeSources = filterResources(allArticles, selected).filter((article) =>
    !q || `${article.title} ${article.excerpt}`.toLowerCase().includes(q.toLowerCase()));
  const sourceCount = matchingBeforeSources.filter((article) => Boolean(sourceSlugs[article.slug])).length;
  const matchingArticles = matchingBeforeSources.filter((article) => !sources || Boolean(sourceSlugs[article.slug]));
  const sortedArticles = newestFirst(matchingArticles);
  if (!isFiltered && featured) { const index = sortedArticles.findIndex((article) => article.slug === featured.slug); if (index >= 0) sortedArticles.unshift(...sortedArticles.splice(index, 1)); }
  const totalPages = Math.max(1, Math.ceil(sortedArticles.length / RESOURCE_PAGE_SIZE));
  const page = parseResourcePage(query.page, totalPages);
  if (page === null || (query.page !== undefined && page === 1)) redirect(resourcesHref(selected, 1, q, sources));
  const { items: visibleArticles, total, start, end } = paginateResources(sortedArticles, page);
  const hasFilterChoices = options.categories.length + options.enterprise.length + options.topics.length > 0;

  return (
    <>
    <meta name="description" content={insightsDescription} />
    <div className={styles.page}>
      <RestoreSourceFocus />
      <section aria-labelledby="resources-title" className={`${styles.section} ${styles.hero}`}>
        <span className={styles.kicker}>SHIFTBY LIBRARY</span>
        <h1 className={styles.heroTitle} id="resources-title">
          Insights
        </h1>
        <p className={styles.heroSubtitle}>
          Explore enterprise knowledge, AI execution and human accountability.
        </p>
        <p className={styles.signal}>See the sources and knowledge relationships behind selected articles.</p>
      </section>

      <section aria-labelledby="publications-heading" className={styles.quietBand}>
        <div className={styles.section}>
          {hasFilterChoices ? (
            <ResourceFilterControls options={options} selected={selected} q={q} sources={sources} sourceCount={sourceCount} total={total} />
          ) : null}

          <p aria-live="polite" className={styles.resultsCount} id="insight-results" tabIndex={-1}>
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
                  <h2 className={styles.cardTitle}><InsightsArticleLink href={`${insightHref(article.slug)}`}>{wrapHeading(article.title)}</InsightsArticleLink></h2>
                  {article.slug === featured?.slug && !isFiltered ? null : <p className={styles.cardExcerpt}>{article.excerpt}</p>}
                  <span className={styles.metaItem}>{article.readingTime}</span>
                </div>
                {article.slug in sourceSlugs ? <div className={styles.sourceAction}><span>ShiftBy · {sourceSlugs[article.slug]}</span><SourceEntryLink href={`${insightHref(article.slug)}#sources`} id={`source-${article.slug}`}>{article.slug === featured?.slug ? "View source and excerpt" : "View source references"} →</SourceEntryLink></div> : null}
              </article>
            ))}
          </div>
          {isFiltered && visibleArticles.length === 0 ? <p className={styles.emptyState}>No Articles match these filters.</p> : null}
          {totalPages > 1 ? <ResourcePagination current={page} filters={selected} totalPages={totalPages} q={q} sources={sources} /> : null}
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
    </>
  );
}
