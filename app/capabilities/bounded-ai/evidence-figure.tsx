"use client";

import Image from "next/image";
import { useState } from "react";
import { EvidenceViewer } from "../evidence-viewer";
import styles from "./bounded-ai.module.css";

type EvidenceProps = { src: string; alt: string; title: string; className?: string };

export function EvidenceFigure({ src, alt, title, className }: EvidenceProps) {
  const [open, setOpen] = useState(false);
  const approval = src === "/governance/article-quality-and-approval.webp";
  const image = <Image src={src} alt={alt} width={approval ? 3102 : 3440} height={approval ? 1544 : 1180} sizes="(max-width: 720px) 92vw, 42vw" />;

  return (
    <figure className={styles.evidenceFigure}>
      <button type="button" className={className} aria-haspopup="dialog" aria-label={`Enlarge ${title}`}
        onClick={() => setOpen(true)}>
        {image}
        <span className={styles.enlarge}>Enlarge <span aria-hidden="true">⤢</span></span>
      </button>
      {open && <EvidenceViewer title={title} src={src} alt={alt} onClose={() => setOpen(false)}>
        <p>{alt}</p>
      </EvidenceViewer>}
    </figure>
  );
}
