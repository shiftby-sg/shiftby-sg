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
  const [hasLargeText, setHasLargeText] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateTextSize = () => setHasLargeText(parseFloat(getComputedStyle(document.documentElement).fontSize) > 20);
    updateTextSize();
    const observer = new MutationObserver(updateTextSize);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "class"] });
    window.addEventListener("resize", updateTextSize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateTextSize);
    };
  }, []);

  // Close mobile drawer on route navigation
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const desktopQuery = window.matchMedia(pathname === "/capabilities/bounded-ai" && hasLargeText ? "(min-width: 1501px)" : "(min-width: 861px)");
    const closeOnDesktop = () => {
      if (desktopQuery.matches) setIsMenuOpen(false);
    };
    closeOnDesktop();
    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeOnDesktop);
  }, [pathname, hasLargeText]);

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
    <header className={`${styles.header} ${pathname === "/capabilities/bounded-ai" ? styles.boundedHeader : ""} ${hasLargeText ? styles.largeText : ""}`}>
      <div className={styles.inner}>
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
