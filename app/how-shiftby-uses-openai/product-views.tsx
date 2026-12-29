"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import meaning from "./screens/meaning.png";
import discovery from "./screens/discovery.png";
import article from "./screens/article.jpg";
import evidence from "./screens/context.jpg";
import styles from "./product-views.module.css";

const views = [
  { image: meaning, ratio: 880/600, label: "Meaning", crop: styles.meaning, description: "Inspiral links a Bounded AI passage to claims, propositions and conditions." },
  { image: discovery, ratio: 1, label: "Clusters", crop: styles.discovery, description: "Inspiral groups 25 Bounded AI clusters under Explain." },
  { image: article, ratio: 1370/900, label: "Article", crop: styles.article, description: "“An AI result can sound right to someone who knows the field and still be unsuitable for the enterprise process it is meant to support.”" },
  { image: evidence, ratio: 1190/930, label: "Evidence", crop: styles.evidence, description: "ContentStudio links the draft to ShiftBy’s Bounded AI source." },
];

function Capture({ view }: { view: typeof views[number] }) {
  return <span className={view.crop}><Image src={view.image} alt="" unoptimized /></span>;
}

export default function ProductViews() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const current = views[index];
  const [passage, clusters, draft, source] = views;

  return (
    <figure className={styles.figure} id="contentstudio-title">
      <button type="button" className={styles.preview} aria-haspopup="dialog"
        aria-label="Enlarge product views for Bounded AI in Inspiral and ContentStudio"
        onClick={() => {
          setIndex(0);
          setZoom(1);
          dialog.current?.showModal();
          dialog.current?.scrollTo(0, 0);
        }}>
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
        <span className={styles.expand}>Enlarge product views&nbsp;<span aria-hidden="true">↗</span></span>
      </button>
      <figcaption>
        <span>ContentStudio links the draft to its source. </span>
        After six checks pass, <strong>an editor decides whether to publish.</strong>
      </figcaption>
      <dialog ref={dialog} className={styles.viewer} aria-labelledby="views-title">
        <div className={styles.bar}>
          <strong id="views-title">Product views</strong>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <div className={styles.tools}>
          <select aria-label="Product view" value={index} onChange={event => {
            setIndex(Number(event.target.value));
            setZoom(1);
          }}>
            {views.map(({label}, i) => <option value={i} key={label}>{label}</option>)}
          </select>
          <div className={styles.zoom}>
            <button type="button" aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom - 1)}>−</button>
            <button type="button" aria-label="Fit image" onClick={() => setZoom(1)}>Fit</button>
            <button type="button" aria-label="Zoom in" disabled={zoom === 4} onClick={() => setZoom(zoom + 1)}>+</button>
          </div>
        </div>
        <div key={index} className={styles.scroll} role="region" tabIndex={0}
          aria-label={current.label + " at " + zoom * 100 + "%"} aria-describedby="view-description">
          <div style={{ width: zoom * 100 + "%", maxWidth: zoom * 56 * current.ratio + "dvh" }}><Capture view={current} /></div>
        </div>
        <div id="view-description" aria-live="polite">
          {current === draft && <strong className={styles.articleTitle}>Why a Plausible AI Result Can Be Wrong for the Job</strong>}
          {current.description}
        </div>
      </dialog>
    </figure>
  );
}
