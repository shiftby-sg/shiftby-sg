"use client";

import { DeferredImage } from "@/components/deferred-image";
import { useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import styles from "./organizational-memory.module.css";

const EvidenceViewer = dynamic(() => import("../evidence-viewer").then(m => m.EvidenceViewer));

export type Evidence = { src: string; alt: string; title: string; description: string };

export function EvidenceButton({ item, children }: { item: Evidence; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <>
    <figure className={styles.mediaFigure}>
      <button type="button" className={styles.mediaButton} aria-haspopup="dialog"
        onClick={() => setOpen(true)} aria-label={`Enlarge ${item.title}`}>
        {children ?? <DeferredImage src={item.src} alt={item.alt} width={900} height={620}
          sizes="(max-width: 720px) 92vw, 45vw" unoptimized />}
      </button>
      <figcaption>{item.title}</figcaption>
    </figure>
    {open && <EvidenceViewer {...item} onClose={() => setOpen(false)}>
      <p>{item.description}</p>
    </EvidenceViewer>}
  </>;
}
