"use client";

import Link from "next/link";
import { useEffect } from "react";

export const returnKey = "insights-source-return";
export const libraryReturnKey = "insights-library-return";

function saveLibraryReturn(articleHref: string) {
  sessionStorage.setItem(libraryReturnKey, JSON.stringify({
    articlePath: new URL(articleHref, location.origin).pathname,
    libraryHref: location.pathname + location.search
  }));
}

export function InsightsArticleLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} onClick={() => saveLibraryReturn(href)}>{children}</Link>;
}

export function SourceEntryLink({ href, id, children, className }: { href: string; id: string; children: React.ReactNode; className?: string }) {
  return <Link className={className} href={href} id={id} onClick={(event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    saveLibraryReturn(href);
    const saved = JSON.stringify({
      url: location.pathname + location.search + location.hash,
      articlePath: new URL(href, location.origin).pathname,
      y: scrollY,
      id,
      openDetails: [...document.querySelectorAll<HTMLElement>("main details")].map((details, index) => details.hasAttribute("open") ? index : -1).filter((index) => index >= 0)
    });
    sessionStorage.setItem(returnKey, saved);
    history.replaceState({ ...history.state, insightReturn: saved }, "", location.href);
  }}>{children}</Link>;
}

export function RestoreSourceFocus() {
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let frame = 0;
    let userMovedFocus = false;
    let pendingRestore = false;
    let stopFocusWatch: (() => void) | undefined;
    const yieldToUser = () => {
      userMovedFocus = true;
      pendingRestore = false;
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      timers.length = 0;
      stopFocusWatch?.();
      stopFocusWatch = undefined;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        yieldToUser();
        return;
      }
      if (event.key !== "Tab" || !pendingRestore) return;
      userMovedFocus = true;
      pendingRestore = false;
      frame = requestAnimationFrame(() => {
        const selected = document.activeElement;
        if (!(selected instanceof HTMLElement) || selected === document.body) return;
        stopFocusWatch?.();
        let watchFrame = 0;
        const keepSelectedVisible = () => {
          if (document.activeElement !== selected) return;
          const rect = selected.getBoundingClientRect();
          const headerBottom = selected.closest("header") ? 0 : document.querySelector<HTMLElement>("header")?.getBoundingClientRect().bottom ?? 0;
          if (rect.top < headerBottom + 12 || rect.bottom > innerHeight - 12) selected.scrollIntoView({ block: "center", behavior: "instant" });
        };
        const onScroll = () => {
          cancelAnimationFrame(watchFrame);
          watchFrame = requestAnimationFrame(keepSelectedVisible);
        };
        stopFocusWatch = () => {
          window.removeEventListener("scroll", onScroll);
          cancelAnimationFrame(watchFrame);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        keepSelectedVisible();
        timers.push(setTimeout(keepSelectedVisible, 250), setTimeout(() => {
          keepSelectedVisible();
          stopFocusWatch?.();
          stopFocusWatch = undefined;
        }, 900));
      });
    };
    const restore = () => {
      stopFocusWatch?.();
      stopFocusWatch = undefined;
      userMovedFocus = false;
      pendingRestore = false;
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      timers.length = 0;
      const saved = history.state?.insightReturn ?? sessionStorage.getItem(returnKey);
      if (!saved) return;
      try {
        const state = JSON.parse(saved) as { url: string; y: number; id: string; openDetails?: number[] };
        if (location.pathname + location.search + location.hash !== state.url) return;
        sessionStorage.removeItem(returnKey);
        pendingRestore = true;
        document.querySelectorAll<HTMLDetailsElement>("main details").forEach((details, index) => {
          details.open = state.openDetails?.includes(index) ?? false;
        });
        timers.push(setTimeout(() => {
          if (userMovedFocus) return;
          const target = document.getElementById(state.id);
          if (!target) return;
          // Finish scrolling before focus so global smooth scrolling cannot move the link away.
          window.scrollTo({ top: state.y, left: 0, behavior: "instant" });
          const ensureVisible = () => {
            const rect = target.getBoundingClientRect();
            const headerBottom = document.querySelector<HTMLElement>("header")?.getBoundingClientRect().bottom ?? 0;
            if (rect.top < Math.max(0, headerBottom) + 12 || rect.bottom > innerHeight - 12) target.scrollIntoView({ block: "center", behavior: "instant" });
          };
          // Let any final history scroll offset settle before giving the link focus.
          frame = requestAnimationFrame(() => {
            if (userMovedFocus) return;
            ensureVisible();
            target.focus({ preventScroll: true });
            const keepFocusVisible = () => {
              if (document.activeElement === target) ensureVisible();
            };
            timers.push(setTimeout(keepFocusVisible, 250), setTimeout(() => {
              keepFocusVisible();
              pendingRestore = false;
            }, 800));
          });
        }, 80));
      } catch { sessionStorage.removeItem(returnKey); }
    };
    restore();
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("wheel", yieldToUser, { passive: true, capture: true });
    window.addEventListener("touchstart", yieldToUser, { passive: true, capture: true });
    window.addEventListener("pointerdown", yieldToUser, true);
    window.addEventListener("popstate", restore);
    return () => {
      yieldToUser();
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("wheel", yieldToUser, true);
      window.removeEventListener("touchstart", yieldToUser, true);
      window.removeEventListener("pointerdown", yieldToUser, true);
      window.removeEventListener("popstate", restore);
    };
  }, []);
  return null;
}
