import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

import { KnowledgeIllustration } from "@/components/home/knowledge-illustration";
import styles from "./page.module.css";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.home);

const articles = [
  {
    href: "/resources/when-a-decision-record-survives-but-its-context-is-scattered",
    title: "When a decision record survives but its context is scattered"
  },
  {
    href: "/resources/why-a-record-s-status-matters-after-you-find-it",
    title: "Why a Record’s Status Matters After You Find It"
  }
];

export default function HomePage() {
  return (
    <div className={styles.home}>
      <section aria-labelledby="hero-title" className={`${styles.section} ${styles.hero}`}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Enterprise Knowledge &amp; AI Architecture Advisory</p>
          <h1 className={styles.heroTitle} id="hero-title">
            Build further value from your enterprise knowledge.
          </h1>
          <p className={styles.heroLead}>
            Preserve understanding. Enable innovation. Design AI with governance from the start.
          </p>
          <Link className={styles.primaryAction} href="/#enterprise-challenge">
            Explore our approach <span aria-hidden="true">↓</span>
          </Link>
          <p className={styles.motto}>Execution changes. Understanding preserves confidence.</p>
        </div>
        <div className={styles.heroVisual}>
          <KnowledgeIllustration variant="hero" />
        </div>
      </section>

      <section aria-labelledby="challenge-title" className={`${styles.section} ${styles.challenge}`} id="enterprise-challenge">
        <div className={styles.sectionCopy}>
          <p className={styles.eyebrow}>The enterprise reality</p>
          <h2 className={styles.heading} id="challenge-title">An existing knowledge problem. A new urgency.</h2>
          <p className={styles.lead}>
            Enterprises invest years in developing knowledge. As AI joins people in business execution, fragmented understanding can lead to repeated work, poorly informed decisions and missed opportunities.
          </p>
        </div>
        <div className={styles.challengeVisual}>
          <picture>
            <source media="(min-width: 1024px)" srcSet="/images/shiftby-viewport02-desktop.svg" />
            <Image
              alt="Research, operations and decisions represent years of enterprise investment. When relevant understanding is fragmented, people may need to recover context and AI agents also need relevant context for their assigned work. Inadequate context can contribute to repeated effort, decision risk and missed opportunities."
              className={styles.challengeIllustration}
              decoding="async"
              height={330}
              loading="lazy"
              src="/images/shiftby-viewport02-mobile.svg"
              unoptimized
              width={350}
            />
          </picture>
        </div>
      </section>

      <section aria-labelledby="value-title" className={`${styles.section} ${styles.value}`} id="business-value">
        <div className={styles.sectionCopy}>
          <p className={styles.eyebrow}>The business opportunity</p>
          <h2 className={styles.heading} id="value-title">Preserve existing value. Develop further value.</h2>
          <p className={styles.lead}>Build on applicable prior work, reduce unnecessary reconstruction, support better-informed decisions and explore new opportunities.</p>
          <p className={styles.bodyCopy}>
            Potential business contributions, not guaranteed outcomes.
          </p>
        </div>
        <div className={styles.valueVisual}>
          <picture>
            <source media="(min-width: 1024px)" srcSet="/images/shiftby-viewport03-desktop.svg" />
            <Image
              alt="Research, operations and decisions represent prior enterprise investment. Where supported and applicable, relevant knowledge and context can help people reuse prior work, reduce unnecessary reconstruction, support better-informed decisions and explore new opportunities. These are potential contributions, not guarantees."
              className={styles.valueIllustration}
              decoding="async"
              height={330}
              loading="lazy"
              src="/images/shiftby-viewport03-mobile.svg"
              unoptimized
              width={350}
            />
          </picture>
        </div>
      </section>

      <section aria-labelledby="capabilities-title" className={`${styles.section} ${styles.capabilities}`} id="capabilities">
        <div className={styles.sectionCopy}>
          <p className={styles.eyebrow}>Our approach</p>
          <h2 className={styles.heading} id="capabilities-title">Sustain understanding as execution changes.</h2>
          <p className={styles.lead}>
            Three complementary organizational capabilities help enterprises preserve understanding, establish boundaries for AI work and sustain accountability.
          </p>
        </div>
        <div className={styles.capabilitiesVisual}>
          <picture>
            <source media="(min-width: 1024px)" srcSet="/images/shiftby-viewport04-desktop.svg" />
            <Image
              alt="Three complementary organizational capabilities support Enterprise Understanding through change: Organizational Memory maintains continuity, Bounded AI aims to reduce drift, and Human–AI Accountability sustains responsibility and authority."
              className={styles.capabilitiesIllustration}
              decoding="async"
              height={310}
              loading="lazy"
              src="/images/shiftby-viewport04-mobile.svg"
              unoptimized
              width={350}
            />
          </picture>
        </div>
        <Link className={styles.textAction} href="/capabilities">Explore our capabilities <span aria-hidden="true">→</span></Link>
      </section>

      <section aria-labelledby="governance-title" className={`${styles.section} ${styles.governance}`} id="governance">
        <div className={styles.sectionCopy}>
          <p className={styles.eyebrow}>Capabilities in Practice</p>
          <h2 className={styles.heading} id="governance-title">Beyond retrieval and generation.</h2>
          <h3 className={styles.governanceSubheading}>Governance by Design</h3>
          <p className={styles.lead}>
            Qualified knowledge, bounded AI execution and accountable decisions.
          </p>
        </div>
        <picture className={styles.governanceVisual}>
          <source media="(max-width: 359px)" srcSet="/images/shiftby-viewport05-capabilities-narrow-v2.svg" />
          <source media="(min-width: 901px)" srcSet="/images/shiftby-viewport05-capabilities-desktop-v2.svg" />
          <img
            alt="Capabilities in practice: Organizational Memory develops qualified knowledge, Bounded AI manages bounded execution and Human–AI Accountability supports accountable decisions, with Governance by Design as the supporting architectural principle."
            className={styles.governanceIllustration}
            height={304}
            loading="lazy"
            src="/images/shiftby-viewport05-capabilities-mobile-v2.svg"
            width={350}
          />
        </picture>
      </section>

      <section aria-labelledby="inspiral-title" className={`${styles.section} ${styles.inspiral}`} id="inspiral-in-practice">
        <div className={styles.sectionCopy}>
          <p className={styles.eyebrow}>From capabilities to implementation</p>
          <h2 className={styles.heading} id="inspiral-title">Not just an approach. A working architecture.</h2>
          <h3 className={styles.inspiralSubheading}>Introducing Inspiral</h3>
          <p className={styles.lead}>
            Developed by ShiftBy, Inspiral applies selected aspects of our three organizational capabilities in a working architecture.
          </p>
          <p className={styles.inspiralDetail}>
            It serves as our technology backbone for knowledge development and reuse, and a working reference for our enterprise architecture advisory.
          </p>
        </div>
        <div className={styles.inspiralVisual}>
          <Image
            alt="Inspiral's Organizational Memory illustration shows sources, connected meanings and knowledge clusters, with source-linked context supporting knowledge use by people, applications and AI agents."
            className={styles.inspiralIllustration}
            decoding="async"
            height={614}
            loading="lazy"
            src="/images/shiftby-viewport06-inspiral.svg"
            unoptimized
            width={726}
          />
        </div>
        <a className={styles.textAction} href="https://inspiral.dev/" rel="noopener noreferrer" target="_blank">
          Explore Inspiral <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section aria-labelledby="services-title" className={`${styles.section} ${styles.services}`} id="services">
        <div className={styles.sectionCopy}>
          <p className={styles.eyebrow}>Focused advisory</p>
          <h2 className={styles.heading} id="services-title">Architecture advisory for your business requirement.</h2>
          <p className={styles.lead}>Three focused services, shaped around the problem you need to solve.</p>
        </div>
        <div className={styles.serviceEntries}>
          <Service title="Enterprise Knowledge & Context Architecture" description="Design how relevant enterprise knowledge, meaning and evidence can be reused." />
          <Service title="AI & Agentic Solution Architecture" description="Design AI applications, tasks and workflows around business needs." />
          <Service title="AI Governance & Quality Architecture" description="Design appropriate quality, control, security and accountability responsibilities." />
        </div>
        <p className={styles.governanceNote}>Governance by Design applies across all three services.</p>
        <Link className={styles.textAction} href="/services">Explore services <span aria-hidden="true">→</span></Link>
      </section>

      <section aria-labelledby="engagement-title" className={`${styles.section} ${styles.engagement}`} id="engagement">
        <div className={styles.engagementMain}>
          <p className={styles.eyebrow}>Insights &amp; engagement</p>
          <h2 className={styles.heading} id="engagement-title">Start with your business requirement.</h2>
          <p className={styles.lead}>Discuss how enterprise knowledge, AI architecture or Governance by Design could support your next initiative.</p>
          <Link className={styles.primaryAction} href="/contact">Let’s Talk <span aria-hidden="true">→</span></Link>
        </div>
        <aside className={styles.insights} aria-labelledby="insights-title">
          <h3 id="insights-title">Explore our thinking</h3>
          <ul>
            {articles.map((article) => <li key={article.href}><Link href={article.href}>{article.title}<span aria-hidden="true"> ↗</span></Link></li>)}
          </ul>
          <Link className={styles.insightsMore} href="/resources">Explore insights <span aria-hidden="true">→</span></Link>
        </aside>
      </section>
    </div>
  );
}

function Service({ title, description }: { title: string; description: string }) {
  return <article className={styles.service}><h3>{title}</h3><p>{description}</p></article>;
}
