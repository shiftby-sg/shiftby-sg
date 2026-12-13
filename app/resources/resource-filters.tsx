"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import type { ResourceFilters, TaxonomyLabel } from "@/lib/resource-taxonomy";

import styles from "./resources.module.css";

interface FilterOptions {
  categories: TaxonomyLabel[];
  enterprise: TaxonomyLabel[];
  topics: TaxonomyLabel[];
}

export default function ResourceFilterControls({ options, selected }: { options: FilterOptions; selected: ResourceFilters }) {
  const router = useRouter();
  const [current, setCurrent] = useState<ResourceFilters>(selected);
  const [showMore, setShowMore] = useState(Boolean(selected.enterprise || selected.topic));
  const { enterprise, topic } = selected;

  useEffect(() => { setCurrent(selected); }, [selected]);
  useEffect(() => {
    if (enterprise || topic) setShowMore(true);
  }, [enterprise, topic]);

  function changeFilter(key: keyof ResourceFilters, value: string) {
    const next = { ...current, [key]: value || undefined };
    setCurrent(next);
    if (value && (key === "enterprise" || key === "topic")) setShowMore(true);
    const query = new URLSearchParams();
    if (next.category) query.set("category", next.category);
    if (next.enterprise) query.set("enterprise", next.enterprise);
    if (next.topic) query.set("topic", next.topic);
    router.push(query.size ? `/resources?${query.toString()}` : "/resources", { scroll: false });
  }

  const isFiltered = Boolean(current.category || current.enterprise || current.topic);
  const hasAdvancedChoices = options.enterprise.length + options.topics.length > 0;

  return (
    <div aria-label="Filter resources" className={styles.filters} role="search">
      {options.categories.length ? <div className={styles.filterField}>
        <label htmlFor="resource-category">Article type</label>
        <select id="resource-category" onChange={(event) => changeFilter("category", event.target.value)} value={current.category ?? ""}>
          <option value="">All types</option>
          {options.categories.map((item) => <option key={item.ref} value={item.ref}>{item.label}</option>)}
        </select>
      </div> : null}
      {hasAdvancedChoices ? (
        <>
          <button aria-controls="resource-advanced-filters" aria-expanded={showMore} className={styles.moreFilters} onClick={() => setShowMore(!showMore)} type="button">
            <span aria-hidden="true">☷</span> {showMore ? "Fewer filters" : "More filters"}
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
        </>
      ) : null}
      {isFiltered ? <button className={styles.clearFilters} onClick={() => { setCurrent({}); router.push("/resources", { scroll: false }); }} type="button">Clear all</button> : null}
    </div>
  );
}
