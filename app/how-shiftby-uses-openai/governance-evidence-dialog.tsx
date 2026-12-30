import Image from "next/image";
import { useState } from "react";
import { useEvidenceDialog } from "./use-evidence-dialog";
import { views } from "./governance-views";
import styles from "./governance-evidence-dialog.module.css";

export default function GovernanceDialog({ onClose }: { onClose: () => void }) {
  const dialog = useEvidenceDialog(onClose);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const current = views[index];
  const ratio = current.image.width / current.image.height;

  function selectView(next: number) {
    setIndex(next);
    setZoom(1);
  }

  return (
    <dialog {...dialog.dialogProps} className={styles.viewer} aria-labelledby="governance-view-title">
      <div className={styles.bar}>
        <strong id="governance-view-title">Research and governance</strong>
        <button type="button" onClick={dialog.close}>Close</button>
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
  );
}
