import Link from "next/link";

import { BrandLogo } from "@/components/BrandLogo";
import { siteDescription, siteTitle } from "@/lib/site-data";

import styles from "./global-footer.module.css";

export function GlobalFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <Link className={styles.brand} href="/" aria-label={`${siteTitle} Home`}>
            <span className={styles.brandMark}>
              <BrandLogo size={24} />
            </span>
            <span>{siteTitle}</span>
          </Link>
          <p className={styles.tagline}>{siteDescription}</p>
        </div>

        <nav aria-label="Footer Navigation" className={styles.navGroups}>
          <div>
            <h2 className={styles.groupTitle}>Capabilities</h2>
            <ul className={styles.linkList}>
              <li>
                <Link className={styles.link} href="/capabilities">
                  All capabilities
                </Link>
              </li>
              <li>
                <Link className={styles.link} href="/capabilities/organizational-memory">
                  Organizational Memory
                </Link>
              </li>
              <li>
                <Link className={styles.link} href="/capabilities/bounded-ai">
                  Bounded AI
                </Link>
              </li>
              <li>
                <Link className={styles.link} href="/capabilities/human-ai-accountability">
                  Human–AI Accountability
                </Link>
              </li>
              <li>
                <Link className={styles.link} href="/doctrine">
                  Governing Doctrine
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.groupTitle}>Advisory</h2>
            <ul className={styles.linkList}>
              <li>
                <Link className={styles.link} href="/services">
                  Services
                </Link>
              </li>
              <li>
                <Link className={styles.link} href="/governance">
                  Governance
                </Link>
              </li>
              <li>
                <Link className={styles.link} href="/business-value">
                  Business Value
                </Link>
              </li>
              <li>
                <Link className={styles.link} href="/contact">
                  Contact
                </Link>
              </li>
              <li>
                <Link className={styles.link} href="/ai-in-practice">
                  AI in Practice
                </Link>
              </li>
              <li>
                <Link className={styles.link} href="/how-shiftby-uses-openai">
                  How ShiftBy uses OpenAI
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.groupTitle}>Explore</h2>
            <ul className={styles.linkList}>
              <li><Link className={styles.link} href="/insights">Insights</Link></li>
              <li><Link className={styles.link} href="/perspective">Perspective</Link></li>
              <li><Link className={styles.link} href="/about">About</Link></li>
              <li><a className={styles.link} href="https://inspiral.dev" rel="noopener noreferrer" target="_blank">Inspiral.dev</a></li>
            </ul>
          </div>

          <div>
            <h2 className={styles.groupTitle}>Policies</h2>
            <ul className={styles.linkList}>
              <li><Link className={styles.link} href="/ai-policy">AI Policy</Link></li>
            </ul>
          </div>
        </nav>
      </div>

      <div className={styles.legal}>
        <div className={styles.legalDetails}>
          <p>© 2026 ShiftBy Pte. Ltd., Singapore. All rights reserved. UEN: 202426424E</p>
          <p>Enterprise Knowledge &amp; AI Architecture Advisory</p>
        </div>
      </div>
    </footer>
  );
}
