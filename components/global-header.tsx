"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { BrandLogo } from "@/components/BrandLogo";
import { contactCta, primaryNavLinks, siteTitle } from "@/lib/site-data";

import styles from "./global-header.module.css";

export function GlobalHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [needsCompactNav, setNeedsCompactNav] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (pathname !== "/capabilities/bounded-ai") return;

    const updateNavigationFit = () => {
      const inner = innerRef.current;
      if (!inner) return;

      // Measure the complete navigation even when the compact version is visible.
      const fullNavigation = inner.cloneNode(true) as HTMLElement;
      Object.assign(fullNavigation.style, {
        position: "fixed",
        left: "-10000px",
        visibility: "hidden",
        pointerEvents: "none",
        width: "max-content",
        minWidth: "max-content",
        maxWidth: "none",
      });
      const nav = fullNavigation.querySelector<HTMLElement>(`[class~="${styles.nav}"]`);
      const actions = fullNavigation.querySelector<HTMLElement>(`[class~="${styles.actions}"]`);
      const toggle = fullNavigation.querySelector<HTMLElement>(`[class~="${styles.menuToggle}"]`);
      if (nav) nav.style.display = "flex";
      if (actions) actions.style.display = "flex";
      if (toggle) toggle.style.display = "none";
      inner.parentElement?.appendChild(fullNavigation);
      const requiredWidth = fullNavigation.getBoundingClientRect().width;
      fullNavigation.remove();
      setNeedsCompactNav(requiredWidth > inner.getBoundingClientRect().width + 1);
    };

    updateNavigationFit();
    const observer = new MutationObserver(updateNavigationFit);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "class"] });
    window.addEventListener("resize", updateNavigationFit);
    document.fonts.ready.then(updateNavigationFit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateNavigationFit);
    };
  }, [pathname]);

  // Close mobile drawer on route navigation
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 861px)");
    const closeOnDesktop = () => {
      if (desktopQuery.matches && (pathname !== "/capabilities/bounded-ai" || !needsCompactNav)) setIsMenuOpen(false);
    };
    closeOnDesktop();
    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeOnDesktop);
  }, [pathname, needsCompactNav]);

  useEffect(() => {
    if (!isMenuOpen) return;
    drawerRef.current?.querySelector<HTMLElement>("a")?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
      if (event.key === "Tab") {
        const links = Array.from(drawerRef.current?.querySelectorAll<HTMLElement>("a") ?? []);
        const first = links[0];
        const last = links.at(-1);
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          menuButtonRef.current?.focus();
        } else if (event.shiftKey && document.activeElement === menuButtonRef.current) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          menuButtonRef.current?.focus();
        } else if (!event.shiftKey && document.activeElement === menuButtonRef.current) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className={`${styles.header} ${pathname === "/capabilities/bounded-ai" ? styles.boundedHeader : ""} ${needsCompactNav ? styles.boundedCompact : ""}`}>
      <div className={styles.inner} ref={innerRef}>
        <Link className={styles.brand} href="/" aria-label={`${siteTitle} Home`}>
          <span className={styles.logoIcon}>
            <BrandLogo size={26} />
          </span>
          <span>{siteTitle}</span>
        </Link>

        <nav aria-label="Primary" className={styles.nav}>
          {primaryNavLinks.map((route) => {
            const isActive =
              pathname === route.href ||
              (route.href !== "/" && pathname.startsWith(route.href));
            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                href={route.href}
                key={route.href}
              >
                {route.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <Link className={styles.ctaButton} href={contactCta.href}>
            {contactCta.label}
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`${styles.menuToggle} ${isMenuOpen ? styles.menuOpen : ""}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          type="button"
        >
          <span className={styles.menuIcon}>
            <span className={styles.menuBar} />
            <span className={styles.menuBar} />
            <span className={styles.menuBar} />
          </span>
        </button>
      </div>

      {isMenuOpen ? (
        <nav
          ref={drawerRef}
          aria-label="Mobile Navigation"
          className={styles.mobileDrawer}
          id="mobile-navigation"
        >
          {primaryNavLinks.map((route) => {
            const isActive =
              pathname === route.href ||
              (route.href !== "/" && pathname.startsWith(route.href));
            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={`${styles.mobileNavLink} ${
                  isActive ? styles.mobileNavLinkActive : ""
                }`}
                href={route.href}
                key={route.href}
                onClick={() => setIsMenuOpen(false)}
              >
                {route.label}
              </Link>
            );
          })}
          <Link
            className={styles.mobileCta}
            href={contactCta.href}
            onClick={() => setIsMenuOpen(false)}
          >
            {contactCta.label}
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
