"use client";

import { useLayoutEffect, useRef, useState } from "react";

// Mount enlarged screenshots and controls only while their viewer is in use.
export function useEvidenceDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (open && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  return {
    open,
    show: () => setOpen(true),
    close: () => ref.current?.close(),
    dialogProps: { ref, onClose: () => setOpen(false) },
  };
}
