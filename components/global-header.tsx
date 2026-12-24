"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { BrandLogo } from "@/components/BrandLogo";
import { contactCta, primaryNavLinks, siteTitle } from "@/lib/site-data";

import styles from "./global-header.module.css";

const capabilityLinks = [
  { href: "/capabilities/organizational-memory", label: "Organizational Memory" },
  { href: "/capabilities/bounded-ai", label: "Bounded AI" },
  { href: "/capabilities/human-ai-accountability", label: "Human–AI Accountability" },
  { href: "/doctrine", label: "Governing Doctrine" }
];

export function GlobalHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuToggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label={`${siteTitle} Home`}>
          <span className={styles.logoIcon}><BrandLogo size={26} /></span>
          <span>{siteTitle}</span>
        </Link>

        <nav aria-label="Primary" className={styles.nav}>
          <details className={styles.capabilityMenu} key={pathname}>
            <summary className={`${styles.navLink} ${pathname.startsWith("/capabilities") || pathname === "/doctrine" ? styles.navLinkActive : ""}`}>Capabilities</summary>
            <div className={styles.capabilityDropdown}>
              {capabilityLinks.map((route) => <Link href={route.href} key={route.href}>{route.label}</Link>)}
            </div>
          </details>
          {primaryNavLinks.slice(1).map((route) => {
            const isActive = pathname === route.href || (route.href.startsWith("/") && !route.href.includes("#") && pathname.startsWith(route.href));
            return <Link aria-current={isActive ? "page" : undefined} className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`} href={route.href} key={route.href}>{route.label}</Link>;
          })}
        </nav>

        <div className={styles.actions}>
          <Link className={styles.ctaButton} href={contactCta.href}>{contactCta.label}</Link>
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
        <nav aria-label="Mobile Navigation" className={styles.mobileDrawer} id="mobile-navigation">
          <div className={styles.mobileCapabilityGroup}>
            <Link aria-current={pathname.startsWith("/capabilities") ? "page" : undefined} className={styles.mobileNavLink} href="/capabilities" onClick={() => setIsMenuOpen(false)}>Capabilities</Link>
            <div className={styles.mobileCapabilityLinks}>
              {capabilityLinks.map((route) => <Link className={styles.mobileSubLink} href={route.href} key={route.href} onClick={() => setIsMenuOpen(false)}>{route.label}</Link>)}
            </div>
          </div>
          {primaryNavLinks.slice(1).map((route) => {
            const isActive = pathname === route.href || (route.href.startsWith("/") && !route.href.includes("#") && pathname.startsWith(route.href));
            return <Link aria-current={isActive ? "page" : undefined} className={`${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""}`} href={route.href} key={route.href} onClick={() => setIsMenuOpen(false)}>{route.label}</Link>;
          })}
          <Link className={styles.mobileCta} href={contactCta.href} onClick={() => setIsMenuOpen(false)}>{contactCta.label}</Link>
        </nav>
      ) : null}
    </header>
  );
}
