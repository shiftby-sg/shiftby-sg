"use client";

import { useState } from "react";
import { EvidenceViewer } from "../capabilities/evidence-viewer";
import styles from "./about.module.css";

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
