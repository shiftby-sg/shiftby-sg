"use client";

import { useLayoutEffect, useRef } from "react";

// Open only once the on-demand viewer and its controls have mounted.
export function useEvidenceDialog(onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return {
    close: () => ref.current?.close(),
    dialogProps: { ref, onClose },
  };
}
