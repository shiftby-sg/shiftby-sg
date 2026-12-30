import Link from "next/link";
import { RelatedLinks } from "./related-links";
import type { Metadata } from "next";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

import styles from "./capabilities.module.css";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.capabilities);

const capabilities = [
  {
    id: "organizational-memory",
    title: "Organizational Memory",
    question: "Is your enterprise knowledge ready for people and AI?",
    summary: "Preserve knowledge, its sources and the reasons behind decisions so teams can judge what still applies as the business changes."
  },
  {
    id: "bounded-ai",
    title: "Bounded AI",
    question: "How do you keep AI work within agreed limits?",
    summary: "Set and maintain limits on inputs, reasoning, actions, outputs and resource use. These limits help reduce drift in AI tasks, agents and workflows."
  },
  {
    id: "human-ai-accountability",
    title: "Human–AI Accountability",
    question: "Who answers for AI-enabled work?",
    summary: "Make clear who can delegate work, challenge decisions and intervene. People and organizations remain accountable for decisions and consequences."
  }
] as const;

function CapabilitySection({ capability }: { capability: (typeof capabilities)[number] }) {
  return (
    <section className={styles.capability} id={capability.id} aria-labelledby={`${capability.id}-title`}>
      <h2 id={`${capability.id}-title`}>{capability.title}</h2>
      <div>
        <p className={styles.question}>{capability.question}</p>
        <p className={styles.summary}>{capability.summary}</p>
        <Link className={styles.detailLink} href={`/capabilities/${capability.id}`}>Explore {capability.title}&nbsp;→</Link>
      </div>
    </section>
  );
}

export default function CapabilitiesHubPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="capabilities-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Our capabilities</p>
          <h1 id="capabilities-title" aria-label="Three capabilities for Enterprise Understanding.">Three capabilities for Enterprise Under&shy;standing.</h1>
          <p>Our <Link href="/doctrine">Governing Doctrine</Link> guides how we preserve knowledge, set limits on AI work and keep people accountable for decisions.</p>
        </div>
        <nav className={styles.capabilityNav} aria-label="Choose a capability">
          {capabilities.map((capability) => <a href={`#${capability.id}`} key={capability.id}><span><strong aria-label={capability.title}>{capability.title}</strong><small>{capability.question}</small></span><span aria-hidden="true">↓</span></a>)}
        </nav>
      </section>
      <div className={styles.capabilityList}>{capabilities.map((capability) => <CapabilitySection capability={capability} key={capability.id} />)}</div>
      <section className={styles.closing} aria-labelledby="capabilities-closing-title">
        <h2 id="capabilities-closing-title">Where does your team need help?</h2>
        <Link className={styles.primaryLink} href="/services">View advisory services <span aria-hidden="true">→</span></Link>
        <div><Link href="/contact">Start a conversation</Link></div>
        <RelatedLinks current="overview" />
      </section>
    </div>
  );
}
