"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./article.module.css";

export default function ContextDetails({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const details = ref.current;
    const rail = details?.parentElement;
    const layout = rail?.parentElement;
    if (!details || !rail || !layout) return;
    let previousSide: boolean | undefined;
    let stackedOpen = details.open;
    let frame = 0;
    const update = () => {
      const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const gap = parseFloat(getComputedStyle(layout).columnGap) || 0;
      const side = layout.clientWidth >= 72 * rootSize + gap;
      const summary = details.querySelector("summary");
      const active = document.activeElement;
      const summaryFocused = active === summary;
      const contentFocused = active instanceof HTMLElement && details.contains(active) && !summaryFocused;
      rail.dataset.side = String(side);
      details.dataset.side = String(side);
      if (side !== previousSide) {
        if (side) {
          stackedOpen = details.open;
          details.open = true;
        } else if (previousSide !== undefined) {
          if (!stackedOpen && contentFocused) summary?.focus({ preventScroll: true });
          details.open = stackedOpen;
        }
        if (side && summaryFocused) {
          const target = details.querySelector<HTMLElement>('div a[href], div button, div input, div select, div textarea, div [tabindex="0"]');
          if (target) target.focus({ preventScroll: true });
          else {
            details.tabIndex = -1;
            details.focus({ preventScroll: true });
          }
        }
        previousSide = side;
      }
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const focused = document.activeElement;
        if (!(focused instanceof HTMLElement) || !details.contains(focused)) return;
        const rect = focused.getBoundingClientRect();
        const header = document.querySelector("header");
        const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
        const top = headerBottom + 16;
        const bottom = window.innerHeight - 16;
        if (rect.top < top || rect.bottom > bottom) {
          const delta = rect.height > bottom - top || rect.top < top
            ? rect.top - top
            : rect.bottom - bottom;
          window.scrollBy({ top: delta, behavior: "instant" });
        }
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(layout);
    observer.observe(document.documentElement);
    window.addEventListener("resize", update);
    return () => { observer.disconnect(); window.removeEventListener("resize", update); cancelAnimationFrame(frame); };
  }, []);
  return <details className={styles.contextDetails} ref={ref}><summary>Article context</summary><div>{children}</div></details>;
}
