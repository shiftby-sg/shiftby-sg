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
          <p className={styles.eyebrow}>Organizational capabilities</p>
          <h2 className={styles.heading} id="capabilities-title">Three capabilities. One enterprise outcome.</h2>
          <p className={styles.lead}>
            Enterprise Understanding depends on continuity of understanding, appropriate AI boundaries and accountable human responsibility.
          </p>
        </div>
        <KnowledgeIllustration variant="capabilities" />
        <div className={styles.capabilityList}>
          <Capability href="/capabilities/organizational-memory" title="Organizational Memory" summary="Retain context." />
          <Capability href="/capabilities/bounded-ai" title="Bounded AI" summary="Bound AI work." />
          <Capability href="/capabilities/human-ai-accountability" title="Human–AI Accountability" summary="Retain human authority." />
        </div>
        <Link className={styles.textAction} href="/capabilities">Explore the capabilities <span aria-hidden="true">→</span></Link>
      </section>

      <section aria-labelledby="governance-title" className={`${styles.section} ${styles.governance}`} id="governance">
        <div className={styles.sectionCopy}>
          <p className={styles.eyebrow}>Governance by Design</p>
          <h2 className={styles.heading} id="governance-title">Design for opportunity. Build in responsibility.</h2>
          <p className={styles.lead}>
            Consider governance from the beginning, so people and AI can work with appropriate knowledge, quality and authority.
          </p>
          <Link className={styles.textAction} href="/#services">Explore how ShiftBy can help <span aria-hidden="true">→</span></Link>
        </div>
        <KnowledgeIllustration variant="governance" />
        <div className={styles.governanceCues} aria-label="Governance responsibilities">
          <span>Knowledge</span><span>AI work</span><span>Human decisions</span>
        </div>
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

      <section aria-labelledby="inspiral-title" className={`${styles.section} ${styles.inspiral}`} id="inspiral-in-practice">
        <div className={styles.inspiralVisual}>
          <KnowledgeIllustration variant="practice" />
        </div>
        <div className={styles.sectionCopy}>
          <p className={styles.eyebrow}>Our approach in practice</p>
          <h2 className={styles.heading} id="inspiral-title">We use the knowledge architecture we advise on.</h2>
          <p className={styles.lead}>
            ShiftBy uses Inspiral to develop qualified knowledge from its own capability sources, reuse it in ContentStudio editorial work and explore it through scoped AI conversations.
          </p>
          <p className={styles.scopeLine}>
            Actual ShiftBy business use. Inspiral is our operational technology backbone and a non-commercial working solution architecture reference.
          </p>
          <a className={styles.textAction} href="https://inspiral.dev/contentstudio" rel="noopener noreferrer" target="_blank">
            Explore ContentStudio <span aria-hidden="true">↗</span>
          </a>
        </div>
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

function Capability({ href, title, summary }: { href: string; title: string; summary: string }) {
  return <article className={styles.capability}><h3><Link href={href}>{title}</Link></h3><p>{summary}</p></article>;
}

function Service({ title, description }: { title: string; description: string }) {
  return <article className={styles.service}><h3>{title}</h3><p>{description}</p></article>;
}
