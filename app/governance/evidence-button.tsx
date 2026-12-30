"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

const GovernanceDialog = dynamic(() => import("./governance-dialog"));

type Props = {
  name: string;
  className?: string;
  label?: string;
  children: ReactNode;
};

export function EvidenceButton({ name, className, label, children }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} aria-label={label}
        aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && createPortal(
        <GovernanceDialog open={name} onClose={() => setOpen(false)} />,
        document.body
      )}
    </>
  );
}
