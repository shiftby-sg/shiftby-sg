"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import type { ResourceFilters, TaxonomyLabel } from "@/lib/resource-taxonomy";
import { resourcesHref } from "@/lib/resource-urls";

import styles from "./resources.module.css";

interface FilterOptions {
  categories: TaxonomyLabel[];
  enterprise: TaxonomyLabel[];
  topics: TaxonomyLabel[];
}

export default function ResourceFilterControls({ options, selected, q, sources, sourceCount, total }: { options: FilterOptions; selected: ResourceFilters; q: string; sources: boolean; sourceCount: number; total: number }) {
  const router = useRouter();
  const [term, setTerm] = useState(q);
  const [onlySources, setOnlySources] = useState(sources);
  const [current, setCurrent] = useState<ResourceFilters>(selected);
  const [showMore, setShowMore] = useState(Boolean(selected.enterprise || selected.topic));
  const { enterprise, topic } = selected;

  useEffect(() => { setCurrent(selected); }, [selected]);
  useEffect(() => { setTerm(q); }, [q]);
  useEffect(() => { setOnlySources(sources); }, [sources]);
  useEffect(() => {
    if (enterprise || topic) setShowMore(true);
  }, [enterprise, topic]);

  function changeFilter(key: keyof ResourceFilters, value: string) {
    const next = { ...current, [key]: value || undefined };
    setCurrent(next);
    if (value && (key === "enterprise" || key === "topic")) setShowMore(true);
    router.push(resourcesHref(next, 1, term, onlySources), { scroll: false });
  }

  const isFiltered = Boolean(current.category || current.enterprise || current.topic || q || sources);
  const hasAdvancedChoices = options.enterprise.length + options.topics.length > 0;

  return (
    <div aria-label="Filter resources" className={styles.filters} role="search">
      <form className={styles.searchBox} onSubmit={(event) => { event.preventDefault(); router.push(resourcesHref(current, 1, term, onlySources)); }}><label htmlFor="insight-search">Search articles</label><input id="insight-search" value={term} onChange={(event) => setTerm(event.target.value)} placeholder="Search articles" /><button type="submit">Search</button></form>
      <label className={styles.sourceToggle}><input type="checkbox" checked={onlySources} onChange={(event) => { setOnlySources(event.target.checked); router.push(resourcesHref(current, 1, term, event.target.checked)); }} /> With source references ({sourceCount})</label>
      {isFiltered ? <p className={styles.activeFilters}>{total} articles {current.topic ? `· ${options.topics.find((item) => item.ref === current.topic)?.label ?? ""}` : ""} {q ? `· ${q}` : ""}</p> : null}
      {options.categories.length > 1 ? <div className={styles.filterField}>
        <label htmlFor="resource-category">Article type</label>
        <select id="resource-category" onChange={(event) => changeFilter("category", event.target.value)} value={current.category ?? ""}>
          <option value="">All types</option>
          {options.categories.map((item) => <option key={item.ref} value={item.ref}>{item.label}</option>)}
        </select>
      </div> : null}
      {hasAdvancedChoices ? (
        <>
          <button aria-controls="resource-advanced-filters" aria-expanded={showMore} className={styles.moreFilters} onClick={() => setShowMore(!showMore)} type="button">
            <span aria-hidden="true">☷</span> {showMore ? "Filters −" : "Filters +"}
          </button>
          <div className={`${styles.advancedFilters} ${showMore ? styles.advancedFiltersOpen : ""}`} id="resource-advanced-filters">
            {options.enterprise.length ? <div className={styles.filterField}>
              <label htmlFor="resource-enterprise">Enterprise context</label>
              <select id="resource-enterprise" onChange={(event) => changeFilter("enterprise", event.target.value)} value={current.enterprise ?? ""}>
                <option value="">All labels</option>
                {options.enterprise.map((item) => <option key={item.ref} value={item.ref}>{item.label}</option>)}
              </select>
            </div> : null}
            {options.topics.length ? <div className={styles.filterField}>
              <label htmlFor="resource-topic">AI topic</label>
              <select id="resource-topic" onChange={(event) => changeFilter("topic", event.target.value)} value={current.topic ?? ""}>
                <option value="">All topics</option>
                {options.topics.map((item) => <option key={item.ref} value={item.ref}>{item.label}</option>)}
              </select>
            </div> : null}
          </div>
          {showMore ? <button className={styles.moreFilters} onClick={() => {
            setShowMore(false);
            requestAnimationFrame(() => requestAnimationFrame(() => {
              const results = document.getElementById("insight-results");
              if (!results) return;
              const headerBottom = document.querySelector(".shell > header")?.getBoundingClientRect().bottom ?? 0;
              window.scrollTo({ top: window.scrollY + results.getBoundingClientRect().top - Math.max(0, headerBottom) - 16, behavior: "auto" });
              results.focus({ preventScroll: true });
            }));
          }} type="button">Show articles ↓</button> : null}
        </>
      ) : null}
      {isFiltered ? <button className={styles.clearFilters} onClick={() => { setCurrent({}); setTerm(""); setOnlySources(false); router.push("/insights", { scroll: false }); }} type="button">Clear all</button> : null}
    </div>
  );
}
