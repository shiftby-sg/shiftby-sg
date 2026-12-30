"use client";

import Image from "next/image";
import { lazy, Suspense, useState } from "react";
import styles from "./governance-evidence.module.css";
import { views } from "./governance-views";

const GovernanceDialog = lazy(() => import("./governance-evidence-dialog"));

export default function GovernanceEvidence() {
  const [open, setOpen] = useState(false);

  return <figure className={styles.figure}>
    <button className={styles.preview} type="button" aria-haspopup="dialog"
      onClick={() => setOpen(true)}>
      <span className={styles.blend} aria-hidden="true">
        <span className={styles.space}>
          {/* Original Space heading and document titles, without modification dates. */}
          {[108, 242, 396, 550, 703].map(top => (
            <span key={top}><Image src={views[0].image} alt="" unoptimized style={{ marginTop: -top / views[0].image.width * 100 + "%" }} /></span>
          ))}
        </span>
        <span className={styles.workbench}>
          <strong>ShiftBy RMF · Governance</strong>
          <span className={styles.metrics}><Image src={views[1].image} alt="" unoptimized /></span>
          <span className={styles.graph}><Image src={views[2].image} alt="" unoptimized /></span>
        </span>
      </span>
      <span className={styles.enlarge}>Enlarge views <span aria-hidden="true">⤢</span></span>
    </button>
    {open && (
      <Suspense fallback={<span role="status" style={{ position: "absolute" }}>Loading…</span>}>
        <GovernanceDialog onClose={() => setOpen(false)} />
      </Suspense>
    )}
  </figure>;
}
