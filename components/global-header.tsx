"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { BrandLogo } from "@/components/BrandLogo";
import { contactCta, primaryNavLinks, siteTitle } from "@/lib/site-data";

import styles from "./global-header.module.css";

const capabilityLinks = [
  { href: "/capabilities", label: "All capabilities" },
  { href: "/capabilities/organizational-memory", label: "Organizational Memory" },
  { href: "/capabilities/bounded-ai", label: "Bounded AI" },
  { href: "/capabilities/human-ai-accountability", label: "Human–AI Accountability" }
];

export function GlobalHeader() {
  const pathname = usePathname();
  const contactHref = pathname === "/contact" ? "#contact-options" : contactCta.href;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [compact, setCompact] = useState(true);
  const row = useRef<HTMLDivElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const capabilityMenu = useRef<HTMLDetailsElement>(null);
  const mobileNav = useRef<HTMLElement>(null);

  useEffect(() => {
    const inner = row.current;
    if (!inner) return;
    const brand = inner.querySelector<HTMLElement>(`.${styles.brand}`);
    const nav = inner.querySelector<HTMLElement>(`.${styles.nav}`);
    const actions = inner.querySelector<HTMLElement>(`.${styles.actions}`);
    if (!brand || !nav || !actions) return;

    // Keep the full row measurable as fonts load or the user changes text size.
    const observer = new ResizeObserver(() => {
      const height = inner.parentElement?.getBoundingClientRect().height;
      if (height) document.documentElement.style.setProperty("--site-header-height", `${height}px`);
      const style = getComputedStyle(inner);
      const available = inner.getBoundingClientRect().width
        - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const required = brand.getBoundingClientRect().width + nav.getBoundingClientRect().width
        + actions.getBoundingClientRect().width + 2 * parseFloat(style.columnGap);
      setCompact(required > available);
    });
    // Compact mode changes the row padding even when its content size stays the same.
    observer.observe(inner, { box: "border-box" });
    for (const element of [brand, nav, actions]) observer.observe(element);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--site-header-height");
    };
  }, []);

  useEffect(() => {
    // A direct fragment visit can scroll before fonts and the sticky row settle.
    const target = document.querySelector<HTMLElement>(
      "main section:target:is(#enterprise-challenge, #outcomes, #standards)"
    );
    const header = row.current?.parentElement;
    if (!target || !header) return;

    const controller = new AbortController();
    const { signal } = controller;
    const cancel = () => controller.abort();
    for (const event of ["wheel", "touchstart", "pointerdown", "keydown", "hashchange"]) {
      window.addEventListener(event, cancel, { passive: true, signal });
    }
    // Finish the native fragment jump after layout settles. An early scrollend
    // can fire while WebKit is still sizing content above the destination.
    const align = () => {
      const bottom = header.getBoundingClientRect().bottom;
      const top = target.getBoundingClientRect().top;
      window.scrollBy({ top: top - bottom - 8, behavior: "instant" });
    };
    const start = async () => {
      await document.fonts.ready;
      await new Promise(requestAnimationFrame);
      if (signal.aborted) return;
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (navigation?.type !== "navigate" && Math.abs(target.getBoundingClientRect().top) > header.offsetHeight) return;
      // The compact and full rows can swap after the first font measurement.
      const observer = new ResizeObserver(align);
      observer.observe(header);
      signal.addEventListener("abort", () => observer.disconnect(), { once: true });
      align();
    };
    if (document.readyState === "complete") void start();
    else window.addEventListener("load", start, { once: true, signal });
    return cancel;
  }, [pathname]);

  useEffect(() => {
    const closeOutside = (event: Event) => {
      const menu = capabilityMenu.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      const menu = capabilityMenu.current;
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const drawer = mobileNav.current;
    const toggle = menuToggle.current;
    const observer = new ResizeObserver(() => {
      if (!toggle?.offsetWidth) setIsMenuOpen(false);
    });
    if (toggle) observer.observe(toggle);
    const getFocusable = () => [toggle, ...Array.from(drawer?.querySelectorAll<HTMLElement>('a, button, [tabindex]:not([tabindex="-1"])') ?? [])].filter((item): item is HTMLElement => !!item);
    getFocusable()[1]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuToggle.current?.focus();
        return;
      }
      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      observer.disconnect();
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  return (
    <header className={styles.header} data-compact={compact}>
      <div className={styles.inner} ref={row}>
        <Link prefetch={false} className={styles.brand} href="/" aria-label={`${siteTitle} Home`}>
          <span className={styles.logoIcon}><BrandLogo size={26} /></span>
          <span>{siteTitle}</span>
        </Link>

        <nav aria-label="Primary" className={styles.nav}>
          <details ref={capabilityMenu} className={styles.capabilityMenu} key={pathname}>
            <summary aria-current={pathname === "/capabilities" ? "page" : undefined} className={`${styles.navLink} ${pathname.startsWith("/capabilities") ? styles.navLinkActive : ""}`}>Capabilities</summary>
            <div className={styles.capabilityDropdown} onClick={(event) => {
              if (event.target instanceof Element && event.target.closest("a") && capabilityMenu.current) {
                capabilityMenu.current.open = false;
              }
            }}>
              {capabilityLinks.map((route) => <Link prefetch={false} aria-current={pathname === route.href ? "page" : undefined} href={route.href} key={route.href}>{route.label}</Link>)}
            </div>
          </details>
          {primaryNavLinks.map((route) => {
            const isActive = pathname === route.href || (route.href.startsWith("/") && !route.href.includes("#") && pathname.startsWith(route.href));
            return <Link prefetch={false} aria-current={isActive ? "page" : undefined} className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`} href={route.href} key={route.href}>{route.label}</Link>;
          })}
        </nav>

        <div className={styles.actions}>
          <Link prefetch={false} className={styles.ctaButton} href={contactHref}>{contactCta.label}</Link>
        </div>

        <button
          ref={menuToggle}
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`${styles.menuToggle} ${isMenuOpen ? styles.menuOpen : ""}`}
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          <span className={styles.menuIcon} aria-hidden="true">
            <span className={styles.menuBar} /><span className={styles.menuBar} /><span className={styles.menuBar} />
          </span>
        </button>
      </div>

      {isMenuOpen ? (
        <nav ref={mobileNav} aria-label="Mobile Navigation" className={styles.mobileDrawer} id="mobile-navigation">
          <div className={styles.mobileCapabilityGroup}>
            <Link prefetch={false} aria-current={pathname === "/capabilities" ? "page" : undefined} className={styles.mobileNavLink} href="/capabilities" onClick={() => setIsMenuOpen(false)}>Capabilities</Link>
            <div className={styles.mobileCapabilityLinks}>
              {capabilityLinks.slice(1).map((route) => <Link prefetch={false} aria-current={pathname === route.href ? "page" : undefined} className={styles.mobileSubLink} href={route.href} key={route.href} onClick={() => setIsMenuOpen(false)}>{route.label}</Link>)}
            </div>
          </div>
          {primaryNavLinks.map((route) => {
            const isActive = pathname === route.href || (route.href.startsWith("/") && !route.href.includes("#") && pathname.startsWith(route.href));
            return <Link prefetch={false} aria-current={isActive ? "page" : undefined} className={`${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""}`} href={route.href} key={route.href} onClick={() => setIsMenuOpen(false)}>{route.label}</Link>;
          })}
          <Link prefetch={false} className={styles.mobileCta} href={contactHref} onClick={() => setIsMenuOpen(false)}>{contactCta.label}</Link>
        </nav>
      ) : null}
    </header>
  );
}
