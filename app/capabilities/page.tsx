import Link from "next/link";
import type { Metadata } from "next";

import { pageMetadataEntries } from "@/content/discoverability";
import { getPageMetadata } from "@/lib/metadata";

import styles from "./capabilities.module.css";

export const metadata: Metadata = getPageMetadata(pageMetadataEntries.capabilities);

const capabilities = [
  { id: "organizational-memory", question: "Which knowledge still applies?", title: "Organizational Memory", summary: "People and AI can recover earlier work with the evidence, reasoning and conditions needed to judge whether it still applies.", example: "Two policy versions are on file. The request date, each version’s effective dates and any recorded exceptions help the team establish which policy governed the request.", href: "/capabilities/organizational-memory", linkLabel: "Explore Organizational Memory" },
  { id: "bounded-ai", question: "When must AI pause?", title: "Bounded AI", summary: "Define what an agent may use, which actions it may take and when it must hand work to a person.", example: "The agent may draft a recommendation once the applicable policy is confirmed. If the version is unclear, it pauses and asks a reviewer to resolve it.", href: "/capabilities/bounded-ai", linkLabel: "Explore Bounded AI" },
  { id: "human-ai-accountability", question: "Who can decide or intervene?", title: "Human–AI Accountability", summary: "Make clear who can challenge a recommendation, who may authorize action and who answers for the decision.", example: "The agent recommends granting the exception. The designated approver can inspect the evidence, request more information and record the reason for granting or declining it.", href: "/capabilities/human-ai-accountability", linkLabel: "Explore Human–AI Accountability" }
] as const;

function CapabilityName({ capability }: { capability: (typeof capabilities)[number] }) {
  if (capability.id === "organizational-memory") return <><span className={styles.longName}>Organi<wbr />zational</span> Memory</>;
  if (capability.id === "human-ai-accountability") return <>Human–<wbr />AI <span className={styles.longName}>Account<wbr />ability</span></>;
  return capability.title;
}

function CapabilitySection({ capability }: { capability: (typeof capabilities)[number] }) {
  return (
    <section className={styles.capability} id={capability.id} aria-labelledby={`${capability.id}-title`}>
      <div className={styles.capabilityCopy}>
        <p className={styles.eyebrow}>{capability.question}</p>
        <h2 id={`${capability.id}-title`} aria-label={capability.title}>
          <CapabilityName capability={capability} />
        </h2>
        <p className={styles.summary}>{capability.summary}</p>
      </div>
      <div className={styles.example}>
        <p className={styles.exampleTitle}>Illustrative example · A policy exception</p>
        <p>{capability.example}</p>
      </div>
      <Link className={styles.detailLink} href={capability.href} aria-label={capability.linkLabel}><span>Explore <CapabilityName capability={capability} /></span><span aria-hidden="true">→</span></Link>
    </section>
  );
}

export default function CapabilitiesHubPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="capabilities-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Our capabilities</p>
          <h1 id="capabilities-title" aria-label="Three capabilities for Enterprise Understanding.">Three capa<wbr />bilities for Enter<wbr />prise Under<wbr />standing.</h1>
          <p>When teams use AI, they need context they can recover, clear limits on AI work and people who can answer for decisions.</p>
        </div>
        <nav className={styles.capabilityNav} aria-label="Choose a capability">
          {capabilities.map((capability) => <a href={`#${capability.id}`} key={capability.id}><span><strong aria-label={capability.title}><CapabilityName capability={capability} /></strong><small>{capability.question}</small></span><span aria-hidden="true">↓</span></a>)}
        </nav>
      </section>
      <div className={styles.capabilityList}>{capabilities.map((capability) => <CapabilitySection capability={capability} key={capability.id} />)}</div>
      <section className={styles.closing} aria-labelledby="capabilities-closing-title">
        <h2 id="capabilities-closing-title">Where does your team need help?</h2>
        <Link className={styles.primaryLink} href="/services">View advisory services <span aria-hidden="true">→</span></Link>
        <div className={styles.quietLinks}><Link href="/contact">Start a conversation</Link><Link href="/doctrine">Read the ShiftBy doctrine</Link></div>
      </section>
    </div>
  );
}
