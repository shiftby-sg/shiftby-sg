"use client";
import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { articleChecks } from "@/content/article-checks";
import { base, media } from "./governance-media";
import styles from "./governance.module.css";

const mediaSize: Record<string, [number, number]> = {
 wheel: [520, 520], memory: [726, 614], cluster: [1474, 930], lineage: [3158, 1646], ready: [3440, 1180],
 held: [3440, 1180], review: [1390, 1495], publish: [1070, 220],
 performance: [2845, 1625]
};
function PublicationEvidence() {
 return <div className={styles.publication}>
  <h3>6 quality checks passed</h3>
  <ul>
   {articleChecks.map(([name, question]) => (
    <li key={name}><span aria-hidden="true">✓</span><div><strong>{name}</strong>{question}</div></li>
   ))}
  </ul>
  <p>{media.publish[2]}</p>
  <Image unoptimized loading="eager" src={base + media.publish[0]} width={mediaSize.publish[0]} height={mediaSize.publish[1]}
   alt="Ready for your approval. Source disclosure is unchecked and Approve & publish is disabled." />
  <a href={base + "article-quality-and-approval.webp"} target="_blank" rel="noopener noreferrer">
   View full article screenshot <span aria-hidden="true">↗</span>
  </a>
 </div>;
}

export default function GovernanceDialog({ open, onClose }: { open: string; onClose: () => void }) {
 const dialog = useRef<HTMLDialogElement>(null);
 const viewer = useRef<HTMLDivElement>(null);
 const [zoomed, setZoomed] = useState(false);
 const canZoom = open === "review" || open === "wheel" || open === "lineage" || open === "performance" || open === "cluster" || open === "memory";
 const workflow = open === "held" || open === "ready";

 useLayoutEffect(() => {
  const el = dialog.current;
  if (!el) return;
  if (!el.open) {
   el.showModal();
   el.scrollTop = 0;
  }
  // The workflow outcomes sit at the right edge.
  const image = viewer.current;
  if (image) {
   if (open === "wheel" && zoomed) {
    image.scrollTop = (image.scrollHeight - image.clientHeight) / 2;
    image.scrollLeft = (image.scrollWidth - image.clientWidth) / 2;
    return;
   }
   image.scrollTop = 0;
   image.scrollLeft = workflow ? image.scrollWidth : 0;
  }
 }, [open, workflow, zoomed]);
 function close() {
  dialog.current?.close();
  onClose();
 }
 return ( <dialog ref={dialog} className={styles.dialog} data-wheel={open === "wheel"} data-publication={open === "publish"} onCancel={event => {
   event.preventDefault();
   close();
  }} aria-label={open ? media[open]?.[1] : "Evidence view"}>
  {open && media[open] && <>
   <div className={styles.dialogHeader}>
    <h2>{media[open][1]}</h2>
    <button type="button" className={styles.close} onClick={() => close()} aria-label="Close enlarged view">×</button>
   </div>
   {open === "publish" ? <PublicationEvidence /> : <>
   {open !== "wheel" && <p>{media[open][2]}</p>}
   {canZoom && <button className={styles.zoom} type="button" onClick={() => setZoomed(!zoomed)}>{zoomed ? "Fit image" : "Zoom in"}</button>}
   {open === "review" && zoomed && <button className={styles.zoom} type="button" onClick={() => {
    const image = viewer.current;
    if (image) {
     image.scrollTo(0, image.scrollHeight);
     image.focus({ preventScroll: true });
     image.scrollIntoView({ block: "end" });
    }
   }}>Show review form</button>}
   {open !== "wheel" && (!canZoom || zoomed) && <p className={styles.swipeHint} data-workflow={workflow || zoomed}>Scroll the image to inspect the details.</p>}
   <div ref={viewer} className={styles.enlarged} data-workflow={workflow} data-scale={canZoom ? zoomed ? "detail" : "fit" : undefined} tabIndex={0} aria-label={open === "wheel" ? "Governance wheel" : "Evidence image"}>
    <Image loading="eager" unoptimized src={base+media[open][0]} width={mediaSize[open][0]} height={mediaSize[open][1]} alt={media[open][open === "wheel" ? 2 : 1]}/>
   </div>
   </>}
  </>}
 </dialog>);
}
