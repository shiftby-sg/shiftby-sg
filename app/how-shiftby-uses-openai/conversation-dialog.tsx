import Image from "next/image";
import { useState } from "react";
import { useEvidenceDialog } from "./use-evidence-dialog";
import { views } from "./conversation-views";
import s from "./conversation-dialog.module.css";

export default function ConversationDialog({ onClose }: { onClose: () => void }) {
  const dialog = useEvidenceDialog(onClose);
  const [selected, select] = useState(0);
  const [zoom, setZoom] = useState(1);
  const view = views[selected];
  const ratio = view.image.width / view.image.height;

  function showView(index: number) {
    select(index);
    setZoom(1);
  }

  return (
    <dialog {...dialog.dialogProps} className={s.dialog} aria-label="Bounded AI conversation">
      <div className={s.controls}>
        {views.map(({ label }, i) => (
          <button key={label} type="button" aria-pressed={selected === i} onClick={() => showView(i)}>{label}</button>
        ))}
        <button type="button" onClick={dialog.close}>Close</button>
      </div>
      <div key={view.label} className={s.scroll} tabIndex={0} role="region"
        style={{ aspectRatio: ratio / zoom }} aria-label={view.label + " at " + zoom * 100 + "%"}
        aria-describedby="conversation-description">
        <Image src={view.image} alt={view.alt} unoptimized
          style={{ width: zoom * 100 + "%", maxWidth: zoom * ratio * 100 + "cqh" }} />
      </div>
      <div className={s.zoom}>
        <button type="button" aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom - .5)}>−</button>
        <button type="button" aria-label="Fit image" onClick={() => setZoom(1)}>Fit</button>
        <button type="button" aria-label="Zoom in" disabled={zoom === 4} onClick={() => setZoom(zoom + .5)}>+</button>
      </div>
      <div id="conversation-description" aria-live="polite">{view.caption}</div>
    </dialog>
  );
}
