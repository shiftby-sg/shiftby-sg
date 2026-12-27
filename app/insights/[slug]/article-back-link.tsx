"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { libraryReturnKey } from "../source-entry-link";
import styles from "./article.module.css";

export default function ArticleBackLink() {
  const [href, setHref] = useState("/insights");
  useEffect(() => {
    const saved = sessionStorage.getItem(libraryReturnKey);
    if (saved?.startsWith("/insights?") || saved === "/insights") setHref(saved);
  }, []);
  return <Link className={styles.backLink} href={href} onClick={() => sessionStorage.removeItem(libraryReturnKey)}>← Back to Insights</Link>;
}
