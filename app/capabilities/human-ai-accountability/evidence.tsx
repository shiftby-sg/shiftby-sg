"use client";

import Image from "next/image";
import { useState } from "react";
import { EvidenceViewer } from "../evidence-viewer";
import styles from "./accountability.module.css";

const evidence = {
  knowledge: {
    title: "Knowledge review",
    src: "/governance/human-review.webp",
    width: 1390, height: 1495,
    alt: "Model assessment with an empty human decision form.",
    caption: "Model assessment complete. Human decision pending.",
    summary: "The model assessed the statement. The reviewer has yet to record a decision.",
    finding: "The model found the statement faithful to the source but questioned its classification.",
    detail: "The reviewer can explain the decision and approve or reject the item."
  },
  publication: {
    title: "Publication approval",
    src: "/governance/article-quality-and-approval.webp",
    width: 3102, height: 1544,
    alt: "Six passed quality checks and a publication panel awaiting source disclosure and approval.",
    caption: "Six checks passed. Human approval pending.",
    summary: "All six checks passed. A person still needs to decide whether to publish.",
    finding: "Six checks passed — meaning, facts, responsible AI, editorial quality, title and source grounding.",
    detail: "The source disclosure box is unchecked. Publication approval is pending."
  }
};

export function Evidence({ kind }: { kind: keyof typeof evidence }) {
  const [open, setOpen] = useState(false);
  const { title, src, alt, width, height, caption, summary, finding, detail } = evidence[kind];
  const screenshot = <Image unoptimized {...{ src, alt, width, height }} />;
  return (
    <div>
      <h3>{title}</h3>
      <button className={styles.preview} aria-haspopup="dialog" aria-label={`Enlarge ${title}`}
        aria-describedby={`${kind}-status`} onClick={() => setOpen(true)}>
        <span className={styles[kind]}>{screenshot}</span>
        <span className={styles.meta}><span id={`${kind}-status`}>{caption}</span><b>Enlarge <span aria-hidden="true">⤢</span></b></span>
      </button>
      {open && <EvidenceViewer title={title} src={src} alt={alt} onClose={() => setOpen(false)}>
        <p>{summary}</p>
        <p className={styles.takeaway}>{finding}</p>
        <p className={styles.note}>{detail}</p>
      </EvidenceViewer>}
    </div>
  );
}
