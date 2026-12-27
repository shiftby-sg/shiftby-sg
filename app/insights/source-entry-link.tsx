"use client";

import Link from "next/link";
import { useEffect } from "react";

export const returnKey = "insights-source-return";

export function SourceEntryLink({ href, id, children }: { href: string; id: string; children: React.ReactNode }) {
  return <Link href={href} id={id} onClick={() => {
    const saved = JSON.stringify({ url: location.pathname + location.search, y: scrollY, id });
    sessionStorage.setItem(returnKey, saved);
    history.replaceState({ ...history.state, insightReturn: saved }, "", location.href);
  }}>{children}</Link>;
}

export function RestoreSourceFocus() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const restore = () => {
      const saved = history.state?.insightReturn ?? sessionStorage.getItem(returnKey);
      if (!saved) return;
      try {
        const state = JSON.parse(saved) as { url: string; y: number; id: string };
        if (location.pathname + location.search !== state.url) return;
        sessionStorage.removeItem(returnKey);
        clearTimeout(timer);
        timer = setTimeout(() => {
          window.scrollTo(0, state.y);
          document.getElementById(state.id)?.focus({ preventScroll: true });
        }, 80);
      } catch { sessionStorage.removeItem(returnKey); }
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => { clearTimeout(timer); window.removeEventListener("popstate", restore); };
  }, []);
  return null;
}
