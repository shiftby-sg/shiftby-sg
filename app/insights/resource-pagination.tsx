import Link from "next/link";

import { pageNumbers } from "@/lib/resource-pagination";
import type { ResourceFilters } from "@/lib/resource-taxonomy";
import { resourcesHref } from "@/lib/resource-urls";

import styles from "./resources.module.css";

export default function ResourcePagination({ current, totalPages, filters, q, sources }: {
  current: number;
  totalPages: number;
  filters: ResourceFilters;
  q: string;
  sources: boolean;
}) {
  return (
    <nav aria-label="Article result pages" className={styles.pagination}>
      {current > 1 ? <Link href={resourcesHref(filters, current - 1, q, sources)}>← Previous</Link> : <span aria-disabled="true" className={styles.pageDisabled}>← Previous</span>}
      <div className={styles.pageNumbers}>
        {pageNumbers(current, totalPages).map((item, index) => item === "ellipsis"
          ? <span aria-hidden="true" key={`gap-${index}`}>…</span>
          : <Link aria-current={item === current ? "page" : undefined} href={resourcesHref(filters, item, q, sources)} key={item}>{item}</Link>)}
      </div>
      <span className={styles.pageStatus}>Page {current} of {totalPages}</span>
      {current < totalPages ? <Link href={resourcesHref(filters, current + 1, q, sources)}>Next →</Link> : <span aria-disabled="true" className={styles.pageDisabled}>Next →</span>}
    </nav>
  );
}
