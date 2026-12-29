"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./article.module.css";

export default function ContextDetails({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const media = matchMedia("(min-width: 64.001rem)");
    const update = () => { if (ref.current) ref.current.open = media.matches; };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return <details className={styles.contextDetails} ref={ref}><summary>Article context</summary><div>{children}</div></details>;
}
