"use client";

import { useEffect } from "react";

function focusSection(target: HTMLElement, focus = true) {
  if (focus) target.focus({ preventScroll: true });
  // Keep the section label above the focused heading visible below the header.
  const scrollTarget = target.closest("section") ?? target;
  const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
  window.scrollTo({
    top: window.scrollY + scrollTarget.getBoundingClientRect().top - headerHeight - 8,
    behavior: "instant"
  });
}

export function SectionHistory() {
  useEffect(() => {
    const path = location.pathname;
    let frame = 0;
    function restore() {
      cancelAnimationFrame(frame);
      // The source panel restores its own trigger and disclosure state.
      if (location.pathname !== path || history.state?.insightReturn) return;
      const id = location.hash
        ? document.getElementById(location.hash.slice(1))?.getAttribute("aria-labelledby")
        : "practice-title";
      const target = id && document.getElementById(id);
      if (target) frame = requestAnimationFrame(() => focusSection(target));
    }
    window.addEventListener("popstate", restore);
    // On a direct link, align the section without moving keyboard focus to its heading.
    if (["#governance-work", "#chatgpt-plugin", "#knowledge"].includes(location.hash)) {
      const id = document.getElementById(location.hash.slice(1))?.getAttribute("aria-labelledby");
      const title = id && document.getElementById(id);
      if (title) frame = requestAnimationFrame(() => focusSection(title, false));
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", restore);
    };
  }, []);
  return null;
}

export default function FocusAnchor({ href, targetId, children, className }: {
  href: string;
  targetId: string;
  children: React.ReactNode;
  className?: string;
}) {
  return <a className={className} href={href} onClick={(event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    if (location.hash !== href) history.pushState(null, "", href);
    focusSection(target);
  }}>{children}</a>;
}
