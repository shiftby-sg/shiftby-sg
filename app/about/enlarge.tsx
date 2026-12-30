"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import styles from "./about.module.css";

const EvidenceViewer = dynamic(() =>
  import("../capabilities/evidence-viewer").then((module) => module.EvidenceViewer)
);

export function Enlarge({ src, alt, title }: { src: string; alt: string; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={styles.enlarge} aria-haspopup="dialog"
        aria-label={`Enlarge ${title}`} onClick={() => setOpen(true)}>
        Enlarge <span aria-hidden="true">⤢</span>
      </button>
      {open && (
        <EvidenceViewer src={src} alt={alt} title={title} onClose={() => setOpen(false)}>
          {null}
        </EvidenceViewer>
      )}
    </>
  );
}
