"use client";

import styles from "./article.module.css";

export default function ArticleSourceEnd() {
  return <div className={styles.sourceEnd}>
    <span>Article sources</span>
    <button className={styles.lineageTrigger} onClick={(event) => window.dispatchEvent(new CustomEvent("open-article-sources", { detail: event.currentTarget }))} type="button">
      View source references →
    </button>
  </div>;
}
