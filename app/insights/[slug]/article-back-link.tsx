"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { libraryReturnKey } from "../source-entry-link";
import styles from "./article.module.css";

export default function ArticleBackLink() {
  const [href, setHref] = useState("/insights");
  const pathname = usePathname();
  useEffect(() => {
    const pending = sessionStorage.getItem(libraryReturnKey);
    if (pending) {
      sessionStorage.removeItem(libraryReturnKey);
      try {
        const visit = JSON.parse(pending) as { articlePath: string; libraryHref: string };
        if (visit.articlePath === pathname && /^\/insights(?:\?|$)/.test(visit.libraryHref)) {
          history.replaceState({ ...history.state, insightLibraryReturn: visit.libraryHref }, "", location.href);
        }
      } catch { /* Ignore an obsolete return marker. */ }
    }
    const restore = () => {
      const saved = history.state?.insightLibraryReturn;
      setHref(typeof saved === "string" && /^\/insights(?:\?|$)/.test(saved) ? saved : "/insights");
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [pathname]);
  return <Link prefetch={false} className={styles.backLink} href={href}>← Back to Insights</Link>;
}
