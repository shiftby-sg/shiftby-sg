"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import styles from "./evidence-viewer.module.css";

type ViewerProps = {
  title: string;
  src: string;
  alt: string;
  onClose: () => void;
  children: ReactNode;
};

export function EvidenceViewer({ title, src, alt, onClose, children }: ViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function close() {
    dialog.current?.close();
    onClose();
  }

  return createPortal(
    <dialog ref={dialog} className={styles.viewer} aria-label={title} onCancel={event => { event.preventDefault(); close(); }}>
      <div className={styles.controls}>
        <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          {zoom ? "Fit" : "Zoom in"}
        </button>
        <button type="button" onClick={close}>Close ×</button>
      </div>
      <h3>{title}</h3>
      <div className={styles.imageScroll} tabIndex={0} data-zoom={zoom} role="region"
        aria-label="Evidence image. Scroll to inspect details when zoomed.">
        <Image unoptimized src={src} alt={alt} width={1400} height={1000} />
      </div>
      {children}
      <a href={src} target="_blank" rel="noreferrer">View original size ↗</a>
    </dialog>,
    document.body
  );
}
