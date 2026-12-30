import { useState } from "react";
import { useEvidenceDialog } from "./use-evidence-dialog";
import { views, Capture } from "./product-captures";
import styles from "./product-views-dialog.module.css";

export default function ProductDialog({ onClose }: { onClose: () => void }) {
  const dialog = useEvidenceDialog(onClose);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const current = views[index];
  const draft = views[2];

  return (
    <dialog {...dialog.dialogProps} className={styles.viewer} aria-labelledby="views-title">
      <div className={styles.bar}>
        <strong id="views-title">Product views</strong>
        <button type="button" onClick={dialog.close}>Close</button>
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
  );
}
