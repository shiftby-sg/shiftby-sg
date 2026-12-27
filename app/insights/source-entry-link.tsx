"use client";

import Link from "next/link";
import { useEffect } from "react";

export const returnKey = "insights-source-return";

export function SourceEntryLink({ href, id, children }: { href: string; id: string; children: React.ReactNode }) {
  return <Link href={href} id={id} onClick={() => sessionStorage.setItem(returnKey, JSON.stringify({ url: location.pathname + location.search, y: scrollY, id }))}>{children}</Link>;
}

export function RestoreSourceFocus() {
  useEffect(() => {
    const saved = sessionStorage.getItem(returnKey);
    if (!saved) return;
    sessionStorage.removeItem(returnKey);
    try {
      const state = JSON.parse(saved) as { url: string; y: number; id: string };
      if (location.pathname + location.search !== state.url) return;
      requestAnimationFrame(() => { window.scrollTo(0, state.y); document.getElementById(state.id)?.focus({ preventScroll: true }); });
    } catch { /* Ignore an obsolete return marker. */ }
  }, []);
  return null;
}
