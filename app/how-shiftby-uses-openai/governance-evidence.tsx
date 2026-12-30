"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import space from "./screens/inspiral-space.webp";
import dashboard from "./screens/rmf-dashboard.webp";
import graph from "./screens/rmf-graph.webp";
import styles from "./governance-evidence.module.css";

const views = [
  { image: space, name: "ChatGPT Spaces", description: "Selected Inspiral documents covering agent architecture, governance, product design and standards." },
  { image: dashboard, name: "RMF Dashboard", description: "ShiftBy tracks 72 control objectives, 25 registered assets and 5 evidence sources in its own dashboard." },
  { image: graph, name: "Governance Graph", description: "ShiftBy’s graph links owners to existing and proposed controls for AI use." },
];

export default function GovernanceEvidence() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const current = views[index];
  const ratio = current.image.width / current.image.height;

  function selectView(next: number) {
    setIndex(next);
    setZoom(1);
  }

  return <figure className={styles.figure}>
    <button className={styles.preview} type="button" aria-haspopup="dialog"
      aria-label="Enlarge views of ChatGPT Spaces and ShiftBy governance"
      onClick={() => {
        selectView(0);
        dialog.current?.showModal();
        dialog.current?.scrollTo(0, 0);
      }}>
      <span className={styles.blend} aria-hidden="true">
        <span className={styles.space}>
          {/* Original Space heading and document titles, without modification dates. */}
          {[108, 242, 396, 550, 703].map(top => (
            <span key={top}><Image src={space} alt="" unoptimized style={{ marginTop: -top / space.width * 100 + "%" }} /></span>
          ))}
        </span>
        <span className={styles.workbench}>
          <strong>ShiftBy RMF · Governance</strong>
          <span className={styles.metrics}><Image src={dashboard} alt="" unoptimized /></span>
          <span className={styles.graph}><Image src={graph} alt="" unoptimized /></span>
        </span>
      </span>
      <span className={styles.enlarge}>Enlarge views <span aria-hidden="true">⤢</span></span>
    </button>
    <dialog ref={dialog} className={styles.viewer} aria-labelledby="governance-view-title">
      <div className={styles.bar}>
        <strong id="governance-view-title">Research and governance</strong>
        <button type="button" onClick={() => dialog.current?.close()}>Close</button>
      </div>
      <div className={styles.tools}>
        <select aria-label="Governance view" value={index} onChange={event => selectView(Number(event.target.value))}>
          {views.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}
        </select>
        <div className={styles.zoom}>
          <button type="button" aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom - .5)}>−</button>
          <button type="button" aria-label="Fit image" onClick={() => setZoom(1)}>Fit</button>
          <button type="button" aria-label="Zoom in" disabled={zoom === 4} onClick={() => setZoom(zoom + .5)}>+</button>
        </div>
      </div>
      <div key={index} className={styles.scroll} style={{ aspectRatio: ratio / zoom }} role="region" tabIndex={0}
        aria-label={current.name + " at " + zoom * 100 + "%"} aria-describedby="governance-description">
        <Image src={current.image} alt={current.name} unoptimized
          style={{ width: zoom * 100 + "%", maxWidth: zoom * ratio * 100 + "cqh" }} />
      </div>
      <div id="governance-description" aria-live="polite">{current.description}</div>
    </dialog>
  </figure>;
}
