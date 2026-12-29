"use client";

import { useRef, useState, type ReactNode } from "react";
import { EvidenceViewer } from "../capabilities/evidence-viewer";
import styles from "./business-value.module.css";

type TriggerProps = {
  title: string;
  preview: ReactNode;
  children: ReactNode;
};

export function Enlarge({
  title,
  preview,
  children,
  src,
  alt,
}: TriggerProps & { src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={styles.preview}
        aria-label={`Enlarge ${title}`}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {preview}
      </button>
      {open && (
        <EvidenceViewer
          title={title}
          src={src}
          alt={alt}
          onClose={() => setOpen(false)}
        >
          <div className={styles.explanation}>{children}</div>
        </EvidenceViewer>
      )}
    </>
  );
}

export function Details({
  title,
  preview,
  children,
  graphic = false,
}: TriggerProps & { graphic?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className={graphic ? styles.preview : styles.action}
        aria-haspopup="dialog"
        onClick={() => {
          ref.current?.showModal();
          ref.current?.scrollTo(0, 0);
        }}
      >
        {preview}
      </button>
      <dialog className={styles.dialog} aria-label={title} ref={ref}>
        <div className={styles.bar}>
          <button type="button" onClick={() => ref.current?.close()}>
            Close ×
          </button>
        </div>
        <h3>{title}</h3>
        {children}
      </dialog>
    </>
  );
}
