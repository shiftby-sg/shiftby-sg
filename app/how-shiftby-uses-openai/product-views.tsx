"use client";

import { lazy, Suspense, useState } from "react";
import styles from "./product-views.module.css";
import { views, Capture } from "./product-captures";

const ProductDialog = lazy(() => import("./product-views-dialog"));

export default function ProductViews() {
  const [passage, clusters, draft, source] = views;
  const [open, setOpen] = useState(false);

  return (
    <figure className={styles.figure} id="contentstudio-title">
      <button type="button" className={styles.preview} aria-haspopup="dialog"
        onClick={() => setOpen(true)}>
        <span className={styles.canvas} aria-hidden="true">
          <span className={styles.brand}>Inspiral · Bounded AI</span>
          <span>Meaning</span>
          <span className={styles.arrow}>→</span>
          <span className={styles.clusterLabel}>Knowledge Discovery</span>
          <Capture view={passage} />
          <span className={styles.down}>↓</span>
          <Capture view={clusters} />
          <span className={styles.card}>
            <span className={styles.strip}>
              <span>ContentStudio · Article</span>
              <span>✓ 6 checks passed</span>
            </span>
            <span className={styles.split}><Capture view={draft} /><Capture view={source} /></span>
          </span>
        </span>
        <span className={styles.expand}>Enlarge product views <span aria-hidden="true">⤢</span></span>
      </button>
      <figcaption>
        <span>ContentStudio links the draft to its source. </span>
        After six checks pass, <strong>an editor decides whether to publish.</strong>
      </figcaption>
      {open && (
        <Suspense fallback={<span role="status" style={{ position: "absolute" }}>Loading…</span>}>
          <ProductDialog onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </figure>
  );
}
