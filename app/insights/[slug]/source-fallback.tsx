"use client";

import { useEffect, useState } from "react";
import styles from "./article.module.css";

export default function SourceFallback() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(location.hash === "#sources");
    update();
    addEventListener("hashchange", update);
    addEventListener("popstate", update);
    return () => { removeEventListener("hashchange", update); removeEventListener("popstate", update); };
  }, []);
  if (!visible) return null;
  return <section className={styles.sourceFallback} id="sources"><h2>No public source record is available for this article</h2><p>The article remains available to read.</p><a href={location.pathname}>Read article →</a></section>;
}
